"use strict";
// Answers stay on this device. The registration list is separate from scores.
const accountInfo = document.body.dataset;
const member = accountInfo.session==='member';
function signInLink(tutor=false){
 return `<a class="primary accountLogin" ${tutor?'id="tutorLogin" ':''}href="${esc(tutor?accountInfo.tutorLogin:accountInfo.signin)}" target="_top">Continuar com o Radar IA</a>`
}
function profileLink(){
 if(!member)return '';
 if(accountInfo.registration==='owner')return '<a class="profileLink" href="/cadastros" target="_top">Cadastros</a>';
 const label=accountInfo.registration==='pending'?'Concluir cadastro':'Meu cadastro';
 return `<button type="button" class="profileLink" data-enroll="open" aria-haspopup="dialog">${label}</button>`
}
function capaRadar(){
 const title=member?'Seu painel de estudos':'Cadastre-se grátis para usar o tutor';
 return `<div class="coverIntro"><section class="coverSignup" aria-label="Acesso grátis">
  <div><h2>${title}</h2><p>Acompanhe seu desempenho, questões e simulados ilimitados totalmente grátis</p>${profileLink()}</div>
  <div class="buttons"><button class="freeTutor" type="button" data-tutor="open" aria-haspopup="dialog">${icon('chat',20)}Tutor IA grátis</button>${member?`<button class="primary" data-nav="score">Meu desempenho</button><a class="signOut" target="_top" href="${esc(accountInfo.signout)}">Sair</a>`:signInLink()}</div>
 </section>
 <button type="button" class="mobileStudy" data-study="bank">
  <img src="estudo-celular.webp?v=2" alt="" width="112" height="112">
  <span>Resolva questões <strong>pelo celular</strong><span class="mobileAction">Começar agora</span></span>
 </button></div>`
}
function accountPanel(single){
 if(!member)return `<section class="coverSignup afterScore"><div><h2>Guarde seus resultados na sua conta</h2><p>Entre no Radar IA para salvar as notas dos simulados e comparar seu desempenho em outros dispositivos.</p></div>${signInLink()}</section>`;
 return `<section id="account-score" data-single="${single}" class="panel accountPanel" aria-label="Resultados da conta" aria-live="polite">Consultando resultados da conta…</section>`
}
function localScore(r){
 const {right,blank}=tally(r);
 return {ended:r.end,total:r.ids.length,hits:right,blanks:blank}
}
function accountHistory(scores,single){
 const local=single?[completed]:progress.history;
 const pending=local.filter(r=>r&&!scores.some(s=>s.ended===r.end)&&(scores.length<50||r.end>scores.at(-1).ended));
 const save=pending.length?`<button class="primary" data-account="save">${single?'Salvar este resultado':'Salvar resultados deste navegador ('+pending.length+')'}</button>`:'';
 const intro=single&&scores.some(s=>s.ended===completed.end)?'Resultado salvo na sua conta.':single&&!pending.length?'Este resultado é anterior aos 50 mais recentes da conta.':'Salve na sua conta a data, o cargo e os totais de cada simulado. As respostas ficam neste navegador.';
 let detail='';
 if(!single&&scores.length){
  const total=scores.reduce((n,s)=>n+s.total,0),hits=scores.reduce((n,s)=>n+s.hits,0);
  const recent=scores[0];
  detail=resultsLine([[scores.length,'Simulados salvos'],[pc(hits,total),'Acerto geral'],[pc(recent.hits,recent.total),'Último simulado']]);
  detail+=`<details class="accountDetails" ${scores.length<5?'open':''}><summary>Ver histórico por data</summary>
    ${scores.map(s=>`<div class="savedLine">
     <span>${new Date(s.ended).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}<small>${s.hits} de ${s.total} acertos · ${s.blanks} em branco</small></span>
     <span class="track"><i style="width:${s.hits*100/s.total}%"></i></span><b>${pc(s.hits,s.total)}</b>
    </div>`).join('')}</details>
    <button class="removeScores" data-account="remove">Apagar resultados de ${roles[role]} da conta</button>`
 }else if(!single&&!local.length){
  detail=`<p>Conclua um simulado e selecione “Salvar este resultado” para começar seu histórico.</p><button class="outline" data-nav="sim">Criar simulado</button>`
 }
 return `<div class="spread"><div>${sectionTitle('score','Minha conta · '+roles[role])}<p class="sub">${intro}</p></div>
  <div class="buttons">${save}${single?'<button class="outline" data-nav="score">Ver desempenho</button>':`${profileLink()}<a class="signOut" target="_top" href="${esc(accountInfo.signout)}">Sair da conta</a>`}</div></div>
  ${detail}${single?'':'<p class="sub">A conta guarda os 50 resultados mais recentes por cargo. Só você vê suas notas no painel.</p>'}`
}
async function loadAccountScore(method='GET'){
 const panel=$('#account-score');if(!panel||!member)return;
 const single=panel.dataset.single==='true';
 const request={method,credentials:'same-origin',cache:'no-store',headers:{'X-Radar-Client':'scores'},signal:AbortSignal.timeout(12000)};
 if(method==='POST'){
  request.headers['Content-Type']='application/json';
  request.body=JSON.stringify((single?[completed]:progress.history).map(localScore))
 }
 panel.textContent=method==='POST'?'Salvando resultados…':method==='DELETE'?'Apagando resultados da conta…':'Consultando resultados da conta…';
 try{
  const resp=await fetch('/api/desempenho?cargo='+role,request);
  if(!panel.isConnected)return;
  if(resp.status===401){panel.innerHTML=`<p>Entre novamente para ver seus resultados.</p>${signInLink()}`;return}
  if(!resp.ok)throw Error();
  const data=await resp.json();
  if(!panel.isConnected)return;
  panel.innerHTML=accountHistory(data.scores,single);
  if(method!=='GET')notify(method==='POST'?'Resultados salvos na conta.':'Resultados removidos da conta.')
 }catch{
  panel.innerHTML='<p>Não foi possível confirmar os resultados da conta. O histórico local continua disponível.</p><button class="outline" data-account="retry">Tentar de novo</button>'
 }
}
document.addEventListener('click',e=>{
 const action=e.target.closest('[data-account]')?.dataset.account;
 if(!action||!member)return;
 if(action==='retry')loadAccountScore();
 if(action==='save')loadAccountScore('POST');
 if(action==='remove')openDialog('Apagar resultados de '+roles[role]+'?',`<p>Isso apaga os resultados deste cargo na sua conta, em todos os dispositivos. O histórico local será preservado.</p><div class="buttons">${btn('Cancelar','close')}<button class="primary" data-account="confirm">Apagar da conta</button></div>`);
 if(action==='confirm'){dialog.close();loadAccountScore('DELETE')}
});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});

// A successful platform sign-in by itself does not add a name to the directory.
const enrollmentNotice='Ao confirmar, o Radar IA salva o identificador da sua conta, seu nome (se disponível), seu e-mail e a data de cadastro. Só o desenvolvedor pode consultar a lista para administrar os cadastros. Você pode remover seus dados em “Meu cadastro”.';
function enrollmentDialog(removing=false){
 const current=accountInfo.registration;
 if(current==='unavailable')return openDialog('Meu cadastro','<p>O cadastro está indisponível. Atualize a página e tente novamente.</p>');
 const actions=(text,action)=>'<p id="enrollStatus" role="status"></p><div class="buttons">'+
  '<button type="button" class="outline" data-action="close">'+(action==='create'?'Agora não':'Cancelar')+'</button>'+
  '<button type="button" class="primary" data-enroll="'+action+'">'+text+'</button></div>';
 if(current==='pending')return openDialog('Concluir cadastro no Radar IA',
  '<p>Você entrou com sua conta da OpenAI.</p><p>'+enrollmentNotice+'</p>'+actions('Confirmar cadastro','create'));
 if(current!=='active')return;
 if(removing)return openDialog('Remover meu cadastro?',
  '<p>Seu nome e e-mail sairão da lista do desenvolvedor. Os resultados salvos e a sua conta de acesso ficam como estão.</p>'+actions('Remover cadastro','delete'));
 openDialog('Meu cadastro','<p>Seu cadastro está confirmado. O desenvolvedor pode consultar seu nome, se disponível, seu e-mail e a data do cadastro.</p>'+
  '<p>Para atualizar seus dados, confirme novamente usando os dados atuais da sua conta da OpenAI.</p>'+
  '<p id="enrollStatus" role="status"></p><div class="buttons"><button type="button" class="removeScores" data-enroll="remove">Remover cadastro</button>'+
  '<button type="button" class="primary" data-enroll="update">Atualizar cadastro</button></div>')
}
document.addEventListener('click',async e=>{
 const control=e.target.closest('[data-enroll]');
 const action=control?.dataset.enroll;
 if(!action||!member)return;
 if(action==='open'||action==='remove')return enrollmentDialog(action==='remove');
 if(!['create','update','delete'].includes(action)||control.disabled)return;
 const status=$('#enrollStatus');
 if(!status)return;
 const removing=action==='delete';
 control.disabled=true;
 status.textContent=removing?'Removendo cadastro…':'Salvando cadastro…';
 try{
  const resp=await fetch('/api/cadastro',{method:removing?'DELETE':'POST',credentials:'same-origin',cache:'no-store',
    headers:{'X-Radar-Client':'cadastro'},signal:AbortSignal.timeout(12000)});
  if(!resp.ok||!(await resp.json()).ok)throw Error();
  accountInfo.registration=removing?'pending':'active';
  document.querySelectorAll('[data-enroll="open"]').forEach(b=>{b.textContent=removing?'Concluir cadastro':'Meu cadastro'});
  if(status.isConnected&&dialog.open)dialog.close();
  notify(removing?'Cadastro removido.':action==='update'?'Cadastro atualizado.':'Cadastro confirmado.')
 }catch{
  control.disabled=false;
  status.textContent='Não foi possível confirmar a alteração. Atualize a página e tente novamente.'
 }
});
