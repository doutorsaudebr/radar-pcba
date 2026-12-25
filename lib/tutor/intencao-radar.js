// Classificador supervisionado local para dúvidas de estudo da PCBA.
// Treina só com os exemplos autorais abaixo, sem armazenar consultas.
// O escore é uma medida de similaridade, não uma probabilidade calibrada.
function radarIntent(text){return radarIntentModel(text);}
const radarIntentModel = (() => {
  const corpus = {
    incidencia: `
      incidência|mais cobrado|o que mais cai|assuntos mais recorrentes|quais matérias mais caíram
      quais temas apareceram mais|o que caiu em 2022|disciplinas mais cobradas para investigador|frequência de cobrança|padrão da banca em 2018|padrão da prova|cargos que mais cobraram
      quantas questões de penal|quantas questões de administrativo para delegado em 2026|quantas de português caíram
      como foi a prova de 2018|peso por disciplina|ranking de matérias|padrões de prova|análise das provas anteriores
      estatísticas por ano|quais os padrões|raio x da prova de escrivão|temas frequentes de processo penal
      distribuição das questões|percentual de direito constitucional|qual foi a incidência de lógica em 2013
      resumo da prova de delegado|o que a banca cobra|perfil da banca|assunto que mais aparece na prova
      o que caiu para escrivão|total de itens por ano|histórico de cobrança|quantas questões tem a prova
      quais foram as matérias de investigador|como foi a cobrança em 2026|o que já foi cobrado|analisar incidência
    `,
    comparar: `
      comparar|comparativo|diferença entre provas|compare os cargos|diferenças entre investigador e escrivão
      delegado versus investigador|investigador x escrivão|comparar delegado com investigador|o que mudou de 2018 para 2022
      2022 e 2026|2013 vs 2018|qual é a diferença entre os anos|compare as bancas|comparação entre edições
      compare penal em 2022 e 2026|qual cargo teve mais penal|qual ano teve mais questões de português
      o que mudou na última prova|como evoluiu a cobrança de penal|tendência de cobrança|comparar duas matérias
      evolução por ano|mudança de perfil entre as bancas|diferenças na prova de delegado|quais temas cresceram
      o que aumentou e o que diminuiu|faça um paralelo das provas|comparar incidência por cargo
    `,
    simulado: `
      simulado|simulados|montar simulado|criar simulado para delegado|começar um simulado|simulado de dez questões
      novo simulado cronometrado|simular uma prova|prova simulada|simulado completo para escrivão
      quero fazer uma prova|iniciar prova de 100 questões|teste cronometrado|simulado de penal com 20 perguntas
      simulado rápido|monte uma prova de investigador|simulado de 2026|abrir simulados|fazer um simulado agora
      gerar um simulado estilo IBFC|simulado misto|prova treino com tempo|simular concurso|mini simulado
    `,
    treinar: `
      treinar|treino|praticar|exercícios|questões|resolver questões|questões sobre inquérito|treino de português
      banco de questões|buscar questões|filtrar por matéria|praticar penal|treinar arquivologia para escrivão
      questões para investigador|quero cinco exercícios de lógica|me dê uma questão|abra o banco de questões
      quero resolver itens de penal|questões comentadas|lista de exercícios|ver perguntas|questões para estudar
      questões de concurso|fazer 10 questões de processo penal|treinar com questões inéditas|próxima pergunta
      achar questão de arquivologia|praticar exercícios|questão do dia|me teste em constitucional|criar perguntas
    `,
    desempenho: `
      desempenho|meu progresso|minhas estatísticas|meus resultados|minha evolução|minhas notas
      como estou indo|onde estou errando|quantas acertei|o que errei|meus erros|taxa de acerto|meu aproveitamento
      revisar erros|caderno de erros|refazer questões erradas|quantas questões já resolvi|meus pontos fracos
      desempenho por matéria|meu histórico de simulados|resultado do simulado|minha pontuação na prova
      quais matérias eu erro mais|no que preciso melhorar|quanto melhorei|erros em penal|meu percentual de acertos
      como foi meu último simulado|ver meu rendimento|comparar meu progresso|balanço dos meus estudos
    `,
    explicar: `
      explique|explicação|como resolver essa questão|por que essa resposta está certa|não entendi a questão
      explique a alternativa correta|justifique a resposta|qual é o gabarito dessa questão|resolução passo a passo
      conceito de tipicidade|o que significa inquérito policial|defina dolo|o que é prisão preventiva
      explique processo penal|resuma a matéria|resumo de direito penal|me ensine sobre crase
      diferença entre furto e roubo|diferencie dolo e culpa|como funciona a ação penal|dê exemplo de flagrante
      comentar a questão|por que errei essa questão|por que errei a alternativa|explique por que eu errei|tirar dúvida de conteúdo|explicação do exercício
      como calcular a média|entender essa alternativa|me explique o artigo 5|explique o tema|explique o gabarito
    `,
    plano: `
      plano de estudos|criar plano|o que estudar|por onde começar|o que priorizar|prioridades de estudo
      cronograma para investigador|estratégia de preparação|organizar estudos|sugestão de revisão|revisar matérias primeiro|quais conteúdos priorizar
      roteiro de estudos|quais matérias devo revisar|o que estudar hoje para delegado|como estudar penal
      quais temas estudar primeiro|como me preparar|agenda de estudo semanal|plano de revisão de 30 dias
      monte uma rotina|orientação de estudos|montar ciclo de estudos|recomende uma matéria
      quero estudar para escrivão|me ajude a planejar a semana|como dividir meu tempo|em que focar
      o que revisar antes da prova|me recomende o que estudar|tenho uma hora por dia|plano personalizado
    `,
    fontes: `
      fontes|cadernos|pdf|link das provas|baixar prova|provas anteriores em pdf|caderno original
      fontes dos dados|como foi feita a análise|de onde vêm as estatísticas|metodologia da análise|como analisaram a prova|como analisam os dados
      quais foram as provas usadas|quais são as fontes|de onde vieram as questões|provas oficiais
      abrir prova de 2022|consultar a prova de investigador de 2026|onde encontro o caderno de delegado
      link do gabarito oficial|gabaritos das provas anteriores|prova original de 2013|arquivo de provas
      de onde saíram os números|origem dos dados|acessar cadernos antigos|quero baixar o pdf da banca
    `,
    saudacao: `
      oi|olá|olá radar|bom dia|boa noite|boa tarde|tudo bem|oi tudo certo|e aí|obrigado|obrigada
      valeu|olá como vai|o que você faz|que pode fazer por mim|o que fazer aqui|como você pode me ajudar|ajuda|quais são suas funções
    `,
    outro: `
      pcba|investigador|escrivão|delegado|polícia civil|2026|penal|prova|provas anteriores|concurso
      quando sai o próximo edital|inscrições|salário de investigador|qual o prazo de inscrição|idade máxima
      resultado oficial do concurso|nota de corte|local de prova|data da próxima prova|quantas vagas
      qual banca vai organizar|nomeação|quando será a prova|resultado do concurso|fui aprovado
      não quero simulado|não quero treinar|edital novo|taxa de inscrição|qual é o salário|requisitos do cargo
    `
  };
  const stop=new Set('a ao aos a as o os da das de do dos e em na nas no nos para pra pro com por me uma um uns umas voce vcs sobre favor poderia pode queria quero gostaria mostrar mostre diga saber aqui oiie radar ia'.split(' '));
  const aliases=new Map();
  for(const group of [
    'cobrar cobra cobrada cobradas cobrado cobrados cobranca','cair caiu cairam cai caem caindo',
    'comparar compare comparativo comparacao compara comparando paralelos paralelo vs versus',
    'diferenca diferencas diferencie','mudar mudou mudancas','ano anos edicao edicoes',
    'questao questoes pergunta perguntas item itens','prova provas','materia materias disciplina disciplinas conteudo conteudos',
    'tema temas assunto assuntos topico topicos','simulado simulados simular simule simula',
    'treino treinar treine praticar pratica exercicio exercicios','explicar explique explica explicacao expliquei',
    'estudo estudos','plano planos planejar planejamento','erro erros erradas errada errei errando',
    'padrao padroes', 'gabarito gabaritos','caderno cadernos','fonte fontes','oficial oficiais','acerto acertos acertei',
    'quantos quantas quanto quantos','pdf pdfs','inicio iniciar inicie comecar comece',
    'criar crie monte montar gere gerar faca','analise analisar analisa analisou analisaram analisam','link links','baixar baixe download'
  ]) for(const term of group.split(' ')) aliases.set(term,group.split(' ')[0]);
  const normalize=q=>q.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  function terms(q) {
    const clean=q.replace(/^(?:(?:oi+|ola|boa tarde|bom dia|boa noite|tudo bem|tudo certo)\b *)+/,'').trim()||q;
    const effective=clean.split(' ').every(w=>stop.has(w))?q:clean;
    const tokens=effective.replace(/\b(?:investigador(?:a|es)?|escrivao|escrivaes|escriva|delegad[oa]s?)\b/g,'cargo')
      .replace(/\b20(?:13|18|22|26)\b/g,'edicaoano').replace(/\b\d+\b/g,'numero')
      .replace(/\b(?:direito )?(?:processo penal|processual penal|penal|administrativo|constitucional|raciocinio logico|portugues|arquivologia|informatica|logica|criminologia|estatistica|matematica|medicina legal|contabilidade|legislacao estadual|direitos humanos)\b/g,'disciplinaalvo')
      .split(' ').filter(w=>w&&!stop.has(w));
    return tokens.map(w=>aliases.get(w)||w);
  }
  function features(words){
    const v=new Map();
    for (const w of words) {
      const weight=/^(cargo|edicaoano|disciplinaalvo|numero|pcba)$/.test(w)?.55:
        /^(padrao|simulado|treino|comparar|explicar|plano|pdf|fonte|cronograma|erro|desempenho|baixar|cair|cobrar|incidencia|acerto|progresso|estudar)$/.test(w)?1.95:1;
      v.set(w,weight);
      if(w.length>=4) {
        const s='^'+w+'$';
        for(let j=0;j<w.length;j++)v.set('#'+s.slice(j,j+3),weight/Math.sqrt(w.length));
      }
    }
    if(words.filter(w=>w==='edicaoano').length>=2)v.set('parAnos',3);
    if(words.filter(w=>w==='cargo').length>=2)v.set('parCargos',3);
    return v;
  }
  let model;
  function fit(){
    const samples=[],df=new Map();
    for(const [label,phrases] of Object.entries(corpus)){
      for(const phrase of phrases.split(/[|\n]/)) {
        const f=features(terms(normalize(phrase)));
        if(!f.size)continue;
        samples.push([label,f]);
        for(const k of f.keys())df.set(k,(df.get(k)||0)+1);
      }
    }
    function vector(f){
      let n=0;
      for(const [k,v] of f) {
        const w=v*(df.has(k)?1+Math.log((samples.length+1)/(df.get(k)+1)):3.7);
        f.set(k,w);n+=w*w;
      }
      if(n)for(const [k,v] of f)f.set(k,v/Math.sqrt(n));
      return f;
    }
    for(const [,v] of samples)vector(v);
    return {samples,vector};
  }
  return function radarIntent(text) {
    const reject={intent:'outro',confidence:0};
    if(typeof text!=='string'||!text.trim()||text.length>650)return reject;
    const q=normalize(text).replace(/\b(?:essa|esta|essa mesma) alternativa\b/g,'alternativa');
    if(/\b(?:inscri[cç]ao|salario|vagas|nomeacao|previsao|requisitos|edital novo|nota de corte|nao quero)\b/.test(q))return reject;
    const words=terms(q);
    if(!words.length||words.length>38)return reject;
    if(!model) model=fit();
    const query=model.vector(features(words));
    const similarities=new Map();
    for(const [label,vec] of model.samples) {
      let sim=0;
      for (const [k,v] of vec)sim+=v*(query.get(k)||0);
      if(sim<.2)continue;
      if(!similarities.has(label)) similarities.set(label,[]);
      similarities.get(label).push(sim);
    }
    const ranks=[];
    for(const [intent,scores] of similarities) {
      const [a,b=0,c=0]=scores.sort((a,b)=>b-a);
      ranks.push({intent,sim:a,vote:.77*a+.15*b+.08*c});
    }
    ranks.sort((a,b)=>b.vote-a.vote);
    const winner=ranks[0];
    if(!winner||winner.intent==='outro'||winner.sim<.49)return reject;
    const margin=1-(ranks[1]?.vote||0)/winner.vote;
    if(margin<.12&&winner.sim<.999)return reject;
    const confidence=.7*winner.sim+.3*Math.min(1,margin*2.5);
    return confidence<.52?reject:{intent:winner.intent,confidence:Math.min(.99,Math.round(1000*confidence)/1000)};
  };
})();
