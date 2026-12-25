function lingua(add){
  // Material autoral. Pares e trios são amostrados sem reposição, independentemente da ordem.
  let seed=3433983;
  const rnd=n=>Math.floor((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296*n);
  function shuffle(a){for(let k=a.length-1;k>0;k--){let j=rnd(k+1);[a[k],a[j]]=[a[j],a[k]]}return a}
  const P='Língua Portuguesa', I='Informática';
  function q(d,t,e,right,wrong,why,src=''){
    let v=shuffle([...new Set(wrong.map(String))].filter(x=>x!==String(right))).slice(0,4);
    if(v.length!==4)throw Error('faltam opções '+e);
    v=shuffle([String(right),...v]);
    add(d,t,e,v,v.indexOf(String(right)),why,'IED',src)
  }
  const senado='Manual de Comunicação do Senado', excel='Microsoft Support • Excel';
  function seq(t,prompt,rows,n,qty=2,src='',d=P){
    let avail=[];
    for(let a=0;a<rows.length;a++)for(let b=a+1;b<rows.length;b++)
      if(qty===2)avail.push([a,b]);else for(let c=b+1;c<rows.length;c++)avail.push([a,b,c]);
    if(avail.length<n)throw Error(t);
    for(let g of shuffle(avail).slice(0,n)){
      let items=shuffle(g).map(i=>rows[i]), all=[''];
      items.forEach(([s,w],i)=>{all=all.flatMap(z=>w.map(r=>z+(i?' / ':'')+r))});
      let e=prompt+'\n'+items.map(([s],i)=>['I','II','III'][i]+'. '+s).join('\n');
      let reason=items.map(([s,w,h],i)=>['I','II','III'][i]+'. '+w[0]+' — '+h+'.').join(' ');
      // Inclua opções parcialmente corretas para exigir a análise dos dois trechos.
      let wrong=all.slice(1);
      if(qty===2){
        const [[,u],[,v]]=items, a=u[1+rnd(u.length-1)], b=v[1+rnd(v.length-1)];
        const chosen=[a+' / '+v[0],u[0]+' / '+b,a+' / '+b];
        const pool=wrong.filter(x=>!chosen.includes(x));
        wrong=[...chosen,pool[rnd(pool.length)]]
      }
      q(d,t,e,all[0],wrong,reason,src)
    }
  }
  function binary(s){return s.trim().split('\n').map(v=>{let [a,b,c,h]=v.split('|');return [a,[b,c],h]})}
  function cat(obj){let labels=Object.keys(obj);return labels.flatMap(k=>obj[k].map(v=>[v[0],[k,...labels.filter(l=>l!==k)],v[1]]))}
  seq('Crase e emprego de há','Na norma-padrão, que formas preenchem as três lacunas, na ordem dada?',binary(`
A chefia obedeceu ___ determinação da corregedoria.|à|a|obedecer pede a preposição a e a determinação está definida
O aviso foi dirigido ___ todas as unidades.|a|à|antes de todas há somente preposição
O laudo ficou pronto ___ três dias.|há|a|o verbo haver marca tempo decorrido
O plantão começará daqui ___ duas horas.|a|há|o intervalo a partir de agora é futuro
O técnico começou ___ examinar o lacre.|a|à|não se usa artigo antes de infinitivo
A inspeção terminou ___ meia-noite.|à|a|o horário definido admite a contração
O pedido foi entregue ___ quem o solicitou.|a|à|quem não admite artigo
Ao chegar à bifurcação, as viaturas viraram ___ direita.|à|a|à direita é locução adverbial feminina
A equipe voltou ___ pé.|a|à|pé é masculino
Todos têm acesso ___quela sala.|à|a|a preposição de acesso funde-se com a vogal inicial de aquela
O perito mencionou ___quela hipótese.|a|à|mencionar tem objeto direto, sem preposição
O delegado ouviu ___ testemunha arrolada.|a|à|ouvir tem complemento direto
A mudança ocorreu ___ medida que surgiram novos dados.|à|a|a locução proporcional à medida que recebe acento grave
O documento está ___ disposição do público.|à|a|à disposição de é locução feminina
A servidora fez referência ___ diretora da escola.|à|a|referência a se combina com o artigo de a diretora
A transferência foi feita ___ prazo.|a|à|prazo é masculino
O depoente permaneceu frente ___ frente com o advogado.|a|à|na expressão com palavras repetidas não ocorre crase
A ordem se aplica ___ cada funcionário.|a|à|cada não vem precedido de artigo feminino
A convocação chegou ___ tempo.|a|à|tempo é masculino
A denúncia foi encaminhada ___ uma promotora.|a|à|não se fundem a preposição e o artigo indefinido uma
O agente veio ___ Bahia pela primeira vez.|à|a|vir a e o artigo de a Bahia se fundem
O relatório está disponível desde ___ semana passada.|a|à|desde já introduz o complemento
O formulário deve ser preenchido ___ mão.|à|a|à mão é locução adverbial de modo
O expediente começará ___ partir de amanhã.|a|à|partir é infinitivo
A entrada fica ___ esquerda da portaria.|à|a|à esquerda de é uma locução feminina
Nesta sala ___ seis computadores.|há|a|haver equivale a existir
As partes chegaram ___ conclusão de que houve erro.|à|a|chegar a se combina com o artigo de a conclusão
A ligação foi feita ___ cobrar.|a|à|cobrar é verbo
Os dados foram remetidos ___ ela.|a|à|o pronome pessoal ela não admite artigo
O almoxarifado fica ___ cem metros daqui.|a|há|a preposição expressa distância
`).map(([s,w,h])=>s.includes('___quela')?[s.replace('___quela','___'),w.map(a=>a+'quela'),h]:[s,w,h]),165,3,senado);
  seq('Concordância verbal','Complete as frases respeitando a concordância verbal da norma-padrão.',binary(`
___ três meses que o arquivo mudou de sede.|Faz|Fazem|fazer indica tempo transcorrido e é impessoal
___ muitas solicitações na semana passada.|Houve|Houveram|haver com valor de existir é impessoal
___ haver outras cópias no sistema.|Deve|Devem|o auxiliar fica no singular com haver impessoal
___ existir outras cópias no sistema.|Devem|Deve|existir concorda com o sujeito outras cópias
___ duas salas para as entrevistas.|Faltam|Falta|o sujeito posposto é duas salas
___ de atendentes para a recepção.|Precisa-se|Precisam-se|precisar de tem objeto indireto e o se indetermina o sujeito
___ certidões neste balcão.|Emitem-se|Emite-se|certidões é sujeito paciente plural
___ as cópias solicitadas pelo setor.|Seguem|Segue|as cópias é o sujeito
A entrega dos relatórios ___ prevista para hoje.|está|estão|o núcleo do sujeito é entrega
Os horários de atendimento ___ no mural.|constam|consta|horários é núcleo plural
Cada uma das unidades ___ seu cadastro.|atualizou|atualizaram|cada uma exige singular
Mais de um agente ___ a falha.|notou|notaram|mais de um sem reciprocidade concorda com um
Cerca de vinte servidores ___ da reunião.|participaram|participou|a concordância acompanha vinte servidores
Nem o motorista nem os passageiros ___ ferimentos no acidente.|sofreram|sofreu|os núcleos somam-se e o segundo já está no plural
A escrivã e o perito ___ cedo.|chegaram|chegou|há dois núcleos antepostos ao verbo
Fomos nós que ___ a mudança.|propusemos|propôs|o verbo com o relativo que concorda com nós
Fui eu que ___ a cópia.|solicitei|solicitou|o relativo que retoma eu
Os arquivos ainda não ___ disponíveis.|estão|está|arquivos é plural
O conteúdo das mensagens ___ a versão inicial.|confirma|confirmam|o sujeito tem por núcleo conteúdo
Aqueles que ___ agora devem aguardar.|chegaram|chegou|que retoma aqueles
Os suspeitos ___ o direito de se manifestar.|têm|tem|o plural de tem recebe circunflexo
Cada delegado ___ uma via.|mantém|mantêm|cada delegado é singular
As equipes ___ na próxima semana.|virão|virá|o sujeito está no plural
Já ___ das dez horas.|passa|passam|passar de com indicação das horas é impessoal
___ proibidas as visitas hoje.|Estão|Está|as visitas é sujeito plural
Ainda ___ duas testemunhas a ouvir.|restam|resta|o sujeito duas testemunhas vem após o verbo
O conjunto de normas ___ revisão.|exige|exigem|o núcleo é conjunto
___ novas informações nos autos.|Surgiram|Surgiu|informações é sujeito plural
___ de recursos desnecessários.|Trata-se|Tratam-se|o se indetermina o sujeito e recursos integra um termo preposicionado
Os dois setores ___ rotinas próprias.|mantêm|mantém|o circunflexo marca a terceira pessoa do plural
`),165,3,senado);
  seq('Coesão e conectivos','Que relações de sentido os conectivos destacados entre colchetes expressam, respectivamente?',cat({
  'causa':[
    ['O acesso falhou [porque] a senha expirou.','a expiração explica a falha'],
    ['[Como] o portão estava fechado, a equipe usou a outra entrada.','o fechamento motivou o desvio'],
    ['O ato foi adiado [visto que] faltava uma assinatura.','a falta de assinatura motivou o adiamento'],
    ['[Já que] chovia muito, o grupo buscou abrigo.','a chuva é a causa da decisão']],
  'concessão':[
    ['[Embora] estivesse escuro, a imagem saiu nítida.','a escuridão não impediu a nitidez'],
    ['[Ainda que] a fila fosse longa, o atendimento foi rápido.','o resultado contraria a expectativa inicial'],
    ['[Mesmo que] custe caro, o reparo será feito.','o custo não impedirá o reparo'],
    ['[Por mais que] insistisse, não conseguiu contato.','a insistência não bastou para o resultado esperado']],
  'tempo':[
    ['[Assim que] o turno acabou, a equipe saiu.','há sucessão imediata'],
    ['[Quando] o sinal tocou, a sessão terminou.','o sinal situa o término no tempo'],
    ['[Enquanto] o técnico trabalhava, o agente aguardava.','as ações se dão simultaneamente'],
    ['[Depois que] o relatório chegou, o processo avançou.','a chegada antecede o avanço']],
  'condição':[
    ['[Caso] o anexo falte, a equipe pedirá outra via.','a ausência do anexo é uma hipótese'],
    ['Você poderá entrar [desde que] apresente o crachá.','o acesso depende do crachá'],
    ['[Se] houver vaga, faremos a inscrição.','a existência da vaga condiciona a inscrição'],
    ['O pedido será aceito [contanto que] esteja completo.','a aceitação depende da completude']],
  'finalidade':[
    ['A equipe telefonou [para que] todos soubessem da mudança.','informar a todos era o objetivo'],
    ['O perito repetiu a medição [a fim de] reduzir o erro.','reduzir o erro era o propósito'],
    ['Foram instaladas placas [para] orientar os visitantes.','orientar era a intenção'],
    ['O setor fez um teste [a fim de que] o evento transcorresse bem.','o bom andamento era a meta']],
  'consequência':[
    ['O barulho foi [tão] alto [que] acordou a vizinhança.','o despertar resulta da intensidade do ruído'],
    ['Chegaram [tantos] pedidos [que] o sistema travou.','o travamento decorreu do volume'],
    ['O servidor se esforçou [tanto que] terminou antes do prazo.','a conclusão antecipada foi o efeito do esforço'],
    ['A chuva foi [tão] forte [que] alagou a entrada.','o alagamento foi o efeito da chuva']],
  'proporção':[
    ['[À medida que] aumentava a fila, crescia a espera.','as grandezas variam em conjunto'],
    ['[Quanto mais] treinava, [menos] errava.','as variações são inversas'],
    ['A visibilidade caía [à proporção que] a neblina avançava.','um processo varia com o outro']],
  'conformidade':[
    ['O agente procedeu [conforme] orientava o manual.','a conduta seguiu o manual'],
    ['O setor decidiu [segundo] previa a norma.','a decisão acompanhou a norma'],
    ['O registro foi feito [como] determinava o protocolo.','como equivale a conforme']],
  'oposição':[
    ['O formulário era extenso, [mas] estava claro.','mas contrasta extensão e clareza'],
    ['O aviso saiu cedo, [porém] poucos o leram.','porém introduz contraste'],
    ['A equipe chegou, [contudo] o prédio estava vazio.','contudo introduz uma ressalva']],
  'conclusão':[
    ['Todas as vagas foram preenchidas, [logo] não há vagas livres.','a segunda afirmação decorre da primeira'],
    ['O prazo acabou, [portanto] o pedido é tardio.','portanto introduz uma inferência'],
    ['A sala está em reforma, [por conseguinte] precisamos de outra.','a segunda oração conclui o raciocínio']]
  }),185);
  seq('Sintaxe da oração','Identifique, na ordem, as funções sintáticas dos termos entre colchetes.',cat({
   'sujeito':[['Chegaram [os ofícios].','o grupo “os ofícios” determina o plural de “chegaram”'],['[A equipe de perícia] voltou.','a equipe pratica a ação'],['Restam [duas dúvidas].','restam concorda com duas dúvidas'],['Foram recebidos [os documentos].','o termo “os documentos” sofre a ação e determina a concordância'],['[A janela] foi fechada pelo vigilante.','a janela é sujeito paciente']],
   'objeto direto':[['A delegada revisou [o parecer].','revisar tem complemento sem preposição obrigatória'],['Havia [muitas pessoas] na fila.','haver impessoal não tem sujeito'],['O técnico encontrou [um defeito].','encontrar é transitivo direto'],['O setor enviou [o relatório] ao diretor.','é a coisa enviada'],['O perito examinou [a superfície].','a superfície completa examinar sem preposição']],
   'objeto indireto':[['A escrivã obedeceu [à ordem].','obedecer exige a preposição a'],['O grupo precisa [de apoio].','precisar seleciona de'],['O agente entregou a guia [à solicitante].','a solicitante é destinatária'],['O estagiário assistiu [à sessão].','assistir no sentido de presenciar rege a na norma-padrão'],['Todos confiam [na equipe].','confiar exige em']],
   'vocativo':[['[Senhores], aguardem na sala.','o termo chama os interlocutores'],['Encaminhe o laudo, [doutora].','há chamamento'],['[Colegas], retomemos os trabalhos.','colegas designa os interlocutores'],['Pode entrar, [senhor].','o termo interpela o destinatário']],
   'aposto explicativo':[['O chefe, [um policial experiente], assumiu o caso.','o segmento explica quem é o chefe'],['Ilhéus, [cidade baiana], sediou o curso.','há uma explicação sobre Ilhéus'],['Júlia, [nossa supervisora], chegou.','o termo explica quem é Júlia'],['O arquivo, [um prédio histórico], será restaurado.','o trecho renomeia o arquivo']],
   'agente da passiva':[['A rua foi liberada [pela equipe].','a equipe praticou a ação na passiva'],['O laudo foi lido [pelo delegado].','o delegado praticou a leitura'],['A carta foi enviada [pela instituição].','a instituição fez o envio'],['Os dados foram revistos [pela chefia].','a chefia realizou a revisão']],
   'predicativo do sujeito':[['A sala permaneceu [vazia].','vazia atribui estado ao sujeito'],['A testemunha parecia [tranquila].','tranquila caracteriza a testemunha'],['O acesso ficou [bloqueado].','bloqueado caracteriza o acesso'],['O procedimento é [simples].','simples caracteriza o procedimento']],
   'adjunto adverbial':[['[Ontem], a sessão terminou cedo.','o termo indica tempo'],['Todos responderam [rapidamente].','o advérbio indica modo'],['[Na terça-feira], o local abriu.','o termo situa a abertura no tempo'],['O técnico conferiu tudo [com cuidado].','o termo indica o modo da conferência']]
  }),175);
  let ton={'oxítona':'café sofá cajá cipó papel também rapaz amor anel cipós você juiz capital juiz farol abacaxi sutil refém reféns maracujá ruim armazém parabéns condor urubu falar baú país alguém vintém', 'paroxítona':'fácil lápis álbum caráter mesa problema jovem item nuvem ordem túnel útil imagem tórax açúcar hífen táxi difícil homem cadáver repórter vírus jovem nomes sigilo escola documento casos processo mensagem chuva sistema', 'proparoxítona':'médico lâmpada número câmeras máquina técnica público trânsito ônibus jurídico vítima trânsito físico próximo prática lógica rápido página sólido câmara análise científico último código úmido sábado acústica tóxico histórico gramática sílaba'};
  const tonic=Object.entries(ton).flatMap(([k,v])=>[...new Set(v.split(' '))].map(s=>[s,[k,...Object.keys(ton).filter(l=>l!==k)],'em “'+s+'”, a sílaba tônica é a '+({'oxítona':'última','paroxítona':'penúltima','proparoxítona':'antepenúltima'})[k]]));
  seq('Tonicidade','Quanto à posição da sílaba tônica, como se classificam as duas palavras, na ordem?',tonic,165);
  seq('Sentido e grafia','Escolha as palavras adequadas ao sentido dos três trechos.',binary(`
O veículo foi levado para o ___ da unidade.|pátio|páteo|a grafia correta é pátio
O setor precisou ___ o horário incorreto.|retificar|ratificar|retificar é corrigir
A diretora decidiu ___ o acordo, confirmando-o.|ratificar|retificar|ratificar é confirmar
O risco de queda era ___, prestes a se concretizar.|iminente|eminente|iminente é o que está próximo de ocorrer
O congresso homenageou um ___ jurista, reconhecido por todos.|eminente|iminente|eminente significa ilustre
A instituição formalizou a ___ de uso do imóvel.|cessão|sessão|cessão é o ato de ceder
A ___ de julgamento começou ao meio-dia.|sessão|seção|sessão é reunião delimitada no tempo
A ___ de pessoal ocupa o segundo andar.|seção|cessão|seção é uma divisão administrativa
O agente providenciou o ___ do mandado judicial.|cumprimento|comprimento|cumprimento refere-se à execução de uma ordem
O ___ da sala foi medido em metros.|comprimento|cumprimento|comprimento é uma dimensão
A lei prevê sanção para quem ___ a norma.|infringir|infligir|infringir equivale a violar
O texto proíbe ___ sofrimento aos animais.|infligir|infringir|infligir é impor ou causar
O ___ de veículos aumentou na avenida.|tráfego|tráfico|tráfego indica circulação
A ação combate o ___ ilícito de drogas.|tráfico|tráfego|tráfico indica comércio ilegal no contexto
É preciso ___ os itens da nota, especificando um a um.|discriminar|descriminar|discriminar significa distinguir ou detalhar
O legislador resolveu ___ a conduta, retirando seu caráter criminoso.|descriminar|discriminar|descriminar é deixar de tratar como crime
O texto exige uma ___ fiel das características do objeto.|descrição|discrição|descrição é a apresentação de características
A equipe atuou com ___ para não atrair atenção.|discrição|descrição|discrição é reserva
A autoridade judicial emitiu um ___ de busca.|mandado|mandato|mandado é ordem formal
O vereador concluiu o ___ de quatro anos.|mandato|mandado|mandato designa o período de representação
A luz indicou a necessidade de ___ a lâmpada da sala, que estava apagada.|acender|ascender|acender é fazer iluminar
A servidora conseguiu ___ na carreira.|ascender|acender|ascender significa subir
O pedido de certidão foi ___, ou seja, aceito.|deferido|diferido|deferir é conceder
O pagamento foi ___ para o mês seguinte, isto é, adiado.|diferido|deferido|diferir pode significar adiar
O técnico iniciou o ___ da impressora defeituosa.|conserto|concerto|conserto é reparo
O teatro sediou um ___ de música instrumental.|concerto|conserto|concerto designa uma apresentação musical
Os dados populacionais foram registrados no ___ demográfico.|censo|senso|censo é levantamento estatístico
O mediador demonstrou bom ___ ao ouvir os dois lados.|senso|censo|senso se relaciona ao discernimento
A atitude foi vista como um ___ exemplo.|mau|mal|mau é adjetivo oposto a bom
O sistema funcionou ___ durante a chuva.|mal|mau|mal é advérbio oposto a bem
Os servidores queriam saber ___ o prazo mudou.|por que|porque|é uma interrogativa indireta com sentido de por qual motivo
A técnica explicou o ___ do atraso.|porquê|por que|o artigo substantiva a palavra
A fila cresceu ___ o sistema caiu.|porque|por quê|a conjunção introduz a causa da fila
Você não assinou o documento ___?|por quê|porquê|no fim da pergunta, quê é tônico
O laudo não tinha nada ___ com aquele caso.|a ver|haver|ter a ver significa ter relação
O responsável ficou ___ da situação, ou seja, informado.|a par|ao par|estar a par significa estar ciente
A equipe debateu ___ do novo procedimento.|acerca|a cerca|acerca de significa sobre
`),185,3);
  seq('Regência','Indique a sequência que completa os três trechos segundo a regência tradicional da norma-padrão.',binary(`
A equipe assistiu ___ julgamento, como espectadora.|ao|o|assistir com sentido de presenciar pede a
O candidato aspirava ___ cargo de direção.|ao|o|aspirar no sentido de desejar rege a
O filtro aspirou ___ pó da sala.|o|ao|aspirar no sentido de sugar é transitivo direto
O servidor obedeceu ___ regulamento.|ao|o|obedecer rege a
O motorista desobedeceu ___ sinal vermelho.|ao|o|desobedecer rege a
A testemunha simpatizou ___ atendente.|com o|ao|simpatizar rege com
O setor precisa ___ relatório para prosseguir.|do|ao|precisar na acepção de necessitar rege de
O grupo preferiu o primeiro local ___ segundo.|ao|do que o|o padrão tradicional é preferir uma coisa a outra
A técnica não se esqueceu ___ compromisso.|do|o|esquecer-se pede de
O diretor não esqueceu ___ compromisso.|o|ao|esquecer sem pronome é transitivo direto nessa construção
O agente lembrou-se ___ nome da rua.|do|o|lembrar-se rege de
A escrivã consultou ___ manual na estante.|o|ao|consultar é transitivo direto na frase
O servidor agradeceu a colaboração ___ colega.|ao|o|a pessoa a quem se agradece vem introduzida por a
A unidade pagou a fatura ___ fornecedor.|ao|o|o destinatário do pagamento é objeto indireto
O técnico discordou ___ parecer.|do|ao|discordar rege de
Esse é o regulamento ___ que me refiro.|a|de|referir-se rege a
Esse é o documento ___ que precisamos.|de|em|precisar com valor de necessitar rege de
Esse é o assunto ___ que todos concordam, isto é, estão de acordo com ele.|com|a|concordar com algo é estar de acordo com isso
Este é o setor ___ que trabalho.|em|a|trabalhar em um setor indica o local
Esta é a pessoa ___ quem confio.|em|a|confiar em alguém exige em
O curso é acessível ___ público externo.|ao|do|acessível rege a
A regra é compatível ___ novo contrato.|com o|ao|compatível rege com
O servidor mostrou-se contrário ___ adiamento.|ao|o|contrário rege a
O relatório é favorável ___ pedido inicial.|ao|do|favorável rege a
A conclusão depende ___ resultado do exame.|do|ao|depender rege de
O servidor fez alusão ___ formulário anterior.|ao|o|alusão rege a
O caso é semelhante ___ anterior.|ao|do|semelhante rege a
A decisão é passível ___ recurso.|de|a|passível seleciona de
`),145,3);
  seq('Pontuação','Qual é a função da pontuação indicada entre colchetes em cada exemplo?',cat({
    'isolar vocativo':[['Senhores[,] aguardem.','senhores chama os interlocutores'],['Atente ao aviso[,] colega.','colega é a pessoa interpelada'],['Doutora[,] podemos entrar?','doutora é chamamento'],['Carlos[,] leia a ata.','o pedido é dirigido a Carlos']],
    'isolar aposto':[['O perito[,] profissional experiente[,] revisou o laudo.','profissional experiente renomeia o perito'],['Salvador[,] capital baiana[,] sediou o evento.','capital baiana identifica Salvador'],['A nova servidora[,] Ana Costa[,] tomou posse.','o nome identifica a nova servidora'],['O arquivo[,] antigo depósito[,] foi reformado.','antigo depósito acrescenta informação sobre o arquivo']],
    'separar uma enumeração':[['Havia pastas[,] livros e ofícios.','a vírgula separa substantivos coordenados'],['O setor compra papel[,] tinta e envelopes.','os itens são coordenados'],['Recolheram mapas[,] fotografias e plantas.','a vírgula integra a lista de objetos'],['Todos precisam de tempo[,] concentração e silêncio.','há uma lista de necessidades']],
    'marcar elipse verbal':[['Ana revisou o texto e João[,] a tabela.','subentende-se revisou'],['O setor sul recebe cartas e o norte[,] encomendas.','subentende-se recebe'],['Uns queriam sair e outros[,] ficar.','subentende-se queriam'],['O chefe assinou a ata e a equipe[,] a lista.','subentende-se assinou']],
    'separar oração adverbial anteposta':[['Se o sistema cair[,] a fila aumentará.','a oração condicional precede a principal'],['Quando o ônibus chegou[,] a rua já estava cheia.','a oração temporal está antecipada'],['Embora o local fosse pequeno[,] todos couberam.','a oração concessiva vem antes da principal'],['Como a luz acabou[,] o encontro foi suspenso.','a oração causal vem antecipada']],
    'isolar oração adjetiva explicativa':[['O arquivo[,] que fica no térreo[,] está fechado.','a oração acrescenta informação intercalada sobre o arquivo'],['A gerente[,] que mora perto[,] chegou logo.','a oração comenta a gerente já identificada'],['O prédio[,] que foi restaurado[,] reabriu.','a oração acrescenta informação sobre o prédio'],['A ata[,] que já foi lida[,] será assinada.','a oração não delimita um subconjunto de atas']],
    'introduzir contraste':[['A porta estava aberta[,] mas ninguém entrou.','mas introduz oração adversativa'],['A equipe insistiu[,] porém não obteve resposta.','porém é adversativo'],['O pedido chegou cedo[,] mas foi o último da fila.','há oposição introduzida por mas'],['O arquivo foi enviado[,] contudo não chegou.','contudo é adversativo']]
  }),140);
  seq('Classes de palavras','A que classes pertencem os termos destacados entre colchetes, no contexto em que aparecem?',cat({
    'advérbio':[['O setor abriu [cedo].','cedo modifica o verbo e indica tempo'],['A servidora falou [baixo].','baixo modifica a maneira de falar'],['O laudo está [muito] claro.','muito intensifica o adjetivo claro'],['A ata ficou [aqui].','aqui indica lugar'],['Os peritos [não] chegaram.','não marca negação']],
    'adjetivo':[['O novo arquivo é [amplo].','amplo caracteriza o arquivo'],['A tarefa [difícil] exigiu tempo.','difícil qualifica tarefa'],['A versão [final] ficou pronta.','final caracteriza versão'],['O prazo era [curto].','curto atribui qualidade ao prazo'],['O servidor fez uma pergunta [simples].','simples modifica pergunta']],
    'substantivo':[['O [olhar] da testemunha mudou.','o artigo substantiva olhar'],['O [sim] dos participantes foi registrado.','sim está empregado como nome'],['A [espera] foi breve.','espera nomeia o ato de esperar'],['O [amanhã] preocupa a equipe.','amanhã está substantivado'],['A [leitura] terminou cedo.','leitura nomeia uma ação']],
    'preposição':[['O arquivo fica [sob] a mesa.','sob liga termos indicando posição inferior'],['A pasta é [de] couro.','de liga o nome à indicação de material'],['Ele saiu [sem] o crachá.','sem estabelece uma relação de ausência'],['Falaram [sobre] a coleta.','sobre introduz o assunto'],['O setor funciona [desde] março.','desde introduz o marco inicial']],
    'conjunção':[['Chegou cedo, [mas] a fila era grande.','mas liga orações em contraste'],['Perícia [e] gestão integram o curso.','e coordena termos'],['Avise [se] ocorrer atraso.','se introduz uma condição'],['Soube [que] ele voltou.','que introduz oração substantiva'],['Vai [ou] fica?','ou indica alternativa']],
    'pronome':[['A viatura [que] chegou é nova.','que retoma viatura'],['[Alguém] ligou?','alguém é pronome indefinido'],['A versão é [minha].','minha expressa posse'],['[Ela] voltou ao posto.','ela é pronome pessoal'],['[Isto] basta.','isto é demonstrativo']],
    'verbo':[['Ele [espera] na sala.','espera é forma de esperar'],['O setor [arquiva] documentos.','arquiva é forma de arquivar'],['A equipe [fala] baixo.','fala indica uma ação'],['Ele [pode] comparecer.','pode é forma de poder'],['O perito [relatou] os fatos.','relatou é forma de relatar']]
  }),165);
  seq('Tempos e modos verbais','Indique o tempo e o modo das formas verbais entre colchetes, na ordem apresentada.',cat({
    'presente do indicativo':[['Ela [confere] o material.','o fato é apresentado como atual ou habitual'],['O chefe [faz] a escala.','faz é a terceira pessoa do presente'],['Os técnicos [vêm] de longe.','vêm é a terceira pessoa plural do presente de vir'],['Ele [tem] um crachá.','tem exprime estado presente']],
    'pretérito perfeito do indicativo':[['Ela [conferiu] o material ontem.','há um ato concluído no passado'],['O chefe [fez] a escala.','fez indica ato concluído'],['A equipe [veio] cedo.','veio apresenta a ação como concluída'],['Ele [pôde] entrar ontem.','pôde com circunflexo assinala o passado']],
    'pretérito imperfeito do indicativo':[['Ela [conferia] tudo diariamente.','conferia indica hábito no passado'],['O chefe [fazia] a escala toda semana.','fazia marca hábito passado'],['A equipe [vinha] cedo naquela época.','vinha descreve hábito passado'],['Ele [tinha] um crachá.','tinha expressa um estado passado']],
    'pretérito mais-que-perfeito do indicativo':[['Quando chegou o aviso, ela já [conferira] o lote.','conferira equivale a tinha conferido'],['O chefe já [fizera] a escala quando ligaram.','fizera equivale a tinha feito'],['Ela já [partira] quando ele telefonou.','partira equivale a tinha partido'],['O servidor já [enviara] a carta quando chegou a resposta.','enviara equivale a tinha enviado']],
    'futuro do presente do indicativo':[['Ela [conferirá] o material amanhã.','o ato está projetado para depois do presente'],['O chefe [fará] a escala amanhã.','fará indica ação futura'],['A equipe [virá] na sexta.','virá indica ação futura'],['Ele [terá] um crachá amanhã.','terá indica estado futuro']],
    'futuro do pretérito do indicativo':[['Ela [conferiria] o lote se pudesse.','o ato seria possível sob condição'],['O chefe disse que [faria] a escala.','faria projeta ação futura a partir de um relato passado'],['A equipe [viria] se fosse chamada.','viria expressa hipótese condicionada'],['Ele [teria] o crachá se o pedisse.','teria indica hipótese']],
    'presente do subjuntivo':[['Espero que ela [confira] os dados.','confira apresenta uma expectativa'],['Talvez o chefe [faça] a escala.','faça expressa possibilidade'],['É provável que a equipe [venha].','venha expressa probabilidade'],['É importante que ele [tenha] acesso.','tenha é forma do subjuntivo presente']],
    'pretérito imperfeito do subjuntivo':[['Se ela [conferisse] o lote, perceberia o erro.','conferisse formula hipótese'],['Se o chefe [fizesse] a escala, saberíamos.','fizesse expressa hipótese'],['Se a equipe [viesse], haveria apoio.','viesse indica condição hipotética'],['Se ele [tivesse] acesso, entraria.','tivesse indica condição hipotética']],
    'futuro do subjuntivo':[['Quando ela [vier], avise.','vier situa uma eventualidade futura'],['Se o chefe [fizer] a escala, avisará.','fizer exprime condição futura'],['Quando o técnico [vir] o defeito, avisará.','vir é o futuro do subjuntivo de ver'],['Se ele [tiver] acesso, poderá entrar.','tiver exprime condição futura']]
  }),165);
  const atores=['a chefia','o perito','os servidores','as técnicas','a delegada','os investigadores','o setor','as equipes'];
  const acoes=[
  ['revis','a minuta'],['examin','os lacres'],['assin','o parecer'],['valid','as credenciais'],['encaminh','os anexos'],['organiz','a escala'],['arquiv','as cópias'],['atualiz','o cadastro'],['consult','a planilha'],['localiz','os documentos'],['recolh','as amostras','recolhe recolhem recolheu recolheram recolhia recolhiam recolherá recolherão recolheria recolheriam','recolhid'],['receb','o ofício','recebe recebem recebeu receberam recebia recebiam receberá receberão receberia receberiam','recebid'],['imprim','a listagem','imprime imprimem imprimiu imprimiram imprimia imprimiam imprimirá imprimirão imprimiria imprimiriam','impress'],['elabor','as atas'],['guard','o material'],['aprov','os procedimentos'],['prepar','a sala'],['compar','as imagens'],['catalog','os objetos'],['redig','a comunicação','redige redigem redigiu redigiram redigia redigiam redigirá redigirão redigiria redigiriam','redigid'],['escrev','o relatório','escreve escrevem escreveu escreveram escrevia escreviam escreverá escreverão escreveria escreveriam','escrit'],['fiz','as anotações','faz fazem fez fizeram fazia faziam fará farão faria fariam','feit'],['selecion','os registros'],['analis','as provas'],['numer','as páginas']
  ];
  const tenses=['presente','pretérito perfeito','pretérito imperfeito','futuro do presente','futuro do pretérito'],aux=[['é','são'],['foi','foram'],['era','eram'],['será','serão'],['seria','seriam']];
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  for(let [raiz,obj,irreg,part] of acoes){
    let verb=irreg?irreg.split(' '):'a am ou aram ava avam ará arão aria ariam'.split(' ').map(x=>raiz+x);
    let pp=(part||raiz+'ad')+obj.split(' ')[0],n=+obj.split(' ')[0].endsWith('s'),base=rnd(8);
    for(let k=0;k<10;k++){
      let i=(base+k)%8,suj=atores[i],ns=+suj.split(' ')[0].endsWith('s'),ten=k%5;
      const active=(m,j=ns)=>cap(suj)+' '+verb[2*m+j]+' '+obj+'.';
      const passive=(m,j=n)=>cap(obj)+' '+aux[m][j]+' '+pp+' pel'+suj+'.';
      const toPassive=k<5, from=toPassive?active:passive, to=toPassive?passive:active;
      let target=toPassive?'passiva analítica':'ativa';
      q(P,'Vozes verbais','“'+from(ten)+'”\nQual reescrita em voz '+target+' preserva o tempo verbal, a concordância e os papéis de quem pratica e de quem recebe a ação?',to(ten),[0,1,2,3,4].filter(x=>x!==ten).map(x=>to(x)).concat(to(ten,toPassive?1-n:1-ns)),'No '+tenses[ten]+' do indicativo, “'+verb[ten*2+ns]+'” corresponde a “'+aux[ten][n]+' '+pp+'”. O agente da ação é o termo “'+suj+'”. Na passiva, o sujeito é “'+obj+'”, com o qual concordam o auxiliar e o particípio.')
    }
  }
  const verbos=[
    ['vir','vier','viesse','venha','vir','veio','à unidade'],['ver','vir','visse','veja','ver','viu','a gravação'],['intervir','intervier','interviesse','intervenha','intervir','interveio','na discussão'],['rever','revir','revisse','reveja','rever','reviu','a decisão'],['prever','previr','previsse','preveja','prever','previu','o risco'],['fazer','fizer','fizesse','faça','fazer','fez','a conferência'],['refazer','refizer','refizesse','refaça','refazer','refez','a planilha'],['trazer','trouxer','trouxesse','traga','trazer','trouxe','o original'],['propor','propuser','propusesse','proponha','propor','propôs','uma solução'],['dispor','dispuser','dispusesse','disponha','dispor','dispôs','dos meios necessários'],['compor','compuser','compusesse','componha','compor','compôs','a comissão'],['manter','mantiver','mantivesse','mantenha','manter','manteve','a decisão'],['obter','obtiver','obtivesse','obtenha','obter','obteve','autorização'],['ter','tiver','tivesse','tenha','ter','teve','acesso à sala'],['dizer','disser','dissesse','diga','dizer','disse','a verdade'],['saber','souber','soubesse','saiba','saber','soube','a resposta'],['pôr','puser','pusesse','ponha','pôr','pôs','os documentos em ordem'],['dar','der','desse','dê','dar','deu','uma resposta']
  ];
  const tempos=['futuro do subjuntivo','pretérito imperfeito do subjuntivo','presente do subjuntivo','infinitivo','pretérito perfeito do indicativo'];
  const moldes=['Quando a supervisora ___ @, avise a equipe.','Se a supervisora ___ @, o grupo saberia.','Espero que a supervisora ___ @.','A supervisora pretende ___ @.','Ontem, a supervisora ___ @.'];
  for(let [v,...r] of verbos){
    const obj=r.pop();
    moldes.forEach((s,k)=>q(P,'Flexão verbal','Conjugue “'+v+'” na lacuna, considerando o contexto.\n'+s.replace('@',obj),r[k],r.filter((x,i)=>i!==k),'A construção pede o '+tempos[k]+' de “'+v+'”. A forma adequada é “'+r[k]+'”.'))
  }
  const leituras=[
   ['A equipe voltou a consultar o cadastro.','O cadastro já havia sido consultado pela equipe.','A equipe perdeu os dados anteriores.','A consulta foi a primeira da equipe.','O sistema havia sido trocado.','O cadastro continha erros.','“Voltou a” marca repetição e pressupõe uma consulta anterior.'],
   ['Nem todos os pedidos foram respondidos.','Pelo menos um pedido ficou sem resposta.','Nenhum pedido recebeu resposta.','Exatamente um pedido ficou sem resposta.','Mais da metade ficou sem resposta.','Todos os pedidos foram rejeitados.','Negar que todos receberam resposta permite concluir que ao menos um não recebeu. Não se determina a quantidade exata.'],
   ['Só os chefes de equipe puderam acompanhar a visita.','Quem pôde acompanhar a visita era chefe de equipe.','Todo chefe de equipe esteve na visita.','Nenhum chefe foi à visita.','A visita foi obrigatória.','Os chefes organizaram a visita.','“Só” restringe o grupo autorizado. Poder acompanhar não implica ter comparecido.'],
   ['A comissão ainda não publicou o resultado.','O resultado não estava publicado até o momento da afirmação.','A comissão cancelou o processo.','O resultado sairá amanhã.','A comissão já aprovou o resultado.','Houve erro na apuração.','“Ainda não” situa a ausência de publicação até o momento de referência, sem fixar causa nem data futura.'],
   ['A nova sala é menos iluminada que a anterior.','A sala anterior era mais iluminada que a nova.','A nova sala não tem janelas.','A anterior era bem iluminada em termos absolutos.','A nova sala é escura em qualquer horário.','A anterior era maior.','A comparação estabelece uma ordem relativa de iluminação. Não há medida absoluta.'],
   ['O técnico parou de enviar cópias impressas.','O técnico costumava enviar cópias impressas.','O técnico passou a enviar apenas arquivos digitais.','O técnico nunca imprimiu documentos.','A impressora quebrou.','O envio foi proibido.','“Parou de” indica a interrupção de uma prática anterior.'],
   ['O laudo deve chegar até sexta-feira, inclusive.','Sexta-feira está dentro do prazo indicado.','A entrega só pode ser feita na sexta.','A entrega já ocorreu.','O laudo foi concluído.','A entrega antes da sexta viola o prazo.','O termo final é inclusivo e não impede a entrega antecipada.'],
   ['Se o servidor autorizar o pedido, a mensagem será enviada.','A autorização é suficiente, no texto, para o envio.','A mensagem só pode ser enviada com essa autorização.','O servidor já autorizou o pedido.','A mensagem já foi enviada.','A autorização foi recusada.','“Se A, então B” garante B quando A ocorre. O texto não apresenta A como condição necessária.'],
   ['O protocolo só será emitido se houver assinatura.','A assinatura é necessária para a emissão.','A assinatura basta para garantir a emissão.','O protocolo já foi emitido.','A assinatura é dispensável.','O documento é digital.','“Só se” introduz condição necessária. Podem existir outras exigências.'],
   ['O motorista afirmou que a rua estava vazia.','A ausência de pessoas na rua foi relatada pelo motorista.','O narrador comprovou que a rua estava vazia.','Houve perícia na rua.','O motorista permaneceu no local o dia todo.','O motorista estava a pé.','O texto atribui a informação ao motorista e não descreve uma verificação independente.'],
   ['O parecer talvez seja revisto.','A revisão é apresentada como possibilidade.','O parecer já foi revisto.','A revisão é obrigatória.','A revisão está descartada.','O parecer será anulado.','“Talvez” expressa dúvida sobre a realização do fato.'],
   ['A equipe ouviu até o vizinho recém-chegado.','Ouvir o vizinho é apresentado como algo que supera uma expectativa.','O vizinho foi o único ouvido.','O vizinho foi a última pessoa ouvida.','A equipe não ouviu o vizinho.','O vizinho prestou informação decisiva.','“Até” tem valor inclusivo e escalar, equivalente a “inclusive” com efeito de surpresa.'],
   ['Apenas a primeira versão continha o anexo.','Nenhuma outra versão continha o anexo.','A primeira versão tinha erros.','Todas as versões foram descartadas.','O anexo foi destruído.','A última versão foi assinada.','“Apenas” restringe à primeira versão a presença do anexo.'],
   ['Segundo a chefia, o prazo será ampliado.','A previsão de ampliação é atribuída à chefia.','O narrador fez o anúncio oficial da ampliação.','O prazo já venceu.','A ampliação será de um mês.','A norma já foi publicada.','“Segundo” introduz a fonte da informação.'],
   ['A segunda leitura também revelou uma inconsistência.','A referência a outra ocorrência ou descoberta está implícita.','As duas leituras foram feitas pelo mesmo técnico.','Só a primeira leitura identificou inconsistência.','O documento foi cancelado.','O texto tem exatamente dois erros.','“Também” acrescenta informação a outra tomada como conhecida, sem identificar uma contagem exata de erros.'],
   ['Os agentes que concluíram o curso receberam a credencial.','O recebimento é afirmado sobre os agentes que concluíram o curso.','Todos os agentes concluíram o curso.','Nenhum agente recebeu credencial.','A credencial era facultativa.','O curso foi encerrado ontem.','Sem vírgulas, a oração adjetiva restringe o grupo de agentes ao qual se aplica a afirmação.'],
   ['Os agentes, que concluíram o curso, receberam a credencial.','A conclusão do curso é atribuída ao conjunto dos agentes mencionados.','Apenas parte dos agentes mencionados fez o curso.','O curso não terminou.','A credencial foi recusada.','A entrega ocorreu antes do curso.','As vírgulas isolam uma oração explicativa que caracteriza o conjunto referido.'],
   ['Não se comprovou que a porta estava aberta.','Falta comprovação de que a porta estava aberta.','A porta estava comprovadamente fechada.','A porta não existia.','Ficou provado que a porta estava aberta.','A porta foi arrombada.','A falta de prova de uma afirmação não equivale à prova de seu contrário.']
  ];
  for(let [s,a,b,c,d,e,h] of leituras)q(P,'Interpretação de texto','Leia o trecho e assinale a interpretação sustentada por ele.\n“'+s+'”',a,[b,c,d,e],h);
  const relatos=[
    ['a visita técnica','realizada'],['a coleta do material','concluída'],['o laudo preliminar','entregue'],['a reunião de equipe','iniciada'],['a ata da sessão','assinada'],['o memorando','enviado'],['o cadastro funcional','atualizado'],['o pedido de revisão','analisado'],['a cópia de segurança','restaurada'],['a lista de presença','publicada'],['o ofício de resposta','remetido'],['a via de acesso','liberada'],['o relatório final','redigido'],['o teste de conexão','concluído'],['a ficha de atendimento','impressa'],['a sala de entrevistas','reservada']
  ];
  const modos=[
   ['é possível que @ seja #','possibilidade','“é possível” não garante a realização'],
   ['é obrigatório que @ seja #','obrigação','a obrigatoriedade impõe uma exigência'],
   ['é proibido que @ seja #','proibição','o texto veda a ação'],
   ['é permitido que @ seja #','permissão','o texto autoriza a ação sem impô-la'],
   ['é recomendável que @ seja #','recomendação','o texto apresenta uma conduta como aconselhável'],
   ['é certo que @ será #','certeza declarada','“é certo” apresenta o fato como garantido pelo enunciador'],
   ['é improvável que @ seja #','baixa probabilidade','a chance de realização é apresentada como pequena']
  ];
  for(let [nome,part] of relatos)for(let [s,ans,h] of modos){
    const opts=modos.map(v=>v[1]).filter(x=>x!==ans&&!(x==='possibilidade'&&ans==='baixa probabilidade'));
    q(P,'Modalização','“'+cap(s.replace('@',nome).replace('#',part))+' hoje.”\nQual é o valor mais específico expresso pela construção inicial?',ans,opts,cap(h)+'.')
  }
  const itens=['solicitações','requisições','remessas','comunicações','mensagens','inscrições','pastas','amostras','fichas','guias','certidões','ocorrências','entregas','gravações','ligações','cópias'];
  const limites=[
    ['pelo menos',n=>'O total é igual ou superior a '+n+'.','expressa limite mínimo inclusivo'],
    ['mais de',n=>'O total é superior a '+n+'.','exclui o próprio limite inferior'],
    ['menos de',n=>'O total é inferior a '+n+'.','exclui o próprio limite superior'],
    ['no máximo',n=>'O total é igual ou inferior a '+n+'.','expressa limite máximo inclusivo'],
    ['exatamente',n=>'O total é igual a '+n+'.','fixa uma única quantidade']
  ];
  for(let item of itens)for(let [s,r,h] of limites){
    let n=5+rnd(95);
    q(P,'Interpretação de texto','“Ontem, a central recebeu '+s+' '+n+' '+item+'.”\nQual formulação reproduz exatamente a informação quantitativa, sem ampliá-la ou restringi-la?',r(n),limites.filter(v=>v[0]!==s).map(v=>v[1](n)),'A expressão “'+s+'” '+h+'.')
  }
  const semantica=[
  ['A informação foi [omitida] do boletim.','suprimida','destacada','confirmada','o conteúdo não foi incluído'],
  ['O chefe [averiguou] a ocorrência.','apurou','ocultou','divulgou','averiguar é investigar para conhecer a verdade'],
  ['O pedido foi [indeferido].','negado','acolhido','adiado','indeferir é rejeitar um pedido'],
  ['A medida é [provisória].','temporária','permanente','definitiva','a medida não tem caráter definitivo'],
  ['A orientação foi [expressa].','explícita','implícita','duvidosa','a orientação foi claramente declarada'],
  ['A vistoria foi [postergada].','adiada','antecipada','cancelada','postergar é deixar para depois'],
  ['A sessão foi [prorrogada].','estendida','encerrada','interrompida','houve aumento de duração'],
  ['O relato foi [sucinto].','breve','extenso','confuso','a característica destacada é a concisão'],
  ['O documento é [apócrifo], sem autoria identificada.','de autor desconhecido','de autoria comprovada','de conteúdo obrigatório','o próprio trecho contextualiza a ausência de identificação'],
  ['O depoimento é [coerente] com as imagens.','compatível','incompatível','contraditório','as informações estão de acordo'],
  ['A substituição é [facultativa].','opcional','obrigatória','proibida','a escolha cabe ao interessado'],
  ['O setor [corroborou] o relato.','confirmou','refutou','ignorou','corroborar é dar apoio ao que foi dito'],
  ['A alegação foi [refutada].','rebatida','aceita','reforçada','refutar é contestar por argumentos'],
  ['O ruído era [intermitente].','descontínuo','contínuo','ininterrupto','intermitente apresenta interrupções'],
  ['O parecer foi [unânime].','consensual entre todos','aprovado pela metade','rejeitado por todos','há concordância geral'],
  ['A alteração era [imprescindível].','indispensável','dispensável','desnecessária','a mudança era essencial'],
  ['O arquivo permaneceu [intacto].','íntegro','danificado','incompleto','intacto indica ausência de dano'],
  ['A conclusão foi [precipitada].','apressada','ponderada','tardia','a conclusão foi tomada antes do devido exame'],
  ['A atividade foi [concomitante] à reunião.','simultânea','anterior','posterior','as duas ocorreram ao mesmo tempo'],
  ['A hipótese era [plausível].','verossímil','impossível','absurda','plausibilidade indica que algo merece crédito'],
  ['A fotografia estava [nítida].','clara','borrada','ilegível','os detalhes eram perceptíveis'],
  ['A equipe tentou [mitigar] os impactos.','atenuar','agravar','ignorar','mitigar expressa redução de intensidade'],
  ['O acesso foi [vedado] ao público.','proibido','autorizado','recomendado','vedar significa impedir nesse contexto'],
  ['O setor [sanou] a falha.','corrigiu','reproduziu','provocou','sanar significa resolver um problema'],
  ['A equipe deve [zelar] pelo acervo.','cuidar','responder criminalmente','protestar','zelar implica cuidado e proteção'],
  ['O técnico [prescindiu] de ajuda.','abriu mão','precisou','dependeu','prescindir significa dispensar'],
  ['A conduta foi [negligente].','descuidada','cautelosa','diligente','negligência indica falta de atenção ou cuidado'],
  ['O envio será [posterior] à sessão.','subsequente','prévio','simultâneo','a sessão vem antes do envio'],
  ['A previsão era [imprecisa].','vaga','exata','rigorosa','faltava precisão'],
  ['O serviço ficou [inoperante].','sem funcionar','mais rápido','disponível','inoperante indica falta de funcionamento']
  ];
  seq('Semântica e vocabulário','Que expressões podem substituir os termos entre colchetes preservando o sentido no contexto?',semantica.map(([s,a,b,c,h])=>[s,[a,b,c],h]),150);
  const assuntos=[
    ['o relatório','os agentes','redigiram','o documento','foi encaminhado para conferência'],
    ['a ata','as servidoras','assinaram','o registro','ficou disponível para consulta'],
    ['a reunião','os gestores','convocaram','o encontro','começará pela manhã'],
    ['o veículo','os peritos','examinaram','o automóvel','retornou ao pátio'],
    ['a fotografia','os técnicos','ampliaram','a imagem','mostra a entrada do prédio'],
    ['a gravação em vídeo','os responsáveis','localizaram','o vídeo','tem quatro minutos de duração'],
    ['o vestígio','os especialistas','recolheram','o material','será analisado amanhã'],
    ['a ponte','os engenheiros','vistoriaram','a estrutura','foi liberada para uso'],
    ['a mensagem','os atendentes','receberam','a comunicação','foi enviada por engano'],
    ['o computador','os técnicos','repararam','a máquina','voltou a funcionar'],
    ['o formulário','os candidatos','preencheram','a ficha','já está disponível para consulta'],
    ['o curso','os instrutores','planejaram','a capacitação','terá duração de vinte horas'],
    ['a audiência','os servidores','agendaram','a sessão','ocorrerá na segunda-feira'],
    ['a norma','os conselheiros','aprovaram','a regra','entrará em vigor amanhã'],
    ['o edital','os organizadores','publicaram','o comunicado','contém o cronograma completo'],
    ['a solicitação','os assistentes','analisaram','o pedido','segue em tramitação']
  ];
  for(let [obj,suj,ver,alias,fim] of assuntos){
    let pron=obj.startsWith('o')?'ele':'ela';
    let first=cap(suj)+' '+ver+' '+obj+'. ', ref='O referente é “'+obj+'”. ';
    const ideas=['substituição por expressão nominal','retomada por pronome pessoal','repetição da mesma expressão nominal','retomada por pronome demonstrativo','omissão do sujeito recuperável pelo contexto'];
    let demo=obj.startsWith('o')?'Este':'Esta';
    for(let [fragment,id,why] of [
      [first+cap(alias)+' '+fim+'.',0,'“'+alias+'” renomeia o referente no contexto.'],
      [first+cap(pron)+' '+fim+'.',1,'“'+pron+'” é pronome pessoal de terceira pessoa.'],
      [first+cap(obj)+' '+fim+'.',2,'O mesmo grupo nominal aparece nas duas frases.'],
      [first+demo+' '+fim+'.',3,'“'+demo.toLowerCase()+'” é demonstrativo usado para recuperar o referente.'],
      [cap(obj)+' foi tema do comunicado e '+fim+'.',4,'O sujeito da segunda oração não é repetido, mas pode ser recuperado pela primeira.']
    ])q(P,'Coesão referencial','“'+fragment+'”\nComo a segunda oração retoma “'+obj+'”?',ideas[id],ideas.filter((_,i)=>i!==id),ref+why);
  }
  // Informática aplicada
  const pt=n=>String(Math.round(n*1000)/1000).replace('.',',');
  const sum=a=>a.reduce((acc,x)=>acc+x,0);
  const near=(v,arr=[],d=1)=>[...arr,v-d,v+d,v+2*d,v-2*d,v+3*d,v+4*d,v+5*d].filter(x=>x>=0).map(pt);
  const col=j=>String.fromCharCode(65+j);
  const count=[1,2,3,4,5];
  for(let mode=0;mode<16;mode++)for(let ex=0;ex<20;ex++){
    const c=col(rnd(5)),n=2+rnd(8),f=i=>c+(n+i),range=f(0)+':'+f(4);
    const v=shuffle(Array.from({length:33},(_,i)=>i+2)).slice(0,5),[a,b,r,d,e]=v,ordered=v.slice().sort((x,y)=>x-y), [lo,lo2,m,hi2,hi]=ordered,tot=sum(v);
    const criterion=v[ex%5];
    let [formula,ans,reason,traps]=[
      ['SOMA('+range+')',tot,v.join(' + ')+' = '+tot,[tot-a,tot-e,tot+r,tot-b]],
      ['MÉDIA('+range+')',tot/5,'A média é a soma '+tot+' dividida pelas 5 células numéricas.',[tot,tot/4,m,(hi+lo)/2]],
      ['MÁXIMO('+range+')-MÍNIMO('+range+')',hi-lo,'Subtraia o menor valor do maior. '+hi+' − '+lo+' = '+(hi-lo)+'.',[hi,lo,hi+lo,hi2-lo2]],
      ['MAIOR('+range+';2)',hi2,'Em ordem decrescente temos '+ordered.slice().reverse().join(', ')+'. O segundo valor é '+hi2+'.',ordered],
      ['MENOR('+range+';3)',m,'Em ordem crescente temos '+ordered.join(', ')+'. O terceiro valor é '+m+'.',ordered],
      ['CONT.SE('+range+';">='+criterion+'")',v.filter(i=>i>=criterion).length,'São contados os valores maiores ou iguais a '+criterion+', inclusive o limite. Satisfazem a condição os valores da lista ['+v.filter(i=>i>=criterion).join(', ')+'].',[0,...count]],
      ['CONT.SE('+range+';"<'+criterion+'")',v.filter(i=>i<criterion).length,'O próprio limite '+criterion+' fica de fora. '+(v.some(i=>i<criterion)?'Contam-se os valores da lista ['+v.filter(i=>i<criterion).join(', ')+'].':'Nenhum valor é menor do que o limite.'),[0,...count]],
      ['SOMASE('+range+';">='+criterion+'")',sum(v.filter(i=>i>=criterion)),'Somam-se os valores maiores ou iguais ao limite. '+v.filter(i=>i>=criterion).join(' + ')+' = '+sum(v.filter(i=>i>=criterion))+'.',[tot,tot-criterion,tot-lo,hi,criterion]],
      ['SOMASE('+range+';"<='+criterion+'")',sum(v.filter(i=>i<=criterion)),'Incluem-se os valores até '+criterion+'. '+v.filter(i=>i<=criterion).join(' + ')+' = '+sum(v.filter(i=>i<=criterion))+'.',[tot,tot-criterion,tot-hi,lo,criterion]],
      [f(0)+'+'+f(1)+'*'+f(2),a+b*r,'A multiplicação precede a soma. São '+a+' + ('+b+' × '+r+') = '+(a+b*r)+'.',[(a+b)*r,a*b+r,a+b+r,tot]],
      ['('+f(0)+'+'+f(1)+')*'+f(2),(a+b)*r,'Os parênteses exigem somar primeiro. São ('+a+' + '+b+') × '+r+' = '+((a+b)*r)+'.',[a+b*r,a*b+r,tot,a+b+r]],
      ['SE('+f(0)+'>'+f(1)+';'+f(2)+';'+f(3)+')',a>b?r:d,'A comparação '+a+' > '+b+' é '+(a>b?'verdadeira, então prevalece '+f(2):'falsa, então prevalece '+f(3))+'.',v],
      ['SE(E('+f(0)+'>'+f(1)+';'+f(2)+'<'+f(3)+');'+f(4)+';'+f(1)+')',a>b&&r<d?e:b,'E exige que as duas condições sejam verdadeiras. '+a+' > '+b+' é '+(a>b?'verdadeira':'falsa')+' e '+r+' < '+d+' é '+(r<d?'verdadeira':'falsa')+'. Retorna-se o valor de '+(a>b&&r<d?f(4):f(1))+'.',v],
      ['SE(OU('+f(0)+'>'+f(1)+';'+f(2)+'<'+f(3)+');'+f(4)+';'+f(1)+')',a>b||r<d?e:b,'OU exige ao menos uma condição verdadeira. '+a+' > '+b+' é '+(a>b?'verdadeira':'falsa')+' e '+r+' < '+d+' é '+(r<d?'verdadeira':'falsa')+'. Retorna-se o valor de '+(a>b||r<d?f(4):f(1))+'.',v],
      ['SOMA('+f(1)+':'+f(3)+')-'+f(0)+'+'+f(4),b+r+d-a+e,'A soma do intervalo interno é '+(b+r+d)+'. Depois, '+(b+r+d)+' − '+a+' + '+e+' = '+(b+r+d-a+e)+'.',[tot,b+r+d,b+r+d+a-e,tot-a]],
      ['MÉDIA('+f(0)+':'+f(1)+')+MÁXIMO('+f(2)+':'+f(4)+')',(a+b)/2+Math.max(r,d,e),'A média inicial é '+pt((a+b)/2)+' e o maior dos três últimos valores é '+Math.max(r,d,e)+'. Some essas parcelas.',[tot/5+hi,hi+a+b,m+lo,tot/5]]
    ][mode];
    let options=[...new Set(traps.map(pt))].filter(x=>x!==pt(ans));
    if(options.length<4)options=options.concat(near(ans,[],ans%1===0?1:0.5));
    q(I,'Excel • Fórmulas','No Excel em português do Brasil, '+range+' contém, de cima para baixo, os números '+v.join(', ')+'. Qual é o resultado da fórmula abaixo em uma célula fora do intervalo?\n='+formula,pt(ans),options,reason,excel)
  }
  const locks=[['',''],['$',''],['','$'],['$','$']];
  for(let ia=0;ia<4;ia++)for(let ib=0;ib<4;ib++)for(let k=0;k<9;k++){
    let dx=1+k%3,dy=1+Math.floor(k/3),orig=8+rnd(3),row=8+rnd(4),x=rnd(3),y=1+rnd(5);
    const ref=(c,l,lock,sx,sy)=>lock[0]+col(c+(lock[0]?0:sx))+lock[1]+(l+(lock[1]?0:sy));
    const formula=(sx,sy,u=ia,t=ib)=>'='+ref(x,y,locks[u],sx,sy)+'+'+ref(x+3,y+2,locks[t],sx,sy);
    const ans=formula(dx,dy);
    let choices=[formula(0,0),formula(0,dy),formula(dx,0),formula(dy,dx),formula(dx+1,dy),formula(dx,dy+1)];
    for(let z=0;z<4;z++)choices.push(formula(dx,dy,z,ib),formula(dx,dy,ia,z));
    q(I,'Excel • Referências','No Excel, a fórmula '+formula(0,0)+' está em '+col(orig)+row+'. Ao copiá-la para '+col(orig+dx)+(row+dy)+', qual será a fórmula na célula de destino?',ans,choices,'A cópia desloca a fórmula '+dx+(dx===1?' coluna':' colunas')+' à direita e '+dy+(dy===1?' linha':' linhas')+' para baixo. O sinal $ fixa somente a coordenada que vem logo depois dele. A expressão resultante é '+ans+'.',excel)
  }
  const uniqueRows=(size,choices,task)=>{
    const used=new Set();
    while(used.size<size){
      const vals=choices.map(arr=>arr[rnd(arr.length)]),key=vals.join('/');
      if(!used.has(key)){used.add(key);task(...vals)}
    }
  };
  const digits=Array.from({length:9},(_,i)=>i+1);
  uniqueRows(100,[digits,digits,digits,[0,1,2,3]],(a,b,c,mode)=>{
    const [prompt,ans,why]=[
      ['Quantas pessoas, sem contar o remetente, receberão a mensagem?',a+b+c,'Some Para, Cc e Cco. '+a+' + '+b+' + '+c+' = '+(a+b+c)+'.'],
      ['Quantos destinatários estarão identificados nos campos Para e Cc para quem receber uma cópia oculta?',a+b,'Os destinatários de Cco veem os campos Para e Cc. São '+a+' + '+b+' = '+(a+b)+'.'],
      ['Quantos destinatários estão em cópia oculta?',c,'Cco contém '+c+(c===1?' endereço, que não é exibido aos demais destinatários.':' endereços, que não são exibidos aos demais destinatários.')],
      ['Quantos endereços de outros destinatários uma pessoa do campo Para verá em Para e Cc, excluindo o próprio endereço?',a+b-1,'Exclua a própria pessoa da lista visível. O resultado é '+a+' + '+b+' − 1 = '+(a+b-1)+'.']
    ][mode];
    q(I,'Correio eletrônico','Uma mensagem tem '+a+(a===1?' endereço':' endereços')+' em Para, '+b+' em Cc e '+c+' em Cco. São pessoas distintas, todas diferentes do remetente. A entrega é bem-sucedida. '+prompt,ans,near(ans,[a,b,c,a+b,b+c,a+b+c]),why,'Microsoft Support • Cco no Outlook')
  });
  const un='Unidades de armazenamento', tempo='Taxa de transferência';
  uniqueRows(80,[[1,2,3,4,5,6,7,8,10,12,15,16,20,24,28,30,32],[2,4,5,8,10,16,20,25,32,40,50,64,80,100]],(n,v)=>{
    const total=n*v/8;
    q(I,tempo,'Um arquivo de '+pt(total)+' MB é enviado a uma taxa efetiva constante de '+v+' Mbit/s. Considerando unidades decimais, 1 byte = 8 bits e nenhuma sobrecarga, quanto dura o envio?',n+' s',[n*8,n/8,n*4,n*2,n/2,n+2].map(t=>pt(t)+' s'),'O tamanho em megabits é '+pt(total)+' × 8 = '+(n*v)+'. Dividindo por '+v+' Mbit/s, o tempo é '+n+' s.')
  });
  uniqueRows(90,[[1,2,3,4,5,6,8,10,12,16,20,24,32],[20,40,50,60,64,75,80,90,96,100,112,120,128,140,150,160,170,180,192,200,240,256]],(n,v)=>{
    const total=n*1024, ans=Math.floor(total/v), resto=total-v*ans;
    q(I,un,'Um volume tem '+n+' GiB livres. Quantos arquivos inteiros de '+v+' MiB cabem, no máximo, nesse espaço? Use 1 GiB = 1.024 MiB e ignore a sobrecarga do sistema de arquivos.',ans,near(ans,[Math.floor(n*1000/v),Math.floor(total*8/v),Math.floor(total/8/v)]),'O espaço livre é '+n+' × 1.024 = '+total+' MiB. A divisão inteira por '+v+' comporta '+ans+' arquivos, com sobra de '+resto+' MiB.')
  });
  const backupSrc='CERT.br • Cópias de segurança';
  uniqueRows(120,[[10,20,30,40,50,60,80,100,120],digits,digits,digits,[0,1,2,3]],(base,a,b,c,mode)=>{
    const [prompt,ans,why]=[
      ['Em uma política de backups incrementais, qual será o tamanho da cópia de quinta-feira?',c,'O incremental inclui apenas as alterações desde a cópia anterior. Na quinta surgiram '+c+' GB.'],
      ['Em uma política de backups diferenciais, qual será o tamanho da cópia de quinta-feira?',a+b+c,'O diferencial inclui os dados novos desde a última cópia completa. São '+a+' + '+b+' + '+c+' GB.'],
      ['Se as três cópias posteriores forem diferenciais, qual será o espaço ocupado pela soma dos quatro backups mantidos?',base+a+(a+b)+(a+b+c),'A cópia completa soma-se aos três diferenciais cumulativos. Temos '+base+' + '+a+' + '+(a+b)+' + '+(a+b+c)+' GB.'],
      ['Se as três cópias posteriores forem incrementais, qual será o espaço ocupado pela soma dos quatro backups mantidos?',base+a+b+c,'Cada incremental armazena somente os novos dados desde o backup anterior. São '+base+' + '+a+' + '+b+' + '+c+' GB.']
    ][mode];
    q(I,'Backup e recuperação','Foi feito um backup completo de '+base+' GB na segunda. Os novos dados somaram '+a+' GB na terça, '+b+' GB na quarta e '+c+' GB na quinta. Há um backup ao final de cada dia. Não há exclusões, alterações em arquivos existentes, compressão ou deduplicação. '+prompt,ans+' GB',near(ans,[a,b,c,a+b,a+b+c,base+a+b+c,base+3*a+2*b+c]).map(x=>x+' GB'),why,backupSrc)
  });
  const judgments=s=>s.trim().split('\n').map(line=>{const [v,text,why]=line.split('|');return [text,v==='V'?['V','F']:['F','V'],why]});
  const truePrompt='Classifique cada afirmação como verdadeira (V) ou falsa (F) e escolha a sequência correspondente.';
  seq('Segurança da informação',truePrompt,judgments(`
V|Uma senha diferente por serviço ajuda a reduzir o impacto do vazamento de uma delas.|a reutilização facilita que um vazamento afete várias contas
F|Uma mensagem que exibe a foto do setor de suporte é prova suficiente de sua origem.|imagens e nomes podem ser imitados
V|É prudente negar uma solicitação de aprovação de login que o titular não iniciou.|a solicitação pode vir de uma tentativa alheia
F|Trocar uma senha comprometida por uma variação previsível é tão seguro quanto usar uma nova senha aleatória longa.|pequenas alterações previsíveis oferecem proteção inferior
V|Uma cópia desconectada pode reduzir a exposição dos backups a incidentes que atinjam os dispositivos conectados.|o isolamento reduz a exposição conjunta dos dados
F|Sincronizar uma pasta na nuvem garante, sozinho, que toda exclusão poderá ser desfeita sem limite de tempo.|uma exclusão pode ser sincronizada e a recuperação depende da retenção
V|Testar a restauração ajuda a confirmar se os arquivos copiados são utilizáveis.|copiar sem verificar não garante recuperação
F|A presença de HTTPS prova que o responsável pelo site é honesto.|a proteção da conexão não certifica as intenções de quem mantém o site
V|Permissões de acesso devem considerar o que é necessário ao exercício da função.|é o princípio do menor privilégio
F|Uma tela bloqueada torna desnecessários todos os controles sobre os arquivos do equipamento.|o bloqueio de sessão não substitui controles de acesso aos dados
V|Uma ligação inesperada pedindo o código de autenticação deve ser tratada como suspeita.|o código não deve ser repassado a terceiros
V|O software de segurança deve ser mantido atualizado.|atualizações ajudam a manter as proteções disponíveis
F|Um anexo é sempre seguro se o remetente aparente é um colega conhecido.|a conta pode ter sido comprometida ou a origem pode ter sido simulada
V|Uma tentativa de fraude por mensagem pode explorar urgência e medo para induzir uma decisão apressada.|a manipulação é característica da engenharia social
F|Digitar uma senha e um PIN constitui necessariamente autenticação por dois fatores distintos.|ambos são informações conhecidas pelo usuário
V|O uso de senha e de uma chave física de segurança pode combinar fatores de conhecimento e posse.|os fatores pertencem a categorias distintas
F|A navegação privada torna o usuário invisível à rede corporativa.|ela limita registros locais e não garante anonimato perante a rede
F|Um antivírus atualizado é garantia absoluta de que todo anexo pode ser aberto sem análise.|nenhuma ferramenta detecta todas as ameaças
V|Revisar permissões de um aplicativo pode reduzir a exposição desnecessária de dados pessoais.|o acesso pode ser limitado ao necessário
V|Uma informação continua confidencial se apenas pessoas autorizadas a consultarem.|a confidencialidade restringe a divulgação a quem tem autorização
F|A integridade se refere exclusivamente à velocidade de acesso a um sistema.|integridade se relaciona à preservação dos dados contra alterações indevidas
V|A indisponibilidade de um serviço pode afetar usuários autorizados mesmo sem vazamento de dados.|disponibilidade e confidencialidade são propriedades diferentes
V|Bloquear a sessão antes de sair da mesa reduz a chance de terceiros utilizarem a conta aberta.|o bloqueio exige uma nova autenticação para retomar o acesso
F|É adequado publicar códigos de recuperação em uma página acessível a qualquer pessoa.|os códigos permitem recuperar acesso e devem ser guardados com segurança
V|Confirmar um pedido suspeito por canal oficial previamente conhecido pode ajudar a identificar fraudes.|a conferência independente evita confiar nos contatos indicados na mensagem
F|Um arquivo recebido pela internet se torna seguro ao ser renomeado.|o nome não altera o conteúdo do arquivo
V|Um gerenciador de senhas confiável pode facilitar o uso de senhas únicas e longas.|ele reduz a necessidade de memorizar cada credencial
F|A melhor resposta a um alerta inesperado de acesso é aprová-lo para que ele pare de aparecer.|um acesso desconhecido deve ser negado e verificado
V|Encerrar a sessão em um computador compartilhado ajuda a reduzir acessos indevidos posteriores.|fechar apenas a janela pode manter a sessão
F|Se a página tem aparência idêntica à original, não é necessário conferir o endereço.|a aparência pode ser reproduzida em páginas falsas
V|Manter cópias em locais separados reduz o risco de que um único evento físico destrua todas elas.|a separação diminui a exposição ao mesmo incidente
F|Permitir que todos editem um arquivo compartilhado é indispensável para que possam lê-lo.|a leitura pode ser concedida sem edição
`),140,3,'CERT.br • Cartilha de Segurança para Internet',I);
  seq('Internet e redes',truePrompt,judgments(`
V|O DNS pode resolver nomes de domínio em endereços IP.|a resolução permite localizar recursos pelo nome
F|A função principal do DNS é atribuir automaticamente a configuração IP de cada estação.|a atribuição automática de parâmetros IP é típica do DHCP
V|O DHCP pode fornecer o endereço do gateway padrão a um cliente.|o serviço pode distribuir diversos parâmetros de rede
F|Estar conectado ao Wi-Fi comprova que a internet está funcionando.|a rede local pode funcionar sem acesso externo
V|Um roteador pode encaminhar pacotes entre redes IP diferentes.|o roteamento liga redes distintas
F|Um switch Ethernet convencional de camada 2 precisa ler o assunto dos e-mails para encaminhar quadros.|ele utiliza principalmente endereços MAC
V|Uma intranet pode empregar tecnologias da internet com acesso restrito à organização.|a restrição de acesso não impede o uso de protocolos web
F|A web e a internet são exatamente o mesmo conceito.|a web é um dos serviços que utilizam a infraestrutura da internet
V|O HTTP é usado na troca de requisições e respostas entre clientes e servidores web.|esse é o modelo básico do protocolo
V|O HTTPS protege o tráfego HTTP em trânsito com TLS.|a proteção é da conexão entre os participantes
F|Um navegador e um mecanismo de pesquisa são necessariamente o mesmo programa.|o navegador acessa recursos e o buscador indexa e localiza conteúdo
V|Um navegador pode reutilizar dados em cache para reduzir transferências repetidas.|o reaproveitamento depende das regras de cache
F|Apagar o histórico do navegador apaga automaticamente todos os registros do servidor visitado.|o histórico local é independente dos registros do servidor
V|O SMTP é empregado no envio e encaminhamento de e-mails.|o protocolo transporta mensagens eletrônicas
F|O IMAP é um protocolo destinado a roteamento de pacotes IP.|o IMAP permite acessar e sincronizar mensagens em um servidor
V|Uma URL pode incluir o esquema, o nome do host e o caminho do recurso.|esses são componentes comuns de endereços web
F|A conexão de maior taxa de transmissão sempre tem a menor latência.|capacidade por unidade de tempo e atraso são grandezas distintas
V|Upload é a transmissão de dados do dispositivo local para um serviço remoto.|a direção é do usuário para o serviço
F|Baixar um arquivo para o computador significa fazer upload.|a transferência do serviço para o computador é download
V|Um endereço IPv4 é composto de 32 bits.|a representação decimal usual tem quatro octetos
V|Um endereço IPv6 tem 128 bits.|esse é o tamanho dos endereços IPv6
F|Um endereço IPv4 no formato decimal pontuado pode conter o número 300 em um de seus quatro octetos.|cada octeto comporta valores de 0 a 255
V|Uma rede local pode compartilhar recursos sem conexão com a internet.|a comunicação interna não depende necessariamente de conexão externa
F|O termo LAN designa exclusivamente redes sem fio.|uma rede local pode utilizar enlaces com ou sem fio
V|Uma rede externa autorizada para parceiros pode ser organizada como extranet.|a extranet amplia o acesso controlado a participantes externos
V|O TCP fornece ao aplicativo um fluxo de bytes ordenado e confiável.|o protocolo trata ordenação e retransmissões
F|O UDP sozinho garante a entrega ordenada de todos os datagramas.|essas garantias não fazem parte do serviço básico do UDP
F|Todos os sites acessados por uma pessoa ficam armazenados integralmente e para sempre no cache local.|o cache é limitado e pode ser limpo ou substituído
V|Um cookie pode guardar um identificador de sessão.|identificadores de sessão são um uso comum de cookies
F|Usar um serviço de nuvem elimina a necessidade de gerenciar permissões de compartilhamento.|os controles continuam necessários para restringir o acesso
V|Nos serviços web, um servidor pode fornecer recursos solicitados por vários clientes.|um servidor pode atender múltiplas requisições
F|O provedor de conexão e o servidor de um site devem obrigatoriamente pertencer à mesma organização.|os serviços podem pertencer a entidades distintas
`),145,3,'',I);
  const atalhos=[
    ['copiar o item selecionado','Ctrl + C','copia para a área de transferência'],
    ['recortar o item selecionado','Ctrl + X','prepara o item para ser movido'],
    ['colar o item da área de transferência','Ctrl + V','insere o conteúdo copiado ou recortado'],
    ['desfazer a última ação compatível','Ctrl + Z','reverte a ação anterior quando possível'],
    ['abrir o Explorador de Arquivos','Win + E','abre o gerenciador de arquivos'],
    ['bloquear a sessão','Win + L','bloqueia o computador'],
    ['abrir as Configurações do sistema','Win + I','abre as Configurações'],
    ['abrir a caixa Executar','Win + R','abre o diálogo Executar'],
    ['alternar entre janelas abertas pelo alternador de tarefas','Alt + Tab','exibe o alternador de tarefas'],
    ['fechar a janela ativa','Alt + F4','solicita o fechamento da janela atual'],
    ['abrir diretamente o Gerenciador de Tarefas','Ctrl + Shift + Esc','inicia o Gerenciador de Tarefas sem passar pela tela de segurança'],
    ['renomear o arquivo selecionado','F2','inicia a edição do nome do item'],
    ['atualizar a exibição da pasta','F5','atualiza a janela ativa'],
    ['criar uma nova pasta','Ctrl + Shift + N','cria uma pasta no local atual'],
    ['exibir ou ocultar a área de trabalho','Win + D','alterna a exibição da área de trabalho'],
    ['iniciar uma captura de região da tela','Win + Shift + S','inicia a ferramenta de recorte'],
    ['abrir a Visão de Tarefas','Win + Tab','mostra a Visão de Tarefas'],
    ['abrir as propriedades do item selecionado','Alt + Enter','abre a caixa de propriedades'],
    ['acessar a pasta do nível imediatamente superior','Alt + seta para cima','navega para a pasta pai'],
    ['voltar à pasta visitada anteriormente','Alt + seta para a esquerda','retrocede no histórico de navegação'],
    ['mostrar o menu de contexto do item selecionado','Shift + F10','exibe o menu de contexto']
  ];
  function assoc(t,intro,dados,n,src){
    const pool=dados.map(x=>x[1]);
    seq(t,intro,dados.map(([s,k,h])=>[s,[k,...shuffle(pool.filter(m=>m!==k)).slice(0,3)],h]),n,2,src,I)
  }
  assoc('Windows • Atalhos','Considere o Windows 11 com atalhos padrão, o Explorador de Arquivos em foco e Win como tecla do logotipo do Windows. Que combinações executam as ações indicadas, respectivamente?',atalhos,116,'Microsoft Support • Atalhos de teclado no Windows');
  const tipos=[
    ['documento do Word em formato Open XML sem macros','.docx','identifica um documento do Word sem macros VBA'],
    ['pasta de trabalho do Excel em formato Open XML sem macros','.xlsx','identifica uma pasta de trabalho do Excel sem macros VBA'],
    ['apresentação padrão do PowerPoint em formato Open XML sem macros','.pptx','identifica uma apresentação editável do PowerPoint'],
    ['documento do Word em formato Open XML habilitado para macros','.docm','o sufixo m indica suporte a macros'],
    ['pasta de trabalho do Excel em formato Open XML habilitada para macros','.xlsm','preserva macros VBA em uma pasta de trabalho'],
    ['apresentação do PowerPoint em formato Open XML habilitada para macros','.pptm','identifica uma apresentação com suporte a macros'],
    ['texto simples sem formatação em arquivo convencional de bloco de notas','.txt','é a extensão convencional do texto simples'],
    ['tabela de valores separados por vírgulas em arquivo textual','.csv','o formato CSV organiza valores em campos delimitados'],
    ['documento em Portable Document Format','.pdf','é usado para intercâmbio de documentos com disposição visual preservada'],
    ['imagem no formato Portable Network Graphics','.png','é um formato de imagem com compressão sem perdas'],
    ['imagem no formato Graphics Interchange Format','.gif','é um formato de imagem que aceita animações'],
    ['pacote de arquivos compactados em formato ZIP','.zip','permite reunir vários arquivos em um contêiner'],
    ['documento de texto no padrão OpenDocument','.odt','corresponde a OpenDocument Text'],
    ['planilha no padrão OpenDocument','.ods','corresponde a OpenDocument Spreadsheet'],
    ['apresentação no padrão OpenDocument','.odp','corresponde a OpenDocument Presentation'],
    ['arquivo de áudio em MPEG Audio Layer III','.mp3','é uma extensão comum para áudio com compressão com perdas'],
    ['página em HyperText Markup Language com extensão de quatro letras','.html','identifica um arquivo de marcação web'],
    ['arquivo de imagem vetorial em Scalable Vector Graphics','.svg','é um formato vetorial baseado em XML'],
    ['arquivo de texto no formato Rich Text Format','.rtf','é um formato de texto com suporte a formatação'],
    ['contêiner de mídia MPEG-4 com extensão de três caracteres','.mp4','é um contêiner usado para armazenar vídeo e áudio']
  ];
  assoc('Formatos de arquivo','Associe os formatos às respectivas extensões convencionais, na ordem.',tipos,100,'Microsoft Support • Extensões de arquivo');
  for(let k=0;k<100;k++){
    const values=shuffle(Array.from({length:28},(_,i)=>i+1)).slice(0,6), flags=shuffle(['A','A','A','B','B','B']), i=rnd(6), bound=values[i], cmp=k%4;
    const filtered=values.filter((v,j)=>[v>=bound&&flags[j]==='A',v<bound&&flags[j]==='B',v>bound||flags[j]==='A',v<=bound||flags[j]==='B'][cmp]);
    const criteria=['quantidade maior ou igual a '+bound+' E setor A','quantidade inferior a '+bound+' E setor B','quantidade superior a '+bound+' OU setor A','quantidade menor ou igual a '+bound+' OU setor B'][cmp];
    let rows=values.map((v,j)=>flags[j]+' com '+v).join(', ');
    let data='Uma planilha tem seis linhas de dados. Cada uma informa um setor e uma quantidade.\n'+rows+'.\nSelecione as linhas com '+criteria+'. '+(cmp>1?'O OU é inclusivo. ':'')+'Qual é a soma das quantidades selecionadas?';
    let total=sum(filtered), logic=cmp>1?'Basta um dos critérios, sem contar a mesma linha duas vezes.':'Os dois critérios precisam valer na mesma linha.';
    q(I,'Planilhas • Filtros',data,total,near(total,[sum(values),filtered.length,sum(values.filter((v,j)=>flags[j]==='A')),sum(values.filter((v,j)=>flags[j]==='B'))]),logic+' '+(filtered.length===1?'Apenas uma linha atende ao filtro, com quantidade '+total+'.':filtered.length?'O cálculo é '+filtered.join(' + ')+' = '+total+'.':'Não há linhas selecionadas e a soma é zero.'))
  }
  const conceitos=[
    ['componente que executa as instruções de processamento de propósito geral','CPU','é a unidade central de processamento'],
    ['memória principal volátil de trabalho dos programas em um computador convencional','RAM','mantém dados em uso e normalmente perde o conteúdo sem energia'],
    ['unidade de armazenamento de estado sólido com memória flash','SSD','armazena dados sem depender de discos giratórios'],
    ['unidade de armazenamento que utiliza pratos magnéticos giratórios','HD magnético','emprega componentes mecânicos e superfícies magnéticas'],
    ['dispositivo que digitaliza documentos físicos em forma de imagem','scanner','converte o original físico em imagem digital'],
    ['recurso que reconhece caracteres em imagens digitalizadas e produz texto pesquisável','OCR','é o reconhecimento óptico de caracteres'],
    ['camada de software que gerencia processos, memória e dispositivos','sistema operacional','coordena os recursos do computador'],
    ['software que permite ao sistema operacional interagir com um dispositivo específico','driver','faz a mediação entre sistema e dispositivo'],
    ['programa para acessar e interpretar páginas web','navegador','é o cliente utilizado para navegação na web'],
    ['componente especializado em processamento gráfico','GPU','acelera operações gráficas e paralelas'],
    ['placa principal que interliga os componentes internos do computador','placa-mãe','oferece conexões para processador, memória e interfaces'],
    ['periférico que gera uma cópia em papel de um arquivo digital','impressora','é um dispositivo de saída'],
    ['dispositivo que fornece energia temporária à estação durante uma interrupção elétrica','nobreak','emprega uma reserva de energia para sustentar os equipamentos'],
    ['memória de acesso rápido próxima ao processador, que reduz acessos à memória principal','cache da CPU','guarda dados ou instruções de acesso frequente'],
    ['programa destinado à criação e edição de textos formatados, como ofícios','processador de textos','permite editar e formatar documentos'],
    ['programa que organiza células em linhas e colunas para cálculo com fórmulas','planilha eletrônica','realiza cálculos com referências e funções'],
    ['programa para criar uma sequência de slides para exibição em tela','editor de apresentações','organiza informações em slides'],
    ['interface física que conecta o computador a uma rede Ethernet cabeada','adaptador Ethernet','permite a comunicação pela rede cabeada'],
    ['dispositivo de entrada para converter voz em sinal de áudio','microfone','capta sons do ambiente'],
    ['programa de sistema que administra a criação e a consulta de bancos de dados','SGBD','significa sistema gerenciador de banco de dados']
  ];
  assoc('Hardware e software','Quais recursos correspondem às duas descrições, respectivamente?',conceitos,110,'');
}
