"use strict";
const bank=[], seenPrompts=new Set();
function register(subject,topic,text,opts,correct,explanation,roles,source){
 const body=text.trim().replace(/\s+/g,' ');
 if(seenPrompts.has(body))return;
 seenPrompts.add(body);
 const id=bank.length+1;
 let seed=(id*177017+43)>>>0;
 const perm=[0,1,2,3,4];
 for(let i=4;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=Math.floor(seed/4294967296*(i+1));[perm[i],perm[j]]=[perm[j],perm[i]]}
 bank.push({id,subject,topic,text,opts:perm.map(x=>opts[x]),correct:perm.indexOf(correct),explanation,roles,source});
}
for(const build of [leis,lingua,numeros,extras])build(register);
seenPrompts.clear();
const getQuestion=id=>bank[id-1];
const labelQ=id=>'T'+String(id).padStart(5,'0');
const letter=x=>x==null?'–':'ABCDE'[x];
let pool=[],areas=[],progress,listing={},position=1,currentPractice=null,practiceList=[],selectionPractice=null,practiceDone=false;
let config={n:20,minutes:48,area:'',mode:'mixed'},completed=null,reviewIndex=null,reviewFilter='all';
let exerciseOrder=[];
function activeExam(){return progress?.run}
function loadRole(){
 pool=bank.filter(q=>q.roles.includes(role));
 areas=unique(pool.map(q=>q.subject)).sort((a,b)=>a.localeCompare(b,'pt-BR'));
 exerciseOrder=pool.slice().sort((a,b)=>((a.id*7919)%17989)-((b.id*7919)%17989));
 progress=readLocal('progresso-v1-'+role,{last:{},saved:{},history:[],run:null});
 if(progress.run)progress.run.years=progress.run.years||years.slice();
 listing={};position=1;currentPractice=null;completed=null;reviewIndex=null;
 config={n:20,minutes:48,area:'',mode:'mixed'}
}
function persist(){storeLocal('progresso-v1-'+role,progress)}
function mixList(a){
 const b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b
}
function statusQ(q){return progress.last[q.id]==null?'new':progress.last[q.id]===q.correct?'right':'wrong'}
const statusText={new:'Sem resposta',right:'Acerto',wrong:'Erro'};
function studyTab(){
 return `<div class="seg big tabs">${switchBtn('Treino','bank',!archiveMode)}${switchBtn('Provas anteriores','archive',archiveMode)}</div>`
}
function studyQuestions(){
 if(archiveMode)return studyTab()+(role==='I'?oldQuestions():head('Provas anteriores','Consulte os cadernos de '+roles[role]+' e a análise por disciplina de cada edição.')+yearsBar(true)+books(selection(role))+profileNote());
 if(currentPractice!=null)return practice();
 const opt=(k,label,list)=>`<select data-search="${k}" aria-label="${label}">${options([['',label],...list],listing[k]||'')}</select>`;
 const topics=unique(pool.filter(q=>!listing.subject||q.subject===listing.subject).map(q=>q.topic)).sort((a,b)=>a.localeCompare(b,'pt-BR'));
 return studyTab()+head('Banco de questões',roles[role]+' · '+fmt(pool.length)+' exercícios de treino com gabarito comentado.')+`<section class="panel">
 <div class="filters">${searchbox('keyword',listing.keyword||'','Buscar por palavra ou T00001')}${opt('subject','Todas as disciplinas',areas.map(v=>[v,v]))}${opt('topic','Todos os temas',topics.map(v=>[v,v]))}${opt('mode','Todos os itens',[['new','Sem resposta'],['saved','Favoritas'],['wrong','Meus erros'],['right','Meus acertos']])}</div>
 <div class="spread qtools"><b id="numFound"></b><div>${studyBtn('Limpar filtros','bankClear','textbtn')}${studyBtn('Treinar agora','random','primary')}</div></div>
 <div id="store"></div></section>${note('Exercícios gerados com variações de situações, valores e afirmações. Para abrir os cadernos originais, selecione Provas anteriores.')}`
}
function filterStore(){
 const str=norm(listing.keyword||'');
 return exerciseOrder.filter(q=>{
  if(listing.subject&&q.subject!==listing.subject||listing.topic&&q.topic!==listing.topic)return false;
  if(listing.mode&&(listing.mode==='saved'?!progress.saved[q.id]:listing.mode!==statusQ(q)))return false;
  if(!str)return true;
  if(/^t\d+$/.test(str))return q.id===Number(str.slice(1));
  if(!q.search)q.search=norm([q.subject,q.topic,q.text,q.source].join(' '));
  return q.search.includes(str);
 })
}
function star(id){
 return studyBtn(icon('star',19),'star','iconbtn bookmark',id,`aria-label="${progress.saved[id]?'Remover dos favoritos':'Adicionar aos favoritos'}" aria-pressed="${!!progress.saved[id]}"`)
}
function listStore(){
 const a=filterStore(),pages=Math.max(1,Math.ceil(a.length/12));
 position=Math.min(Math.max(1,position),pages);
 $('#numFound').textContent=fmt(a.length)+(a.length===1?' questão':' questões');
 $('[data-study=random]').disabled=!a.length;
 $('#store').innerHTML=!a.length?empty('Nenhum item com estes filtros. Experimente outra disciplina ou limpe os filtros.'):`<div class="banklist">${a.slice((position-1)*12,position*12).map(q=>`<div class="brow">
 <div class="qid"><b>${labelQ(q.id)}</b><small class="${statusQ(q)}">${statusText[statusQ(q)]}</small></div>
 ${studyBtn(`<b>${esc(q.subject)} · ${esc(q.topic)}</b><span>${esc(q.text)}</span>`,'practice','snippet',q.id)}
 <div class="buttons">${star(q.id)}${studyBtn(statusQ(q)==='new'?'Responder':'Refazer','practice','outline',q.id)}</div></div>`).join('')}</div>
 <div class="pager">${studyBtn('Anterior','prevPage','outline','',position===1?'disabled':'')}<label><input type="number" value="${position}" id="pageNumber" aria-label="Página" min="1" max="${pages}"> de ${pages}</label>${studyBtn('Próxima','nextPage','outline','',position===pages?'disabled':'')}</div>`;
}
function startPractice(id){
 currentPractice=id;selectionPractice=null;practiceDone=false;archiveMode=false;
 move('questions')
}
function explanation(q,val){
 const right=val===q.correct;
 return `<div class="feedback" role="status"><strong class="outcome ${right?'right':val==null?'':'wrong'}">${right?'Você acertou':val==null?'Não respondida':'Você errou'} · Gabarito ${letter(q.correct)}</strong><p>${esc(q.explanation)}</p>${q.source?`<small>${esc(q.source)}</small>`:''}<button class="textbtn coach" data-tutor="explain" data-question="${q.id}">Revisar com o tutor</button></div>`;
}
function exercise(q,val,reveal,action){
 return `<div class="spread exhead"><div><b>${esc(q.subject)}</b><small>${esc(q.topic)} · ${labelQ(q.id)}</small></div>${star(q.id)}</div>
 <p class="statement">${esc(q.text)}</p>
 <div class="alternatives">${q.opts.map((opt,j)=>`<button data-study="${action}" data-val="${j}" class="option ${reveal?(q.correct===j?'right':val===j?'wrong':''):''}" aria-pressed="${val===j}" ${reveal?'disabled':''}><b>${letter(j)}</b><span>${esc(opt)}</span>${reveal&&q.correct===j?icon('check',21):''}</button>`).join('')}</div>
 ${reveal?explanation(q,val):''}`
}
function practice(){
 const q=getQuestion(currentPractice),i=practiceList.indexOf(q.id);
 return `<div class="toolbar">${studyBtn('Voltar ao banco','backBank')}<b>${roles[role]} · Treino individual</b></div><article class="panel exercise">
 ${exercise(q,selectionPractice,practiceDone,'markPractice')}
 <div class="spread exfoot">${studyBtn('Pular questão','nextPractice','textbtn','',practiceDone||practiceList.length===1?'hidden':'')}${practiceDone?studyBtn(i===practiceList.length-1?'Concluir treino':'Próxima questão','nextPractice','primary'):studyBtn('Conferir resposta','confirmPractice','primary','',selectionPractice==null?'disabled':'')}</div>
 </article>`
}
const modeNames={mixed:'Por incidência',new:'Não respondidas',wrong:'Meus erros',saved:'Favoritas'};
function candidates(){return pool.filter(q=>(!config.area||q.subject===config.area)&&(!config.topic||q.topic===config.topic)&&(config.mode==='mixed'||(config.mode==='saved'?progress.saved[q.id]:statusQ(q)===config.mode)))}
function weightMap(national=config.brasil){
 const weights=Object.fromEntries(areas.map(s=>[s,0]));
 if(national){
   for(const e of national.exams)for(const [subject,num] of Object.entries(e.counts)){
    const train=careerSub(subject);
    if(train in weights)weights[train]+=100*num/e.total
   }
 }else if(role==='I'){
   for(const item of rows()){
    const area=careerSub(disciplines[item.subject]);
    if(area in weights)weights[area]++
   }
 }else for(const [s,n] of groupsFor(selection(role))){
   const area=careerSub(s);
   if(area in weights)weights[area]+=n
 }
 return weights
}
function selectExam(set,n){
 const byArea={};
 for(const q of mixList(set)){
   const byTopic=byArea[q.subject]??=new Map();
   if(!byTopic.has(q.topic))byTopic.set(q.topic,[]);
   byTopic.get(q.topic).push(q)
 }
 // Alterna temas por disciplina antes de usar outras variantes do mesmo conjunto.
 const buckets=Object.entries(byArea).map(([s,t])=>{
   const themes=mixList([...t.values()]),order=[];
   while(themes.length){for(let i=themes.length-1;i>=0;i--){order.push(themes[i].pop());if(!themes[i].length)themes.splice(i,1)}}
   return {s,order,used:0};
 });
 const weights=weightMap(),ids=[];
 while(ids.length<n){
   const avail=buckets.filter(b=>b.used<b.order.length);if(!avail.length)break;
   const rank=b=>config.mode==='mixed'?(weights[b.s]||.5)/(b.used+.5):1/(b.used+.5);
   const chosen=mixList(avail).sort((a,b)=>rank(b)-rank(a))[0];
   ids.push(chosen.order[chosen.used++].id)
 }
 return mixList(ids)
}
const selectConfig=(key,label,opts,c)=>`<label>${label}<select data-config="${key}">${options(opts,String(c))}</select></label>`;
function setup(){
 const total=candidates().length,amount=Math.min(total,config.n);
 return head('Simulados','Monte uma prova de '+roles[role]+' e confira o resultado ao finalizar.')+`<div class="columns">
 <section class="panel">${sectionTitle('sim','Configurar simulado')}
 <div class="formgrid">
 ${selectConfig('mode','Seleção de questões',Object.entries(modeNames),config.mode)}
 ${selectConfig('area','Disciplina',[['','Todas as disciplinas'],...areas.map(s=>[s,s])],config.area)}
 ${selectConfig('n','Quantidade',[5,10,20,30,50,100].map(n=>[String(n),n+' questões']),config.n)}
 ${selectConfig('minutes','Tempo disponível',unique([0,12,15,24,30,45,48,60,72,90,120,180,240]).map(m=>[String(m),m?m+' minutos':'Sem limite']),config.minutes)}
 ${config.area?selectConfig('topic','Tema',[['','Todos os temas'],...unique(pool.filter(q=>q.subject===config.area).map(q=>q.topic)).sort((a,b)=>a.localeCompare(b,'pt-BR')).map(s=>[s,s])],config.topic||''):''}
 </div>
 ${config.mode==='mixed'&&!config.area?config.brasil?nationalReference():`<h3>Provas de referência</h3><div class="chips years">${[['all','Todas'],...years.map(y=>[y,yearTag(y)])].map(([y,t])=>`<button class="chip" data-year="${y}" aria-pressed="${y==='all'?chosen.length===years.length:chosen.length!==years.length&&chosen.includes(y)}">${t.replace(' · ','<span class="yearDot"> · </span><span class="yearBreak"></span>')}</button>`).join('')}</div><p class="sub">A seleção considera a frequência histórica das disciplinas disponíveis. O conteúdo é de treino, com cinco alternativas por questão.</p>`:''}
 <div class="spread exfoot"><div><b>${fmt(total)} ${total===1?'questão disponível':'questões disponíveis'}</b>${amount<config.n?`<small>${amount?'O simulado usará todos os itens disponíveis.':'Altere a seleção ou pratique no banco de questões.'}</small>`:''}</div>${studyBtn('Iniciar simulado','start','primary','',!total?'disabled':'')}</div></section>
 <div class="stack"><article class="panel">${sectionTitle('clock','Resumo da prova')}<div class="summary">${[['Cargo',roles[role]],['Questões',amount],['Tempo',config.minutes?config.minutes+' min':'Livre'],['Correção','Ao finalizar']].map(([k,v])=>`<div class="spread"><span>${k}</span><b>${v}</b></div>`).join('')}</div>${note(remember?'Suas respostas ficam salvas neste navegador. O relógio continua se você sair.':'O armazenamento está indisponível. Mantenha esta página aberta.')}</article>
 ${progress.history.length?historyCard(3):''}</div></div>`;
}
function start(){
 if(activeExam())return;
 const set=candidates();if(!set.length)return;
 const ids=selectExam(set,Math.min(set.length,config.n));
 const title=config.topic||config.area||(config.mode==='mixed'&&config.brasil?config.brasil.title:modeNames[config.mode]);
 beginRun(ids,title,config.minutes)
}
function beginRun(ids,title,minutes,meta={}){
 if(activeExam()||!ids.length)return;
 const now=Date.now();
 progress.run={...meta,ids,picks:{},flags:{},i:0,began:now,until:minutes?now+minutes*60000:0,years:chosen.slice(),title};
 completed=null;reviewIndex=null;nationalView=false;persist();move('sim')
}
function clockText(r){
 const t=Math.max(0,Math.floor((r.until?r.until-Date.now():Date.now()-r.began)/1000));
 return [Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(x=>String(x).padStart(2,'0')).join(':')
}
function questionMap(r,done=false){
 return `<div class="qmap">${r.ids.map((id,i)=>studyBtn(i+1,done?'reviewNumber':'jump','mapkey '+(done?(r.picks[id]==null?'blank':r.picks[id]===getQuestion(id).correct?'right':'wrong'):(r.picks[id]!=null?'answered':'')+(r.flags[id]?' flagged':'')),i,`aria-label="Questão ${i+1}${r.flags[id]?', marcada':''}" aria-pressed="${i===(done?reviewIndex:r.i)}"`)).join('')}</div>`;
}
function player(r){
 const id=r.ids[r.i],n=Object.keys(r.picks).length,l=r.ids.length;
 return `<div class="toolbar session"><div><small>${roles[role]} · ${r.guided?'Treino guiado':'Simulado'}</small><h2>Questão ${r.i+1} de ${l}</h2></div><div class="timer">${icon('clock')}<small>${r.until?'Restante':'Decorrido'}</small><b id="timer">${clockText(r)}</b></div></div>
 <div class="columns playing"><article class="panel exercise">${exercise(getQuestion(id),r.picks[id],false,'pick')}
 <div class="spread mid">${studyBtn(icon('pin',17)+(r.flags[id]?' Desmarcar':' Marcar para revisar'),'flag',r.flags[id]?'outline marked':'outline')}${studyBtn('Limpar resposta','unpick','textbtn','',r.picks[id]==null?'disabled':'')}</div>
 <div class="spread exfoot">${studyBtn('Anterior','jump','outline',r.i-1,!r.i?'disabled':'')}${r.i===l-1?studyBtn(r.guided?'Finalizar treino':'Finalizar simulado','finish','primary'):studyBtn('Próxima','jump','primary',r.i+1)}</div></article>
 <aside class="panel">${sectionTitle('questions','Cartão de respostas')}<p class="sub">${n} de ${l} respondidas · ${Object.keys(r.flags).length} para revisar</p>
 <div class="runbar"><div style="width:${100*n/l}%"></div></div>${questionMap(r)}<div class="keydots"><span class="right">Respondida</span><span class="marked">Revisar</span></div>
 <div class="endBtns">${studyBtn(r.guided?'Finalizar treino':'Finalizar simulado','finish','primary')}${studyBtn('Sair e retomar depois','leave','textbtn')}</div>${note(r.until?'O tempo continua correndo se você sair.':'Para retomar, abra Simulados neste navegador.')}</aside></div>`
}
function finish(expired=false){
 const r=progress.run;if(!r)return;
 r.end=expired?r.until:Date.now();r.expired=expired;
 for(const id of r.ids)if(r.picks[id]!=null)progress.last[id]=r.picks[id];
 progress.run=null;progress.history.unshift(r);progress.history=progress.history.slice(0,50);persist();
 if(view==='sim'){completed=r;reviewIndex=null;if(dialog.open)dialog.close();render(true)}else{render();notify('Seu simulado terminou. Veja o resultado em Desempenho.')}
}
function tally(r){
 const right=r.ids.filter(id=>r.picks[id]===getQuestion(id).correct).length,blank=r.ids.length-Object.keys(r.picks).length;
 return {right,blank,wrong:r.ids.length-right-blank}
}
function resultsLine(parts){
 return `<div class="stats results">${parts.map(([v,k])=>`<div><strong>${v}</strong><span>${k}</span></div>`).join('')}</div>`
}
function result(r){
 const c=tally(r),l=r.ids.length;
 if(reviewIndex!=null){
  const q=getQuestion(r.ids[reviewIndex]),vals=r.ids.map((id,i)=>({id,i})).filter(x=>reviewFilter==='all'||r.picks[x.id]!==getQuestion(x.id).correct);
  const k=vals.findIndex(x=>x.i===reviewIndex);
  return `<div class="toolbar">${studyBtn('Voltar ao resultado','showResult')}<b>Revisão · Questão ${reviewIndex+1} de ${l}</b></div>
  <section class="panel exercise">${exercise(q,r.picks[q.id],true,'noop')}
  <div class="spread exfoot">${studyBtn('Anterior','reviewNext','outline',vals[k-1]?.i??0,k===0?'disabled':'')}${vals[k+1]?studyBtn('Próxima','reviewNext','primary',vals[k+1].i):studyBtn('Concluir revisão','showResult','primary')}</div></section>`
 }
 return head(r.guided?'Resultado do treino guiado':'Resultado do simulado',roles[role]+' · '+(r.guided?'':esc(r.title)+' · ')+new Date(r.began).toLocaleDateString('pt-BR'))+`<section class="panel"><div class="spread">${sectionTitle('score',r.expired?'Tempo esgotado':r.guided?'Treino concluído':'Simulado concluído')}<div class="buttons">${studyBtn('Revisar prova','reviewNumber','outline',0)}${r.guided&&!activeExam()?studyBtn('Próximo treino','guided','primary','','aria-haspopup="dialog"'):studyBtn(activeExam()?'Retomar simulado':'Novo simulado','newRun','primary')}</div></div>
 ${resultsLine([[pc(c.right,l),'Aproveitamento'],[c.right,'Acertos'],[c.wrong,'Erros'],[c.blank,'Em branco']])}
 <p class="sub">${c.right} de ${l} questões · ${Math.floor((r.end-r.began)/60000)} min ${Math.floor((r.end-r.began)/1000)%60} s · Pontuação simples, sem pesos ou descontos.</p>${r.guided?guidedSummary(r):''}</section>
 ${accountPanel(true)}
 <div class="columns resultsgrid"><article class="panel">${sectionTitle('sim','Gabarito comentado')}<p class="sub">Selecione um número para conferir a explicação.</p>${questionMap(r,true)}
 <div class="keydots"><span class="right">Acerto</span><span class="wrong">Erro</span><span class="void">Em branco</span></div>
 ${c.right!==l?studyBtn('Revisar erros e questões em branco','reviewMiss','more'):''}</article>
 <article class="panel">${sectionTitle('compare','Acertos por disciplina')}${scoreSubjects(r.ids.map(getQuestion),r.picks)}</article></div>`;
}
function scoreSubjects(qs,responses){
 const areas=unique(qs.map(q=>q.subject)).map(s=>{
  const group=qs.filter(q=>q.subject===s),correct=group.filter(q=>q.correct===responses[q.id]).length;
  return {s,correct,n:group.length}
 }).sort((a,b)=>a.correct/a.n-b.correct/b.n||b.n-a.n);
 return areas.map(({s,correct,n})=>studyBtn(`<div>${esc(s)}<small>${correct} de ${n} · Treinar disciplina</small></div><b>${pc(correct,n)}</b>`,'trainArea','topic',s)).join('')
}
function historyCard(n=50){
 return `<section class="panel">${sectionTitle('clock','Últimos simulados')}${progress.history.slice(0,n).map((r,i)=>studyBtn(`<div>${esc(r.title)}<small>${new Date(r.end).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})} · ${r.ids.length} questões</small></div><b>${pc(tally(r).right,r.ids.length)}</b>`,'history','topic',i)).join('')||'<p>Seu primeiro resultado aparecerá aqui quando você terminar um simulado.</p>'}${studyBtn(activeExam()?'Retomar simulado':'Criar simulado','gotoSim','more')}</section>`;
}
function recommendation(done){
 const areasMissed=unique(done.filter(q=>statusQ(q)==='wrong').map(q=>q.subject));
 if(!areasMissed.length)return '';
 const frequency=weightMap(null);
 const order=areasMissed.map(s=>{
  const entries=done.filter(q=>q.subject===s),errors=entries.filter(q=>statusQ(q)==='wrong').length;
  const weight=frequency[s]||0;
  return {s,errors,weight,count:entries.length,value:(errors+1)/(entries.length+2)*(weight+1)}
 }).sort((a,b)=>b.value-a.value);
 const {s,errors,count,weight}=order[0];
 return '<div class="recommend"><h3>Próxima revisão · '+esc(s)+'</h3><p>Você errou '+errors+' de '+count+' '+(count===1?'questão':'questões')+' nesta disciplina. '+(weight?'Há '+weight+' '+(weight===1?'item relacionado':'itens relacionados')+' nas provas selecionadas. ':'')+'A sugestão combina seus erros com a frequência histórica.</p>'+studyBtn('Revisar esta disciplina','missArea','outline',s)+'</div>'
}
function grades(){
 const tabs=role==='I'?`<div class="seg big tabs">${switchBtn('Treinos e simulados','grades',!oldGrades)}${switchBtn('Cadernos originais','oldGrades',oldGrades)}</div>`:'';
 if(oldGrades&&role==='I')return tabs+oldScore();
 const done=pool.filter(q=>progress.last[q.id]!=null),right=done.filter(q=>statusQ(q)==='right').length;
 return tabs+head('Meu desempenho',roles[role]+' · Última resposta de cada questão de treino ou simulado concluído.')+accountPanel(false)+`<article class="panel">
 <div class="spread">${sectionTitle('score','Resumo do treino')}<div class="buttons">${activeExam()?'':studyBtn('Treino guiado','guided','outline','','aria-haspopup="dialog"')}${studyBtn('Favoritas','favList')}${studyBtn('Revisar erros','wrongList','primary','',done.length===right?'disabled':'')}</div></div>
 ${resultsLine([[fmt(done.length),'Respondidas'],[fmt(right),'Acertos'],[fmt(done.length-right),'Erros'],[pc(right,done.length),'Aproveitamento']])}
 ${note(remember?'Histórico local neste navegador. Os últimos 50 simulados ficam disponíveis para revisão por cargo.':'Seus dados ficarão disponíveis somente durante esta sessão.')}</article>
 ${recommendation(done)}<div class="columns resultsgrid"><section class="panel">${sectionTitle('compare','Revisão por disciplina')}${done.length?'<p class="sub">Da menor para a maior taxa de acerto. Selecione uma disciplina para praticar.</p>'+scoreSubjects(done,progress.last):'<p>Responda uma questão para identificar os temas que precisam de revisão.</p>'+studyBtn('Abrir banco de questões','bank','primary')}</section>${historyCard()}</div>`
}

