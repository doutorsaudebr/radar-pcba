"use strict";
const roles={I:'Investigador',E:'Escrivão',D:'Delegado'};
const roleKeys=Object.keys(roles);
function readLocal(key,fallback){
 try{return JSON.parse(localStorage.getItem('rpc2-'+key))??fallback}catch{return fallback}
}
function storeLocal(key,obj){
 try{localStorage.setItem('rpc2-'+key,JSON.stringify(obj))}catch{remember=false}
}
let role=readLocal('role','D');
if(!roleKeys.includes(role))role='D';
let globalTable=false, archiveMode=false, oldGrades=false;
const studyBtn=(title,action,cls='outline',val='',other='')=>`<button class="${cls}" data-study="${action}" data-val="${esc(val)}" ${other}>${title}</button>`;
const switchBtn=(t,k,on,v='')=>studyBtn(t,k,'',v,`aria-pressed="${on}"`);
const roleExams=code=>arquivo.exams.filter(e=>e.role===roles[code]).sort((a,b)=>a.year-b.year);
const selection=code=>roleExams(code).filter(e=>chosen.includes(String(e.year)));
const examYears=exams=>new Intl.ListFormat('pt-BR').format(unique(exams.map(e=>String(e.year))));
const groupsFor=exams=>{
 const totals={};
 for(const e of exams)for(const [s,n] of Object.entries(e.counts))totals[s]=(totals[s]||0)+n;
 return Object.entries(totals).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'pt-BR'));
};
const disciplinesFor=exams=>groupsFor(exams).filter(([name])=>name!=='Não definido');
function shortName(n){
 const map={'Direito da Criança':'ECA','Direito Processual Civil':'Direito Processual Civil','Estatuto da Pessoa com Deficiência':'Estatuto da Pessoa com Deficiência','Estatuto da Advocacia':'Estatuto da Advocacia','Estatuto da Pessoa Idosa':'Estatuto da Pessoa Idosa','Direito Empresarial':'Direito Empresarial','Noções de Informática':'Informática'};
 return Object.entries(map).find(([prefix])=>n.startsWith(prefix))?.[1]||n
}
function careerTabs(){
 const marks={
  I:'<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6M7 10a3 3 0 0 1 3-3"/>',
  E:'<path d="M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="M9 15l.7-3.4L18 3.3a2 2 0 0 1 2.8 2.8l-8.4 8.3L9 15Zm7-10 3 3"/>',
  D:'<path d="M12 3 2 21h20L12 3ZM8 18l4-7 2.5 4.5"/>'};
 return `<div class="careerTabs" role="group" aria-label="Cargo de estudo">${roleKeys.map(code=>`<button type="button" data-career="${code}" aria-pressed="${role===code}" aria-label="${code==='D'?'Delegado (Delta)':roles[code]}">
 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${marks[code]}</svg>
 <span>${code==='D'?'<span class="delegateLabel">Delegado · </span>Delta':roles[code]}</span></button>`).join('')}</div>`;
}
function hero(a){
 const i=role==='I', exams=selection(role), boards=unique(exams.map(e=>e.board)), stats=[[fmt(pool.length),'Para treinar'],[i?a.length:sumTotal(exams),'Questões analisadas'],[exams.length,exams.length>1?'Provas':'Prova'],[boards.length,boards.length>1?'Bancas':'Banca'],[i?group(a,'subject').length:disciplinesFor(exams).length,'Disciplinas']];
 if(i)stats.push([group(a,'topic').length,'Temas']);
 return capaRadar()+careerTabs()+`<section class="hero"><div class="kicker"><span></span>Polícia Civil da Bahia <i></i> ${role==='D'?'Projeto Delta':'Análise por banca'}</div>
 <h1>${roles[role]} <span>em ${examYears(exams)}</span></h1>
 <div class="periodNote"><span>${exams.length===1?'Prova objetiva de ingresso':'Provas objetivas de ingresso'}</span><button data-action="examScope" aria-haspopup="dialog">Ver cadernos e critérios</button></div>
 <div class="stats scoreCounts">${stats.map(([n,d],j)=>`<div>${j?'': '<button data-nav="questions" title="Abrir banco de questões">'}<strong>${n}</strong><span>${d}</span>${j?'':'</button>'}</div>`).join('')}</div>
 <div class="hero-actions"><button class="primary" data-nav="sim">${icon('play',16)}${activeExam()?(activeExam().guided?'Retomar treino':'Retomar simulado'):'Criar simulado'}</button>${activeExam()?'':studyBtn(icon('score',17)+'Treino guiado','guided','softbtn','','aria-haspopup="dialog"')}<button class="softbtn" data-nav="questions">${icon('questions',17)}Banco de questões</button><button class="softbtn brhero" data-study="brazil">${icon('compare',17)}Comparar estados</button></div></section>
 <div class="coverage"><button data-action="boards" aria-haspopup="dialog">${icon('compare',17)}<span>Todos os cargos e anos · <b>${arquivo.exams.length} cadernos</b> · ${fmt(sumTotal(arquivo.exams))} questões · Ver por banca</span></button>
 <a class="pastLink" href="#acervo">${icon('clock',16)}${role==='D'?'Acervo histórico · 2006, 2008 e outras avaliações':'Acervo histórico e cursos de formação'}</a></div>`;
}
function careerSub(s){
 if(areas.includes(s))return s;
 const alias={'Legislação Estadual':'Legislação Geral','Português':'Língua Portuguesa','Noções de Informática':'Informática','Redação Oficial':'Língua Portuguesa','Contabilidade Geral':'Contabilidade','Matemática Financeira':'Matemática','Sistemas Operacionais':'Informática','Redes de Computadores':'Informática','Segurança da Informação':'Informática','Legislação Extravagante':'Legislação Especial','Legislação Federal':'Legislação Especial','Direitos Humanos':'Igualdade Racial e de Gênero'};
 return alias[s]||shortName(s)
}
function insightPanel(){
 const exams=selection(role);
 if(exams.length!==roleExams(role).length||(role==='I'&&!withVoid)){
  const summaries=exams.map(e=>{
   const counts=role==='I'?group(rows().filter(row=>+row.year===e.year),'subject').map(g=>[g.name,g.list.length]):groupsFor([e]);
   const top=counts[0][1],leaders=counts.filter(([,n])=>n===top).map(([s])=>shortName(s));
   return `<p><strong>${e.year} · ${e.board}</strong><br>${new Intl.ListFormat('pt-BR').format(leaders)} ${leaders.length===1?'teve':'tiveram'} ${top} questões${leaders.length>1?' cada':''}.</p>`
  });
  return `<section class="panel insights">${sectionTitle('compare','Maior incidência por prova')}<div class="readings">${summaries.join('')}</div>${studyBtn('Comparar cargos','across','more')}</section>`
 }
 const archiveList=role==='I'?
 ['Contabilidade teve 10 questões em 2022 e outras 10 em 2026. Já Estatística ganhou um bloco de 9 questões em 2026.',
 'Direito Penal, Processual Penal, Constitucional e Administrativo somaram 70 itens em 2013 e 33 em 2026. Legislação Extravagante foi classificada à parte.',
 'A IBFC usou “incorreta” ou “exceto” em 21 questões de 2022. Em 2026, a AOCP usou esses comandos em 8. Sublinhe a instrução antes de ler as alternativas.']:arquivo.insights[roles[role]];
 return `<section class="panel insights">${sectionTitle('compare','Padrões das provas selecionadas')}<div class="readings">${archiveList.slice(0,3).map(t=>`<p>${t}</p>`).join('')}</div>${studyBtn('Comparar cargos','across','more')}</section>`;
}
function aggregateHome(a){
 const exams=selection(role),list=disciplinesFor(exams),total=sumTotal(exams);
 const unclassified=total-list.reduce((n,[,qty])=>n+qty,0);
 const spec=exams.reduce((n,e)=>n+e.total-editions[e.year].split,0);
 const ring=(t,n,c)=>`<div class="slice"><span><i style="background:${c}"></i>${t}</span><b>${n} <small>· ${pc(n,total)}</small></b></div>`;
 const common=list.filter(([s])=>exams.every(e=>e.counts[s])).slice(0,5);
 return hero(a)+yearsBar(true)+`<div class="columns"><div class="stack"><article class="panel ranking">
 <div class="panelhead">${sectionTitle('list','Incidência por disciplina')}<div class="seg"><button data-metric="pc" aria-pressed="${metric==='pc'}">%</button><button data-metric="n" aria-pressed="${metric==='n'}">Qtd.</button></div></div>
 <p class="sub">Classificação do Qconcursos, incluindo anuladas. Selecione uma disciplina para comparar as provas.${unclassified?` ${unclassified===1?'1 questão ficou':unclassified+' questões ficaram'} sem disciplina definida.`:''}</p>
 <div class="bars">${list.slice(0,showAll?list.length:10).map(([s,n])=>studyBtn(`<span>${shortName(s)}</span><span class="track"><i style="width:${100*n/list[0][1]}%"></i></span><b>${metric==='pc'?pc(n,total):n}</b>`,'subjectDetails','bar',s)).join('')}</div>
 ${list.length>10?btn(showAll?'Mostrar menos':'Ver todas as '+list.length+' disciplinas','expand','more'):''}</article>
 ${books(exams)}</div>
 <div class="stack"><article class="panel">${sectionTitle('donut','Distribuição por bloco')}<div class="split">
 <div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true">${[['var(--teal)',spec,0],['var(--blue)',total-spec,-100*spec/total]].map(([c,n,s])=>`<circle cx="60" cy="60" r="51" pathLength="100" fill="none" stroke="${c}" stroke-width="14" stroke-dasharray="${100*n/total-.65} 100" stroke-dashoffset="${s}" transform="rotate(-89 60 60)"/>`).join('')}</svg><strong>${total}</strong><span>questões</span></div>
 <div class="legend">${ring('Específicos',spec,'var(--teal)')}${ring('Gerais',total-spec,'var(--blue)')}</div></div></article>
 <article class="panel topics">${sectionTitle('hot',exams.length===1?'Mais cobradas':'Disciplinas recorrentes')}
 <p class="sub">${exams.length===1?'Por quantidade de questões.':'Presentes em todas as provas selecionadas.'}</p>
 ${common.map(([s,n])=>studyBtn(`<div>${shortName(s)}<small>${n} ${n===1?'questão':'questões'}</small></div><b>${exams.length===1?pc(n,total):exams.length+'/'+exams.length+' provas'}</b>`,'subjectDetails','topic',s)).join('')}
 ${studyBtn('Comparar disciplinas','annual','more')}</article></div></div>`+insightPanel()+profileNote();
}
function books(exams){
 return `<article class="panel">${sectionTitle('sources','Cadernos de prova')}<p class="sub">${roles[role]} · ${exams.length} ${exams.length===1?'prova selecionada':'provas selecionadas'}</p>${examLinks(exams)}</article>`
}
// As respostas de Investigador já alimentam a correção individual em app.js.
function paperResult(e){
 if(e.year===2026)return null;
 const key=e.role==='Investigador'?editions[e.year].key:e.key;
 if(!key||key.length!==e.total)return null;
 const voided=Array.from(key,(c,i)=>c==='X'?i+1:0).filter(Boolean);
 return {key,voided,valid:e.total-voided.length};
}
function examTotals(exams){
 const final=exams.filter(paperResult),awaiting=exams.filter(e=>!paperResult(e));
 const n=sumTotal(final),valid=final.reduce((sum,e)=>sum+paperResult(e).valid,0);
 return {final,awaiting,n,valid};
}
function examSummary(exams){
 const {final,awaiting,n,valid}=examTotals(exams);
 return `<div class="paperSummary">${n?`<small>Gabaritos definitivos · ${examYears(final)}</small>
 <strong>${valid} válidas de ${n}</strong> · ${n-valid===1?'1 anulada':(n-valid)+' anuladas'}`:''}
 ${awaiting.length?`<small>${examYears(awaiting)} · ${sumTotal(awaiting)} questões com gabarito preliminar.${n?' Fora do total de válidas.':''}</small>`:''}</div>`;
}
function ibfcBreakdown(e,key){
 const groups=arquivo.ibfc2022;
 let start=1;
 const rows=[...groups.comum,...groups[e.role]].map(([end,name])=>{
  const from=start;start=end+1;
  const valid=key.slice(from-1,end).replaceAll('X','').length;
  return `<tr><th scope="row">${name}</th><td>${from}–${end}</td><td>${valid} de ${end-from+1}</td></tr>`;
 });
 return `<details class="paperDetails"><summary>Disciplinas segundo o IBFC</summary>
 <small>O IBFC agrupa as questões por seção do caderno. A classificação por tema do Qconcursos pode ser diferente.</small>
 <table><thead><tr><th>Disciplina</th><th>Itens</th><th>Válidas</th></tr></thead><tbody>${rows.join('')}</tbody></table></details>`;
}
function answerSheet(e,{key,voided,valid}){
 const numbers=new Intl.ListFormat('pt-BR').format(voided.map(String));
 const note=voided.length?`${voided.length===1?'Anulada':'Anuladas'} · ${numbers}.`:'Nenhuma questão anulada.';
 return `<small>${note}${e.year===2018&&e.role==='Investigador'?' A resposta da questão 61 mudou de C para A.':''}</small>
 <details class="paperDetails"><summary>Ver gabarito · ${valid} válidas</summary>
 <small>${e.year===2013?'C = certo · E = errado. ':''}${voided.length?'X = questão anulada. ':''}Respostas após recursos.</small>
 <ol class="paperGrid">${Array.from(key,(c,i)=>`<li${c==='X'?' class="annulled"':''}><span>${i+1}</span> ${c}</li>`).join('')}</ol></details>
 ${e.year===2022?ibfcBreakdown(e,key):''}`;
}
function examLinks(exams){
 return examSummary(exams)+exams.map(e=>{
  const result=paperResult(e);
  const answerUrl=e.role==='Investigador'?editions[e.year].url2:e.answerUrl;
  const resources=result
   ?link(answerUrl,e.year===2018?'Gabarito inicial':'Gabarito definitivo')+(e.year===2018?link(editions[2018].other,'Após recursos · p. 50'):'')
   :link(editions[2026].other,'Consultar na AOCP');
  return `<div class="source paper"><b>${e.year} · ${e.board}${e.note?' · '+e.note:''}</b>
   <small>${e.date} · ${e.book} · ${e.total} questões · ${e.format}</small>
   <div>${link(e.pdf,'Caderno PDF')}${resources}${link(e.url,'Classificação dos itens')}</div>
   ${result?answerSheet(e,result):`<small>Gabarito preliminar. Selecione ${e.role} e o Tipo 01 na consulta da AOCP.</small>`}
   ${e.cancellation?`<small>A prova de 24/07/2022 foi anulada. Só a reaplicação de 11/09/2022 entra na análise.</small><div>${link(e.cancellation,'Anulação')}${link(e.recall,'Nova convocação')}</div>`:''}</div>`;
 }).join('');
}
actions.archivePapers=()=>actions.examScope(true);
actions.examScope=function(fromArchive=false){
 const all=roleExams(role),exams=fromArchive?all:selection(role);
 openDialog('Provas de ingresso · '+roles[role],`<p><b>${exams.length} de ${all.length} provas</b> · ${fmt(sumTotal(exams))} questões ${exams.length===1?'no caderno selecionado':'nos cadernos selecionados'}${!fromArchive&&role==='I'&&!withVoid?' · '+rows().length+' após excluir anuladas':''}.</p>
 <p>O Radar conta um caderno objetivo por edição e cargo. Versões da mesma prova, discursivas e exercícios de treino ficam fora da contagem.</p>
 <p>${role==='D'?'A etapa do caderno de 2006 ainda precisa de confirmação. A prova de 2008 avaliou o curso de formação. Os dois cadernos ficam no acervo histórico.':'As avaliações dos cursos de formação ficam separadas no acervo histórico.'}</p>
 ${examLinks(exams)}
 <div class="buttons">${fromArchive?'':'<button class="outline" data-action="browseArchive">Acervo histórico</button>'}${btn('Voltar','close','primary')}</div>`)
};
actions.browseArchive=function(){dialog.close();navigate('past')};
function subjectDetails(s){
 const train=careerSub(s),exams=selection(role);
 openDialog(shortName(s),`<p>${roles[role]} · Itens por caderno, conforme a classificação do Qconcursos.</p>${exams.map(e=>`<div class="source spread"><b>${e.year} · ${e.counts[s]||0} de 100</b>${link(e.pdf,'Caderno PDF')}</div>`).join('')}
 ${areas.includes(train)?studyBtn('Treinar '+train,'trainArea','primary',train):studyBtn('Ver classificação por ano','annual','outline')}`)
}
function compareTabs(){
 return `<div class="seg big tabs">${switchBtn('Por ano','annual',!globalTable&&!nationalView)}${switchBtn('Entre cargos','across',globalTable&&!nationalView)}${switchBtn('Entre estados','brazil',nationalView)}</div>`;
}
function comparable(){
 const columns=globalTable&&view==='compare'?roleKeys.map(r=>[roles[r],selection(r)]):selection(role).map(e=>[e.year+' · '+e.board,[e]]);
 const sub=groupsFor(columns.flatMap(c=>c[1]));
 const totals=columns.map(c=>Object.fromEntries(groupsFor(c[1])));
 return {columns,sub,totals};
}
function profileNote(){
 return note('Contagem por disciplina do Qconcursos, incluindo todos os itens do caderno. A classificação pode diferir da divisão por blocos ou do índice detalhado de Investigador. As frequências históricas não preveem a próxima prova.');
}
function compareProfiles(){
 const {columns,sub,totals}=comparable();
 const top=Math.max(...totals.flatMap(t=>Object.values(t)));
 return head('Comparativo',globalTable?'Compare os três cargos usando a mesma classificação por disciplina.':'Compare o conteúdo das provas de '+roles[role]+' por ano e banca.')+compareTabs()+yearsBar(true)+`
 <section class="panel"><div class="spread">${sectionTitle('compare','Questões por disciplina')}<div class="seg">${switchBtn('%','unit',metric==='pc','pc')}${switchBtn('Qtd.','unit',metric==='n','n')}</div></div>
 <p class="sub matrixsub">A cor destaca a maior incidência. Cada coluna reúne ${columns[0][1].length*100} itens. Selecione uma célula para consultar as fontes.</p>
 <div class="scroll"><table class="heat career"><thead><tr><th>Disciplina</th>${columns.map(([label])=>`<th>${String(label).replace(' · ','<br>')}</th>`).join('')}</tr></thead>
 <tbody>${sub.map(([s])=>`<tr><th>${shortName(s)}</th>${totals.map((t,i)=>`<td>${t[s]?studyBtn(metric==='pc'?pc(t[s],columns[i][1].length*100):t[s],'crossCell','',s,`data-col="${i}" style="background:rgba(9,176,153,${.07+.58*t[s]/top})"`):'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`+profileNote()
}
function profileCSV(){
 const {columns,sub,totals}=comparable();
 const data=[['Disciplina',...columns.map(c=>c[0])],...sub.map(([s])=>[s,...totals.map(t=>t[s]||0)]),['Total',...columns.map(c=>100*c[1].length)]];
 const file=new Blob(['\uFEFF'+data.map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='Radar-IA-PCBA-'+(globalTable?'cargos':roles[role])+'-'+chosen.join('-')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function sources(){
 const exams=roleExams(role);
 openDialog('Fontes e metodologia',`<p>${arquivo.method}</p>
 <h3>${roles[role]} · Provas objetivas</h3>
 ${role==='I'?studyBtn('Cadernos, gabaritos e anulações','detailsI','outline'):''}
 ${examLinks(exams)}
 <h3>Como ler os gráficos</h3><p>Na visão geral de Investigador, o índice próprio classifica cada questão pela matéria do caderno e pelo tema principal. Para Escrivão e Delegado, os valores são agregados por disciplina. A comparação entre cargos usa a classificação do Qconcursos para os três, sem excluir anuladas. Um item sobre uma lei específica, por exemplo, pode ser reunido em Direito Penal ou em legislação conforme o índice usado.</p>
 <p>Os gráficos mostram quantidades e percentuais sobre o total filtrado, sem pesos de nota. Em 2013 e 2018, cada caderno tinha 30 itens gerais ou básicos e 70 específicos. Em 2022 e 2026, eram 40 e 60.</p>
 <h3>Comparação nacional</h3><p>Foram pesquisadas as 27 unidades da Federação no período de 2013 a 2026. O comparativo separa a banca, o cargo e a instituição. As fontes por prova ficam na aba Entre estados. A amostra não esgota todos os concursos do país.</p>${studyBtn('Ver provas de outros estados','brazil','outline')}
 <h3>Banco de treino</h3><p>${fmt(bank.length)} enunciados de treino gerados para estudo, com variações de casos, números e combinações de afirmações. Cada enunciado tem cinco opções, gabarito e explicação. Disciplinas comuns usam os mesmos exercícios entre cargos. O banco de treino fica fora dos cálculos históricos.</p>
 <p>Os simulados mistos distribuem questões entre as disciplinas disponíveis, com prioridade para as mais frequentes nas provas selecionadas. Algumas matérias não têm exercícios no banco. A correção é por acertos simples. Consulte a legislação vigente para confirmar atualizações.</p>
 <div class="source"><div>${link('https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm','Constituição')}${link('https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm','Código Penal')}${link('https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm','CPP')}${link('https://www.planalto.gov.br/ccivil_03/leis/l8159.htm','Arquivos')}${link('https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12288.htm','Igualdade racial')}</div></div>
 <div class="source"><div>${link('https://www.ba.gov.br/policiacivil/publicacoes/20995/lei-organica-da-pcba','Lei Orgânica da PCBA')}${link('https://www.ba.gov.br/administracao/sites/site-saeb/files/2026-04/LEI%206677-94%20-%20ESTATUTO%20DO%20SERVIDOR%20-%20ATUALIZADO%202024.pdf','Servidores da Bahia')}${link('https://educapes.capes.gov.br/bitstream/capes/174993/4/eBook_Criminologia-Tecnologia_em_Seguranca_Publica_UFBA.pdf','Criminologia · UFBA')}${link('https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm','Convenção Americana')}${link('https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm','Código Civil')}${link('https://www12.senado.leg.br/manualdecomunicacao/estilos/crase/','Crase · Senado')}${link('https://www12.senado.leg.br/manualdecomunicacao/estilos/concordancia-verbal','Concordância · Senado')}${link('https://support.microsoft.com/pt-br/excel/switch-between-relative-absolute-and-mixed-references','Excel')}${link('https://cartilha.cert.br/dicas-rapidas/','CERT.br')}${link('https://www.cpc.org.br/Arquivos/Documentos/573_CPC00%28R2%29.pdf','Contabilidade · CPC 00')}</div></div>
 <h3>Treino guiado</h3><p>O Radar seleciona três disciplinas com exercícios disponíveis e divide dez questões entre elas. O cálculo combina a frequência nas provas da Bahia selecionadas com os acertos e erros registrados neste navegador. Se houver erros nessas matérias, o treino inclui questões para refazer. O acervo histórico e as provas de outros estados ficam fora dessa seleção.</p><h3>Tutor IA grátis</h3><p>Para usar o tutor, entre no Radar IA ou crie uma conta grátis. O modo local usa exemplos de perguntas, estatísticas das provas e explicações do banco. Quando disponível para sua conta, o modo OpenAI gera respostas por meio da API. O tutor pode errar. Consulte as fontes e a legislação vigente.</p><h3>Cadastro e privacidade</h3><p>A OpenAI autentica o acesso. ${enrollmentNotice} O cadastro não inclui notas, respostas ou mensagens do tutor.</p><p>O modo local processa suas perguntas no navegador. No modo OpenAI, ao enviar uma pergunta, você compartilha a mensagem, o cargo, os anos e, quando indicada, a questão de treino com a API. Para controlar o acesso ao tutor e os limites, o Radar registra o identificador da conta e os horários de uso.</p><h3>Resultados dos simulados</h3><p>Seu histórico detalhado fica neste navegador. Se você entrar no Radar IA e optar por salvar resultados, a conta guarda o cargo, a data e os totais dos últimos 50 simulados salvos por cargo. Você pode apagar esses resultados em Desempenho. Limpar o navegador apaga apenas os dados locais.</p>`)
}


actions.boards=function(){
 const pcba=nationalExams.filter(e=>e.uf==='BA');
 const boards=unique(pcba.map(e=>e.board));
 openDialog('Análise por banca · PCBA',`<p>${pcba.length} provas em ${unique(pcba.map(e=>e.year)).length} edições, com um caderno por cargo e ano. As ${fmt(sumTotal(pcba))} questões incluem itens comuns repetidos nos cadernos. Para Delegado em 2022, usamos a reaplicação.</p>
 <div class="boardOverview">${boards.map((board,i)=>{
  const set=pcba.filter(e=>e.board===board),crop=set.filter(e=>e.cat===role);
  const top=groupsFor(crop).slice(0,3),all=nationalExams.filter(e=>e.board===board);
  return `<details ${i===boards.length-1?'open':''}><summary>${board} · ${unique(set.map(e=>e.year)).join(', ')}<small>PCBA · ${set.length} provas · ${fmt(sumTotal(set))} questões</small></summary>
    <p><b>${roles[role]} · Temas mais frequentes segundo o Qconcursos</b><br>${top.map(([name,n])=>shortName(name)+' ('+n+')').join(' · ')}</p>
    <div class="buttons">${set.map(e=>link(e.url,e.role)).join('')}</div>
    <p>Brasil · ${all.length} provas na amostra desta banca, incluindo a Bahia e os demais cargos disponíveis.</p>
    ${studyBtn('Comparar estados · '+roles[role],'brBasis','outline',board,'data-cat="'+role+'"')}</details>`
 }).join('')}</div>
 <p>O comparativo nacional reúne ${nationalExams.length} provas de diferentes carreiras de segurança, incluindo as ${pcba.length} da PCBA. O acervo histórico e as avaliações de formação ficam separados.</p>
 <div class="buttons">${studyBtn('Comparar anos e bancas','annual','primary')}</div>`)
}
