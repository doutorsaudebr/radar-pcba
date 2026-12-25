"use strict";
// Guests get only the sign-in prompt. The server delivers the tutor to members.
let tutorCheck=0;
function requestTutorLogin(question=0){
 ++tutorCheck;
 const popup=$('#tutor');
 if(popup){
  popup.close();
  if(typeof resetTutorRequest==='function'){
   gate={state:'offline'};resetTutorRequest();conversationRole='';tutorItem=0;
   $('#tmessages').replaceChildren();$('#ttext').value=''
  }
 }
 openDialog('Tutor IA grátis',`<p>Crie uma conta gratuita ou entre no Radar IA para usar o tutor.</p>
 <div class="buttons">${signInLink(true)}</div>`);
 // Remember only the exercise number in this tab, never the question typed.
 $('#tutorLogin').addEventListener('click',()=>{
  try{
   sessionStorage.removeItem('radar-review');
   if(question)sessionStorage.setItem('radar-review',JSON.stringify({question,role,time:Date.now()}))
  }catch{}
 })
}
function pendingReview(){
 try{
  const saved=sessionStorage.getItem('radar-review');
  sessionStorage.removeItem('radar-review');
  const data=JSON.parse(saved);
  if(data?.role===role&&Number.isSafeInteger(data.question)&&Date.now()-data.time<900000)return data.question
 }catch{}
 return 0
}
async function enterTutor(action='open',question=0,message=''){
 if(!member)return requestTutorLogin(question);
 if(typeof tutorOpen!=='function'||!$('#tutor'))return requestTutorLogin(question);
 const popup=$('#tutor'),wasOpen=popup.open;
 if(action==='send'&&(!wasOpen||!message.trim()||cloudPending))return;
 const seq=++tutorCheck,modeAtSend=cloudSelected;
 // For online questions the POST already verifies the session, quotas and
 // available balance. Keep the session check for local actions and shortcuts.
 if(action==='send'&&modeAtSend&&gate.state==='ready'&&gate.remaining>0&&!stationReply(message)){
  const field=$('#ttext');
  if(field.value!==message)return;
  field.value='';
  return tutorAsk(message)
 }
 let result;
 try{
  // Recheck the session on opening, shortcuts and each local reply. No question is sent.
  const res=await fetch('/api/tutor',{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(7000)});
  if(seq!==tutorCheck||wasOpen&&!popup.open)return;
  if(res.status===401)return requestTutorLogin(question);
  result=await res.json();
  if(seq!==tutorCheck||wasOpen&&!popup.open)return;
  if(result.state==='signin')return requestTutorLogin(question);
  if(!res.ok||!['offline','restricted','ready','budget'].includes(result.state))throw new Error()
 }catch{
  if(seq!==tutorCheck||wasOpen&&!popup.open)return;
  const warning='Não foi possível confirmar sua sessão. Confira a conexão e tente novamente.';
  if(wasOpen)tutorBubble('Acesso ao tutor',warning);
  else openDialog('Tutor IA grátis','<p>'+warning+'</p><div class="buttons"><button class="primary" data-tutor="retry">Tentar novamente</button></div>');
  return
 }
 if(dialog.open)dialog.close();
 gate=result;
 if(action==='send'){
  const field=$('#ttext');
  if(field.value!==message||cloudPending||cloudSelected!==modeAtSend)return;
  renderGate();tutorAsk(message);field.value='';field.focus();return
 }
 tutorOpen(action==='clear');
 if(question)return tutorAsk('Explique a questão '+labelQ(question),true);
 const prompts={pattern:'O que mais cai?',wrong:'Meus erros',mock:'Montar um simulado de 20 questões',national:'O que a AOCP cobra nos outros estados?'};
 if(prompts[action])tutorAsk(prompts[action],true)
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='tform')return;
 e.preventDefault();enterTutor('send',0,$('#ttext').value)
});
document.addEventListener('click',ev=>{
 const item=ev.target.closest('[data-tutor]');if(!item)return;
 const action=item.dataset.tutor;
 if(action==='close'){++tutorCheck;return $('#tutor')?.close()}
 enterTutor(action,action==='explain'?Number(item.dataset.question):0)
});
function radarRoute(){
 const route=location.hash.toLowerCase();
 if(route==='#gabaritos-delegado'){
  if(role!=='D')switchRole('D');
  chosen=years.slice();navigate('home');actions.examScope();
  dialog.addEventListener('close',()=>{
   if(location.hash.toLowerCase()===route)history.replaceState(null,'',location.pathname+location.search+'#delegado');
  },{once:true});
  return
 }
 if(route==='#acervo-delegado'){
  if(role!=='D')switchRole('D');
  history.replaceState(null,'',location.pathname+location.search+'#acervo');
  return navigate('past')
 }
 if(route==='#acervo')return navigate('past');
 if(route==='#desempenho')return navigate('score');
 if(!route&&(view==='past'||view==='score'))return navigate('home');
 if(['#delegado','#brasil','#tutor'].includes(route)){
  if(route!=='#tutor'&&role!=='D')switchRole('D');
  if(route==='#brasil')return openBrasil();
  navigate('home');if(route==='#tutor')return enterTutor('open',member?pendingReview():0)
 }
}
if(typeof location!=='undefined'){
 window.addEventListener('hashchange',radarRoute);
 if(member&&accountInfo.registration==='pending'&&['','#tutor','#desempenho'].includes(location.hash.toLowerCase())){
  dialog.addEventListener('close',radarRoute,{once:true});
  enrollmentDialog();
 }else radarRoute()
}

