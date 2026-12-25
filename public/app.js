"use strict";
const $=x=>document.querySelector(x);
const svgPaths={
chat:'<path d="M21 12a9 9 0 0 1-13 8l-5 1 1-5a9 9 0 1 1 17-4Z"/><path d="M8 11h8m-8 4h4"/>',
sim:'<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" fill="white" rx="1"/><path d="m8.5 13 2.5 2.5 4.5-5"/>',
play:'<path d="M6 4.8v14.4c0 .8 1 1.2 1.6.8L19 12.8a1 1 0 0 0 0-1.6L7.6 4C7 3.6 6 4 6 4.8Z" fill="currentColor"/>',
star:'<path d="m12 2 3.1 6.5 7.1 1-5.1 5 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5.1-5 7.1-1Z"/>',

home:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
compare:'<path d="M3 21h18 M5 17v-6 M12 17V3 M19 17V7"/>',
questions:'<path d="M4 5a2 2 0 0 1 2-2h8l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z M14 3v6h5 M8 12h7 M8 16h5"/>',
score:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
sources:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
export:'<path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4 M12 3v12 m-5-5 5 5 5-5"/>',
filters:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.3"/><circle cx="15" cy="17" r="2.3"/>',
list:'<path d="M4 6h16M4 12h11M4 18h6" stroke-width="2.5"/>',
donut:'<path d="M9.5 3.6a8.9 8.9 0 1 0 10.9 10.9H9.5z"/><path d="M13 2.5V11h8.5A9.4 9.4 0 0 0 13 2.5Z"/>',
hot:'<path d="M14 2c0 6-5 6-4 11-2-1-3-2-3-4-6 7-1 13 5 13s12-7 2-20Z"/><path d="M12 22c-4-2-2-5 1-7 1 3 3 5-1 7Z"/>',
search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
external:'<path d="M14 4h6v6M20 4 10 14M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4"/>',
close:'<path d="m6 6 12 12M18 6 6 18"/>', check:'<path d="m4 13 5 5L20 6" stroke-width="2.6"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.25" stroke-width="2.2"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
pin:'<path d="M5 20V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v15l-7-4Z"/>'
};
function icon(k,w=18){return '<svg width="'+w+'" height="'+w+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+svgPaths[k]+'</svg>'}
const titles={home:'Visão geral',compare:'Comparativo',questions:'Questões',sim:'Simulados',score:'Desempenho'};
const years=Object.keys(editions);
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const norm=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const fmt=v=>v.toLocaleString('pt-BR',{maximumFractionDigits:1});
const pc=(a,b)=>b?fmt(100*a/b)+'%':'–';
const unique=a=>[...new Set(a)];
const nameOf=(key,value)=>key==='subject'?disciplines[value]:value;
const yearTag=y=>y+' · '+editions[y].bank;
const group=(a,k)=>{const m=new Map();for(const i of a){if(!m.has(i[k]))m.set(i[k],[]);m.get(i[k]).push(i)}return [...m].map(([value,list])=>({value,list,name:nameOf(k,value),freq:unique(list.map(i=>i.year)).length})).sort((a,b)=>b.list.length-a.list.length||a.name.localeCompare(b.name,'pt-BR'))};
const recurring=(rows)=>group(rows,'topic').sort((a,b)=>b.freq-a.freq||b.list.length-a.list.length);
let view='home', chosen=years.slice(), withVoid=true, metric='pc', comparing='subject', showAll=false;
let compareTerm='',onlyCommon=false,scoreYear='2026', answers={},remember=true;
let page=1, qf={},revealed=false, origin=null;
const storageKey="radar-pcba-v1";
try{answers=JSON.parse(localStorage.getItem(storageKey))||{};if(typeof answers!=='object'||Array.isArray(answers))answers={}}catch{remember=false}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(answers))}catch{remember=false}}
const rows=()=>items.filter(i=>chosen.includes(i.year)&&(withVoid||i.key!=='X'));
const byYear=y=>items.filter(i=>i.year===y);
function nav(){
 $('#nav').innerHTML=Object.entries(titles).map(([k,t])=>'<button data-nav="'+k+'" '+(k===view?'aria-current="page"':'')+'>'+icon(k)+'<span class="full-label">'+t+'</span><span class="small-label">'+({home:'Início',compare:'Comparar',score:'Notas'}[k]||t)+'</span></button>').join('');
 $('#sources').innerHTML=icon('sources',17)+'<span>Fontes</span>';
}
function head(t,s){return `<section class="heading"><h1>${t}</h1><p>${s}</p></section>`}
function options(list,val){return list.map(([k,v])=>`<option value="${esc(k)}"${val===k?' selected':''}>${esc(v)}</option>`).join('')}
function yearsBar(aggregate=false){
 const all=chosen.length===years.length;
 return `<div class="toolbar"><div class="chips"><span class="label">${icon('filters',17)} Provas</span>
 ${[['all','Todas'],...years.map(y=>[y,yearTag(y)])].map(([y,t])=>`<button class="chip" data-year="${y}" aria-pressed="${y==='all'?all:!all&&chosen.includes(y)}">${t}</button>`).join('')}</div>
 <div class="act">${view==="home"?"":`<a class="pastLink" href="#acervo">${icon("clock",16)}Acervo histórico</a>`}${aggregate?'':'<button class="toggle" data-action="void" role="switch" aria-checked="'+withVoid+'"><span></span>Incluir anuladas</button>'}
 <button class="outline download" data-action="csv" title="Exportar questões filtradas em CSV">${icon('export',16)} Exportar CSV</button></div></div>`
}
const sectionTitle=(k,t)=>`<h2>${icon(k,21)}${t}</h2>`;
const btn=(t,k,cl='outline')=>`<button class="${cl}" data-action="${k}">${t}</button>`;
const link=(url,t)=>`<a class="ext" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${t}${icon('external',15)}</a>`;
const note=(t,cl='')=>`<div class="note ${cl}">${icon('info',17)}<span>${t}</span></div>`;
const warning=()=>role==='I'&&chosen.includes('2026')?note('O gabarito de 2026 é preliminar. As frequências descrevem os cadernos selecionados e não preveem a próxima prova.'):'';
const drill=(k,v,y='')=>`data-drill="${k}" data-value="${esc(v)}" data-in="${y}"`;
function ranking(a){
 const groups=group(a,'subject');
 return `<article class="panel ranking"><div class="panelhead">${sectionTitle('list','Incidência por disciplina')}
 <div class="seg" aria-label="Unidade do gráfico"><button data-metric="pc" aria-label="Percentual" aria-pressed="${metric==='pc'}">%</button><button data-metric="n" aria-label="Quantidade de questões" aria-pressed="${metric==='n'}">Qtd.</button></div></div>
 <p class="sub">Selecione uma disciplina para ver as questões.</p>
 <div class="bars">${groups.slice(0,showAll?groups.length:10).map(({name,value,list},j)=>`<button class="bar" ${drill('subject',value)} title="${list.length} de ${a.length} questões"><span>${name}</span><span class="track"><i style="width:${100*list.length/groups[0].list.length}%"></i></span><b>${metric==='pc'?pc(list.length,a.length):list.length}</b></button>`).join('')}</div>
 ${groups.length>10?btn(showAll?'Mostrar menos':'Ver todas as '+groups.length+' disciplinas','expand','more'):''}</article>`;
}
function donut(a){
 const spec=a.filter(i=>i.block==='Específicos').length, gen=a.length-spec,ratio=spec/a.length;
 const part=(t,n,c)=>`<button class="slice" ${drill('block',t)}><span><i style="background:${c}"></i>${t}</span><b>${n} <small>· ${pc(n,a.length)}</small></b></button>`;
 return `<article class="panel"><div class="panelhead">${sectionTitle('donut','Distribuição por bloco')}</div><div class="split">
 <div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true">${[['var(--teal)',ratio,0],['var(--blue)',1-ratio,-100*ratio]].map(([c,r,s])=>`<circle cx="60" cy="60" fill="none" r="51" pathLength="100" stroke="${c}" stroke-width="14" stroke-dasharray="${100*r-.65} 100" stroke-dashoffset="${s}" transform="rotate(-89 60 60)"/>`).join('')}</svg><strong>${a.length}</strong><span>questões</span></div>
 <div class="legend">${part('Específicos',spec,'var(--teal)')}${part('Gerais',gen,'var(--blue)')}</div></div></article>`
}
function topics(a){
 const top=recurring(a).slice(0,5);
 return `<article class="panel topics"><div class="panelhead">${sectionTitle('hot',chosen.length===1?'Temas mais cobrados':'Temas recorrentes')}</div>
 <p class="sub">${chosen.length>1?'Por presença nas provas selecionadas.':'Por quantidade de questões.'}</p>
 ${top.map(({value,freq,list})=>`<button class="topic" ${drill('topic',value)}><div>${value}<small>${list.length} ${list.length===1?'questão':'questões'}</small></div>${chosen.length>1?`<b>${freq}/${chosen.length} provas</b>`:''}</button>`).join('')}
 ${btn('Comparar todos os temas','topics','more')}</article>`
}
function home(a){
 return hero(a)+yearsBar()+`<div class="columns"><div class="stack">${ranking(a)}${commands(a)}</div><div class="stack">${donut(a)}${topics(a)}</div></div>`+insightPanel()+warning();
}
function commands(a){
 const available=chosen.filter(y=>y!=='2013');
 if(!available.length)return `<section class="panel">${sectionTitle('questions','Formato da prova')}<p>A prova de 2013 usou itens de certo ou errado. A comparação de comandos de múltipla escolha está disponível nas demais edições.</p></section>`;
 return `<section class="panel">${sectionTitle('questions','Como a banca pergunta')}<p class="sub">Questões com “incorreta” ou “exceto” no comando.</p>
 <div class="commands">${available.map(y=>{const set=a.filter(i=>i.year===y);let n=set.filter(i=>i.negative).length;return `<button ${drill('mode','negative',y)} ${n?'':'disabled'}><span>${yearTag(y)}</span><strong>${n} <small>de ${set.length}</small></strong></button>`}).join('')}</div>
 ${chosen.includes('2013')?'<small>Em 2013, o formato foi certo ou errado.</small>':''}</section>`
}
function comparison(a){
 return head('Comparativo','Compare o conteúdo das provas de Investigador por ano e banca.')+compareTabs()+yearsBar()+`<section class="panel"><div class="spread"><div class="seg big">
 ${[['subject','Disciplinas'],['topic','Temas'],['key','Gabaritos']].map(([k,t])=>`<button data-tab="${k}" aria-pressed="${k===comparing}">${t}</button>`).join('')}</div>
 ${comparing==='key'?'':`<div class="tabletools">${comparing==='topic'?searchbox('compareterm',compareTerm,'Buscar tema'):''}${chosen.length>1?`<label><input type="checkbox" id="common" ${onlyCommon?'checked':''}> Em todas as provas</label>`:''}</div>`}</div>
 <div id="matrix">${matrix(a)}</div></section>${warning()}`;
}
function matrix(a){
 if(comparing==='key')return keysView(a);
 const tt=comparing==='topic',gs=(tt?recurring(a):group(a,'subject')).filter(g=>(!onlyCommon||g.freq===chosen.length)&&(!tt||norm(g.name).includes(norm(compareTerm))));
 const max=Math.max(1,...gs.flatMap(g=>chosen.map(y=>g.list.filter(i=>i.year===y).length)));
 return `<p class="sub matrixsub">${gs.length} ${tt?(gs.length===1?'tema':'temas'):(gs.length===1?'disciplina':'disciplinas')} · As células mostram o número de questões. Selecione um valor para abrir a lista.</p>
 ${!gs.length?empty('Nenhum resultado com estes filtros.'):`<div class="scroll"><table class="heat"><thead><tr><th>${tt?'Tema':'Disciplina'}</th>${chosen.map(y=>`<th>${y}<small>${editions[y].bank}</small></th>`).join('')}<th>Total</th></tr></thead>
 <tbody>${gs.map(g=>`<tr><th><button ${drill(comparing,g.value)}>${g.name}</button></th>${chosen.map(y=>{const n=g.list.filter(i=>i.year===y).length;return '<td>'+(n?`<button ${drill(comparing,g.value,y)} style="background:rgba(9,176,153,${.07+.58*n/max});color:var(--ink)" title="${g.name} · ${y}">${n}</button>`:'–')+'</td>'}).join('')}<td><b>${g.list.length}</b></td></tr>`).join('')}</tbody></table></div>`}`;
}
function keysView(a){
 return `<p class="sub matrixsub">Frequência por resposta. Em 2013, C significa certo e E significa errado. As letras anteriores não indicam qual alternativa marcar.</p>`+chosen.map(y=>{
 const set=a.filter(i=>i.year===y);
 return `<div class="keyline"><strong>${yearTag(y)}<small>${editions[y].book} · ${y==='2026'?'Preliminar':y==='2018'?'Após recursos':'Definitivo'}</small></strong><div>${[...(y==='2013'?'CE':'ABCDE'),...(withVoid&&y!=='2026'?['X']:[])].map(k=>{
 const n=set.filter(i=>i.key===k).length;return `<button ${drill('key',k,y)}><small>${k==='X'?'Anuladas':k}</small><b>${n}</b></button>`
 }).join('')}</div></div>`}).join('')
}

const empty=t=>`<div class="empty">${t}</div>`;
const searchbox=(id,v,p)=>`<div class="search">${icon('search')}<input type="search" id="${id}" value="${esc(v)}" placeholder="${p}" aria-label="${p}"></div>`;
const select=(k,label,list,v)=>`<select aria-label="${label}" data-filter="${k}">${options([['',label],...list],v||'')}</select>`;
const statusOf=i=>i.key==='X'?'void':!answers[i.id]?'blank':answers[i.id]===i.key?'right':'wrong';
function includesTerm(i){
 const term=norm(qf.term||'');
 if(!term)return true;
 const id=term.match(/^q\s*0*([0-9]{1,3})$/);
 if(id)return i.n===Number(id[1]);
 return norm([disciplines[i.subject],i.title,i.year,editions[i.year].bank].join(' ')).includes(term);
}
function filtered(){
 return rows().filter(i=>['subject','year','topic','block','key'].every(k=>!qf[k]||qf[k]===i[k])&&(!qf.mode||(qf.mode==='negative'?i.negative:qf.mode===statusOf(i)))&&includesTerm(i)).sort((a,b)=>b.year-a.year||a.n-b.n);
}
function oldQuestions(){
 const list=Object.entries(disciplines).sort((a,b)=>a[1].localeCompare(b[1],'pt'));
 return `<div class="qintro"><div>`+head('Questões','Consulte o assunto e o gabarito de cada item. Para ler o enunciado, abra a página do caderno.')+`</div>${origin?btn('Voltar '+({home:'à visão geral',compare:'ao comparativo',score:'ao desempenho'})[origin.view],'back'):''}</div>`+yearsBar()+`<section class="panel"><div class="filters">${searchbox("term",qf.term||'','Buscar assunto ou Q12')}${select('subject','Todas as disciplinas',list,qf.subject)}${select('block','Todos os blocos',[['Gerais','Gerais'],['Específicos','Específicos']],qf.block)}${select('mode','Todos os itens',[['negative','Incorreta ou exceto'],['void','Anulados'],['right','Meus acertos'],['wrong','Meus erros'],['blank','Sem resposta']],qf.mode)}</div>
 ${qf.topic||qf.key?`<div class="activefilter">${btn((qf.topic||('Gabarito '+(qf.key==='X'?'anulado':qf.key)))+icon('close',15),'remove','chip active')}</div>`:''}
 <div class="spread qtools"><b id="count"></b><div>${btn('Limpar filtros','clear','textbtn')}${btn(revealed?'Ocultar gabarito':'Ver gabarito','reveal')}</div></div>
 <div id="qtable"></div></section>${warning()}`;
}
function listQuestions(){
 const set=filtered(),last=Math.max(1,Math.ceil(set.length/15));
 page=Math.min(page,last);
 $('#count').textContent=set.length+(set.length===1?' questão':' questões');
 $('#qtable').innerHTML=!set.length?empty('Nenhuma questão encontrada. Limpe os filtros ou escolha outras provas.'):`
 <div class="qlist">${set.slice((page-1)*15,page*15).map(i=>{
 const e=editions[i.year],s=statusOf(i);
 return `<div class="qrow"><div class="number"><b>Q${String(i.n).padStart(2,'0')}</b><small>${yearTag(i.year)}</small></div>
 <div class="itemname"><b>${i.title}</b><small>${disciplines[i.subject]} · ${e.book}${i.negative?' · Incorreta ou exceto':''}</small></div>
 <div class="answer">${s==='void'?'<span class="tag warn">Anulada</span>':`<button class="outline ${s}" data-answer="${i.id}">${answers[i.id]?'Minha · '+answers[i.id]:'Responder'}</button>${revealed?`<b class="tag" title="Gabarito ${i.year==='2026'?'preliminar':''}">${i.key}${i.year==='2026'?'*':''}</b>`:''}`}</div>
 ${link(e.url+'#page='+i.page,'Pág. '+i.page)}</div>`
 }).join('')}</div>
 <div class="pager"><button class="outline" data-step="-1" ${page===1?'disabled':''}>Anterior</button><span>${page} de ${last}</span><button class="outline" data-step="1" ${page===last?'disabled':''}>Próxima</button></div>`;
}
function oldScore(){
 const y=scoreYear,e=editions[y],set=byYear(y),valid=set.filter(i=>i.key!=='X'),done=valid.filter(i=>answers[i.id]),correct=done.filter(i=>i.key===answers[i.id]),mistakes=done.filter(i=>i.key!==answers[i.id]);
 return head('Meu desempenho','Resolva a prova pelo caderno original e registre suas respostas para identificar o que revisar.')+`
 <div class="toolbar"><div class="chips">${years.map(z=>`<button class="chip" data-scoreyear="${z}" aria-pressed="${z===y}">${yearTag(z)}</button>`).join('')}</div>${link(e.url,'Abrir caderno · '+e.book)}</div>
 <section class="panel"><div class="spread"><h2>${yearTag(y)} · ${e.book}</h2><div class="buttons">${btn('Colar respostas','paste','primary')}${btn('Limpar respostas','reset')}</div></div>
 <div class="stats results">${[[done.length+'/'+valid.length,'Respondidas'],[correct.length,'Acertos'],[mistakes.length,'Erros'],[pc(correct.length,done.length),'Aproveitamento']].map(([v,k])=>`<div><strong>${v}</strong><span>${k}</span></div>`).join('')}</div>
 <p class="sub">Acertos entre os itens respondidos, sem anuladas, pesos ou descontos. Este índice não equivale à nota oficial.</p>
 ${y==='2026'?note('A correção de 2026 usa o gabarito preliminar do Tipo 01, sujeito a alterações.'):''}</section>
 <div class="columns resultsgrid"><section class="panel">${sectionTitle('questions','Cartão de respostas')}<p class="sub">Selecione uma questão para registrar ou alterar sua resposta.</p>
 <div class="grid100">${set.map(i=>`<button class="${statusOf(i)}" data-answer="${i.id}" ${i.key==='X'?'disabled':''} aria-label="Questão ${i.n} · ${i.key==='X'?'anulada':answers[i.id]||'em branco'}">${i.n}<span>${i.key==='X'?'×':answers[i.id]||'·'}</span></button>`).join('')}</div>
 <div class="keydots"><span class="right">Acerto</span><span class="wrong">Erro</span><span class="void">Anulada</span></div></section>
 <section class="panel">${sectionTitle('score','Revisão por disciplina')}${done.length?`<p class="sub">Mais erros primeiro. A taxa mostra os acertos entre suas respostas.</p>${group(done,'subject').map(g=>({...g,err:g.list.filter(i=>statusOf(i)==='wrong').length})).sort((a,b)=>b.err-a.err).map(g=>`<button class="topic" data-review="${g.value}"><div>${g.name}<small>${g.err} ${g.err===1?'erro':'erros'} em ${g.list.length} ${g.list.length===1?'resposta':'respostas'}</small></div><b>${pc(g.list.length-g.err,g.list.length)}</b></button>`).join('')}${mistakes.length?btn('Rever meus erros','errors','more'):''}`:`<p>Ao registrar suas respostas, você verá a taxa de acertos e a quantidade de erros por disciplina.</p>`}
 ${note(remember?'Respostas salvas somente neste navegador.':'Armazenamento indisponível. As respostas ficam apenas nesta sessão.')}</section></div>`;
}
const dialog=$('#modal');
function openDialog(title,html){
 dialog.innerHTML=`<div class="spread"><h2 id="modaltitle">${title}</h2><button class="iconbtn" data-action="close" aria-label="Fechar">${icon('close',22)}</button></div>`+html;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function investigatorSources(){
 openDialog('Fontes e metodologia',`<p>Investigador de Polícia Civil da Bahia. A base inclui um caderno objetivo por edição. Cada item conta uma vez, sem peso de nota. Outras versões e discursivas ficam de fora.</p>
 ${years.map(y=>{const e=editions[y],voids=byYear(y).filter(i=>i.key==='X').map(i=>i.n);return `<div class="source"><b>${yearTag(y)} · ${e.book}</b>
 <small>${y==='2026'?'Gabarito preliminar transcrito pelo PassaPro, sujeito a alterações. As disciplinas foram identificadas pelo assunto das questões.':'Anuladas · '+voids.join(', ')+'.'} ${y==='2018'?'A questão 61 passou de C para A após recurso.':''}</small>
 <div>${link(e.url,'Prova (PDF)')}${link(e.url2,y==='2026'?'Preliminar':y==='2018'?'Gabarito inicial':'Gabarito definitivo')}${e.other?link(e.other,y==='2018'?'Retificação · p. 50':'Consulta AOCP'):''}</div></div>`}).join('')}
 <h3>Como interpretar os resultados</h3>
 <p>Os temas são classificações editoriais. Cada questão recebe uma disciplina e um tema principal, que pode aparecer em outras disciplinas. No comparativo, agrupamos os detalhes depois do ponto central pelo tema que os precede.</p>
 <p>Em 2013, agrupamos a redação oficial com Português e os itens por sequência temática. Em 2018, Leis Específicas entra em Legislação Geral. Legislação Penal Extravagante e Legislação Extravagante compartilham a mesma categoria. Em 2026, o caderno identifica os blocos e usamos a sequência temática para delimitar as matérias.</p>
 <p>A incidência divide a quantidade da disciplina pelo total filtrado. As barras são proporcionais à disciplina mais frequente. O filtro de anuladas altera os totais. A análise de comandos considera apenas os termos exatos “incorreta” e “exceto” no enunciado das provas de múltipla escolha.</p>
 <p>As páginas indicam a posição no PDF. Em alguns celulares o leitor pode abrir o caderno na primeira página. O histórico não permite estimar a probabilidade de cobrança futura.</p>`)
}
function answer(id){
 const i=items.find(j=>j.id===id);if(!i||i.key==='X')return;
 const e=editions[i.year],v=answers[i.id],letters=i.year==='2013'?'CE':'ABCDE';
 openDialog('Questão '+i.n+' · '+i.year,`<p>${disciplines[i.subject]} · ${e.bank} · ${e.book}</p>
 <h3>${i.title}</h3>${link(e.url+'#page='+i.page,'Ler a questão · pág. '+i.page)}<p>Qual foi a sua resposta?</p>
 <div class="choices">${[...letters].map(l=>`<button data-pick="${l}" data-id="${id}" aria-pressed="${v===l}">${i.year==='2013'?(l==='C'?'Certo':'Errado'):l}</button>`).join('')}</div>
 ${v?`<p class="outcome ${statusOf(i)}">${v===i.key?'Acertou':'Errou'} · Gabarito ${i.year==='2026'?'preliminar ':''}${i.key}</p>`:''}
 <div class="spread">${v?`<button class="textbtn" data-pick="" data-id="${id}">Apagar resposta</button>`:'<span></span>'}
 ${view==='score'&&byYear(i.year).some(j=>j.n>i.n&&j.key!=='X')?`<button class="primary" data-answer="${i.year}-${byYear(i.year).find(j=>j.n>i.n&&j.key!=='X').n}">Próxima questão</button>`:btn('Concluir','close','primary')}</div>`);
}
function paste(){
 const y=scoreYear;openDialog('Colar respostas · '+y,`<p>Use ${y==='2013'?'C ou E':'A, B, C, D ou E'}. Comece pela questão 1 e use um traço (-) para cada item em branco ou anulado. Espaços e quebras de linha são ignorados.</p>
 <textarea id="pasted" rows="5" placeholder="${y==='2013'?'CE-EC':'AB-EC'}" aria-label="Respostas"></textarea>
 <p id="pastecount" class="sub" role="status">Cole até 100 posições. Só as posições informadas serão substituídas.</p>
 <div class="buttons">${btn('Cancelar','close')}<button class="primary" id="apply" data-action="apply" disabled>Corrigir</button></div>`);$('#pasted').focus()
}
function pasteValue(){
 const val=$('#pasted').value.toUpperCase().replace(/\s/g,'');
 return val.length<=100&&(scoreYear==='2013'?/^[CE-]+$/:/^[ABCDE-]+$/).test(val)?val:null;
}
function exportCSV(){
 if(role!=='I'||(view==='compare'&&globalTable))return profileCSV();
 const data=view==='questions'?filtered():rows();
 if(!data.length){notify('Nenhuma questão para exportar.');return}
 const lines=[['Ano','Banca','Caderno','Questão','Bloco','Disciplina','Tema','Detalhe','Incorreta ou exceto','Gabarito','Situação','Minha resposta','Caderno original'],...data.map(i=>{const e=editions[i.year];return [i.year,e.bank,e.book,i.n,i.block,disciplines[i.subject],i.topic,i.title.split(' · ')[1]||'',i.year==='2013'?'Não se aplica':i.negative?'Sim':'Não',i.key==='X'?'Anulada':i.key,i.year==='2026'?'Preliminar':'Após recursos',answers[i.id]||'',e.url+'#page='+i.page]})];
 const blob=new Blob(['\uFEFF'+lines.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8;'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Radar-PCBA-'+chosen.join('-')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);notify(data.length+' questões exportadas.');
}
let timer;
function notify(t){const el=$('#announce');el.textContent=t;clearTimeout(timer);timer=setTimeout(()=>el.textContent='',3000)}
// On short screens keep the floating tutor clear of the banner and career tabs.
const coverObserver=typeof IntersectionObserver==='function'
 ?new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('pastIntro',!entry.isIntersecting)
 },{rootMargin:'90px 0px 0px'}):null;
function render(top=false){
 $('#cargo').value=role;
 $('#cargo').hidden=view==='home';
 nav();let a=rows();
 $('#main').innerHTML=screen(a);
 if(coverObserver){
  coverObserver.disconnect();
  const intro=$('.coverIntro');
  if(intro)coverObserver.observe(intro)
 }
 if($('#account-score'))loadAccountScore();
 if(view==='questions'&&archiveMode&&role==='I')listQuestions();
 if(view==='questions'&&!archiveMode&&currentPractice==null)listStore();
 if(top)window.scrollTo(0,0)
}
function move(k,top=true){
 if(typeof location!=='undefined' && ['#acervo','#desempenho'].includes(location.hash) && location.hash!==(k==='past'?'#acervo':k==='score'?'#desempenho':''))history.replaceState(null,'',location.pathname+location.search);
 view=k;render(top)
}
function openQuestions(k,v,y=''){
 archiveMode=true;
 origin={view,chosen:chosen.slice(),withVoid,scroll:window.scrollY};if(y)chosen=[y];
 qf={[k]:v};page=1;revealed=k==='key';move('questions')
}
function resetQuery(){origin=null;page=1;qf={};revealed=false}
function changeYear(y){
 if(y==='all')chosen=years.slice();
 else if(chosen.length===years.length)chosen=[y];
 else if(chosen.includes(y))chosen=chosen.length===1?years.slice():chosen.filter(z=>z!==y);
 else chosen=years.filter(z=>chosen.includes(z)||z===y);
 page=1;render();
}
function review(subject){
 archiveMode=true;
 origin={view,chosen:chosen.slice(),withVoid,scroll:window.scrollY};
 const hasErrors=byYear(scoreYear).some(i=>i.subject===subject&&statusOf(i)==='wrong');
 chosen=[scoreYear];qf={subject,mode:hasErrors?'wrong':'right'};page=1;revealed=true;move('questions')
}
function shareRadar(){
 const url=document.querySelector('meta[property="og:url"]').content;
 const text=[document.title,'A banca deixa pistas. Você consegue decifrá-las?','Tutor IA grátis','Questões e simulados ilimitados para Investigador, Escrivão e Delegado (Projeto Delta). Crie sua conta grátis para usar o tutor e acompanhar seu desempenho. Compare as provas de 2013 a 2026 e explore o acervo histórico da PCBA.','Desenvolvido por Pedro Henrique com o auxílio de ferramentas da OpenAI.',url].join('\n\n');
 const whatsapp='https://wa.me/?text='+encodeURIComponent(text);
 openDialog('Compartilhar o Radar',`<p>Copie a mensagem ou abra o WhatsApp para escolher quem vai recebê-la.</p>
  <textarea readonly id="shareText" aria-label="Mensagem para compartilhar">${esc(text)}</textarea>
  <div id="shareStatus" role="status"></div>
  <div class="buttons" id="shareActions"><button class="outline" data-action="copyRadar">Copiar mensagem</button><a class="primary" target="_blank" rel="noopener noreferrer" href="${esc(whatsapp)}">Abrir WhatsApp</a></div>`)
}
async function copyRadar(){
 const text=$('#shareText'),status=$('#shareStatus');
 try{
   await navigator.clipboard.writeText(text.value);
   status.textContent='Mensagem e link copiados.'
 }catch{
   text.focus();text.select();text.setSelectionRange(0,text.value.length);
   status.textContent='Texto selecionado. Use a opção Copiar do seu aparelho.'
 }
}
const actions={
 shareRadar,copyRadar,
 back(){const prev=origin;resetQuery();chosen=prev.chosen;withVoid=prev.withVoid;move(prev.view);window.scrollTo(0,prev.scroll)},
 sources:()=>sources(), csv:exportCSV,close:()=>dialog.close(),paste,
 void(){withVoid=!withVoid;if(qf.mode==='void')qf.mode='';if(qf.key==='X')qf.key='';page=1;render()},
 expand(){showAll=!showAll;render()},
 topics(){globalTable=false;compareTerm='';onlyCommon=false;comparing='topic';move('compare')},
 remove(){delete qf.topic;delete qf.key;page=1;render()},
 clear(){resetQuery();withVoid=true;chosen=years.slice();render()},
 reveal(){revealed=!revealed;render()},
 errors(){openQuestions('mode','wrong',scoreYear)},
 reset(){openDialog('Limpar respostas de '+scoreYear+'?',`<p>Isso apaga somente as suas respostas desta prova neste navegador.</p><div class="buttons">${btn('Cancelar','close')}${btn('Apagar respostas','erase','primary')}</div>`)},
 erase(){byYear(scoreYear).forEach(i=>delete answers[i.id]);save();dialog.close();render()},
 apply(){let val=pasteValue();if(!val)return;
 [...val].forEach((v,index)=>{const i=byYear(scoreYear)[index];if(v==='-'||i.key==='X')delete answers[i.id];else answers[i.id]=v});
 save();dialog.close();render();notify('Respostas corrigidas.')}
};
document.addEventListener('click',ev=>{
 const t=ev.target.closest('button,[data-nav]');if(!t||t.disabled)return;
 const d=t.dataset;
 if(d.career){
  if(roleKeys.includes(d.career)&&role!==d.career){
   switchRole(d.career,false);
   $('.careerTabs [aria-pressed="true"]')?.focus({preventScroll:true});
  }
  return
 }
 if(d.nav){ev.preventDefault();navigate(d.nav);return}
 if(d.action)return actions[d.action]();
 if(d.study)return studyAction(d);
 if(d.year)return changeYear(d.year);
 if(d.metric){metric=d.metric;render()}
 if(d.tab){comparing=d.tab;onlyCommon=false;compareTerm='';render()}
 if(d.drill)return openQuestions(d.drill,d.value,d.in);
 if(d.scoreyear){scoreYear=d.scoreyear;render()}
 if(d.step){page+=Number(d.step);listQuestions();$('.qtools').scrollIntoView({block:'start'})}
 if(d.answer)return answer(d.answer);
 if(d.review)return review(d.review);
 if(d.pick!==undefined){if(d.pick)answers[d.id]=d.pick;else delete answers[d.id];save();render();answer(d.id)}
});
document.addEventListener('input',ev=>{
 let el=ev.target;
 if(el.id==='term'){qf.term=el.value;page=1;listQuestions()}
 if(el.id==='compareterm'){compareTerm=el.value;$('#matrix').innerHTML=matrix(rows())}
 if(el.id==='pasted'){
 const val=pasteValue();$('#apply').disabled=!val;$('#pastecount').textContent=val?'Serão atualizadas as posições 1 a '+val.length+'. Itens anulados serão ignorados.':'Confira as letras e o limite de 100 posições. Use apenas um traço para cada espaço em branco.';
 }
});
document.addEventListener('change',ev=>{
 const el=ev.target;
 if(el.id==='cargo'){switchRole(el.value);return}
 if(el.id==='common'){onlyCommon=el.checked;$('#matrix').innerHTML=matrix(rows())}
 if(el.dataset.filter){qf[el.dataset.filter]=el.value;if(qf.mode==='void'&&!withVoid){withVoid=true}page=1;render()}
});
