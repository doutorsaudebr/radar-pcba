"use strict";
function navigate(k){
 nationalView=false;
 if(k==='questions'){archiveMode=false;currentPractice=null;resetQuery()}
 if(k==='score')oldGrades=false;
 if(k==='compare')globalTable=false;
 if(k==='sim'){completed=null;reviewIndex=null}
 move(k)
}
function switchRole(code,top=true){
 if(!roles[code])return;
 if(nationalView)resetBrasil(code);
 role=code;storeLocal('role',code);loadRole();
 withVoid=true;chosen=years.slice();comparing='subject';compareTerm='';showAll=false;onlyCommon=false;archiveMode=false;oldGrades=false;resetQuery();render(top);tick()
}
function screen(a){
 if(nationalView&&view==='compare')return brazilPage();
 if(view==='past')return pastPage();
 if(view==='home')return role==='I'?home(a):aggregateHome(a);
 if(view==='compare')return role==='I'&&!globalTable?comparison(a):compareProfiles();
 if(view==='questions')return studyQuestions();
 if(view==='score')return grades();
 if(view==='sim')return completed?result(completed):activeExam()?player(progress.run):setup()
}
function goTraining(filters={}){
 if(dialog.open)dialog.close();
 listing=filters;position=1;currentPractice=null;archiveMode=false;move('questions')
}
function studyAction(d){
 const v=d.val,num=+v,r=activeExam(),a=d.study;
 switch(a){
  case 'brazil':return openBrasil();
  case 'uf':br.uf=v===br.uf?'':v;return render();
  case 'nationalCSV':return nationalCSV();
  case 'nationalSim':return nationalSim();
  case 'homeSim':delete config.brasil;return render();
  case 'brCell':return brDetails(v,num,d);
  case 'brAll':br.all=!br.all;return render();
  case 'brBasis':return openBrasil(v,d.cat,br.uf);
  case 'annual':case 'across':
   nationalView=false;
   globalTable=a==='across';comparing='subject';onlyCommon=false;compareTerm='';if(dialog.open)dialog.close();return move('compare');
  case 'unit':metric=v;return render();
  case 'subjectDetails':return subjectDetails(v);
  case 'crossCell':{
   const [label,set]=comparable().columns[+d.col];
   return openDialog(shortName(v),`<p>${label} · classificação do Qconcursos</p>${set.map(e=>`<div class="spread source"><b>${e.year} · ${e.counts[v]||0} de 100</b>${link(e.url,'Consultar prova')}</div>`).join('')}`)
  }
  case 'detailsI':return investigatorSources();
  case 'bank':case 'bankClear':return goTraining();
  case 'trainArea':return goTraining({subject:v});
  case 'missArea':return goTraining({subject:v,mode:'wrong'});
  case 'wrongList':return goTraining({mode:'wrong'});
  case 'favList':return goTraining({mode:'saved'});
  case 'archive':archiveMode=true;resetQuery();return move('questions');
  case 'nextPage':case 'prevPage':position+=a==='nextPage'?1:-1;listStore();return $('.qtools').scrollIntoView();
  case 'star':{
   if(progress.saved[num])delete progress.saved[num];else progress.saved[num]=true;
   persist();return render()
  }
  case 'random':case 'practice':{
   practiceList=filterStore().map(q=>q.id);
   if(a==='random')practiceList=mixList(practiceList);else {const i=practiceList.indexOf(num);practiceList=practiceList.slice(i).concat(practiceList.slice(0,i))}
   if(practiceList.length)startPractice(practiceList[0]);return
  }
  case 'markPractice':selectionPractice=num;return render();
  case 'confirmPractice':if(selectionPractice==null)return;
   progress.last[currentPractice]=selectionPractice;practiceDone=true;persist();render();$('.feedback')?.scrollIntoView({block:'nearest'});return;
  case 'nextPractice':{
   const next=practiceList[practiceList.indexOf(currentPractice)+1];
   if(next)return startPractice(next)
  }
  case 'backBank':currentPractice=null;return render(true);
  case 'grades':case 'oldGrades':oldGrades=a==='oldGrades';return render(true);
  case 'guided':return guidedPreview();
  case 'beginGuided':return beginGuided();
  case 'start':return start();
  case 'gotoSim':case 'newRun':return navigate('sim');
  case 'leave':return navigate('home');
  case 'pick':case 'unpick':case 'jump':case 'flag':{
   if(!r||completed)return;if(r.until&&r.until<=Date.now())return finish(true);
   const id=r.ids[r.i];
   if(a==='pick')r.picks[id]=num;
   if(a==='unpick')delete r.picks[id];
   if(a==='jump'&&r.ids[num])r.i=num;
   if(a==='flag'){if(r.flags[id])delete r.flags[id];else r.flags[id]=true}
   persist();return render(a==='jump')
  }
  case 'finish':{
   if(!r)return;
   const blank=r.ids.length-Object.keys(r.picks).length,marked=Object.keys(r.flags).length;
   return openDialog(r.guided?'Finalizar treino?':'Finalizar simulado?',`<p>Você respondeu ${r.ids.length-blank} de ${r.ids.length} questões. ${marked?'Há '+marked+' para revisar. ':''}${blank?'Questões em branco ficam sem pontuação.':''}</p><div class="buttons">${btn('Continuar prova','close')}${studyBtn('Finalizar e corrigir','grade','primary')}</div>`)
  }
  case 'grade':return finish();
  case 'reviewNumber':case 'reviewNext':case 'reviewMiss':
   if(a==='reviewNumber')reviewFilter='all';
   if(a==='reviewMiss')reviewFilter='wrong';
   reviewIndex=a==='reviewMiss'?completed.ids.findIndex(id=>completed.picks[id]!==getQuestion(id).correct):num;
   return render(true);
  case 'showResult':reviewIndex=null;return render(true);
  case 'history':completed=progress.history[num];reviewIndex=null;return move('sim')
 }
}
document.addEventListener('input',e=>{
 if(e.target.id==='keyword'){listing.keyword=e.target.value;position=1;listStore()}
});
document.addEventListener('change',e=>{
 const el=e.target,k=el.dataset.search,c=el.dataset.config;
 if(k){listing[k]=el.value;if(k==='subject')delete listing.topic;position=1;render()}
 if(el.id==='pageNumber'){position=Math.floor(+el.value)||1;listStore();$('.qtools').scrollIntoView()}
 if(c){
  if(c==='area')config.topic='';
  if(c==='n'){if(config.minutes===config.n*2.4)config.minutes=+el.value*2.4;config.n=+el.value}
  else if(c==='minutes')config.minutes=+el.value;
  else config[c]=el.value;
  render()
 }
});
function tick(){
 const r=activeExam();if(!r)return;
 if(r.until&&r.until<=Date.now())return finish(true);
 const t=$('#timer');if(t)t.textContent=clockText(r)
}
loadRole();
render();
tick();
setInterval(tick,1000);
document.addEventListener('visibilitychange',tick);

