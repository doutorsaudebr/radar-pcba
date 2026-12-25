type Cadastro = {name:string|null; email:string; created:number};
type CadastroPage = {
  total:number; today:number; week:number; matches:number;
  query:string; page:number; pageSize:number; entries:Cadastro[];
};

const escape = (s:string) => s.replaceAll("&","&amp;").replaceAll("<","&lt;")
  .replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const number = new Intl.NumberFormat("pt-BR");
const count = (n:number) => number.format(n);
const clock = new Intl.DateTimeFormat("pt-BR",{
  timeZone:"America/Bahia", dateStyle:"short", timeStyle:"short"
});
function row(item:Cadastro) {
  const stamp = new Date(item.created);
  return `<tr>
    <th scope="row">${item.name?.trim()? `<bdi>${escape(item.name)}</bdi>` : '<span class="muted">Nome não informado</span>'}</th>
    <td><bdi>${escape(item.email)}</bdi></td>
    <td><time datetime="${stamp.toISOString()}">${clock.format(stamp)}</time></td>
  </tr>`;
}

type Budget={cap:number;total:number;pending:number;completed:number;available:boolean};
const currency=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:4});
const dollars=(micros:number)=>currency.format(micros/1_000_000);
function tutorBudget(budget:Budget|null){
  if(!budget)return '<p class="hint" id="tutor-uso">Não foi possível consultar o consumo do Tutor IA.</p>';
  const {total,pending,completed,cap,available}=budget;
  const remaining=Math.max(0,cap-total);
  return `<section class="budget" id="tutor-uso" aria-labelledby="usage-title">
    <div class="title"><h2 id="usage-title">Consumo do Tutor IA</h2><a href="/#tutor">Abrir tutor</a></div>
    <p>GPT-6.3 Astra · Esforço médio ou máximo conforme a pergunta · Até 22/01/2027 às 21h na Bahia</p>
    <div class="meter"><strong>${dollars(total-pending)} de ${dollars(cap)}</strong>
    <span>${count(completed)} ${completed===1?'resposta concluída':'respostas concluídas'}</span></div>
    <progress aria-label="Orçamento usado e reservado" value="${Math.min(total,cap)}" max="${cap}"></progress>
    <div class="meter"><span>Reservado ${dollars(pending)}</span><span>Disponível ${dollars(remaining)}</span></div>
    ${available?'':'<p class="pause">O valor disponível não cobre a reserva para outra consulta. O modo local continua disponível.</p>'}
    <p>Estimativa das consultas desde a ativação deste controle. A reserva cobre consultas em andamento ou sem confirmação de uso. Confira o valor faturado no <a href="https://platform.openai.com/usage" target="_blank" rel="noopener noreferrer">painel da OpenAI</a>.</p>
  </section>`;
}
export function renderCadastros(data:CadastroPage,budget?:Budget|null):string {
  const {total,today,week,matches,page,pageSize,entries}=data;
  const query=escape(data.query);
  const pages=Math.max(1,Math.ceil(matches/pageSize));
  const start=(page-1)*pageSize;
  const summary=matches===0?'Nenhum cadastro':matches===1?'1 cadastro':
    `${count(start+1)}–${count(start+entries.length)} de ${count(matches)} cadastros`;
  const pager=pages<=1?'':`<nav aria-label="Páginas de cadastros">
    <form method="post" action="/cadastros" autocomplete="off">
      <input type="hidden" name="q" value="${query}">
      <button name="page" value="${page-1}"${page<=1?' disabled':''}>Anterior</button>
      <span>Página ${count(page)} de ${count(pages)}</span>
      <button name="page" value="${page+1}"${page>=pages?' disabled':''}>Próxima</button>
    </form>
  </nav>`;
  const empty=query?
    '<h3>Nenhum resultado</h3><p>Confira a grafia ou busque por parte do nome ou e-mail.</p>':
    '<h3>Ainda não há cadastros confirmados</h3><p>Quem já usava o Radar aparece aqui quando voltar e confirmar o cadastro.</p>';
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <meta name="referrer" content="same-origin">
  <title>Cadastros | Radar IA PCBA</title>
  <link rel="icon" href="/mark.svg">
  <link rel="stylesheet" href="/cadastros.css">
</head>
<body>
<header><div class="wrap">
  <a class="brand" href="/"><img src="/mark.svg" alt="" width="34" height="34"><span>Radar IA <b>PCBA</b><small>Inteligência de Provas</small></span></a>
  <a class="back" href="/">Voltar ao Radar</a>
</div></header>
<main class="wrap">
  <div class="title"><h1>Cadastros</h1>
    <span class="access"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>Somente o desenvolvedor</span>
  </div>
  <dl aria-label="Cadastros confirmados, uma vez por conta">
    <div><dt>Total de alunos</dt><dd>${count(total)}</dd></div>
    <div><dt>Hoje</dt><dd>${count(today)}</dd></div>
    <div><dt>Últimos 7 dias</dt><dd>${count(week)}</dd></div>
  </dl>
  <p class="hint">Cada conta é contada uma vez. Os últimos 7 dias incluem hoje, no horário da Bahia.</p>
  ${budget===undefined?"":tutorBudget(budget)}
  <section aria-labelledby="students">
    <div class="tools">
      <div><h2 id="students">Alunos cadastrados</h2><p>${summary}${matches>1?' · Mais recentes primeiro':''}</p></div>
      <form role="search" method="post" action="/cadastros" autocomplete="off">
        <label for="q">Buscar por nome ou e-mail</label>
        <input type="search" name="q" id="q" maxlength="180" value="${query}" placeholder="Nome ou e-mail" autocomplete="off" spellcheck="false" autocapitalize="none">
        <input type="hidden" name="page" value="1">
        <button class="primary" type="submit">Buscar</button>
        ${query?'<a href="/cadastros">Limpar</a>':''}
      </form>
    </div>
    ${entries.length?`<table aria-label="Alunos cadastrados, do cadastro mais recente ao mais antigo">
      <thead><tr><th scope="col">Nome</th><th scope="col">E-mail</th><th scope="col">Data do cadastro</th></tr></thead>
      <tbody>${entries.map(row).join("")}</tbody>
    </table>${pager}`:`<div class="empty">${empty}</div>`}
  </section>
</main>
</body></html>`;
}
