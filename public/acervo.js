"use strict";
// Historical references stay outside the four entrance exams used in the charts.
const acervoPC={
 courses:[
  [2016,'INAZ do Pará','A avaliação de formação pertence ao concurso de 2013. A banca relaciona dois dias de prova e uma retificação do gabarito do primeiro dia. O link do primeiro caderno de Delegado voltou à página inicial da banca na última conferência.','https://paconcursos.selecao.net.br/informacoes/23/','Publicações'],
  [2023,'MS Concursos','Avaliação de 17/09/2023. A banca publicou o gabarito definitivo em 10/10/2023. A consulta abaixo usa a cópia indexada do PDF. O acesso direto ao arquivo da banca pode estar restrito.','https://www.msconcursos.com.br/antigo/concurso/983240/acadepol-ba-avaliacao-final-de-aprendizagem-do-curso-de-formacao-de-policiais-civis-2023','Publicações'],
  [2024,'ABCP','Avaliação de 09/06/2024. O gabarito definitivo de 20/06/2024 mudou quatro respostas em cada cargo.','https://abcp.selecao.net.br/informacoes/2762/','Publicações']
 ],
 catalog:'https://www.pciconcursos.com.br/provas/download/delegado-de-policia-policia-civil-ba-policia-civil-ba-2001',
 consulplan:'https://www.pciconcursos.com.br/provas/download/delegado-de-policia-policia-civil-ba-consulplan-2006',
 orig2001:'https://diario.tjba.jus.br/diario/diarios/215/215_caderno1.pdf#page=58',
 diploma08:'https://diario.tjba.jus.br/diario/diarios/92.pdf#page=6',
 sei06:'https://www.ba.gov.br/seplan/sites/site-seplan/files/migracao_2024/arquivos/wp-content/uploads/20100302_152131_08_bahiapaz.pdf#page=12',
 prova:'https://arquivos.qconcursos.com/prova/arquivo_prova/25459/cefet-ba-2008-pc-ba-delegado-de-policia-prova.pdf',
 fonte:'https://arquivos.qconcursos.com/prova/arquivo_gabarito/25459/cefet-ba-2008-pc-ba-delegado-de-policia-gabarito.pdf',
 edital16:'https://www.paconcursos.com.br/Edital%20das%20Avaliacoes%20do%20Curso%20de%20Formacao%20-%20RETIFICACAO.pdf',
 edital24:'https://anexos.cdn.selecao.net.br/uploads/567/concursos/2762/anexos/w4zjrjVPmqe2kULFsixD6XZthu6x1t5wPQPk5dmU.pdf',
 primeiro24:'https://anexos.cdn.selecao.net.br/uploads/567/concursos/2762/anexos/BP0dbLxtvW9bO6DO7dElklcBmTMU5hYGBOxl35CJ.pdf',
 gabarito23:'https://www.msconcursos.com.br/admin/arquivos/download/6013--GABARITO%20DEFINITIVO%20-%20PROVA%20OBJETIVA.pdf',
 gabarito24:'https://anexos.cdn.selecao.net.br/uploads/567/concursos/2762/anexos/COcMSNQkERcRq7ci2KY0fOQbNOssPS6oTHdHA9dF.pdf',
 // Primeira questão de cada página da avaliação de 2008.
 starts08:[1,5,8,11,14,19,23,27,30,34,38,42,46,49,52,54,56,60,65,70,73,76,79,84,88,93,96,99],
 // Posições assinaladas com X no documento ficam fora da correção de estudo.
 keys:{
  2023:{
   "D": "DDDCABBBDBXDBDBDBACDCBBXACDCEACCCEDBAXCBDBAEBADCBEABDCECCEDDCCCCBCDACCXEDBECCBEACDDADDEAAABABEACBABA",
   "E": "DDDCABBBDBBDBDBDBACDCBBDACDCEACCCEDBAACBDCAEBADCBEABDCECCEDDCCCCBCDACCCEDBECCBEACDDADDECDBABBECCBACB",
   "I": "DDDCABBBDBBDBDBDBACDCBBDACDCEACCCEDBAACBDBAEBADCBEABDCECCEDDCCCCBCDACCCEDBECCBEACDCCBDBEBEAEBEACCDEB"
  },
  2024:{
   "D": "EECACCACEEDECCDDDCADEECDADCAAABCCCEADBADCEDEDCADEBAEDBCBDEBDCCACEECEEDACBDEAECABBBCACDECCDCDDCBCDDCE",
   "E": "EECACCACEEDECCDDDCADEECDADCAAABCCCEADBADCEDEDCADEBAEDBCBDEBDCCACEECEEDACBDEAEEDBBBCACDECCDCDDCBCDDCE",
   "I": "EECACCACEEDECCDDDCADEECDADCAAABCCCEADBADCEDEDCADEBAEDBCBDEBDCCACEECEEDACBDEAEBEBBBCACDECCDCDDCBCDDCE"
  }
 },
 preliminary24:{"10":"C","16":"C","43":"E","73":"C"},
 edital:'https://comprasnet4.ba.gov.br/download/termoreferencia/2002420230049-TERMO%20DE%20REFERENCIA%20COM%20EDITAIS.pdf#page=11',
 aviso:'https://www.ba.gov.br/comunicacao/2007/10/noticias/candidatos-sao-convocados-para-novas-etapas-de-concurso-para-a-policia',
 key:'ACDABDACACCDECBBBDCDCXXABADDBDADEEDDCBDAEADBBCDCCDECXCBXXXXADABXECCDDBEABADCXBEDABCEXXBBXAABABDAEBXA',
 groups06:[
  [1,12,'Direito Processual Penal'],[13,26,'Direito Penal'],[27,45,'Metodologia da investigação policial'],
  [46,55,'Inquérito policial'],[56,59,'Organização e administração policial'],[60,61,'Direito Administrativo Disciplinar'],
  [62,73,'Criminalística'],[74,79,'Medicina Legal'],[80,85,'Socorros de urgência'],
  [86,94,'Direitos Humanos'],[95,97,'Psicologia Criminal'],[98,100,'Psicopatologia Forense']
 ],
 // First item, last item, PDF page and printed subject.
 sections:[
  [1,12,1,'Direito Processual Penal'],[13,26,4,'Direito Penal'],
  [27,45,8,'Metodologia da investigação policial'],[46,55,13,'Inquérito policial'],
  [56,59,17,'Organização e administração policial'],[60,65,18,'Medicina Legal'],
  [66,71,19,'Primeiros socorros'],[72,80,20,'Direitos Humanos'],
  [81,83,23,'Psicologia Criminal'],[84,86,24,'Psicopatologia Forense'],
  [87,88,24,'Direito Administrativo Disciplinar'],[89,100,25,'Criminalística']
 ]
};
function historicalComparison(){
 const rows=acervoPC.groups06.map(([a,b,label])=>{
  const name=label==='Socorros de urgência'?'Primeiros socorros':label;
  const [from,to,page]=acervoPC.sections.find(s=>s[3]===name);
  return {name,a,b,from,to,page,first:b-a+1,second:to-from+1}
 });
 return rows.sort((a,b)=>b.first-a.first)
}
function trainingKey(year,code){
 return year===2008?(code==='D'?acervoPC.key:null):acervoPC.keys[year]?.[code]??null
}
function trainingVoids(key){
 return Array.from(key,(c,i)=>c==='X'?i+1:0).filter(Boolean)
}
function trainingPage(year,code,n=1){
 if(year===2008)return acervoPC.starts08.filter(first=>n>=first).length;
 if(year===2023)return {D:1,E:4,I:7}[code]+Math.floor((n-1)/40);
 if(year===2024)return code==='D'?1:code==='E'?(n<=30?1:2):(n<=60?2:3);
}
function trainingUrl(year,code,n){
 if(year===2023)return null;
 const pdf=year===2008?acervoPC.prova:acervoPC.gabarito24;
 return pdf+'#page='+trainingPage(year,code,n)
}
function courseCell(year,code,c,n){
 const url=trainingUrl(year,code,n),text=`<span>${n}</span> ${c}`;
 const contents=url?`<a target="_blank" rel="noopener noreferrer" href="${url}" aria-label="Questão ${n}, ${c==='X'?'marcada com X':'resposta '+c}, página ${trainingPage(year,code,n)}">${text}</a>`:text;
 return `<li${c==='X'?' class="annulled"':''}>${contents}</li>`
}
function trainingChanges(code){
 return Object.entries(acervoPC.preliminary24).map(([n,old])=>[Number(n),old,trainingKey(2024,code)[n-1]])
}
function trainingReview(year,code){
 const key=trainingKey(year,code),voids=trainingVoids(key),hasPaper=year===2008;
 const numberList=new Intl.ListFormat('pt-BR').format(voids.map(String));
 const description=hasPaper?`${key.length-voids.length} válidas e ${voids.length} anuladas. O gabarito republicado em 17/07/2008 inclui a anulação da questão 23.`:
  voids.length?`O PDF marca as questões ${numberList} com X. A correção de estudo desconsidera essas posições e usa ${key.length-voids.length} respostas.`:
  'O gabarito traz uma alternativa para cada uma das 100 questões.';
 const changes=year===2024?`<div class="trainingChanges" aria-label="Alterações do gabarito de 2024">${trainingChanges(code).map(([n,old,now])=>
  `<a href="${trainingUrl(year,code,n)}" target="_blank" rel="noopener noreferrer"><small>Questão ${n}</small>${old} para ${now}</a>`).join('')}</div>`:'';
 return `<p class="sub">${description}</p>${changes}
 <details class="paperDetails"><summary>Ver gabarito de ${year} · ${roles[code]}</summary>
 <small>${hasPaper?'Selecione o número da questão para abrir a página da prova. X indica anulação.':year===2023?`Gabarito definitivo da MS Concursos · páginas ${trainingPage(year,code,1)} a ${trainingPage(year,code,100)}.`:'Selecione o número para consultar a página do gabarito definitivo da banca.'}</small>
 <ol class="paperGrid">${Array.from(key,(c,i)=>courseCell(year,code,c,i+1)).join('')}</ol></details>
 <details class="trainingCheck"><summary>Corrigir respostas de ${year}</summary>
 <form class="pastSheet" data-course="${year}" data-code="${code}">
  <label for="courseInput${year}">${roles[code]} · respostas a partir da questão 1</label>
  <textarea id="courseInput${year}" maxlength="350" rows="3" spellcheck="false" autocomplete="off" autocapitalize="characters" aria-describedby="courseHint${year}" placeholder="A B C - E …"></textarea>
  <small id="courseHint${year}">Use A a E e um traço por questão pulada. Pode informar só o início da prova. O resultado é para estudo e fica fora do seu desempenho.</small>
  <div class="buttons"><button type="submit" class="primary">Corrigir</button><button type="reset" class="outline">Limpar</button></div>
  <div role="status" class="trainingScore"></div>
 </form></details>`
}
function coursePanel(code){
 const a=acervoPC;
 return `<section class="panel">${sectionTitle('sources','Formação · '+roles[code])}
 <p>Estas avaliações da Acadepol acontecem durante a formação de quem já passou pelas etapas iniciais.</p>
 ${[...a.courses].reverse().map(([year,board,description,url,title])=>`<div class="source">
 <b>${year} · ${board}</b><small>${description}</small>
 <div>${year===2016?link(a.edital16,'Retificação do edital'):''}${year===2024?link(trainingUrl(year,code,1),'Gabarito definitivo em PDF')+link(a.primeiro24,'Preliminar')+link(a.edital24,'Edital'):''}${link(url,title+' de '+year)}</div>
 ${trainingKey(year,code)?trainingReview(year,code):''}</div>`).join('')}</section>`
}
function delegateHistory(){
 const a=acervoPC;
 return `<section class="panel">
 ${sectionTitle('clock','Por que só quatro provas de Delegado?')}
 <p>O Radar compara uma prova objetiva de ingresso por edição. Um mesmo concurso pode ter várias turmas de formação em anos diferentes.</p>
 <div class="source"><b>2006 · Consulplan</b><span class="archiveStatus">Etapa a confirmar</span>
 <p>A capa menciona o edital 001/2000. A data de 09/06/2006 é a prevista para divulgar o gabarito. O caderno tem 100 questões, mas não foi possível confirmar a data de aplicação, a etapa ou as respostas definitivas.</p>
 <div>${link(a.consulplan,'Catálogo do PCI')}${link('https://questoes.grancursosonline.com.br/prova/pc-ba-ba-2006-consulplan-delegado-de-policia','Questões no Gran')}${link('https://pt.scribd.com/document/1046614904/consulplan-prov8406','Transcrição da prova')}</div>
 <details><summary>O que consta no relatório do Estado</summary>
 <p>O governo registrou o ingresso de 49 delegados em julho de 2006 após a formação na Acadepol. O relatório não identifica o caderno da Consulplan.</p>${link(a.sei06,'Relatório de 2006 · págs. 12 e 13')}</details>
 <p class="sub">Metodologia da investigação teve o maior bloco, com 19 questões. Direito Penal e Processual Penal somaram 26.</p>
 <details class="pastCompare"><summary>Comparar as 12 disciplinas de 2006 e 2008</summary>
 <p class="sub">Cada caderno tem 100 questões. Os números incluem as anuladas. Em 2008, a avaliação foi do curso de formação. Selecione um número de 2008 para consultar o PDF.</p>
 <table><thead><tr><th scope="col">Disciplina</th><th scope="col">2006</th><th scope="col">2008</th></tr></thead>
 <tbody>${historicalComparison().map(r=>`<tr><th scope="row">${r.name}</th><td>${r.first}<small>Q${r.a}–${r.b}</small></td><td><a target="_blank" rel="noopener noreferrer" href="${a.prova}#page=${r.page}" aria-label="${r.name}, ${r.second} questões de 2008, abrir página ${r.page}">${r.second}<small>Q${r.from}–${r.to}</small></a></td></tr>`).join('')}</tbody>
 <tfoot><tr><th scope="row">Total de itens</th><td>100</td><td>100</td></tr></tfoot></table>

 <p class="sub">“Socorros de urgência” em 2006 corresponde a “Primeiros socorros” na tabela.</p></details></div>
 <div class="source"><b>2001 · Polícia Civil da Bahia</b><span class="archiveStatus">Registro de catálogo</span>
 <p>O PCI lista um arquivo de Delegado de 2001. O conteúdo e o gabarito ainda precisam de confirmação.</p>
 <div>${link(a.catalog,'Registro no PCI')}</div>
 <details><summary>O que os documentos do TJBA confirmam</summary>
 <p>Os registros sobre o edital SAEB 006/2000 mencionam a divulgação dos habilitados da primeira etapa em 31/05/2001 e uma diplomação em agosto de 2008. Eles não identificam o arquivo do PCI nem comprovam ligação com o caderno de 2006, que cita outro número de edital.</p>
 <div class="buttons">${link(a.orig2001,'Primeira etapa · pág. 58')}${link(a.diploma08,'Diplomação · pág. 6')}</div></details></div></section>`
}
function pastPage(){
 const a=acervoPC,exams=roleExams(role);
 const other=`<section class="panel">${sectionTitle('clock','Agente e Escrivão')}
 <p>A primeira etapa do edital de 1997 era a prova objetiva. A quarta era o curso de formação. Em 2007, o Estado convocou candidatos para novas etapas daquela mesma seleção.</p>
 <p>Agente era a denominação usada para Investigador. O acervo ainda não tem cadernos de ingresso confirmados desses dois cargos de 2000 a 2012.</p>
 <div class="buttons">${link(a.edital,'Edital de 1997')}${link(a.aviso,'Convocação de 2007')}</div></section>`;
 const paper08=role==='D'?`<section class="panel">${sectionTitle('questions','Delegado · 2008')}
 <p>Avaliação final da turma 2008.1 do curso de formação da Acadepol, aplicada em 10/06/2008 pela Fundação CEFETBAHIA.</p>
 <div class="buttons"><a class="primary" target="_blank" rel="noopener noreferrer" href="${a.prova}">Abrir prova em PDF</a>${link(a.fonte,'Gabarito final em PDF')}</div>
 ${trainingReview(2008,'D')}
 <details><summary>Consultar as 12 disciplinas de 2008</summary>
 ${a.sections.map(([start,end,page,name])=>`<a class="bookSection" target="_blank" rel="noopener noreferrer" href="${a.prova}#page=${page}"><span>${name}</span><b>${start}–${end}</b></a>`).join('')}</details></section>`:'';
 return head('Acervo histórico da PCBA','Os documentos e avaliações desta página ficam fora das estatísticas de ingresso. Use o seletor de cargo para ver os gabaritos correspondentes.')+
 `<div class="coverage"><button data-action="archivePapers" aria-haspopup="dialog">${icon('sources',17)}<span>${roles[role]} · ${exams.length} provas de ingresso · ${sumTotal(exams)} questões · ${examYears(exams)}</span></button>
 <button data-nav="home">Voltar à visão geral</button></div>
 <div class="columns pastColumns"><div class="stack">${role==='D'?delegateHistory():other}${paper08}</div><div class="stack">${coursePanel(role)}${role==='D'?other:''}</div></div>`
}
function checkOld(input,year=2008,code='D'){
 const key=trainingKey(year,code);
 if(!key)return null;
 const answers=input.toUpperCase().replace(/[\s,;]+/g,'');
 if(!/^[A-E-]{1,100}$/.test(answers))return null;
 let hits=0,blank=0,voided=0;
 const errors=[];
 for(const [i,marked] of [...answers].entries()){
  const correct=key[i];
  if(correct==='X')voided++;
  else if(marked==='-')blank++;
  else if(marked===correct)hits++;
  else errors.push({n:i+1,marked,correct});
 }
 const breakdown=[];
 for(const [start,end,page,name] of year===2008?acervoPC.sections:[]){
  if(start>answers.length)break;
  const marks=[...answers.slice(start-1,end)];
  const keys=key.slice(start-1,Math.min(end,answers.length));
  const valid=keys.replaceAll('X','').length;
  const score=marks.filter((mark,i)=>mark===keys[i]).length;
  const skipped=marks.filter((mark,i)=>mark==='-'&&keys[i]!=='X').length;
  breakdown.push({name,page,valid,score,skipped,wrong:valid-score-skipped})
 }
 return {hits,blank,voided,errors,n:answers.length,breakdown}
}
function courseResult(s,year,code){
 const mistakes=s.errors.map(({n,marked,correct})=>{
  const url=trainingUrl(year,code,n);
  const contents=`<span>Questão ${n} · ${year===2008?'Prova':'Gabarito'}, pág. ${trainingPage(year,code,n)}</span><b>${marked} · correta ${correct}</b>`;
  return url?`<a class="bookSection" href="${url}" target="_blank" rel="noopener noreferrer">${contents}</a>`:`<div class="bookSection">${contents}</div>`
 });
 const scores=s.breakdown.map(b=>`<a class="bookSection" href="${acervoPC.prova}#page=${b.page}" target="_blank" rel="noopener noreferrer"><span>${b.name}<small>${b.wrong} ${b.wrong===1?'erro':'erros'} · ${b.skipped} em branco</small></span><b>${b.valid?b.score+' de '+b.valid:'Anuladas'}</b></a>`);
 return `<b>${s.hits} de ${s.n-s.voided} válidas no trecho informado</b>
 <small>${s.errors.length} ${s.errors.length===1?'erro':'erros'} · ${s.blank} em branco · ${s.voided} ${s.voided===1?'desconsiderada':'desconsideradas'} · ${100-s.n} por informar</small>
 ${mistakes.length?`<h3>Revisar erros</h3>${mistakes.join('')}`:''}
 ${scores.length?`<div class="pastReview"><h3>Acertos por disciplina</h3>${scores.join('')}</div>`:''}`
}
document.addEventListener('submit',e=>{
 const f=e.target;
 if(!f.matches?.('form.pastSheet'))return;
 e.preventDefault();
 const year=Number(f.dataset.course),code=f.dataset.code;
 const result=checkOld(f.querySelector('textarea').value,year,code);
 f.querySelector('.trainingScore').innerHTML=result?courseResult(result,year,code):'Informe de 1 a 100 posições usando A a E ou traço.'
});
for(const type of ['reset','input'])document.addEventListener(type,e=>{
 const f=e.target.closest?.('form.pastSheet');
 if(f)f.querySelector('.trainingScore').textContent=''
});
