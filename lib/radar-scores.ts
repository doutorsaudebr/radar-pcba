// Only authenticated users can read and save their own simulation summaries.
type Score={ended:number,total:number,hits:number,blanks:number};
const headers={"Cache-Control":"private, no-store","Vary":"Cookie","X-Content-Type-Options":"nosniff"};
const answer=(body:object,status=200)=>Response.json(body,{status,headers});
const problem=(status:number)=>answer({ok:false},status);
async function parseScores(req:Request){
  const max=8192;
  if(!req.body || Number(req.headers.get("content-length"))>max)return null;
  const reader=req.body.getReader(),decoder=new TextDecoder("utf-8",{fatal:true});
  let bytes=0,raw="";
  try{
    while(true){
      const {value,done}=await reader.read();
      if(done)break;
      bytes+=value.length;
      if(bytes>max){await reader.cancel();return null}
      raw+=decoder.decode(value,{stream:true});
    }
    const scores=JSON.parse(raw+decoder.decode());
    if(!Array.isArray(scores)||!scores.length||scores.length>50)return null;
    const clean:Score[]=[];
    for(const entry of scores){
      const {ended,total,hits,blanks}=entry;
      if(![ended,total,hits,blanks].every(Number.isSafeInteger)||
         ended<1 || ended>Date.now()+86400000 || total<1 || total>100 ||
         hits<0 || blanks<0 || hits+blanks>total)return null;
      clean.push({ended,total,hits,blanks});
    }
    return clean;
  }catch{return null}
}
export async function handleScores(req:Request,db:D1Database|undefined,who?:string){
  if(!who)return problem(401);
  const url=new URL(req.url), role=url.searchParams.get("cargo");
  if(!role||!["D","I","E"].includes(role))return problem(400);
  if(!["GET","POST","DELETE"].includes(req.method))return problem(405);
  if(req.method!=="GET" && (req.headers.get("origin")!==url.origin ||
    req.headers.get("x-radar-client")!=="scores"))return problem(403);
  if(!db)return problem(503);
  try{
    const read=db.prepare("SELECT ended,total,hits,blanks FROM radar_scores WHERE who=? AND role=? ORDER BY ended DESC LIMIT 50").bind(who,role);
    if(req.method==="GET")return answer({scores:(await read.all<Score>()).results});
    if(req.method==="DELETE"){
      await db.prepare("DELETE FROM radar_scores WHERE who=? AND role=?").bind(who,role).run();
      return answer({scores:[]});
    }
    if(req.headers.get("content-type")?.split(";")[0].trim()!=="application/json")return problem(415);
    const data=await parseScores(req);
    if(!data)return problem(400);
    const ops=await db.batch([
      db.prepare(`INSERT OR IGNORE INTO radar_scores(who,role,ended,total,hits,blanks)
        SELECT ?,?,json_extract(value,'$.ended'),json_extract(value,'$.total'),
        json_extract(value,'$.hits'),json_extract(value,'$.blanks') FROM json_each(?)`)
        .bind(who,role,JSON.stringify(data)),
      db.prepare(`DELETE FROM radar_scores WHERE who=? AND role=? AND ended IN
        (SELECT ended FROM radar_scores WHERE who=? AND role=? ORDER BY ended DESC LIMIT -1 OFFSET 50)`)
        .bind(who,role,who,role),read
    ]);
    if(ops.some(op=>!op.success))return problem(503);
    return answer({scores:ops[2].results});
  }catch{return problem(503)}
}
