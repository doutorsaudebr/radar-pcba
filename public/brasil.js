"use strict";
const institutes=['Instituto AOCP','CESPE/Cebraspe','Vunesp','IBFC'];
const brRoles={D:'Delegado',I:'Investigador e Agente',E:'Escrivão',R:'Outras carreiras de segurança'};
const allUF={AC:'Acre',AL:'Alagoas',AP:'Amapá',AM:'Amazonas',BA:'Bahia',CE:'Ceará',DF:'Distrito Federal',ES:'Espírito Santo',GO:'Goiás',MA:'Maranhão',MT:'Mato Grosso',MS:'Mato Grosso do Sul',MG:'Minas Gerais',PA:'Pará',PB:'Paraíba',PR:'Paraná',PE:'Pernambuco',PI:'Piauí',RJ:'Rio de Janeiro',RN:'Rio Grande do Norte',RS:'Rio Grande do Sul',RO:'Rondônia',RR:'Roraima',SC:'Santa Catarina',SP:'São Paulo',SE:'Sergipe',TO:'Tocantins'};
let nationalView=false,br={};
function resetBrasil(code){br={board:institutes[0],cat:code,uf:'',all:false}}
function openBrasil(board=institutes[0],cat=role,uf=''){
 if(dialog.open)dialog.close();
 if(cat!=='R'&&cat!==role)switchRole(cat);
 resetBrasil(cat);br.board=board;br.uf=uf;nationalView=true;move('compare')
}
const compareSet=(board,cat,uf='')=>nationalExams.filter(x=>x.board===board&&x.cat===cat&&(!uf||x.uf===uf)).sort((a,b)=>b.year-a.year||a.uf.localeCompare(b.uf));
const brazilSet=()=>compareSet(br.board,br.cat,br.uf);
const sumTotal=list=>list.reduce((a,e)=>a+e.total,0);
const brName=e=>e.uf+' '+e.year;
const brPenal=e=>(e.counts['Direito Penal']||0)+(e.counts['Direito Processual Penal']||0);
const brSubjects=list=>groupsFor(list).map(([s])=>[s,list.reduce((a,e)=>a+(e.counts[s]||0)/e.total,0)/list.length]).sort((a,b)=>b[1]-a[1]);
const brThemes=list=>unique(list.flatMap(e=>e.themes)).map(s=>[s,list.filter(e=>e.themes.includes(s))]).sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0],'pt-BR'));
const brSource=e=>`<div class="source"><b>${esc(e.org)} · ${e.year}</b><small>${esc(e.role)}${e.note?' · '+esc(e.note):''} · ${e.total} questões</small><div>${link(e.url,'Disciplinas e temas')}${e.pdf?link(e.pdf,'Caderno PDF'):''}</div></div>`;
function brDetails(s,num,d){
 const e=brazilSet()[+d.col];if(!e)return;
 const sub=careerSub(s);
 openDialog(shortName(s),`<p>${esc(e.org)} · ${e.year} · ${esc(e.role)}</p><p><b>${e.counts[s]||0} de ${e.total} questões</b> · ${pc(e.counts[s]||0,e.total)} do caderno</p>${brSource(e)}${br.cat===role&&areas.includes(sub)?studyBtn('Treinar '+esc(sub),'trainArea','primary',sub):''}`)
}
function nationalReference(){
 const {exams,title}=config.brasil;
 return `<h3>Provas de referência</h3><p class="sub"><b>${esc(title)}</b> · ${exams.map(brName).join(', ')}</p><p class="sub">As disciplinas do treino seguem a média percentual das provas selecionadas. O simulado usa exercícios autorais e adapta a distribuição ao conteúdo disponível.</p>${studyBtn('Usar somente as provas da Bahia','homeSim','textbtn')}`
}
function nationalSim(){
 const exams=brazilSet();if(!exams.length||br.cat==='R')return;
 if(br.cat!==role)switchRole(br.cat);
 if(!activeExam())config={area:'',topic:'',mode:'mixed',n:20,minutes:48,brasil:{title:br.board+' · '+(br.uf||'Brasil'),exams}};
 navigate('sim')
}
function nationalCSV(){
 const list=brazilSet(),rows=[['UF','Órgão','Cargo','Ano','Banca','Questões na prova','Disciplina','Questões','Percentual','Fonte']];
 for(const e of list)for(const [s,n] of Object.entries(e.counts))rows.push([e.uf,e.org,e.role,e.year,e.board,e.total,s,n,pc(n,e.total),e.url]);
 const file=new Blob(['\uFEFF'+rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='Radar-PCBA-'+br.board.split('/')[0]+'-'+br.cat+'-'+(br.uf||'Brasil')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function brControls(){
 const boardExams=nationalExams.filter(e=>e.board===br.board),range=compareSet(br.board,br.cat);
 const controls=`<div class="formgrid brfilter"><label>Banca<select id="brBoard">${options(institutes.map(s=>[s,s]),br.board)}</select></label><label>Cargo comparado<select id="brCat">${options(Object.entries(brRoles).filter(([c])=>boardExams.some(e=>e.cat===c)),br.cat)}</select></label><label>Estado ou DF<select id="brUF">${options([['','Todas as UFs'],...Object.entries(allUF).map(([uf,s])=>[uf,s+' ('+range.filter(x=>x.uf===uf).length+')'])],br.uf)}</select></label></div>`;
 return controls
}
document.addEventListener('change',ev=>{
 const {id,value}=ev.target;
 if(!['brBoard','brCat','brUF'].includes(id))return;
 const next={...br,all:false};if(id==='brBoard'){next.board=value;next.uf='';if(!compareSet(value,next.cat).length)next.cat=role}
 if(id==='brCat'){next.cat=value;next.uf=''}
 if(id==='brUF')next.uf=value;
 if(next.cat!=='R'&&role!==next.cat)switchRole(next.cat);
 br=next;render();$('#'+id)?.focus({preventScroll:true})
});
function brCoverage(){
 const boardExams=nationalExams.filter(e=>e.board===br.board),range=compareSet(br.board,br.cat);
 const all=unique(boardExams.map(e=>e.uf)),active=unique(range.map(e=>e.uf));
 return `<article class="panel brCoverage">${sectionTitle('search','Cobertura por UF')}
 <p class="sub">Pesquisamos os 26 estados e o Distrito Federal. ${br.board} aparece na amostra em ${all.length} ${all.length===1?'UF':'UFs'}. Para o cargo selecionado, ${active.length===1?'há uma UF com dados.':'há '+active.length+' UFs com dados.'}</p>
 <div class="ufs">${Object.entries(allUF).map(([uf,name])=>studyBtn(uf,'uf',active.includes(uf)?'found':all.includes(uf)?'other':'missing',uf,`aria-pressed="${br.uf===uf}" aria-label="${name}, ${range.filter(e=>e.uf===uf).length} provas no filtro" title="${name}"`)).join('')}</div>
 <div class="ufkey"><span class="found">Cargo selecionado</span><span class="other">Outro cargo</span><span class="missing">Sem registro da banca</span></div>
 ${br.uf?studyBtn('Mostrar todas as UFs','uf','more'):''}
 <p class="sub">As lacunas indicam que não confirmamos uma prova comparável nesta pesquisa. Podem existir outros concursos.</p></article>`
}
function brEmpty(){
 const others=nationalExams.filter(e=>e.uf===br.uf).filter((e,i,arr)=>arr.findIndex(x=>x.board===e.board&&x.cat===e.cat)===i);
 return `<article class="panel">${sectionTitle('search',esc(allUF[br.uf]))}<p class="sub">Não localizamos uma prova de ${brRoles[br.cat]} dessa banca na UF selecionada.</p><div class="buttons">${studyBtn('Ver todas as UFs','uf','primary')}${others.map(e=>studyBtn(e.board+' · '+brRoles[e.cat],'brBasis','outline',e.board,'data-cat="'+e.cat+'"')).join('')}</div></article>`
}
function brHighlights(list){
 const core=list.filter(e=>brPenal(e)),byPercent=list.slice().sort((a,b)=>brPenal(b)/b.total-brPenal(a)/a.total);
 const n=core.reduce((sum,e)=>sum+brPenal(e),0),peak=byPercent[0],low=byPercent.at(-1);
 const top=brSubjects(list).filter(([s])=>list.every(e=>e.counts[s])).slice(0,4).map(([s])=>shortName(s));
 const pct=e=>pc(brPenal(e),e.total);
 const trend=list.length>1&&pct(peak)!==pct(low)?`O maior percentual foi em ${brName(peak)} (${pct(peak)}) e o menor em ${brName(low)} (${pct(low)}).`:'';
 const max=Math.max(.01,brPenal(peak)/peak.total);
 return `<article class="panel brRank">${sectionTitle('compare','Penal e Processo Penal')}
 <p class="sub">${fmt(n)} de ${fmt(sumTotal(list))} questões (${pc(n,sumTotal(list))}) nos cadernos selecionados.</p>
 <div class="brBars">${list.map((e,i)=>`<div title="${esc(e.org+' · '+e.role)}"><b>${brName(e)}${br.cat==='R'?'<small>'+esc(e.org)+'</small>':''}</b><span class="track"><i style="width:${100*brPenal(e)/e.total/max}%"></i></span><b>${pct(e)}</b><small>${brPenal(e)}/${e.total}</small></div>`).join('')}</div>
 ${trend?`<p class="sub">${trend}</p>`:''}${top.length&&list.length>1?`<p class="sub"><b>Em todos os cadernos</b> · ${top.join(', ')}.</p>`:''}</article>`
}
function brTopicPanel(list){
 const ranked=brThemes(list),common=ranked.filter(([s,items])=>items.length===list.length);
 const display=common.length>=3?common:ranked.slice(0,9);
 return `<article class="panel brTopics">${sectionTitle('hot',list.length>1?'Temas recorrentes':'Temas identificados')}<p class="sub">${list.length>1?'Número de provas com cada tema no índice do Qconcursos.':'Veja os temas jurídicos encontrados no índice do caderno.'}</p>
 ${display.length?display.map(([s,items])=>`<details><summary>${esc(s)}<b>${items.length}/${list.length}</b></summary><div class="buttons">${items.map(e=>link(e.url,brName(e))).join('')}</div></details>`).join(''):'<p>Não encontramos temas do recorte jurídico neste índice.</p>'}
 <p class="sub">O recorte acompanha 22 temas de Penal, Processo Penal, Constitucional e Administrativo. Cada tema conta uma vez por prova, mesmo se aparecer em várias questões.</p></article>`
}
function brMatrix(list){
 const subjects=brSubjects(list), max=Math.max(...list.flatMap(e=>Object.values(e.counts).map(n=>n/e.total)));
 return `<article class="panel brMatrix">
 <div class="spread">${sectionTitle('list','Incidência por disciplina')}<div class="seg">${switchBtn('%','unit',metric==='pc','pc')}${switchBtn('Qtd.','unit',metric==='n','n')}</div></div>
 <p class="sub">Em ordem de participação média por prova, com o mesmo peso para cada caderno. Selecione uma célula para conferir a fonte.</p>
 <div class="scroll"><table class="heat"><thead><tr><th>Disciplina</th>${list.map(e=>`<th>${brName(e)}<small>${br.cat==='R'?esc(e.org+' · '+e.role):e.total+' itens'}</small></th>`).join('')}</tr></thead>
 <tbody>${subjects.slice(0,br.all?subjects.length:10).map(([s])=>`<tr><th>${esc(shortName(s))}</th>${list.map((e,i)=>{const n=e.counts[s];return `<td>${n?studyBtn(metric==='pc'?pc(n,e.total):n,'brCell','',s,`data-col="${i}" style="background:rgba(9,176,153,${.07+.56*n/e.total/max})"`):'–'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>
 ${subjects.length>10?studyBtn(br.all?'Mostrar menos':'Ver todas as '+subjects.length+' disciplinas','brAll','more'):''}</article>`
}
function brazilPage(){
 const list=brazilSet(),boardSet=nationalExams.filter(e=>e.board===br.board),num=unique(list.map(e=>e.uf)).length;
 const top=head('Comparativo nacional','Provas de 2013 a 2026 · '+fmt(nationalExams.length)+' cadernos no acervo · '+fmt(boardSet.length)+' da banca selecionada')+compareTabs()+brControls();
 const info=`<div class="spread brActions"><div><h2>${esc(brRoles[br.cat])} · ${esc(br.board)}</h2><small>${list.length} ${list.length===1?'prova':'provas'} · ${fmt(sumTotal(list))} questões · ${num} ${num===1?'UF':'UFs'}</small></div><div class="buttons">${studyBtn(icon('export',16)+'Exportar CSV','nationalCSV','outline')}${br.cat!=='R'?studyBtn(activeExam()?'Retomar simulado':'Simulado com este perfil','nationalSim','primary'):''}</div></div>`;
 const more=`<article class="panel">${sectionTitle('sources','Fontes por prova')}<p class="sub">${esc(br.board)} · ${esc(brRoles[br.cat])}</p>${list.map(brSource).join('')}</article>`;
 const warning=br.cat==='R'?note('Estas são carreiras relacionadas à segurança. Os conteúdos variam conforme o órgão. Esses dados ficam separados das provas e dos simulados da Polícia Civil.'):br.cat==='I'?note('O comparativo inclui o cargo de Agente de Polícia de Goiás. Confira o cargo e a instituição em Fontes por prova.'):'';
 return top+(list.length?info+warning+`<div class="columns brGrid"><div class="stack">${brHighlights(list)}${brMatrix(list)}</div><div class="stack">${brTopicPanel(list)}${brCoverage()}${more}</div></div>`+note('A classificação de disciplinas vem do Qconcursos. Somamos os itens dos cadernos, que podem ter perguntas em comum. Não há ponderação por nota nem previsão de prova futura. Os filtros nacionais são independentes dos anos selecionados na visão geral.'):`<div class="stack">${brEmpty()}${brCoverage()}</div>`)
}
