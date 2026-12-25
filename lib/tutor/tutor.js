"use strict";
let conversationRole='',tutorItem=0;
function tutorBubble(title,text,actions=[],mine=false){
 const box=$('#tmessages'),el=document.createElement('div');el.className='t-bubble'+(mine?' me':'');
 if(title){const b=document.createElement('strong');b.textContent=title;el.append(b)}
 el.append(document.createTextNode(text));
 if(actions.length){
  const links=document.createElement('div');links.className='t-links';
  for(const [t,fn] of actions){
   if(typeof fn==='string'&&fn.startsWith('https://www.ba.gov.br/policiacivil/')){
    const link=document.createElement('a');link.textContent=t;link.href=fn;
    link.target='_blank';link.rel='noopener noreferrer';links.append(link);continue
   }
   const b=document.createElement('button');b.type='button';b.textContent=t;
   b.addEventListener('click',()=>{$('#tutor').close();fn()});links.append(b)
  }
  el.append(links)
 }
 box.append(el);box.scrollTop=box.scrollHeight;
 if(el.offsetHeight>box.clientHeight)box.scrollTop=el.offsetTop-box.offsetTop-6
}
function tutorOpen(fresh=false){
 const popup=$('#tutor');
 if(!popup.open){
  cloudSelected=gate.state==='ready'&&gate.remaining>0;$('#tMore').hidden=true;$('#tModeHelp').setAttribute('aria-expanded','false');
  renderGate();popup.showModal()
 }
 $('#t-role').textContent=roles[role]+' · '+examYears(selection(role));
 if(fresh||conversationRole!==role){
  resetTutorRequest();conversationRole=role;tutorItem=0;$('#tmessages').innerHTML='';$('#ttext').value='';
  tutorBubble('Vamos estudar para '+roles[role]+'?', 'Posso mostrar o que mais cai, explicar uma questão ou montar um treino com base nos seus erros.\n\nExperimente perguntar “O que a AOCP cobra em outros estados?” ou “Quero 10 questões de inquérito policial”.',[[activeExam()?'Retomar atividade':'Treino guiado',guidedPreview],['Acervo histórico',()=>navigate('past')]])
 }
 $('#ttext').focus()
}
function tutorMatch(s,items=pool){
 const topics=unique(items.map(q=>q.topic)).sort((a,b)=>b.length-a.length);
 let topic=topics.find(t=>s.includes(norm(t)));
 if(!topic){
  const hints=[['crase','Crase e emprego de há'],['inquerito','Inquérito policial'],['flagrante','Prisão em flagrante'],['tipicidade','Teoria do crime'],['culpabilidade','Teoria do crime'],['custodia','Cadeia de custódia'],['drogas','Lei de Drogas'],['maria da penha','Lei Maria da Penha'],['concordancia','Concordância verbal'],['orgânica','Lei Orgânica da PCBA'],['porcentagem','Porcentagem'],['excel','Excel • Fórmulas']];
  topic=hints.find(([k,t])=>s.includes(norm(k))&&topics.includes(t))?.[1]
 }
 const aliases=[['processo penal','Direito Processual Penal'],['processual penal','Direito Processual Penal'],['cpp','Direito Processual Penal'],['penal','Direito Penal'],['constitucional','Direito Constitucional'],['administrativo','Direito Administrativo'],['portugues','Língua Portuguesa'],['logica','Raciocínio Lógico'],['logico','Raciocínio Lógico'],['legislacao estadual','Legislação Geral']];
 const subject=topic?items.find(q=>q.topic===topic).subject:unique(items.map(q=>q.subject)).sort((a,b)=>b.length-a.length).find(t=>s.includes(norm(t)))||aliases.find(([k])=>s.includes(k))?.[1];
 return {subject:subject||'',topic:topic||''}
}
const tutorAnswer=(title,text,actions=[])=>({title,text,actions});
function tutorExplain(id){
 const q=getQuestion(id);
 if(!q||!q.roles.includes(role))return tutorAnswer('Qual questão?','Digite o código que aparece no banco de '+roles[role]+', como T00001, ou use “Revisar com o tutor” após conferir sua resposta.',[['Abrir questões',()=>goTraining()]]);
 if(activeExam()?.ids.includes(id))return tutorAnswer('Simulado em andamento','Você poderá ver a explicação desta questão depois da correção.',[['Retomar simulado',()=>navigate('sim')]]);
 tutorItem=q.id;
 const prev=progress.last[id];
 const comment=prev==null?'':prev===q.correct?'Você acertou na última tentativa.\n':'Você marcou '+letter(prev)+'. Releia a justificativa antes de tentar de novo.\n';
 return tutorAnswer(labelQ(id)+' · '+q.topic,comment+'Gabarito '+letter(q.correct)+' · '+q.opts[q.correct]+'\n\n'+q.explanation+(q.source?'\n\nReferência · '+q.source:''),[['Ver enunciado',()=>goTraining({keyword:labelQ(id)})],['Treinar este tema',()=>goTraining({subject:q.subject,topic:q.topic})]])
}
// Public service information is separate from the exam data. Checked 25/12/2026.
// The PCBA service page and its procurement documents list different locations.
const stationDirectory='https://www.ba.gov.br/policiacivil/75/depom-capital-e-rms';
const station28='https://www.ba.gov.br/policiacivil/117/28a-delegacia-nordeste-de-amaralina';
function stationReply(raw){
 const s=norm(raw).replace(/[ªº°]/g,'a').replace(/[^\w\s]/g,' ').replace(/\s+/g,' ').trim();
 if(/\b(?:prova|provas|questao|questoes|simulado|gabarito|concurso|estudar|estudo|treino|edital|artigo|competencia|t\s*\d+)\b/.test(s))return null;
 const number28=/\b28\s*a?\s*(?:dt|dp|delegacia)\b|\bdelegacia (?:territorial )?(?:numero )?28a?\b/.test(s);
 const northeast=/\bnordeste de amaralina\b/.test(s);
 const station=number28||/\b(?:delegacia|dt|dp)\b/.test(s);
 const asksWhere=/\b(?:onde|aonde|fica|qual a delegacia|endereco|localizacao|localizar|como chegar|telefone|contato|horario|funciona|plantao|atendimento)\b/.test(s);
 const shortName=/\b(?:delegacia|dt|dp)(?: territorial)? (?:do |no |de |da )?nordeste(?: (?:de amaralina|em salvador|salvador|bahia|ba|fica onde|por favor))*$/.test(s);
 if(!station||(!asksWhere&&!shortName&&!number28&&!northeast))return null;
 const regional=/\b(?:regiao nordeste|nordeste do brasil|nordeste brasileiro)\b/.test(s);
 const otherUnit=/\b(?:especializada|da mulher|federal|virtual|deam|de homicidios|de furtos)\b/.test(s);
 const otherCity=number28&&!northeast&&/\b(?:dt|dp|delegacia)(?: territorial)? (?:de|em|do|da) (?!salvador\b|nordeste\b|policia\b)/.test(s);
 if((number28||northeast||shortName)&&!regional&&!otherUnit&&!otherCity){
  const explicit=northeast||/\bsalvador\b/.test(s);
  const intro=explicit?'':'Se você se refere ao Nordeste de Amaralina, em Salvador, esta é a unidade indicada pela PCBA.\n\n';
  return tutorAnswer('28ª DT · Nordeste de Amaralina',intro+
   'A página de atendimento da Polícia Civil da Bahia informa Rua São Pedro, 110, Santa Cruz, Salvador, na antiga Corregedoria. Atendimento 24 horas.\n\n'+
   'Outro documento da PCBA cita um endereço diferente. Antes de sair, confirme pelo (71) 3116-3108 ou (71) 3116-3113.',
   [['Ver unidade na PCBA',station28],['Outras unidades da capital e região',stationDirectory]]);
 }
 if(regional||/\bnordeste\b/.test(s)||/^(?:onde|aonde) (?:e|fica|esta) (?:a |uma )?delegacia$/.test(s)){
  return tutorAnswer('Qual delegacia?','Qual é o bairro e a cidade? Se for em Salvador, por exemplo, pergunte “Onde fica a delegacia do Nordeste de Amaralina, em Salvador?”.',
   [['Delegacias de Salvador e região',stationDirectory]]);
 }
 if(!otherUnit&&/\b(?:salvador|lauro de freitas|camacari|simoes filho|rms)\b/.test(s)){
  return tutorAnswer('Delegacias da capital e região','Na lista da Polícia Civil da Bahia, escolha a unidade para consultar endereço, horários e telefones.',
   [['Consultar unidades da PCBA',stationDirectory]]);
 }
 return null
}
function tutorPaperSummary(exams){
 const {n,valid,awaiting}=examTotals(exams);
 const lines=[];
 if(n)lines.push('Das '+n+' questões com gabarito definitivo, '+valid+' ficaram válidas e '+(n-valid)+(n-valid===1?' foi anulada.':' foram anuladas.'));
 if(awaiting.length)lines.push('As '+sumTotal(awaiting)+' questões de '+examYears(awaiting)+' têm gabarito preliminar e ficam fora do total de válidas.');
 return lines.join(' ');
}
function tutorReply(raw){
 const service=stationReply(raw);if(service)return service;
 const s=norm(raw);let {intent}=radarIntent(raw);
 const explicit=roleKeys.filter(k=>s.includes(norm(roles[k])));
 const code=explicit.length===1?explicit[0]:role;
 const set=code===role?pool:bank.filter(q=>q.roles.includes(code));
 const match=tutorMatch(s,set),area=match.subject,topic=match.topic;
 const selectRole=()=>{if(role!==code)switchRole(code)};
 const training=()=>{selectRole();goTraining({...match})};
 const sourceLink=['Consultar fontes',()=>{selectRole();sources()}];
 const id=Number(s.match(/\bt\s*0*(\d{1,6})\b/)?.[1]);
 if(id)return tutorExplain(id);
 const onNational=nationalView&&view==='compare';
 const bankName=institutes.find(b=>norm(b).split(/[ /]/).some(w=>w!=='instituto'&&s.includes(w)));
 const uf=Object.keys(allUF).sort((a,b)=>allUF[b].length-allUF[a].length).find(k=>k==='PA'?/(^|\s)pará(?=\s|[.?!,]|$)/i.test(raw)||/\bPA\b/.test(raw):new RegExp('\\b'+norm(allUF[k])+'\\b').test(s)||new RegExp('\\b'+k+'\\b').test(raw))||'';
 const focusNational=/outros? estados?|entre estados|nacional|brasil|mesma banca|por estado|outras? uf|quais estados|fora da bahia|todas as uf/.test(s)||!!(uf&&uf!=='BA')||onNational&&!/pcba|pc-ba|na bahia/.test(s)&&!bankName;
 const yearsInText=unique(s.match(/\b20\d\d\b/g)||[]),range=yearsInText.length===2&&/20\d\d\s+(?:a|ate)\s+20\d\d/.test(s);
 if(!focusNational&&/\btreino guiado\b/.test(s)){
  return tutorAnswer('Treino guiado · '+roles[code],'São 10 exercícios de três disciplinas, com correção no final. A seleção usa as provas marcadas na visão geral e suas respostas neste navegador.',[['Abrir treino',()=>{selectRole();guidedPreview()}]])
 }
 const asksCourse=!range&&/prova|formacao|acadepol|gabarito|questoes|anuladas/.test(s)&&acervoPC.courses.some(([yr])=>yearsInText.includes(String(yr)));
 const asksScope=/acervo historico|antes de 2013|(?:so|apenas) (?:4|quatro) provas|avaliacao final da acadepol/.test(s);
 if(!focusNational&&!range&&yearsInText.length===1&&explicit.length<=1&&(asksCourse||['2001','2006','2008'].includes(yearsInText[0]))){
  const year=Number(yearsInText[0]),key=trainingKey(year,code);
  const link=['Abrir acervo',()=>{selectRole();navigate('past')}];
  if(key){
   const voids=trainingVoids(key);
   const summary=year===2008?'A prova de 10/06/2008 foi a avaliação final da turma 2008.1. A republicação de 17/07/2008 tem 87 questões válidas e 13 anuladas, incluindo a 23.':
    year===2023?(voids.length?'A MS Concursos marcou as questões '+new Intl.ListFormat('pt-BR').format(voids.map(String))+' com X. O Radar desconsidera essas posições e corrige 96 respostas para estudo.':'O gabarito definitivo da MS Concursos tem 100 respostas de A a E.'):
    'A ABCP alterou quatro respostas em 20/06/2024. '+trainingChanges(code).map(([n,old,now])=>'Questão '+n+' de '+old+' para '+now).join(', ')+'.';
   const n=Number(s.match(/\b(?:questao|item|q)\s*(?:n[ºo.]?\s*)?(\d{1,3})\b/)?.[1]);
   const item=n>=1&&n<=100?'Questão '+n+' · '+(key[n-1]==='X'?'X no gabarito, desconsiderada na correção.':'alternativa '+key[n-1]+'.')+'\n\n':'';
   return tutorAnswer('Formação · '+roles[code]+' · '+year,item+summary+' Essa avaliação fica fora do comparativo de ingresso.',[link]);
  }
  if(year===2016)return tutorAnswer('Acadepol · '+roles[code],'A avaliação de formação de 2016 é do concurso de 2013. A banca lista dois dias de prova. O Radar ainda não tem os gabaritos conferidos dessa avaliação.',[link]);
  if(code==='D'&&year===2006)return tutorAnswer('Delegado · 2006','O caderno da Consulplan cita o edital 001/2000 e traz 100 questões. A data de 09/06/2006 é a prevista para divulgação do gabarito. A etapa, a data de aplicação e as respostas finais não foram confirmadas. Por isso ele fica fora das quatro provas de ingresso.',[link]);
  if(code==='D'&&year===2001)return tutorAnswer('Delegado · 2001','Há um registro de catálogo. O TJBA menciona a divulgação dos habilitados da primeira etapa em 31/05/2001, mas não identifica aquele arquivo. O caderno e o gabarito seguem sem confirmação.',[link])
 }
 if(!focusNational&&(asksScope||asksCourse||yearsInText.some(y=>['2001','2006','2008'].includes(y)))){
  const reference=roleExams(code);
  const text=code!=='D'?'O acervo também reúne o edital de 1997 e a convocação de 2007.':'Em 2022, a prova de julho foi anulada e só entra a reaplicação de setembro. O caderno de 2006 cita o edital 001/2000 e ainda não tem etapa confirmada. A prova de 2008 foi uma avaliação final do curso de formação. Você pode comparar esses dois cadernos no acervo. O registro de 2001 é apenas de catálogo.';
  return tutorAnswer('Acervo histórico · '+roles[code],'O Radar compara um caderno objetivo por edição de ingresso de '+roles[code]+'. São '+reference.length+' provas de '+examYears(reference)+', com '+sumTotal(reference)+' questões ao todo. '+tutorPaperSummary(reference)+'\n\n'+text+' Há também documentos de formação de 2016, 2023 e 2024, separados das estatísticas.',[['Abrir acervo',()=>{selectRole();navigate('past')}],['Comparar edições',()=>{selectRole();chosen=reference.map(e=>String(e.year));studyAction({study:'annual'})}]])
 }
 const inYear=e=>!yearsInText.length||(range?e.year>=+yearsInText[0]&&e.year<=+yearsInText[1]:yearsInText.includes(String(e.year)));
 let exams=arquivo.exams.filter(e=>e.role===roles[code]&&(yearsInText.length?inYear(e):bankName?true:chosen.includes(String(e.year)))&&(!bankName||e.board===bankName||e.board==='CESPE'&&bankName===institutes[1]));
 const goAnnual=()=>{selectRole();if(exams.length)chosen=exams.map(e=>String(e.year));studyAction({study:'annual'})};
 if(!focusNational&&exams.length&&explicit.length<=1&&!/meu|simulado|treino|exercicio/.test(s)&&
   (/\banulad[ao]s?\b|\b(?:itens|questoes) valid[ao]s\b/.test(s)||(/\bgabaritos?\b/.test(s)&&(yearsInText.length||bankName||explicit.length)))){
  const rows=exams.map(e=>{
   const result=paperResult(e);
   const which=e.year+' · '+e.book+(e.note?' · '+e.note:'');
   if(!result)return which+' · Consulte o gabarito preliminar na AOCP.';
   const {voided,valid}=result;
   const list=voided.length?(voided.length===1?'Anulada':'Anuladas')+' · '+new Intl.ListFormat('pt-BR').format(voided.map(String))+'.':'Nenhuma anulada.';
   const change=e.year===2018&&code==='I'?' A resposta da questão 61 mudou de C para A.':'';
   return which+' · '+valid+' de '+e.total+' válidas. '+list+change;
  });
  const intro=exams.length>1?tutorPaperSummary(exams)+'\n\n':'';
  const recall=exams.some(e=>e.cancellation)?'\n\nEm 2022, o IBFC anulou a prova de julho. Os números são da reaplicação de setembro.':'';
  return tutorAnswer('Gabaritos · '+roles[code],intro+rows.join('\n')+recall,[['Ver cadernos e gabaritos',()=>{selectRole();chosen=exams.map(e=>String(e.year));navigate('home');actions.examScope()}]])
 }
 const arr=groupsFor(exams),total=sumTotal(exams);
 const brBoard=bankName||(onNational?br.board:institutes[0]),cat=onNational&&br.cat==='R'&&!explicit.length?'R':code;
 const chosenUF=uf||(onNational&&!/outros estados|brasil|todos os estados/.test(s)?br.uf:'');
 const national=compareSet(brBoard,cat,chosenUF).filter(inYear);
 const goNational=()=>openBrasil(brBoard,cat,chosenUF);
 const links=[['Comparar estados',goNational]];
 if(/simulado|monte uma prova/.test(s))intent='simulado';
 else if(/meus erros|meu desempenho|errei|meus acertos/.test(s))intent='desempenho';
 else if(/plano de estudo|cronograma/.test(s))intent='plano';
 else if(/treinar|praticar|quero \d+ questoes/.test(s))intent='treinar';
 else if(/o que mais cai|mais cobrad|incidencia/.test(s))intent='incidencia';
 if(intent==='simulado'||intent==='treinar'&&/\b\d+\s+quest/.test(s)){
  if(code===role&&activeExam())return tutorAnswer('Há uma prova em andamento','Retome ou finalize o simulado atual para configurar outro.',[['Retomar simulado',()=>navigate('sim')]]);
  const n=+(s.match(/\b(\d{1,3})\s*(?:itens|questoes|questao|perguntas)/)?.[1]||s.match(/\b(5|10|20|30|50|100)\b/)?.[1]||20);
  const count=[5,10,20,30,50,100].includes(n)?n:20;
  const available=set.filter(q=>(!area||q.subject===area)&&(!topic||q.topic===topic)).length;
  if(!available)return tutorAnswer('Sem exercícios suficientes','Escolha outra matéria do banco de '+roles[code]+'.',[['Abrir banco',()=>{selectRole();goTraining()}]]);
  const useNat=(focusNational||bankName)&&!area&&cat!=='R';
  if(useNat&&!national.length||!useNat&&!exams.length&&!area)return tutorAnswer('Sem prova nesse filtro','Confira os anos e as bancas disponíveis antes de montar o simulado.',links);
  const minutes=/sem tempo|sem limite/.test(s)?0:count*2.4;
  const conf={area,topic,mode:'mixed',n:count,minutes};
  if(useNat)conf.brasil={title:brBoard+' · '+(chosenUF||'Brasil'),exams:national};
  const begin=()=>{selectRole();if(!activeExam()){config={...conf};if(!useNat&&exams.length)chosen=exams.map(e=>String(e.year))}navigate('sim')};
  return tutorAnswer('Simulado de '+roles[code],(count!==n?'Ajustei para 20 questões, uma das quantidades disponíveis.\n':'')+(topic||area||conf.brasil?.title||'Disciplinas da PCBA')+' · '+Math.min(count,available)+' questões de treino · '+(minutes?minutes+' minutos':'sem limite')+'.\nConfira a configuração e inicie quando quiser.',[['Configurar simulado',begin]])
 }
 if(intent==='desempenho'){
  if(code!==role)return tutorAnswer('Desempenho por cargo','O histórico de cada cargo fica separado.',[['Ver notas de '+roles[code],()=>{selectRole();navigate('score')}]]);
  const done=set.filter(q=>(!area||area===q.subject)&&(!topic||topic===q.topic)&&statusQ(q)!=='new'),miss=done.filter(q=>statusQ(q)==='wrong');
  if(!done.length)return tutorAnswer('Primeiro treino','Ainda não há respostas registradas neste recorte. Responda a algumas questões para identificar o que revisar.',[['Praticar',training]]);
  const top=unique(miss.map(q=>q.topic)).map(t=>[t,miss.filter(q=>q.topic===t).length]).sort((a,b)=>b[1]-a[1])[0];
  return tutorAnswer('Desempenho · '+(topic||area||roles[role]),'Você acertou '+(done.length-miss.length)+' de '+done.length+' ('+pc(done.length-miss.length,done.length)+') na última resposta de cada questão.\n'+(top?'Comece a revisão por '+top[0]+', com '+top[1]+(top[1]===1?' erro.':' erros.'):'Todas as últimas respostas estão corretas.'),[miss.length?['Refazer erros',()=>goTraining({...match,mode:'wrong'})]:['Praticar',training],['Ver desempenho',()=>navigate('score')]])
 }
 if(intent==='explicar'&&(tutorItem&&!topic||/minha resposta|essa questao|esta questao/.test(s)))return tutorExplain(tutorItem||currentPractice);
 if(intent==='treinar'||intent==='explicar'&&area){
  const matched=set.filter(q=>(!area||q.subject===area)&&(!topic||q.topic===topic));
  if(intent==='explicar'&&matched.length){const q=matched.find(q=>!activeExam()?.ids.includes(q.id));if(q)return tutorAnswer('Exemplo · '+q.topic,q.text+'\n\n'+q.opts.map((v,i)=>letter(i)+') '+v).join('\n')+'\n\nDigite '+labelQ(q.id)+' para consultar a explicação.',[['Responder',()=>{selectRole();goTraining({keyword:labelQ(q.id)})}]])}
  return tutorAnswer('Treino · '+(topic||area||roles[code]),fmt(matched.length)+' questões de treino disponíveis. Você pode responder uma por vez e consultar o comentário depois.',[['Abrir treino',training]])
 }
 if(intent==='explicar'&&!focusNational)return tutorExplain(tutorItem||currentPractice);
 if(intent==='plano'){
  const spelled=['','um','dois','tres','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','quatorze'];
  const byWord=spelled.findIndex((w,i)=>i>0&&s.includes(w+' dia'));
  const days=Math.max(1,Math.min(14,+(s.match(/(\d+)\s*dias?/)?.[1]||(byWord>0?byWord:/semana/.test(s)?7:5))));
  const subjects=unique(arr.map(([k])=>careerSub(k))).filter(a=>set.some(q=>q.subject===a));
  if(!subjects.length)return tutorAnswer('Sem referência no período','Confira as provas disponíveis para o seu cargo.',[sourceLink]);
  const order=Array.from({length:days},(_,i)=>'Dia '+(i+1)+' · '+(i===days-1&&days>1?'Revisão dos erros e simulado':subjects[i%subjects.length]));
  return tutorAnswer('Plano de '+days+(days===1?' dia':' dias')+' · '+roles[code],order.join('\n')+'\n\nReserve 20 minutos para teoria e 20 para exercícios em cada sessão. As prioridades seguem a frequência das matérias com treino nas provas da Bahia.',[['Começar por '+subjects[0],()=>{selectRole();goTraining({subject:subjects[0]})}]])
 }
 if(focusNational){
  if(!national.length)return tutorAnswer('Sem prova confirmada','Não há dados para essa combinação de período, cargo e UF na amostra de '+brBoard+'. Consulte os filtros para ver outras opções.',links);
  const lines=national.map(e=>{let n=area?Object.entries(e.counts).filter(([k])=>careerSub(k)===area).reduce((a,[,v])=>a+v,0):brPenal(e);return brName(e)+' · '+n+'/'+e.total+' ('+pc(n,e.total)+')'});
  const common=brThemes(national).filter(x=>x[1].length===national.length).map(x=>x[0]);
  return tutorAnswer(brBoard+' · '+brRoles[cat],(area||'Penal e Processo Penal')+' nos cadernos selecionados\n'+lines.join('\n')+(common.length&&national.length>1&&!area?'\n\nTemas em comum incluem '+common.slice(0,4).join(', ')+'.':'')+'\n\nA amostra não prevê a próxima prova.',links)
 }
 if(intent==='fontes')return tutorAnswer('Fontes do Radar','Os cadernos da PCBA e os índices de disciplinas do Qconcursos fundamentam o comparativo. Os exercícios autorais não entram nas contagens históricas.',[sourceLink,...links]);
 if(intent==='comparar'&&explicit.length!==1&&!yearsInText.length&&!area&&!bankName)return tutorAnswer('Comparar os três cargos',roleKeys.map(k=>{const [name,n]=groupsFor(selection(k))[0];return roles[k]+' · '+shortName(name)+' ('+pc(n,sumTotal(selection(k)))+')'}).join('\n')+'\n\nA lista mostra a disciplina com mais itens nos anos selecionados.',[['Comparar cargos',()=>studyAction({study:'across'})]]);
 if(intent==='incidencia'||intent==='comparar'||bankName||yearsInText.length||area){
  if(!exams.length)return tutorAnswer('Sem caderno nesse período','O acervo da PCBA reúne 2013, 2018, 2022 e 2026. Consulte as edições ou compare outros estados.',[sourceLink,...links]);
  const subs=area?arr.filter(([k])=>careerSub(k)===area):arr.slice(0,4);
  const lines=area?exams.map(e=>{const n=subs.reduce((v,[k])=>v+(e.counts[k]||0),0);return e.year+' · '+n+'/'+e.total+' ('+pc(n,e.total)+')'}):subs.map(([k,n])=>shortName(k)+' · '+n+' ('+pc(n,total)+')');
  return tutorAnswer('PCBA · '+roles[code]+' · '+(area||exams.map(e=>e.year).join(', ')),lines.join('\n')+'\n\nBase de '+total+' itens classificados pelo Qconcursos. '+(area?'Agrupei os rótulos correspondentes à disciplina de treino.':'As bancas e a distribuição mudam entre as edições.'),[['Ver por ano',goAnnual],...(area?[['Treinar',training]]:links)])
 }
 return tutorAnswer(intent==='saudacao'?'Olá!':'Como posso ajudar?','Posso analisar as provas da PCBA, comparar estados, revisar uma questão pelo código ou montar um simulado. Experimente “Quais temas aparecem em outros estados?” ou “Meu desempenho”.',links)
}
function tutorAsk(s,shortcut=false){
 if(!s.trim()||cloudPending)return;
 // Local actions have passed the session check. Online sends are checked on POST.
 const service=!shortcut&&stationReply(s);
 if(service){
  tutorBubble('',s.trim(),[],true);
  tutorBubble('Local · '+service.title,service.text,service.actions);return
 }
 if(cloudSelected&&!shortcut)return askCloudTutor(s.trim());
 tutorBubble('',s.trim(),[],true);
 const a=tutorReply(s);tutorBubble(a.title,a.text,a.actions)
}
