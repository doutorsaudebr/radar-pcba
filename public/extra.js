// Exercícios autorais. Cada registro descreve um caso ou contrasta uma regra com um erro comum.
function extras(add) {
  let state=710203;
  function mix(a) {
    const b=a.slice();
    for(let k=b.length-1;k>0;k--){
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      const j=Math.floor((state/4294967296)*(k+1));
      [b[k],b[j]]=[b[j],b[k]];
    }
    return b;
  }
  const arq='Arquivologia', eq='Igualdade Racial e de Gênero';
  const nums=['I','II','III','IV','V'];
  const range=n=>Array.from({length:n},(_,k)=>k);
  const lines=s=>s.trim().split('\n').map(x=>x.split('|'));
  const listed=(xs,id)=>xs.map((x,k)=>nums[k]+'. '+x[id]).join('\n');
  const combos=(n,size,limit)=>{
    const pool=[];
    function choose(start,path){
      if(path.length===size){pool.push(path);return;}
      for(let i=start;i<n;i++)choose(i+1,path.concat(i));
    }
    choose(0,[]);
    const uses=range(n).map(()=>0),taken=[];
    for(let k=0;k<limit;k++){
      const score=p=>p.reduce((s,i)=>s+uses[i],0);
      const p=mix(pool).sort((a,b)=>score(a)-score(b))[0];
      pool.splice(pool.indexOf(p),1);
      p.forEach(i=>uses[i]++);
      taken.push(mix(p));
    }
    return taken;
  };
  function put(d,t,s,p,right,other,ex) {
    const a=nums.includes(right)?nums.slice():mix([right,...other]);
    if(a.length!==5 || new Set(a).size!==5) throw Error(p);
    add(d,t,p,a,a.indexOf(right),ex,d===arq?'E':'IED',s);
  }
  function cases(d,t,s,intro,task,raw) {
    const a=lines(raw);
    for (const [caseText,key,note] of a)
      put(d,t,s,intro+' '+caseText+(caseText.endsWith('?')||/Identifique |Indique o artigo|Nomeie |Classifique |Identifique a forma/.test(intro+' '+caseText)?'':' '+task),key,mix(a.filter(x=>x[1]!==key)).slice(0,4).map(x=>x[1]),note);
    for (const [i,j] of combos(a.length,2,a.length)) {
      const [x,y]=[a[i],a[j]], [w,z]=mix(a.filter((_,k)=>k!==i&&k!==j));
      const pair=(l,r)=>l[1]+' / '+r[1];
      put(d,t,s,intro+' Identifique as respostas de I e II, nessa ordem.\n'+listed([x,y],0),
         pair(x,y),mix([pair(y,x),pair(x,z),pair(w,y),pair(w,z),pair(x,w),pair(z,y)]).slice(0,4),
         'I. '+x[1]+'. '+x[2]+' II. '+y[1]+'. '+y[2]);
    }
    for(const indices of combos(a.length,3,a.length)) {
      const xs=indices.map(i=>a[i]);
      const masks=mix(range(8)).slice(0,5);
      const answer=masks[0];
      const proposition=xs.map((x,k)=>{
        const wrong=mix(a.filter(z=>z!==x))[0];
        return nums[k]+'. '+x[0]+' Resposta proposta — '+((answer>>k)&1?x:wrong)[1]+'.';
      });
      put(d,t,s,intro+' Julgue as associações e assinale a sequência de verdadeiras (V) e falsas (F).\n'+proposition.join('\n'),
        ...sequences(masks,3),xs.map((x,k)=>nums[k]+'. '+x[1]+'. '+x[2]).join(' '));
    }
  }
  function sequences(masks,n) {
    const seq=masks.map(m=>range(n).map(k=>(m>>k)&1?'V':'F').join(' – '));
    return [seq[0],seq.slice(1)];
  }
  function rules(d,t,s,intro,raw) {
    const a=lines(raw);
    for(const indexes of combos(a.length,5,a.length)){
      const xs=indexes.map(i=>a[i]), odd=(state>>>12)%2;
      const right=xs[0][odd],other=xs.slice(1).map(x=>x[1-odd]);
      const note=odd?'Correção — '+xs[0][0]:xs[0][2];
      const opts=mix([right,...other]);
      const index=opts.indexOf(right);
      put(d,t,s,intro+' Indique a única afirmação '+(odd?'INCORRETA.':'correta.')+'\n'+opts.map((v,k)=>nums[k]+'. '+v).join('\n'),nums[index],nums.filter((v,k)=>k!==index),note);
    }
    for (const n of [3,4]) for(const indexes of combos(a.length,n,a.length)){
      const xs=indexes.map(i=>a[i]),masks=mix(range(1<<n)).slice(0,5),answer=masks[0];
      const claims=xs.map((x,k)=>nums[k]+'. '+x[1-((answer>>k)&1)]);
      const reason=xs.map((x,k)=>nums[k]+'. '+((answer>>k)&1?'V. '+x[2]:'F. '+x[0])).join(' ');
      put(d,t,s,intro+' Marque a sequência de afirmações verdadeiras (V) e falsas (F).\n'+claims.join('\n'),...sequences(masks,n),reason);
    }
  }
  cases(arq,'Ciclo de vida dos documentos','Lei 8.159/1991, arts. 3º e 8º a 10. e-ARQ Brasil, v. 2','Considere as operações e fases da gestão documental.','Qual é o termo técnico correspondente?',`
Um setor consulta diariamente processos encerrados para executar suas atividades de rotina. Identifique a fase documental.|Fase corrente|O uso frequente pelo produtor mantém os autos na fase corrente mesmo sem tramitação.
Os autos já não têm uso corrente e aguardam a destinação prevista por interesse administrativo. Identifique a fase.|Fase intermediária|A necessidade administrativa temporária justifica a guarda enquanto se aguarda a destinação.
Um acervo de valor histórico e probatório deve ser preservado definitivamente. Identifique a fase.|Fase permanente|O valor reconhecido justifica a conservação definitiva do acervo.
Dossiês saem do arquivo corrente e passam ao intermediário. Identifique a passagem.|Transferência|O destino intermediário caracteriza a transferência.
Uma série entra no arquivo permanente para guarda definitiva. Identifique a passagem.|Recolhimento|O recolhimento marca o ingresso dos documentos na guarda permanente.
Uma comissão analisa os valores de uma série para fixar prazos de guarda e destinação. Identifique a atividade.|Avaliação|A análise do valor documental fundamenta a decisão sobre prazos e destino.
Após cumprir os requisitos legais, o setor destrói de modo irreversível documentos sem valor de guarda. Identifique o ato.|Eliminação|A eliminação efetiva o descarte autorizado após avaliação e seleção.
Um técnico atribui a uma ata o código da atividade que a originou, conforme o plano em vigor. Identifique a operação.|Classificação|A classificação vincula o registro à classe prevista no instrumento adotado.
O processo percorre unidades administrativas até o despacho final. Identifique esse percurso.|Tramitação|O fluxo do documento enquanto se decide o assunto corresponde à tramitação.
`);
  cases(arq,'Documento arquivístico digital','CONARQ, e-ARQ Brasil, v. 2, parte I, seções 7 e 8','Aplique a terminologia do e-ARQ Brasil.','Que conceito está em foco?',`
A equipe verifica em que grau um relatório sustenta o fato registrado, considerando os controles de produção.|Confiabilidade|A capacidade de sustentar os fatos depende de como e quando o documento foi produzido.
Uma minuta contém dado impreciso desde a origem, mas é comprovadamente a minuta que declara ser e não foi adulterada. Que qualidade permanece?|Autenticidade|Um erro de conteúdo na origem pode coexistir com a preservação da identidade e da integridade.
O sistema distingue um ofício de todos os demais por atributos como autor, destinatário e data. Qual componente da autenticidade é descrito?|Identidade|Esses atributos individualizam o documento.
Verifica-se se o documento se manteve inteiro, sem corrupção ou alteração indevida. Qual componente da autenticidade é examinado?|Integridade|A análise recai sobre a manutenção do documento sem perdas ou alterações indevidas.
Há todos os elementos formais exigidos para que o ato produza consequências. Qual é o atributo específico?|Completeza|A presença dos elementos exigidos na produção favorece a confiabilidade.
Um usuário autorizado consegue localizar, recuperar, exibir e interpretar o registro.|Acessibilidade|O acesso efetivo abrange a localização e a possibilidade de interpretar o conteúdo.
Uma requisição tem vínculo com o despacho e com os demais registros da mesma ação. Nomeie o vínculo desse documento.|Relação orgânica|O vínculo se estabelece entre documentos participantes da mesma atividade.
O fundo como um todo reflete a articulação entre atividades do produtor. Nomeie a propriedade do conjunto.|Organicidade|O e-ARQ distingue a característica do fundo da relação orgânica de cada documento.
Um auditor consulta o histórico que registra intervenções e tentativas de alteração no sistema.|Trilha de auditoria|O histórico permite rastrear eventos e apoia a demonstração de autenticidade.
`);
  cases(arq,'Instrumentos e preservação','CONARQ, e-ARQ Brasil, v. 2, seção 8. Res. 40/2014, arts. 2º-A a 4º','Examine a finalidade descrita.','Qual instrumento ou procedimento a atende?',`
O setor precisa de um esquema de classes e códigos para organizar documentos de acordo com as atividades do produtor.|Plano de classificação|O plano sistematiza as classes usadas na organização dos documentos.
Uma servidora precisa consultar prazos de guarda por fase e o destino final de determinada série.|Tabela de temporalidade e destinação|A tabela traduz os resultados da avaliação em prazos e destinos.
A comissão deve relacionar os documentos selecionados para descarte e submeter a relação ao titular do órgão.|Listagem de Eliminação de Documentos|A listagem individualiza os conjuntos que serão submetidos à autorização.
Depois da autorização e antes da destruição, o órgão precisa dar ciência pública do descarte previsto.|Edital de Ciência de Eliminação de Documentos|O edital divulga a intenção de eliminar os documentos já relacionados.
Encerrada a destruição, o setor deve formalizar as informações sobre o ato que efetivamente realizou.|Termo de Eliminação de Documentos|O termo registra a eliminação depois de sua execução.
Para evitar desgaste da mídia, o laboratório copia os mesmos bits para outro suporte, sem alterar a codificação.|Atualização de suporte|A cópia preserva a cadeia de bits e substitui o meio de armazenamento.
Um formato obsoleto deixa de ser legível e o arquivo é transformado em outro formato compatível com programas atuais.|Conversão de formatos|A mudança de formato procura manter a leitura e exige conferir perdas de conteúdo e funcionalidade.
A equipe usa um programa moderno para reproduzir o ambiente de um computador antigo e executar seu aplicativo original.|Emulação|O software imita o ambiente antigo e permite executar programas daquela plataforma.
Um sistema formaliza a captura de um documento atribuindo identificador e descrição informativa. Qual é o nome dessa operação?|Registro|O registro comprova a entrada do documento no sistema e facilita a recuperação.
`);
  rules(arq,'Legislação arquivística','Lei 8.159/1991, arts. 1º a 3º e 7º a 10','Uma equipe revisa o manual de arquivos públicos à luz da Lei 8.159/1991.',`
Um registro sonoro produzido no exercício de uma função pode integrar o arquivo.|A definição legal de arquivo abrange exclusivamente textos manuscritos ou impressos.|A definição de arquivo independe do suporte e da natureza dos documentos.
Os documentos recebidos na execução das atribuições também compõem o arquivo do órgão.|O arquivo de uma repartição só inclui documentos redigidos pelos seus servidores.|A acumulação funcional compreende tanto a produção quanto o recebimento.
A gestão documental abrange atos anteriores ao arquivamento, como a produção e a tramitação.|A gestão documental começa após o encerramento do processo administrativo.|A gestão acompanha o documento desde a produção.
Uma entidade privada pode produzir arquivos públicos ao gerir um serviço público.|A natureza privada da concessionária torna privados todos os registros do serviço público gerido.|O caráter público alcança os documentos produzidos e recebidos no exercício da gestão do serviço público.
Ao encerrar as atividades, a instituição pública pode transferir a documentação à sucessora.|A extinção do órgão autoriza o descarte imediato de todos os seus registros.|A lei prevê a sucessão documental ou o recolhimento à instituição arquivística pública.
O uso frequente pode manter um processo sem movimentação na fase corrente.|Todo processo encerrado se torna intermediário na data do último despacho.|A frequência das consultas administrativas também importa na identificação da fase.
Um documento intermediário pode ter a guarda permanente como destino final.|A classificação como intermediário determina a destruição futura do documento.|Na fase intermediária, pode-se aguardar a eliminação ou o recolhimento.
A autorização de eliminação cabe à instituição arquivística pública da esfera competente.|Uma chefia pode dispensar autorização arquivística quando faltar espaço físico.|A carência de espaço não altera a competência definida no art. 9º.
Documentos de valor permanente são inalienáveis e imprescritíveis.|A perda de interesse administrativo recente torna negociáveis os documentos de valor permanente.|A proteção do art. 10 acompanha o valor permanente.
`);
  rules(arq,'Arquivos privados e competências','Lei 8.159/1991, arts. 11 a 15 e 17 a 21','Considere os limites e competências previstos na Lei de Arquivos.',`
Os registros acumulados por pessoa física em decorrência de suas atividades podem formar arquivo privado.|Para existir arquivo privado, o produtor deve ter personalidade jurídica empresarial.|Pessoas físicas também são produtoras de arquivos.
O poder público pode reconhecer o interesse público e social de um arquivo privado relevante para a história e a ciência nacionais.|O valor científico de um arquivo privado nunca admite reconhecimento de interesse público e social.|A relevância do conjunto como fonte histórica e científica fundamenta o reconhecimento.
A alienação de um arquivo privado de interesse público e social deve preservar a unidade documental.|O titular de arquivo privado de interesse público e social pode vender as peças de modo a dispersar o fundo.|A venda com perda da unidade documental é vedada pelo art. 13.
A transferência ao exterior de arquivo privado identificado como de interesse público e social é vedada.|Um arquivo privado de interesse público e social pode ser transferido ao exterior se o conjunto permanecer íntegro.|A proteção contempla a unidade do conjunto e a vedação da remessa ao exterior.
O poder público tem preferência de aquisição na venda de arquivo privado reconhecido como de interesse público e social.|A preferência na compra de arquivo privado de interesse público e social é da última pessoa que o consultou.|A lei atribui a preferência ao poder público.
O proprietário ou possuidor pode autorizar consulta a um arquivo privado identificado como de interesse público e social.|O reconhecimento do interesse público e social torna compulsória a consulta de qualquer pessoa ao arquivo privado.|O art. 14 prevê autorização do proprietário ou possuidor.
O arquivo privado de interesse público e social pode ser depositado a título revogável em instituição arquivística pública.|A guarda pública de arquivo privado de interesse público e social exige sempre doação definitiva.|O depósito revogável é uma alternativa à doação.
O Arquivo Nacional tem competência sobre a gestão e o recolhimento dos documentos do Executivo federal.|O Arquivo Nacional é o gestor exclusivo dos arquivos dos três Poderes em todas as esferas.|Os Poderes Legislativo e Judiciário federais dispõem de competências arquivísticas próprias.
A legislação municipal define critérios de organização e vinculação dos arquivos municipais, respeitadas as normas superiores.|Uma prefeitura depende de norma interna do Senado para organizar seu arquivo municipal.|O art. 21 distribui essa competência conforme a esfera federativa.
`);
  rules(arq,'Seleção e eliminação','CONARQ, Res. 40/2014, arts. 1º a 5º, redação da Res. 44/2020','No âmbito do SINAR, aplique os procedimentos do CONARQ para eliminação de documentos.',`
A comissão permanente de avaliação deve atuar na seleção dos registros digitais destinados à eliminação.|A comissão de avaliação só participa do descarte de suportes em papel.|Os procedimentos abrangem documentos digitais e não digitais.
A instituição arquivística competente aprova o código de classificação e a tabela de temporalidade e destinação.|A aprovação do código e da tabela cabe exclusivamente ao fornecedor do sistema documental.|A aprovação dos instrumentos expressa a autorização arquivística na esfera competente.
A eliminação de documentos ausentes da tabela exige autorização excepcional da instituição arquivística pública competente.|Se uma série não constar da tabela, a equipe pode aplicar por analogia o prazo mais curto encontrado e descartá-la.|O art. 2º, § 2º, disciplina a hipótese excepcional.
A comissão prepara a listagem de eliminação para autorização pelo titular do órgão ou entidade.|O titular do órgão só é informado depois que o descarte foi concluído.|A autorização da listagem antecede a eliminação.
O edital anuncia a eliminação prevista depois de autorizada a listagem.|O edital de ciência serve para comprovar o descarte já realizado.|O termo registra o fato consumado. O edital dá publicidade prévia.
Na falta de periódico oficial, o município pode divulgar o edital em outro veículo local.|Sem periódico oficial, o município pode dispensar a publicação do edital.|A norma admite veículo local alternativo, preservando a publicidade.
Uma cópia do termo efetivado deve ser encaminhada à instituição arquivística pública competente.|A divulgação do termo em boletim interno dispensa o envio de cópia à instituição arquivística pública.|A publicidade interna ou no portal e o encaminhamento de cópia são providências distintas.
O método escolhido deve inviabilizar a reversão da descaracterização dos documentos.|Basta remover o atalho do arquivo digital, ainda que o documento permaneça recuperável no servidor.|O descarte deve impedir a recuperação do material eliminado.
É obrigatória a supervisão por responsável designado para acompanhar a eliminação.|A eliminação automatizada dispensa a designação de responsável pela supervisão.|A exigência de acompanhamento também alcança os documentos digitais.
`);
  cases(eq,'Crimes de discriminação','Lei 7.716/1989, arts. 3º a 14','Em cada caso, o agente atua por preconceito racial. Indique o artigo da Lei 7.716/1989 que descreve especificamente a conduta.','Qual dispositivo se aplica?',`
Um gestor impede pessoa devidamente habilitada de assumir cargo na administração direta.|Art. 3º|O tipo trata da barreira ao acesso a cargo público de pessoa habilitada.
O gerente de uma empresa privada nega emprego a candidata aprovada na seleção.|Art. 4º|O dispositivo trata da negativa ou obstrução de emprego na iniciativa privada.
Uma escola particular recusa a matrícula de um aluno do ensino fundamental.|Art. 6º|A proteção do acesso ao ensino abrange instituições públicas e privadas.
O responsável por uma pensão se recusa a hospedar um viajante.|Art. 7º|A hospedagem em hotéis, pensões e estabelecimentos similares recebe tratamento próprio.
Um restaurante aberto ao público recusa atendimento a uma família.|Art. 8º|O artigo especifica o atendimento em restaurantes, bares e locais semelhantes.
Um clube esportivo aberto ao público barra a entrada de um visitante.|Art. 9º|O impedimento de acesso a estabelecimentos esportivos e clubes abertos ao público tem previsão específica.
Uma barbearia impede o acesso de um cliente ao salão.|Art. 10|A lei individualiza estabelecimentos de cuidados pessoais, como barbearias.
O porteiro de um prédio residencial proíbe um morador de usar o elevador social.|Art. 11|O artigo trata das entradas sociais e dos meios de acesso em edifícios públicos e residenciais.
Uma operadora de transporte público impede o embarque de uma passageira em um trem.|Art. 12|A proibição recai sobre o impedimento de uso ou acesso a transporte público.
Um agente impede o ingresso de uma pessoa no serviço das Forças Armadas.|Art. 13|O impedimento de servir em qualquer ramo das Forças Armadas tem tipo específico.
Alguém cria obstáculos ao casamento de duas pessoas em razão da cor de uma delas.|Art. 14|O dispositivo protege o casamento e a convivência familiar e social.
`);
  cases(eq,'Lei Maria da Penha • formas de violência','Lei 11.340/2006, art. 7º, com a Lei 15.384/2026','No contexto de violência doméstica baseada em gênero, identifique a forma de violência do art. 7º indicada pelo aspecto em destaque.','Como a lei a denomina?',`
O agressor provoca lesão no braço da companheira. Considere a ofensa à integridade corporal.|Física|A ofensa corporal é o elemento de classificação em foco.
A companheira sofre vigilância constante para que o agressor controle suas decisões e a isole. Foque o controle emocional.|Psicológica|Vigilância e isolamento para controlar a autonomia exemplificam essa modalidade.
O parceiro impede a mulher de usar método contraceptivo. Considere a violação dos direitos reprodutivos.|Sexual|A proteção abrange a liberdade reprodutiva e o uso de contraceptivos.
O ex-companheiro retém os documentos pessoais da mulher. Considere especificamente a retenção desses objetos.|Patrimonial|A definição inclui documentos pessoais, mesmo sem preço de mercado.
O caso descreve difamação praticada pelo companheiro. Classifique a ofensa à honra.|Moral|A difamação aparece ao lado da calúnia e da injúria.
O agressor ataca a mãe da mulher para atingir a própria mulher por meio do sofrimento da mãe. Considere a finalidade indireta.|Vicária|O art. 7º, VI, inclui a agressão contra ascendente para atingir a mulher.
`);
  cases(eq,'Igualdade racial na Bahia','Lei baiana 13.182/2014, arts. 7º, 8º e 75 a 83','Considere a estrutura prevista no Estatuto da Igualdade Racial da Bahia.','Qual órgão, sistema ou instrumento é descrito?',`
A lei indica a secretaria estadual que coordena o SISEPIR.|SEPROMI|O art. 8º, I, atribui a coordenação à secretaria de promoção da igualdade racial.
Busca-se a sigla do sistema estadual que reúne secretaria, conselhos, rede e municípios participantes e se articula com o sistema federal.|SISEPIR|O estatuto baiano organiza a atuação estadual por meio do SISEPIR.
Busca-se o sistema nacional com o qual o sistema baiano mantém articulação, instituído pela Lei 12.288/2010.|SINAPIR|O art. 7º, § 2º, faz a ligação com o sistema nacional.
Pede-se a sigla do conselho para o desenvolvimento da comunidade negra, colegiado de participação e controle social.|CDCN|O art. 8º, II, inclui esse conselho entre os integrantes do sistema estadual.
Pede-se a sigla da comissão estadual voltada à sustentabilidade de povos e comunidades tradicionais.|CESPECT|O art. 8º, III, inclui essa comissão como colegiado de participação e controle social.
O art. 75 atribui a um sistema estadual a execução de programa permanente de prevenção da violência institucional contra a população negra.|Sistema de Defesa Social|O parágrafo único identifica o sistema encarregado dessa política de prevenção.
O art. 80 encarrega uma secretaria de coordenar a formulação e estabelecer procedimento unificado para registrar e investigar crimes de racismo.|Secretaria da Segurança Pública|A atribuição é da secretaria estadual da área de segurança.
Pede-se o instrumento que articula o Estado, as instituições do sistema de justiça e a sociedade civil, instituído no art. 82.|Rede de Combate ao Racismo e à Intolerância Religiosa|A rede reúne os diferentes participantes da política de enfrentamento.
Pede-se a unidade administrativa de referência que recebe, encaminha e acompanha denúncias nos termos do art. 83.|Centro de Referência de Combate ao Racismo e à Intolerância Religiosa|O centro presta apoio à implementação da política e acompanha as denúncias.
`);
  rules(eq,'Racismo e proteção à vítima','Lei 7.716/1989, arts. 1º, 2º-A, 6º, 16, 18 e 20 a 20-D','Ao analisar as tipificações e garantias da Lei 7.716/1989, considere sua redação atual.',`
A lei contempla crimes de preconceito por religião ou procedência nacional.|O âmbito da lei se restringe ao preconceito de raça ou de cor.|O art. 1º também contempla etnia, religião e procedência nacional.
O insulto dirigido à dignidade de uma pessoa por sua cor pode configurar a conduta do art. 2º-A.|O art. 2º-A exige que a ofensa seja dirigida coletivamente a um grupo.|O destinatário da ofensa pode ser uma pessoa determinada.
A injúria do art. 2º-A praticada em concurso de duas pessoas tem aumento de pena.|A majorante do concurso de agentes na injúria do art. 2º-A exige quatro participantes.|A lei prevê aumento de metade a partir de duas pessoas.
A recusa de matrícula por racismo tem aumento de pena quando a vítima é menor de 18 anos.|A idade do aluno é irrelevante para a pena da recusa de inscrição discriminatória.|O art. 6º protege de forma reforçada o aluno menor de 18 anos.
Incitar discriminação por etnia integra a descrição do art. 20.|A lei só alcança a prática direta da discriminação e exclui a mera incitação.|O tipo inclui praticar, induzir e incitar.
A perda do cargo público prevista no art. 16 depende de declaração motivada na sentença.|A condenação sempre provoca a perda automática do cargo público pela regra do art. 16.|O art. 18 exige fundamentação expressa para o efeito da condenação.
O intuito de recreação pode aumentar a pena de crime previsto nessa lei.|Se a conduta for apresentada como brincadeira, a lei prevê redução de pena.|O art. 20-A traz uma causa de aumento para contexto ou finalidade de diversão.
A causa de aumento do art. 20-B exige vínculo entre a conduta do servidor e a função.|O art. 20-B incide em qualquer crime da lei somente pela condição de servidor.|A hipótese abrange os arts. 2º-A e 20 no exercício da função ou a pretexto de exercê-la.
O acompanhamento da vítima por advogado ou defensor público alcança atos processuais cíveis e criminais.|O acompanhamento da vítima do racismo por advogado ou defensor é restrito à audiência criminal.|O art. 20-D alcança todos os atos processuais nas duas esferas.
`);
  rules(eq,'Estatuto da Igualdade Racial','Lei 12.288/2010, arts. 1º, 2º, 6º, 11, 20, 25, 31 e 47 a 53','Aplique o Estatuto federal da Igualdade Racial às políticas de atendimento.',`
A definição de população negra contempla autodeclaração preta ou parda e autodefinição análoga.|Segundo o estatuto, somente pessoas autodeclaradas pretas integram a população negra.|O art. 1º adota a referência do IBGE e contempla autodefinição análoga.
A desigualdade de gênero e raça considera a distância social entre mulheres negras e os demais segmentos.|A expressão desigualdade de gênero e raça no estatuto compara unicamente a renda média de homens brancos e negros.|A definição legal é centrada na assimetria social vivida por mulheres negras.
Uma empresa privada pode adotar ação afirmativa para reduzir desigualdades raciais.|Ações afirmativas são definidas como medidas exclusivas do Estado.|A definição inclui medidas especiais da iniciativa privada.
O dever de garantir igualdade de oportunidades alcança Estado e sociedade.|A lei exime a sociedade de participar da garantia de oportunidades iguais.|O art. 2º distribui essa responsabilidade entre poder público e sociedade.
O poder público deve garantir tratamento sem discriminação à população negra que possui seguro privado de saúde.|A proteção contra discriminação em saúde alcança exclusivamente usuários do SUS.|O art. 6º contempla também a população vinculada a seguros privados.
O estudo de história geral da África é obrigatório no ensino fundamental e médio de escolas públicas e privadas.|Escolas particulares de ensino médio podem afastar livremente o estudo da história da população negra no Brasil.|O art. 11 alcança as duas redes de ensino.
O registro e a proteção da capoeira como bem de natureza imaterial abrangem todas as modalidades.|O estatuto limita a proteção cultural da capoeira à modalidade competitiva.|O art. 20 alcança as diversas modalidades dessa manifestação cultural.
O praticante de religião de matriz africana privado de liberdade tem assegurada assistência religiosa.|A assistência religiosa de matriz africana é restrita a pessoas internadas em hospitais.|O art. 25 inclui outras instituições de internação coletiva e a privação de liberdade.
As comunidades remanescentes de quilombos que ocupam suas terras têm reconhecida a propriedade definitiva.|O estatuto limita as comunidades quilombolas ocupantes a uma permissão temporária de uso das terras.|Cabe ao Estado emitir os títulos relativos à propriedade reconhecida no art. 31.
Municípios podem participar do Sinapir por adesão.|O Sinapir exclui a participação dos municípios.|A participação por adesão alcança também os estados e o Distrito Federal.
Os conselhos locais do art. 50 têm caráter permanente e consultivo.|Os conselhos locais do art. 50 devem ser temporários e integralmente compostos por agentes públicos.|A composição prevê paridade entre representantes públicos e da sociedade civil.
A mulher negra em situação de violência tem assegurada assistência física, psíquica, social e jurídica.|O dever estatal de assistência à mulher negra em situação de violência limita-se a apoio jurídico.|O art. 52 estabelece atenção em quatro dimensões.
`);
  rules(eq,'Atendimento policial à mulher','Lei 11.340/2006, arts. 5º, 6º e 10 a 12','Uma equipe de plantão avalia seu protocolo de atendimento segundo a Lei Maria da Penha.',`
Uma relação íntima de afeto já encerrada pode estar abrangida pela lei mesmo sem coabitação.|A ofendida precisa comprovar que morou com o ex-companheiro para invocar o art. 5º, III.|O vínculo afetivo pode ser pretérito e a lei dispensa moradia comum.
O âmbito doméstico pode incluir pessoas sem parentesco.|O art. 5º só alcança moradores unidos por vínculo de sangue.|A unidade doméstica abrange o espaço de convívio permanente, inclusive sem vínculo familiar.
A orientação sexual das pessoas não exclui a proteção legal.|Nas relações íntimas entre duas mulheres, a lei afasta a proteção em função da orientação sexual.|O parágrafo único do art. 5º torna a orientação sexual irrelevante à caracterização dos vínculos.
A violência doméstica e familiar contra a mulher constitui violação de direitos humanos.|O art. 6º trata essa violência como assunto estritamente privado, sem dimensão de direitos humanos.|O reconhecimento como violação de direitos humanos é expresso.
Ao saber de violência doméstica iminente, a autoridade policial deve adotar imediatamente as medidas legais cabíveis.|A polícia precisa aguardar a consumação do ato de violência antes de adotar providências legais.|O art. 10 inclui a iminência da violência e o descumprimento de medida protetiva.
O atendimento especializado e ininterrupto deve ser prestado por servidores capacitados, de preferência mulheres.|Um servidor homem previamente capacitado está proibido de prestar atendimento especializado em qualquer circunstância.|A lei estabelece preferência por servidoras e exige capacitação prévia.
A equipe deve evitar contato direto da vítima, de familiares e de testemunhas com suspeitos e pessoas a eles relacionadas na inquirição.|A confrontação presencial direta entre a vítima e o suspeito é uma etapa obrigatória da primeira oitiva.|O art. 10-A protege as pessoas ouvidas contra a exposição direta aos investigados.
Para evitar revitimização, a equipe deve evitar oitivas sucessivas sobre o mesmo fato e perguntas sobre a vida privada.|A lei recomenda repetir integralmente o relato a cada mudança de setor para verificar consistência.|A diretriz busca reduzir a repetição desnecessária do relato.
Em risco de vida, a polícia deve fornecer transporte à mulher e aos dependentes para abrigo ou local seguro.|O transporte para local seguro em caso de risco de vida exclui os dependentes da ofendida.|O art. 11, III, inclui os dependentes na proteção.
Se necessário, a polícia deve acompanhar a ofendida para a retirada de pertences do domicílio familiar.|A retirada de pertences deve ocorrer sempre sem acompanhamento policial.|O art. 11, IV, prevê o acompanhamento quando necessário.
`);
  rules(eq,'Medidas protetivas de urgência','Lei 11.340/2006, arts. 12 e 19','Uma mulher pede proteção urgente. Analise o procedimento da Lei Maria da Penha.',`
A autoridade policial deve remeter ao juiz o expediente apartado com o pedido da ofendida em 48 horas.|A remessa policial do pedido de proteção pode aguardar a conclusão do inquérito.|O prazo de 48 horas para a remessa está no art. 12, III.
Ao tomar o pedido a termo, a autoridade deve registrar nome e idade dos dependentes.|A idade dos dependentes deve ser omitida do pedido tomado a termo.|O art. 12, § 1º, II, inclui esses dados.
O termo deve indicar se a ofendida tem deficiência e se a violência causou ou agravou deficiência.|O termo só registra deficiência anterior, omitindo eventual agravamento causado pela violência.|O art. 12, § 1º, IV, contempla também as consequências da violência.
O juiz pode conceder medida protetiva a pedido da ofendida.|Apenas o Ministério Público possui legitimidade para requerer proteção urgente.|O art. 19 admite tanto requerimento ministerial quanto pedido da vítima.
O juiz pode conceder a proteção de imediato sem audiência prévia das partes.|O juiz precisa ouvir previamente o agressor antes de conceder qualquer proteção urgente.|A urgência permite decisão inicial sem audiência das partes.
A lei admite concessão imediata sem manifestação prévia do Ministério Público, que deve ser prontamente comunicado.|A proteção fica sempre condicionada a parecer favorável prévio do Ministério Público.|O dever de comunicação subsiste quando a decisão antecede a manifestação ministerial.
O juiz pode acumular medidas e substituí-las por outras mais eficazes diante de ameaça aos direitos protegidos.|A concessão de uma medida impede a adoção simultânea de outra.|O art. 19, § 2º, permite proteção isolada ou cumulativa.
A concessão de medidas protetivas independe da existência de inquérito ou registro de ocorrência.|Sem prévio boletim de ocorrência, o juiz deve rejeitar automaticamente o pedido de medida protetiva.|O art. 19, § 5º, afasta esses requisitos formais para a concessão.
A duração das medidas acompanha a persistência do risco à mulher ou a seus dependentes.|O art. 19 extingue automaticamente toda medida protetiva em trinta dias, mesmo que o risco persista.|O critério legal é a persistência do risco, inclusive patrimonial ou moral.
`);
  rules(eq,'Segurança pública e igualdade na Bahia','Lei baiana 13.182/2014, arts. 2º, 54 a 58 e 75 a 80','Analise as obrigações previstas no Estatuto da Igualdade Racial e de Combate à Intolerância Religiosa da Bahia.',`
O racismo institucional pode resultar de omissões sistemáticas vinculadas a práticas informais de atendimento.|O conceito estadual de racismo institucional exige norma escrita que determine expressamente o tratamento desigual.|O art. 2º, V, inclui práticas informais que reproduzam preconceitos e prejudiquem a prestação de serviços.
O conceito estadual de racismo institucional alcança organizações públicas e privadas.|Somente um órgão da administração direta pode incorrer em racismo institucional segundo o estatuto.|O art. 2º, V, não se limita à estrutura estatal.
A lei prevê protocolos de atendimento e pesquisas de satisfação voltados ao combate ao racismo institucional.|A pesquisa de satisfação com serviços estaduais é excluída das medidas de combate ao racismo institucional.|Os instrumentos permitem avaliar o atendimento prestado aos usuários.
Programas de avaliação de concursos estaduais devem abordar relações étnico-raciais.|A inclusão da temática étnico-racial nos concursos estaduais é reservada ao magistério.|O art. 55 alcança concursos públicos e processos seletivos estaduais.
O Estado deve disponibilizar cooperação técnica a municípios para implantar programa de combate ao racismo institucional.|A implementação municipal de programa de combate ao racismo institucional impede a cooperação técnica estadual.|A cooperação é prevista no art. 56.
A eficácia do combate ao racismo institucional integra a avaliação interna e externa dos serviços públicos estaduais.|A avaliação da qualidade dos serviços estaduais deve desconsiderar a eficácia do combate ao racismo institucional.|O art. 58 torna a eficácia uma das dimensões avaliadas.
As estatísticas periódicas sobre violações de direitos humanos contra a população negra devem destacar dados de homicídios.|O Estatuto determina excluir homicídios das estatísticas sobre violações de direitos humanos.|O art. 76 destaca expressamente esse dado.
O Estado deve monitorar ações de policiamento ostensivo que envolvam abordagens de pessoas e veículos e avaliar o impacto sobre comunidades negras.|As abordagens de veículos estão fora do monitoramento previsto no art. 77.|O dispositivo abrange a abordagem de pessoas e de veículos.
O estatuto prevê uma delegacia especializada em racismo e intolerância religiosa na estrutura da Polícia Civil da Bahia.|O estatuto situa a delegacia especializada de combate ao racismo na estrutura da Polícia Militar.|O art. 79 vincula a delegacia à Polícia Civil.
O Estado deve garantir registro e atendimento das demandas da população negra sobre segurança pública e defesa social.|O registro administrativo basta para atender integralmente ao art. 78, dispensando o atendimento da demanda.|A norma contempla registro e atendimento.
`);
  rules(arq,'Gestão de documentos digitais','CONARQ, e-ARQ Brasil, v. 2, itens 7 e 8 e requisitos do SIGAD','Um órgão implanta um Sistema Informatizado de Gestão Arquivística de Documentos (SIGAD). Considere o e-ARQ Brasil.',`
Na captura, o documento é incorporado ao sistema como documento arquivístico.|A captura no SIGAD se resume à digitalização de folhas em papel.|A captura envolve reconhecimento e registro do documento no ambiente de gestão.
O registro formaliza a captura por meio de identificador e descrição informativa.|Um documento capturado é formalmente registrado apenas pela escolha do nome da pasta de destino.|O identificador e os dados descritivos apoiam o controle e a recuperação do documento.
Um SIGAD pode registrar um documento em papel e manter seu arquivamento no suporte apropriado.|O sistema só pode gerenciar um documento depois de converter o original em arquivo digital.|A gestão documental pode abranger registros não digitais.
Um processo híbrido requer vínculo entre suas partes digital e não digital por um mesmo identificador.|O vínculo entre partes de um processo híbrido deve ser suprimido quando elas usam suportes distintos.|A associação permite gerenciar o processo inteiro, apesar dos diferentes suportes.
A trilha de auditoria também precisa de avaliação, prazo de guarda e destinação.|Toda trilha de auditoria deve ser descartada ao final de cada expediente, independentemente da avaliação.|A trilha é ela própria um documento arquivístico.
O controle de acesso define permissões para leitura e uso de acordo com categorias de usuários.|O cadastro no SIGAD garante automaticamente a qualquer usuário o acesso irrestrito a todos os documentos.|A gestão de permissões delimita quem acessa o documento e em que circunstâncias.
A conversão de formato digital pode causar perdas de informação ou funcionalidade.|Toda conversão de formato assegura a reprodução integral das funcionalidades do original.|A validação do resultado é necessária porque o risco de perda existe.
A preservação digital deve ser planejada desde a concepção dos sistemas.|Os requisitos de preservação só interessam depois do recolhimento permanente.|Ações precoces reduzem o custo e os riscos da obsolescência tecnológica.
Um documento pode permanecer autêntico mesmo que seu conteúdo já contivesse um erro na produção.|A autenticidade de uma cópia comprova por si só a veracidade de cada fato narrado no documento.|A preservação da identidade e da integridade não corrige uma falha de origem.
`);
}
