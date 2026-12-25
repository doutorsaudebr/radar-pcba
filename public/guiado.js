"use strict";

// Frequencies only describe the selected PCBA papers. The study items are separate.
function guidedPlan(){
 const frequency=weightMap(null);
 const subjects=new Map();
 for(const q of pool){
  if(!frequency[q.subject])continue;
  if(!subjects.has(q.subject))subjects.set(q.subject,{name:q.subject,items:frequency[q.subject],new:[],wrong:[],right:[]});
  subjects.get(q.subject)[statusQ(q)].push(q)
 }
 const ranked=[...subjects.values()].map(s=>{
  const attempted=s.wrong.length+s.right.length;
  // Start at half weight when no answer is known, then adjust with the error rate.
  return {...s,attempted,priority:s.items*(s.wrong.length+1)/(attempted+2)}
 }).sort((a,b)=>b.priority-a.priority||b.items-a.items||a.name.localeCompare(b.name,'pt-BR'));
 const top=ranked.slice(0,3);
 const retry=ranked.find(s=>s.wrong.length);
 if(retry&&!top.includes(retry))top[top.length-1]=retry;
 const retryIds=[],ids=[],parts=[];
 for(const [i,s] of top.entries()){
  const target=Math.floor(10/top.length)+Number(i<10%top.length);
  const part=[],topics=new Set();
  // Prefer an unseen topic before another variation of the same exercise.
  function take(list,limit){
   const later=[];
   for(const q of mixList(list)){
    if(part.length>=limit)break;
    if(topics.has(q.topic)){later.push(q);continue}
    topics.add(q.topic);part.push(q.id)
   }
   for(const q of later){if(part.length>=limit)break;part.push(q.id)}
  }
  take(s.wrong,Math.min(2,target));
  retryIds.push(...part);
  take(s.new,target);
  if(part.length<target)take(s.wrong.filter(q=>!part.includes(q.id)),target);
  if(part.length<target)take(s.right,target);
  for(const id of part)if(statusQ(getQuestion(id))==='wrong'&&!retryIds.includes(id))retryIds.push(id);
  ids.push(...part);
  parts.push({name:s.name,items:s.items,n:part.length,missed:s.wrong.length,attempted:s.attempted})
 }
 return {role,years:chosen.slice(),ids:mixList(ids),parts,retryIds}
}
let pendingGuided=null;
function guidedPreview(){
 if(activeExam())return navigate('sim');
 const plan=guidedPlan();
 if(!plan.ids.length){notify('Selecione outra edição para encontrar exercícios.');return}
 pendingGuided=plan;
 const count=plan.retryIds.length;
 const summary=count?`Inclui ${count===1?'uma questão que você errou':count+' questões que você errou'} neste navegador.`:'As disciplinas seguem a frequência nas provas e o seu desempenho neste navegador.';
 openDialog('Treino guiado · '+roles[role],`<div class="guided">
  <p class="guidedMeta">${plan.ids.length} questões · Sem limite de tempo</p>
  <p>${summary} A correção comentada aparece no final.</p>
  <div class="guidedLegend"><b>Disciplina</b><b>No treino</b></div>
  ${plan.parts.map(p=>`<div class="guidedRow"><div><strong>${esc(p.name)}</strong>
  <small>${p.items} ${p.items===1?'item na análise':'itens na análise'}${p.attempted?' · '+(p.attempted-p.missed)+' de '+p.attempted+' acertos no histórico':''}</small></div><b>${p.n}</b></div>`).join('')}
  <p class="guidedBasis">Provas da PCBA · ${plan.years.join(' · ')}<br>Exercícios do banco de treino nas disciplinas disponíveis.</p>
  <div class="buttons">${btn('Voltar','close')}${studyBtn('Começar treino','beginGuided','primary')}</div>
 </div>`)
}
function beginGuided(){
 const p=pendingGuided;pendingGuided=null;
 if(dialog.open)dialog.close();
 if(activeExam())return navigate('sim');
 if(!p||p.role!==role||p.years.join()!==chosen.join())return guidedPreview();
 beginRun(p.ids,'Treino guiado',0,{guided:true,retryIds:p.retryIds})
}
function guidedSummary(r){
 const retry=r.retryIds||[];
 const fixed=retry.filter(id=>r.picks[id]===getQuestion(id).correct).length;
 return `<div class="guidedReport"><b>Treino guiado · PCBA ${r.years.join(' · ')}</b>${retry.length?`<p>${retry.length===1?(fixed?'Você acertou a questão que tinha errado.':'A questão que você errou antes ainda merece revisão.'):'Você acertou '+fixed+' das '+retry.length+' questões que tinha errado.'}</p>`:''}</div>`
}
