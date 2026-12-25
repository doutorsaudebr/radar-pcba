// All identity fields come from the platform's authenticated server headers.
type Visitor={userId:string;email:string;fullName?:string|null}|null;
type Config={DB?:D1Database;RADAR_OWNER_EMAIL?:string};
type Entry={name:string|null;email:string;created:number};
type Page={total:number;today:number;week:number;matches:number;query:string;page:number;pageSize:number;entries:Entry[]};
const clean=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const day=86400000,offset=10800000;
const pageSize=25;
export const privateHeaders={
  "Cache-Control":"private, no-store, max-age=0",
  "X-Content-Type-Options":"nosniff","Vary":"Cookie",
  "Referrer-Policy":"same-origin","Cross-Origin-Resource-Policy":"same-origin",
  "X-Frame-Options":"DENY","X-Robots-Tag":"noindex, nofollow"
};
const reply=(status:number)=>Response.json({ok:status===200},{status,headers:privateHeaders});
function ownOrigin(req:Request){
  const site=req.headers.get("sec-fetch-site");
  return req.headers.get("origin")===new URL(req.url).origin && (!site||site==="same-origin");
}
function ownerAddress(env:Config,user:NonNullable<Visitor>){
  const address=env.RADAR_OWNER_EMAIL?.trim().toLowerCase();
  return Boolean(address&&user.userId&&user.email?.trim().toLowerCase()===address);
}
// Only the server-configured developer email may claim the single slot.
// The read after INSERT OR IGNORE also checks the winner of concurrent logins.
async function developer(env:Config,user:NonNullable<Visitor>){
  if(!env.DB||!ownerAddress(env,user))return false;
  const db=env.DB;
  const owner=()=>db.prepare("SELECT who FROM tutor_owner WHERE slot=1").first<{who:string}>();
  let identity=await owner();
  if(!identity){
    await db.prepare("INSERT OR IGNORE INTO tutor_owner(slot,who) VALUES(1,?)").bind(user.userId).run();
    identity=await owner();
  }
  return identity?.who===user.userId;
}
export async function registrationState(env:Config,user:Visitor){
  if(!user?.userId||!user.email)return 'guest';
  if(!env.DB)return 'unavailable';
  try{
    if(await developer(env,user))return 'owner';
    const record=await env.DB.prepare("SELECT 1 AS registered FROM radar_registrations WHERE who=?").bind(user.userId).first();
    return record?'active':'pending';
  }catch{return 'unavailable'}
}
export async function handleRegistration(req:Request,env:Config,user:Visitor,now=Date.now()){
  if(!user?.userId||!user.email?.trim())return reply(401);
  if(!['POST','DELETE'].includes(req.method))return reply(405);
  if(!ownOrigin(req)||req.headers.get("x-radar-client")!=="cadastro")return reply(403);
  if(!env.DB)return reply(503);
  try{
    if(req.method==='DELETE'){
      await env.DB.prepare('DELETE FROM radar_registrations WHERE who=?').bind(user.userId).run();
    }else{
      if(ownerAddress(env,user))return reply(403);
      const name=user.fullName?.trim()||null,email=user.email.trim();
      if((name&&name.length>512)||email.length>512)return reply(400);
      await env.DB.prepare(`INSERT INTO radar_registrations(who,name,email,created,search)
        VALUES(?,?,?,?,?) ON CONFLICT(who) DO UPDATE SET
        name=excluded.name,email=excluded.email,search=excluded.search`)
        .bind(user.userId,name,email,now,clean((name||'')+' '+email)).run();
    }
    return reply(200);
  }catch{return reply(503)}
}
export async function adminList(req:Request,env:Config,user:Visitor,now=Date.now()):Promise<{status:number;data?:Page}>{
  if(!user?.userId||!user.email)return {status:401};
  if(!ownerAddress(env,user))return {status:403};
  if(!env.DB)return {status:503};
  if(req.method!=='GET'&&req.method!=='POST')return {status:405};
  if(req.method==='POST'&&!ownOrigin(req))return {status:403};
  try{
    if(!await developer(env,user))return {status:403};
    let query='',page=1;
    if(req.method==='POST'){
      if(req.headers.get('content-type')?.split(';')[0].trim()!=='application/x-www-form-urlencoded')return {status:415};
      if(Number(req.headers.get('content-length'))>4096)return {status:413};
      const body=new URLSearchParams(await req.text());
      query=(body.get('q')||'').trim();
      page=Number(body.get('page')||1);
      if(query.length>180||!Number.isSafeInteger(page)||page<1||page>10000000)return {status:400};
    }
    const db=env.DB;
    const midnight=Math.floor((now-offset)/day)*day+offset;
    const key=clean(query);
    const metrics=db.prepare(`SELECT count(*) AS total, count(CASE WHEN created>=? THEN 1 END) AS today,
      count(CASE WHEN created>=? THEN 1 END) AS week,
      count(CASE WHEN instr(search,?)>0 THEN 1 END) AS matches FROM radar_registrations`).bind(midnight,midnight-6*day,key);
    const rows=(p:number)=>db.prepare(`SELECT name,email,created FROM radar_registrations
      WHERE instr(search,?)>0 ORDER BY created DESC,who DESC LIMIT ? OFFSET ?`).bind(key,pageSize,(p-1)*pageSize);
    const [counts,items]=await db.batch([metrics,rows(page)]);
    if(!counts.success||!items.success||!counts.results[0])return {status:503};
    const {total,today,week,matches}=counts.results[0] as Pick<Page,'total'|'today'|'week'|'matches'>;
    const last=Math.max(1,Math.ceil(matches/pageSize));
    let entries=items.results as Entry[];
    if(page>last){page=last;entries=(await rows(page).all<Entry>()).results}
    return {status:200,data:{total,today,week,matches,query,page,pageSize,entries}};
  }catch{return {status:503}}
}
