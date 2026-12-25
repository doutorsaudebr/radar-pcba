"use strict";
// Opening the tutor and using local shortcuts never trigger a paid request.
let cloudSelected=false,cloudPending=false,tutorRequest=null,gate={state:'offline'};
const localNotice='As perguntas ficam neste navegador. Confira as fontes antes de estudar.';
const shareNotice='Ao enviar, você compartilha com a OpenAI a pergunta, o cargo, os anos e a questão citada. Evite dados pessoais.';
function tutorAccessInfo(){
 switch(gate.state){
  case 'budget':return 'A cota de uso da IA foi atingida. Você pode continuar estudando com o tutor local.';
  case 'ready':return 'O GPT-6.3 Astra responde aos poucos. Usa esforço médio em perguntas simples e máximo em análises complexas. Para pedir mais detalhes, escreva “força máxima” na pergunta. O modo OpenAI permite até '+gate.maximum+' consultas por conta e '+gate.dailyTotal+' no site por dia. Os limites são renovados à meia-noite na Bahia. Os atalhos e o modo local não gastam consultas. Confira as respostas nas fontes oficiais.';
  case 'restricted':return 'Sua conta tem acesso ao tutor local. A conexão com a API é restrita.';
  case 'offline':return 'O modo local usa os dados das provas e os exercícios do Radar. O acesso à OpenAI está pausado.';
  default:return 'O modo local está disponível neste navegador. Não foi possível consultar os outros modos agora.'
 }
}
function renderGate(){
 const ready=gate.state==='ready';
 if(!ready||!gate.remaining)cloudSelected=false;
 $('#tChoices').hidden=!ready;
 $('#tCurrent').textContent=cloudSelected?'Tutor com OpenAI':'Tutor local';
 $('#tMode').classList.toggle('cloud',cloudSelected);
 $('#modeInfo').textContent=tutorAccessInfo();
 $('#tLocal').setAttribute('aria-pressed',String(!cloudSelected));
 $('#tCloud').setAttribute('aria-pressed',String(cloudSelected));
 $('#tRemaining').textContent=ready?(gate.remaining?(gate.remaining===1?'1 disponível hoje':gate.remaining+' disponíveis hoje'):'Limite diário atingido'):'';
 $('#tNotice').textContent=gate.state==='budget'?tutorAccessInfo():(cloudSelected?shareNotice:localNotice);
 $('#tCloud').disabled=cloudPending||!gate.remaining;
 $('#tLocal').disabled=cloudPending;
 $('#ttext').maxLength=320;
 $('#ttext').placeholder=cloudSelected?'Pergunte sobre a prova ou digite T00001':'Pergunte sobre a prova ou o seu treino'
}
function resetTutorRequest(){
 tutorRequest?.abort();tutorRequest=null;cloudPending=false;
 $('#tAwait')?.remove();
 for(const button of document.querySelectorAll('#tform button, .t-prompt button'))button.disabled=false;
 $('#ttext').disabled=false;
 renderGate()
}
function materialForTutor(s){
 const n=Number(norm(s).match(/\bt\s*0*(\d{1,6})\b/)?.[1])||(/(essa|esta|nessa|nesta) questao|meu erro|minha resposta|essa alternativa/.test(norm(s))?tutorItem:0);
 if(!n)return '';
 const q=getQuestion(n);if(!q||!q.roles.includes(role)||activeExam()?.ids.includes(n))return '';
 return [labelQ(n),q.subject,q.topic,q.text,...q.opts.map((v,i)=>letter(i)+') '+v),'Gabarito do Radar '+letter(q.correct),q.explanation,q.source].join('\n').slice(0,2200)
}
// Keep the existing JSON path for an older open tab or a pre-stream HTTP error.
async function readTutorReply(r,request,waiting,box){
 if(!r.ok||!r.body||!r.headers.get('Content-Type')?.toLowerCase().includes('application/x-ndjson'))return r.json();
 const reader=r.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});
 const cancel=()=>{reader.cancel().catch(()=>{})};
 request.signal.addEventListener('abort',cancel,{once:true});
 let partial='',line='';
 try{
  while(!request.signal.aborted&&request===tutorRequest){
   const {value,done}=await reader.read();
   if(request.signal.aborted||request!==tutorRequest)break;
   line+=decoder.decode(value,{stream:!done});
   if(done)line+='\n';
   const frames=line.split('\n');line=frames.pop();
   if(line.length>65536)throw new Error('incomplete');
   let changed=false,terminal;
   for(const frame of frames){
    if(!frame.trim())continue;
    const item=JSON.parse(frame);
    if(item.type==='error')throw new Error(item.state||'unavailable');
    if(item.type==='done'){terminal=item;break}
    if(item.type==='delta'&&typeof item.text==='string'){
     partial+=item.text;
     if(partial.length>5000)throw new Error('incomplete');
     changed=true
    }
   }
   if(changed){
    const follow=box.scrollHeight-box.scrollTop-box.clientHeight<56;
    waiting.textContent=partial;
    waiting.classList.toggle('writing',true);
    if(follow)box.scrollTop=box.scrollHeight
   }
   if(terminal)return terminal;
   if(done)break
  }
  throw new Error('incomplete')
 }finally{
  request.signal.removeEventListener('abort',cancel);
  cancel()
 }
}
$('#tutor')?.addEventListener('close',()=>{
 if(!$('#tutor').open&&cloudPending)resetTutorRequest()
});
async function askCloudTutor(s){
 if(cloudPending||!cloudSelected||gate.state!=='ready')return;
 const ref=Number(norm(s).match(/\bt\s*0*(\d{1,6})\b/)?.[1]);
 if(ref&&activeExam()?.ids.includes(ref)){tutorBubble('Simulado em andamento','A explicação desta questão fica disponível após a correção.');return}
 if(ref&&!materialForTutor(s)){tutorBubble('Questão não encontrada','Confira o código e o cargo selecionado.');return}
 const request=new AbortController();tutorRequest=request;
 cloudPending=true;tutorBubble('',s,[],true);
 const box=$('#tmessages'),waiting=document.createElement('div');
 waiting.id='tAwait';waiting.className='t-bubble';waiting.setAttribute('aria-busy','true');waiting.textContent='Analisando a pergunta…';box.append(waiting);box.scrollTop=box.scrollHeight;
 for(const button of document.querySelectorAll('#tform button, .t-prompt button'))button.disabled=true;
 $('#ttext').disabled=true;renderGate();
 const timer=setTimeout(()=>request.abort(),165000);
 const fallbacks={budget:'A cota de uso da IA foi atingida.',limit:'O limite diário foi atingido.',slow:'Você atingiu o limite por minuto. Aguarde um pouco.',providerLimit:'A API atingiu um limite de uso ou de saldo.',restricted:'Sua conta não tem acesso ao modo OpenAI.',incomplete:'A resposta chegou incompleta.',offline:'O acesso à API está inativo.',input:'Revise o tamanho e o conteúdo da pergunta.'};
 try{
  const r=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json','X-Radar-Client':'tutor',Accept:'application/x-ndjson'},credentials:'same-origin',cache:'no-store',
    body:JSON.stringify({question:s,role,years:chosen.map(Number),context:materialForTutor(s)}),signal:request.signal});
  if(request!==tutorRequest)return;
  if(r.status===401)return requestTutorLogin();
  const data=await readTutorReply(r,request,waiting,box);
  if(request!==tutorRequest)return;
  if(!r.ok||data.state!=='ok'||!data.text)throw new Error(data.state||'unavailable');
  const top=box.scrollTop,follow=box.scrollHeight-top-box.clientHeight<56;
  const note=data.effort==='max'?' · Máximo':data.effort==='medium'?' · Médio':'';
  waiting.remove();gate.remaining=data.remaining;
  tutorBubble('OpenAI · '+data.model+note,data.text,[['Ver fontes',()=>sources()]]);
  if(!follow)box.scrollTop=top;
  if(!gate.remaining){cloudSelected=false;tutorBubble('Limite diário atingido','Você pode continuar no modo local.')}
 }catch(error){
  if(request!==tutorRequest)return;
  waiting.remove();cloudSelected=false;
  if(error.message==='signin')return requestTutorLogin();
  if(['offline','restricted','budget'].includes(error.message))gate={state:error.message};
  if(error.message==='limit')gate.remaining=0;
  tutorBubble('Retorno ao modo local',(fallbacks[error.message]||'A consulta à OpenAI não foi concluída.')+' Não haverá reenvio automático.');
  const a=tutorReply(s);tutorBubble('Local · '+a.title,a.text,a.actions)
 }finally{
  clearTimeout(timer);
  if(request===tutorRequest){resetTutorRequest();if($('#tutor').open)$('#ttext').focus()}
 }
}
document.addEventListener('click',e=>{
 const id=e.target.closest('button')?.id;
 if(id==='tModeHelp'){
  const m=$('#tMore');m.hidden=!m.hidden;$('#tModeHelp').setAttribute('aria-expanded',String(!m.hidden))
 }
 if((id==='tLocal'||id==='tCloud')&&gate.state==='ready'&&!cloudPending){
  cloudSelected=id==='tCloud'&&gate.remaining>0;renderGate();$('#ttext').focus()
 }
});
