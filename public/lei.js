function leis(add) {
  // Casos e teses autorais. Uma combinação de três fatos nunca é contada em outra ordem.
  const P='Direito Penal', Q='Direito Processual Penal', C='Direito Constitucional', A='Direito Administrativo', L='Legislação Especial';
  let seed=260521;
  function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor((seed/4294967296)*n)}
  function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
  const rom=['I','II','III','IV'];
  function bloco(d,t,lei,intro,raw,cargos='IED',classificar=false){
    const facts=raw.trim().split('\n').map(l=>{
      const [ref,q,yes,no,note]=l.split('|');
      if(!note||!q.includes('_')||yes===no) throw new Error(l);
      return {ref,q,yes,no,note}
    });
    const terms=[...new Set(facts.map(x=>x.yes))];
    const cite = x=>lei+(d==='Criminologia'?' · ':', art. ')+x.ref;
    const source=fs=>lei+(d==='Criminologia'?' · ':', arts. ')+[...new Set(fs.map(f=>f.ref))].join(' • ');
    const fill=(x,value)=>x.q.replace('_',value);
    const one=(q,opts,correct,exp,src)=>{
      const a=shuffle(opts);
      add(d,t,q,a,a.indexOf(correct),exp,cargos,src)
    };
    if(classificar) for(const f of facts){
      const rest=shuffle(terms.filter(a=>a!==f.yes && a!==f.no));
      one(intro+' Complete a lacuna.\n\n'+fill(f,'________'),[f.yes,f.no,...rest.slice(0,3)],f.yes,fill(f,f.yes)+' '+f.note,cite(f))
    }
    const sets=[],quads=[];
    for(let i=0;i<facts.length;i++) for(let j=i+1;j<facts.length;j++) for(let k=j+1;k<facts.length;k++) for(let l=k+1;l<facts.length;l++) quads.push([facts[i],facts[j],facts[k],facts[l]]);
    shuffle(quads).slice(0,70).forEach(fs=>{
      shuffle(fs);
      const wrong=!!rnd(2),n=rnd(5);
      const mask=shuffle(fs.map((x,j)=>(j<n)!==wrong));
      const options=['Nenhuma.','Uma.','Duas.','Três.','Quatro.'];
      const q=fs.map((f,j)=>rom[j]+'. '+fill(f,mask[j]?f.yes:f.no)).join('\n');
      const exp=fs.map((f,j)=>rom[j]+' — '+(mask[j]?'Certa. ':'Errada. ')+f.note+' ('+cite(f)+')').join('\n');
      one(intro+' Quantas das quatro afirmativas estão '+(wrong?'INCORRETAS':'corretas')+'?\n\n'+q,options,options[n],exp,source(fs))
    });
    for(let i=0;i<facts.length;i++) for(let j=i+1;j<facts.length;j++) for(let k=j+1;k<facts.length;k++) sets.push([facts[i],facts[j],facts[k]]);
    shuffle(sets).slice(0,160).forEach(fs=>{
      shuffle(fs);
      const mode=classificar?rnd(4):rnd(3);
      const seq=mode===0, exception=mode===2, missing=mode===3;
      const key=missing?7:rnd(8), bit=(m,j)=>!!(m&(1<<j));
      const render=m=>{
        if(seq) return fs.map((x,j)=>bit(m,j)?'V':'F').join(' – ');
        if(missing) return fs.map((x,j)=>bit(m,j)?x.yes:x.no).join(' · ');
        const match=rom.slice(0,3).filter((r,j)=>bit(m,j)!==exception);
        if(match.length===3)return 'I, II e III.';
        if(!match.length)return 'Nenhuma das afirmativas.';
        return match.join(' e ')+', apenas.';
      };
      const command=seq?'Julgue os itens e marque a sequência de verdadeiros (V) e falsos (F).':missing?'Qual sequência preenche corretamente as lacunas?':exception?'Quais afirmativas estão INCORRETAS?':'Quais afirmativas estão corretas?';
      const q=fs.map((f,j)=>rom[j]+'. '+fill(f,missing?'________':bit(key,j)?f.yes:f.no)).join('\n');
      const options=[0,...shuffle([1,2,3,4,5,6,7]).slice(0,4)].map(m=>render(m^key));
      const explain=fs.map((f,j)=>rom[j]+' — '+(missing?f.yes+'. ':bit(key,j)?'Certa. ':'Errada. ')+f.note+' ('+cite(f)+')').join('\n');
      one(intro+' '+command+'\n\n'+q,options,render(key),explain,source(fs))
    });
  }
  bloco(P,'Aplicação da lei penal','CP','Considere as regras do Código Penal sobre a aplicação da lei.',`
1º|Um fato só pode ser considerado crime se já definido por _ anterior.|lei|decreto regulamentar|A definição da infração e a cominação da pena são reservadas à lei.
2º|Uma nova lei aboliu o crime após o trânsito em julgado. A execução da pena _.|cessa|continua|A descriminalização atinge a execução e os efeitos penais da condenação.
2º, parágrafo único|Se a lei posterior favorece o réu, o trânsito em julgado _ sua aplicação ao fato anterior.|não impede|impede|A norma penal mais favorável retroage mesmo após a condenação definitiva.
3º|Já encerrada a vigência, a lei temporária _ o fato praticado durante seu prazo.|ainda rege|deixa de reger|É a ultratividade prevista para leis temporárias e excepcionais.
4º|Se a ação ocorreu em maio e o resultado em julho, para o tempo do crime vale _.|maio|julho|Aplica-se o critério da atividade, que considera a data da ação ou omissão.
5º|A aplicação territorial da lei brasileira _ as convenções internacionais pertinentes.|respeita|afasta|A territorialidade sofre ressalvas previstas em convenções, tratados e regras internacionais.
5º, § 1º|Uma aeronave brasileira de natureza pública no exterior _ extensão territorial brasileira para efeitos penais.|é considerada|não é considerada|A extensão penal vale para aeronaves públicas brasileiras onde quer que se encontrem.
6º|A ação ocorreu em uma cidade e o resultado em outra. Para o CP, o lugar do crime abrange _.|ambas|só a do resultado|A ubiquidade alcança tanto a conduta como o resultado.
6º|Na tentativa, o lugar onde o resultado deveria ocorrer _ como lugar do crime.|também conta|não conta|O local do resultado pretendido também integra o critério espacial.
8º|Se as penas impostas no Brasil e no exterior pelo mesmo crime são idênticas, a parte cumprida fora _ na brasileira.|é computada|não interfere|Para penas idênticas, há cômputo do que já foi cumprido no exterior.
10|Na contagem do prazo penal material, o dia inicial _.|entra no cálculo|é excluído|O Código inclui o primeiro dia no cálculo do prazo material.
11|Na pena privativa de liberdade, as frações de dia são _.|desprezadas|arredondadas para cima|A fração de um dia não se converte em outro dia de prisão.
12|Se a lei penal especial nada dispõe em contrário, as regras gerais do CP _.|são aplicáveis|ficam afastadas|A lei especial afasta as regras gerais apenas no que disciplinar de modo diverso.
`);
  bloco(P,'Teoria do crime','CP','Avalie os casos independentes segundo o Código Penal.',`
14, I|Reunidos todos os elementos do tipo penal, há _.|crime consumado|crime tentado|A consumação ocorre com o preenchimento integral do tipo.
14, II|O agente inicia a execução do furto, mas é impedido por terceiros antes da subtração. Há _.|crime tentado|desistência voluntária|A intervenção externa impediu a consumação contra a vontade do agente.
15|Podendo prosseguir livremente, o autor abandona por vontade própria a execução ainda incompleta. Há _.|desistência voluntária|arrependimento eficaz|Na desistência, o próprio agente interrompe a execução que ainda podia completar.
15|Após esgotar a execução, o autor age voluntariamente e impede o resultado pretendido. Configura-se _.|arrependimento eficaz|arrependimento posterior|A eficácia depende de o agente efetivamente impedir o resultado.
16|Consumado um furto sem violência, o autor restitui voluntariamente todo o bem intacto antes do recebimento da denúncia. Cabe _.|arrependimento posterior|desistência voluntária|A restituição voluntária tempestiva permite diminuir a pena de um a dois terços.
17|A consumação é inviável pela ineficácia absoluta do meio. Trata-se de _.|crime impossível|crime tentado|A ineficácia absoluta afasta a punição da tentativa.
18, I|O autor prevê o resultado que não deseja diretamente, aceita sua produção e assume o risco. Há _.|dolo eventual|culpa consciente|A aceitação do risco de produzir o resultado caracteriza dolo eventual.
18, II|O agente prevê o resultado, confia sinceramente que o evitará, mas o produz por imprudência. Há _.|culpa consciente|dolo eventual|A previsão acompanhada de confiança na não ocorrência distingue a culpa consciente.
20|Por engano, alguém toma para si uma mala alheia acreditando ser a sua. O erro recai sobre elemento do tipo e constitui _.|erro de tipo|erro de proibição|O equívoco incide sobre o caráter alheio da coisa e afasta o dolo.
21|O autor conhece os fatos, mas inevitavelmente acredita que sua ação é lícita. Há _.|erro de proibição inevitável|erro de tipo|O erro inevitável sobre a ilicitude isenta de pena.
24|Sem dever legal de enfrentar o perigo, alguém arromba um abrigo para se salvar de enchente atual que não provocou, sem outra saída razoável. Há _.|estado de necessidade|legítima defesa|A ameaça vem de perigo atual inevitável e o sacrifício da vida seria irrazoável.
25|Uma pessoa repele agressão injusta iminente a terceiro com uso moderado dos meios necessários. Há _.|legítima defesa|estado de necessidade|Pode-se proteger direito próprio ou de terceiro contra agressão atual ou iminente.
23, III|O agente público cumpre estritamente uma obrigação legal, sem excesso. Incide _.|estrito cumprimento do dever legal|erro de proibição|O dever imposto pela lei, observado nos seus limites, exclui a ilicitude.
`,'IED',true);
  bloco(P,'Crimes contra o patrimônio e a pessoa','CP','Identifique os crimes em tese, considerando presentes os demais requisitos típicos.',`
155|Alguém retira discretamente a carteira de outra pessoa, sem violência nem ameaça, para ficar com ela. Há _.|furto|roubo|A subtração sem violência ou grave ameaça caracteriza furto.
157|O assaltante ameaça gravemente a vítima e ele próprio arranca o relógio dela. Há _.|roubo|extorsão|O agente efetua a subtração mediante grave ameaça sem precisar da atuação da vítima.
158|Sob grave ameaça, a vítima é obrigada a realizar uma transferência bancária indispensável ao ganho ilícito do autor. Há _.|extorsão|roubo|A vantagem econômica indevida depende da conduta imposta à vítima.
159|O autor sequestra uma pessoa para exigir resgate em dinheiro como condição de soltura. Trata-se de _.|extorsão mediante sequestro|furto|A privação da liberdade é usada para obter resgate.
163|Sem outra finalidade, alguém destrói de propósito o móvel pertencente a um vizinho. Em tese há _.|dano|apropriação indébita|Destruir, inutilizar ou deteriorar coisa alheia são condutas típicas de dano.
168|Após receber licitamente uma câmera emprestada, a pessoa decide ficar com o bem e vendê-lo como seu. Há _.|apropriação indébita|furto|A intenção de tornar a coisa própria surge após a posse lícita.
171|Desde o início, o vendedor inventa um negócio inexistente e induz o comprador a erro para obter pagamento indevido em prejuízo dele. Há _.|estelionato|apropriação indébita|O engano prévio leva a vítima a dispor de seu patrimônio.
180|Para uso próprio, uma pessoa compra um objeto que sabe ser produto de crime cometido por terceiro, sem participação prévia. Há _.|receptação dolosa|furto|A aquisição consciente de produto de crime anterior constitui receptação.
138|Com intenção de ofender, alguém atribui falsamente a um colega, perante terceiros, o furto de um carro específico. Há _.|calúnia|difamação|A imputação falsa de fato definido como crime distingue a calúnia.
139|Para atingir a reputação de um colega, alguém narra a terceiros um fato determinado desonroso que não constitui crime. Há _.|difamação|calúnia|O fato ofensivo à reputação não precisa ser criminoso na difamação.
140|Para ofender o decoro da vítima, uma pessoa a xinga diretamente, sem narrar fato específico. Há _.|injúria|difamação|A injúria atinge a dignidade ou o decoro da própria vítima.
147|Sem exigir qualquer conduta, o agente promete seriamente à vítima um mal futuro, injusto e grave, para intimidá-la. Há _.|ameaça|extorsão|A promessa de mal injusto e grave caracteriza ameaça sem exigir finalidade econômica.
129|Com intenção exclusiva de ferir, o agente atinge a vítima e lhe causa uma fratura. Configura-se _.|lesão corporal|ameaça|Houve efetiva ofensa à integridade corporal com intenção de lesionar.
`,'IED',true);
  bloco(P,'Crimes contra a administração pública','CP','Considere a tipificação em tese das condutas descritas, segundo o Código Penal.',`
312|O servidor torna seu o dinheiro público que já possuía em razão do cargo. Há _.|peculato-apropriação|peculato-furto|A posse anterior decorre da função e o agente passa a agir como dono.
312, § 1º|Sem posse prévia do bem, o servidor usa facilidade do cargo para subtraí-lo em benefício próprio. Há _.|peculato-furto|peculato-apropriação|A facilidade funcional viabiliza a subtração do que o agente não possuía.
312, § 2º|Por negligência na guarda do valor público, o funcionário contribui sem dolo para o crime de outro. Há _.|peculato culposo|prevaricação|A contribuição culposa do funcionário para o crime alheio é expressamente tipificada.
313|No exercício do cargo, o funcionário recebe dinheiro por engano alheio, sem induzir o erro, e se apropria dele. Há _.|peculato mediante erro de outrem|concussão|A entrega inicial resulta de erro espontâneo de outra pessoa.
316|Em razão do cargo, um fiscal exige pagamento indevido para si, impondo a cobrança ao fiscalizado. Há _.|concussão|corrupção passiva|Na concussão há exigência de vantagem indevida em razão da função.
317|Sem impor a cobrança, um servidor solicita para si vantagem indevida em razão do cargo. Há _.|corrupção passiva|concussão|A simples solicitação funcional de vantagem indevida já preenche o tipo.
319|Para satisfazer vingança pessoal, o servidor retarda indevidamente um ato de ofício. Há _.|prevaricação|corrupção ativa|O atraso indevido visa satisfazer sentimento pessoal.
320|Por indulgência, o chefe competente deixa de responsabilizar subordinado por infração funcional. Há _.|condescendência criminosa|advocacia administrativa|O superior deixa de agir por benevolência em relação ao subordinado.
321|Valendo-se da função pública, o servidor patrocina interesse privado perante a Administração. Há _.|advocacia administrativa|condescendência criminosa|O patrocínio de interesse privado se vale da posição funcional.
325|Sem autorização, o servidor revela fato sigiloso que conheceu por causa de seu cargo. Há _.|violação de sigilo funcional|prevaricação|A revelação descumpre o dever funcional de guardar segredo.
329|Um particular se opõe à execução de ato legal usando violência contra o funcionário competente. Há _.|resistência|desobediência|A oposição violenta à execução do ato legal distingue a resistência.
333|Um motorista oferece propina ao agente de trânsito para que ele omita uma autuação devida. Há _.|corrupção ativa|corrupção passiva|O motorista oferece a vantagem para provocar a omissão funcional.
342|Uma testemunha mente deliberadamente sobre fato relevante em inquérito policial. Há _.|falso testemunho|prevaricação|O tipo também abrange depoimento testemunhal falso em inquérito policial.
`,'IED',true);
  bloco(Q,'Inquérito policial','CPP','Considere o regime geral do inquérito policial no Código de Processo Penal.',`
5º, § 2º|O pedido de abertura de inquérito foi indeferido. Segundo o CPP, cabe recurso _.|ao chefe de Polícia|ao presidente do Tribunal de Justiça|A chefia policial é a instância recursal indicada para essa negativa.
5º, § 3º|Ao presenciar crime de ação pública incondicionada, um cidadão _ comunicar o fato verbalmente à autoridade policial.|pode|não pode|A notícia pode ser verbal ou escrita e cabe verificar sua procedência.
5º, § 4º|Em infração de ação pública condicionada à representação, o inquérito _ começar sem ela.|não pode|pode|A representação é condição para instaurar o procedimento nessa hipótese.
5º, § 5º|Para apurar crime de ação exclusivamente privada, a autoridade policial depende _.|de requerimento de legitimado|de mera notícia anônima|A iniciativa cabe a quem tem legitimidade para a ação privada.
6º, I|Até a chegada da equipe de perícia criminal, a autoridade deve providenciar a _ do local.|preservação|reorganização|A cena deve ser mantida de modo a evitar alterações que prejudiquem o exame.
6º, II|Os objetos relacionados ao fato no local periciado devem ser apreendidos _ liberação pelos peritos.|depois da|necessariamente antes da|A apreensão sucede a liberação pericial dos objetos.
6º, VII|Se cabível, a autoridade policial _ determinar o exame de corpo de delito.|deve|não pode|A autoridade determina as perícias necessárias à apuração.
7º|A reprodução simulada que contrarie a ordem pública _ admitida pelo CPP.|não é|é|A simulação deve respeitar a ordem pública e a moralidade.
9º|A documentação das peças do inquérito _ a forma escrita.|exige|dispensa inteiramente|O CPP exige que as peças sejam reduzidas a escrito em um só procedimento.
10, § 1º|Ao concluir o inquérito, a autoridade policial deve produzir _.|relatório minucioso do apurado|sentença sobre a culpabilidade|A polícia relata a investigação e a função de julgar cabe ao Judiciário.
10, § 2º|No relatório, a autoridade _ indicar testemunhas ainda não ouvidas e o local em que podem ser encontradas.|pode|não pode|A indicação de testemunhas não inquiridas é facultada pelo Código.
13, IV|Em relação à preventiva, cabe à autoridade policial _.|representar pela prisão|decretar a prisão|A representação provoca o juízo competente, a quem cabe decidir.
17|Convencido de que faltam provas, o delegado _ mandar arquivar o próprio inquérito.|não pode|pode|A autoridade policial não tem poder de arquivamento.
`);
  bloco(Q,'Cadeia de custódia','CPP','Sobre o rastreamento de vestígios, use a terminologia do CPP.',`
158-B, I|Distinguir um objeto como potencialmente relevante para a perícia é o ato de _.|reconhecimento|fixação|O reconhecimento identifica o possível interesse probatório do elemento.
158-B, II|Preservar as áreas ligadas ao vestígio para evitar alterações corresponde a _.|isolamento|armazenamento|O isolamento protege a cena e as áreas relacionadas.
158-B, III|Descrever o vestígio em sua posição original, eventualmente com fotos e croqui, corresponde a _.|fixação|coleta|A fixação registra detalhes do vestígio e a sua posição antes da retirada.
158-B, IV|Recolher do local o vestígio a ser examinado é a etapa de _.|coleta|recebimento|A coleta retira o elemento respeitando a natureza do material.
158-B, V|Embalar separadamente os materiais coletados conforme suas propriedades corresponde a _.|acondicionamento|armazenamento|A embalagem individual protege cada elemento de alterações ou contaminação.
158-B, VI|Deslocar o vestígio até o laboratório, em condições compatíveis com o material, é _.|transporte|processamento|O transporte preserva as características originais durante o deslocamento.
158-B, VII|Formalizar documentalmente a transferência de posse do vestígio corresponde a _.|recebimento|coleta|O recebimento registra a transferência de posse com os dados exigidos.
158-B, VIII|Examinar o material no laboratório pela metodologia pericial adequada é a etapa de _.|processamento|reconhecimento|O processamento é o próprio exame pericial que fundamenta o laudo.
158-B, IX|Manter o vestígio guardado em condições adequadas para futura contraperícia é _.|armazenamento|fixação|A guarda para análise ou contraperícia integra o armazenamento.
158-B, X|A liberação final do vestígio conforme a lei, com autorização judicial quando pertinente, é _.|descarte|recebimento|O descarte encerra o percurso do vestígio segundo as exigências legais.
`,'IED',true);
  bloco(Q,'Provas e perícias','CPP','Examine as regras de produção e valoração da prova penal.',`
155|Fora das ressalvas legais, o juiz _ condenar exclusivamente com base em informações colhidas na investigação.|não pode|pode|A regra exige prova em contraditório judicial, com ressalva das provas cautelares, irrepetíveis e antecipadas.
157|Uma prova obtida com violação a norma legal ou constitucional deve, em regra, ser _.|desentranhada|mantida como prova válida|A prova ilícita é inadmissível e deve sair dos autos.
158|Se a infração deixa vestígios disponíveis, a confissão do acusado _ o exame de corpo de delito.|não substitui|substitui|O exame direto ou indireto é indispensável quando há vestígios.
158-A, § 3º|Um material latente relacionado à infração _ ser considerado vestígio.|pode|não pode|A definição inclui tanto o material visível quanto o latente.
158-C|A coleta dos vestígios incumbe _ ao perito oficial.|preferencialmente|exclusivamente|A norma fixa preferência, sem instituir exclusividade para a coleta.
158-D, § 1º|Os recipientes que protegem vestígios devem receber lacres de numeração _.|individualizada|única para todo o lote|A identificação individual dos lacres permite rastrear a inviolabilidade das embalagens.
158-D, § 5º|Após a abertura do recipiente, o lacre rompido deve ser _.|posto dentro do novo recipiente|descartado imediatamente|Preserva-se o lacre rompido no novo recipiente para manter o histórico.
158-E, § 3º|A central de custódia deve registrar _ de quem acessou o vestígio armazenado.|a identificação, a data e a hora do acesso|apenas o cargo|O rastreamento exige a identificação de cada pessoa e o momento do acesso.
159, § 1º|Se faltar perito oficial, o CPP exige _ pessoas idôneas com diploma superior e habilitação técnica pertinente.|duas|três|São dois peritos não oficiais e o diploma deve ser preferencialmente na área específica.
159, § 3º|O acusado _ formular quesitos e indicar assistente técnico.|pode|não pode|A participação técnica na perícia é permitida também à defesa.
160, parágrafo único|Em regra, o prazo máximo de elaboração do laudo é de _ dias.|dez|vinte|O prazo de dez dias pode ser prorrogado excepcionalmente a pedido dos peritos.
161|O exame de corpo de delito pode ser feito _.|em qualquer dia e horário|apenas em dias úteis|O horário de expediente não limita a realização do exame.
167|Se os vestígios desapareceram e a perícia se tornou impossível, a prova testemunhal _ suprir a falta do exame.|pode|não pode|A prova testemunhal pode suprir o exame inviabilizado pelo desaparecimento dos vestígios.
`);
  bloco(Q,'Interrogatório e prova oral','CPP','Considere os atos de instrução judicial no processo penal comum.',`
185|O interrogatório judicial do acusado que comparece ao juízo ocorre _ defensor.|na presença de|necessariamente sem|A presença de defensor constituído ou nomeado integra o ato judicial.
185, § 5º|Antes do interrogatório, o juiz deve assegurar entrevista _ do acusado com a defesa.|reservada|pública|A consulta prévia e reservada protege a defesa técnica.
186, parágrafo único|O silêncio do acusado _ confissão.|não equivale a|equivale a|O silêncio não importa confissão e não pode prejudicar a defesa.
187|O interrogatório divide-se em uma parte relativa à pessoa do acusado e outra relativa _.|aos fatos|à dosimetria da pena|A estrutura legal separa os dados pessoais do relato sobre a acusação.
189|Ao negar a acusação, o interrogando _ prestar esclarecimentos e indicar provas.|pode|fica impedido de|Mesmo a negativa parcial permite ao interrogando apontar elementos de defesa.
191|Os dois acusados que respondem pelo mesmo fato serão interrogados _.|separadamente|em conjunto|O interrogatório de cada corréu deve ocorrer em separado.
193|Se o interrogando não fala a língua nacional, o ato deve contar com _.|intérprete|uma testemunha em substituição ao acusado|A intermediação por intérprete garante a compreensão linguística.
195|Se o interrogado não quiser assinar, a recusa deve ser _.|registrada no termo|tratada como admissão dos fatos|A impossibilidade ou a recusa de assinatura fica consignada no termo.
196|Diante de pedido fundamentado da defesa, o juiz _ proceder a novo interrogatório.|pode|não pode|Outro interrogatório é possível de ofício ou por solicitação fundamentada de uma parte.
197|Para avaliar a confissão, o juiz deve _ as demais provas do processo.|confrontá-la com|desconsiderar|A confissão se avalia por sua consonância com os demais elementos.
200|Segundo o CPP, a confissão é divisível e _.|retratável|irretratável|É possível voltar atrás na confissão e cabe avaliar o conjunto probatório.
204, parágrafo único|Ao depor oralmente, a testemunha _ fazer breve consulta a apontamentos.|pode|não pode|A consulta breve é permitida, embora a testemunha não possa levar o depoimento pronto por escrito.
210|Em regra, as testemunhas são ouvidas _ escutarem os relatos umas das outras.|sem|depois de|A inquirição separada impede a influência de um depoimento sobre o outro.
`);
  bloco(Q,'Prisão em flagrante','CPP','Aplique as regras gerais do flagrante previstas no CPP.',`
301|Ao se deparar com flagrante delito comum, um particular _ efetuar a prisão.|tem a faculdade de|tem, só por ser cidadão, o dever de|Para a população em geral o flagrante é facultativo.
301|Na situação comum de flagrante delito, policiais em serviço têm _ prender o autor.|o dever de|apenas a opção de|A obrigação recai sobre a autoridade policial e seus agentes.
302, I|A pessoa surpreendida enquanto pratica a infração _ em flagrante.|está|não está|O flagrante próprio alcança a execução em curso.
302, II|Quem acaba de cometer a infração, mesmo sem perseguição posterior, _ numa hipótese legal de flagrante.|está|não está|O CPP inclui o instante logo após a prática do fato.
302, III|Se a vítima persegue o agente logo após o crime em situação que indique sua autoria, _ haver flagrante.|pode|não pode|A perseguição imediata também pode ser feita pelo ofendido ou por outra pessoa.
302, IV|Encontrado logo depois com instrumentos que façam presumir a autoria, o suspeito _ estar em flagrante mesmo sem perseguição.|pode|não pode|O encontro com instrumentos vinculados ao fato pode caracterizar flagrante presumido.
303|Em crime permanente, persiste o flagrante _.|enquanto durar a permanência|somente nas primeiras 24 horas|O critério aplicável é a continuidade da permanência e não um número fixo de horas.
304, § 2º|Sem testemunha presencial do crime, a lavratura do auto _ desde que se observem as formalidades legais.|é possível|é proibida|Com o condutor, ao menos duas pessoas que presenciaram a apresentação devem assinar o auto.
304, § 3º|Se o preso se recusa a assinar o auto, exige-se assinatura de _ testemunhas que tenham ouvido sua leitura na presença dele.|duas|quatro|A lei prevê duas testemunhas para suprir a falta de assinatura do conduzido.
305|Se faltar o escrivão, a pessoa designada pela autoridade _ lavrar o auto após o compromisso legal.|pode|não pode|A designação e o compromisso permitem a substituição para lavrar o auto.
306|A prisão e o local de custódia devem ser comunicados ao Ministério Público _.|imediatamente|só após o relatório final|O aviso imediato abrange o MP, o juiz e a família ou pessoa indicada.
306, § 1º|O encaminhamento do auto ao juiz deve ocorrer em até _ após a prisão.|24 horas|72 horas|A comunicação imediata da prisão não substitui o envio do auto em até 24 horas.
306, § 2º|A nota de culpa deve mencionar _ além do motivo da prisão.|o nome do condutor e os das testemunhas|apenas o nome do juiz|A autoridade assina a nota com o motivo e os nomes do condutor e das testemunhas.
`);
  bloco(Q,'Cautelares pessoais e fiança','CPP','Analise as providências cautelares do CPP, sem incidência de lei especial.',`
282, § 1º|Respeitadas a necessidade e a adequação, medidas cautelares _ ser aplicadas cumulativamente.|podem|não podem|O juiz pode combinar medidas ou aplicá-las de modo isolado.
282, § 6º|Antes de optar pela preventiva, o juiz _ fundamentar por que as cautelares alternativas não bastam.|deve|não precisa|A prisão exige justificativa individualizada sobre a inadequação das alternativas.
311|Na investigação policial, o juiz _ decretar preventiva de ofício, sem requerimento nem representação.|não pode|pode|É necessária provocação de legitimado ou representação policial.
312, § 4º|A gravidade abstrata do crime, isoladamente, _ fundamentar a preventiva.|não basta para|basta para|É preciso demonstrar risco concreto, sem recurso exclusivo à gravidade do tipo.
313, § 2º|O mero recebimento da denúncia _ a prisão preventiva automática.|não autoriza|autoriza|A cautelar não pode funcionar como antecipação da pena.
315, § 2º, I|Reproduzir a lei sem relacioná-la aos fatos do processo _ motivação judicial suficiente.|não constitui|constitui|A decisão deve explicar a relação entre a norma e o caso concreto.
317|Em prisão domiciliar do CPP, deixar a residência depende de _.|autorização judicial|mera comunicação prévia à autoridade policial|O recolhimento residencial admite saída por autorização do juiz.
319, I|O comparecimento periódico em juízo _ medida cautelar diversa da prisão.|é|não é|O juiz fixa prazos e condições para o comparecimento periódico.
319, III|Se as circunstâncias justificam o distanciamento, a proibição de contato com pessoa determinada _ ser imposta como cautelar.|pode|não pode|É possível impedir o contato quando há relação entre o risco e os fatos investigados.
319, IX|A monitoração eletrônica _ entre as cautelares diversas da prisão.|está|não está|O rol legal contempla a monitoração eletrônica como medida autônoma.
321|Ausentes os requisitos da preventiva, a regra é conceder liberdade provisória, _ cautelares cabíveis.|com possibilidade de impor|com proibição de impor|A liberdade provisória pode vir acompanhada de cautelares adequadas.
322|Para fiança policial em infração afiançável, o limite da pena privativa de liberdade máxima é de _ anos.|quatro|seis|O teto de quatro anos incide sobre a pena máxima da infração.
323, I|Em crime de racismo, a concessão de fiança é _.|vedada|permitida pela autoridade policial|A vedação à fiança decorre da natureza do delito.
`);
  bloco(C,'Direitos e liberdades individuais','CF','Considere os direitos fundamentais assegurados no art. 5º da Constituição.',`
5º, II|Obrigar alguém a agir ou a se omitir exige fundamento _.|em lei|em simples ordem sem base normativa|O princípio da legalidade exige base legal para impor condutas.
5º, III|A proibição constitucional de tratamento degradante _ às pessoas presas.|também se aplica|não se aplica|A garantia alcança qualquer pessoa, independentemente da situação de custódia.
5º, IV|A liberdade de manifestação do pensamento _ o anonimato, segundo a Constituição.|não autoriza|autoriza expressamente|O texto assegura a manifestação do pensamento e veda o anonimato.
5º, V|O direito de resposta proporcional ao agravo _ com a indenização por dano moral.|pode coexistir|é incompatível|Resposta e reparação civil podem ser cumuladas.
5º, IX|A expressão de atividade científica _ licença prévia do poder público como condição geral.|dispensa|exige|A expressão intelectual, artística, científica e de comunicação independe de censura ou licença.
5º, XI|Sem consentimento e sem situação de emergência ou flagrante, o ingresso domiciliar por determinação judicial deve ocorrer _.|durante o dia|a qualquer hora|A exceção fundada exclusivamente em ordem judicial é diurna.
5º, XI|Para prestar socorro urgente no interior da casa, a equipe _ entrar à noite mesmo sem consentimento.|pode|não pode|A prestação de socorro é exceção à inviolabilidade do domicílio sem restrição a período diurno.
5º, XIV|Quando necessário ao exercício profissional, o sigilo da fonte _ protegido constitucionalmente.|é|não é|A garantia resguarda a fonte quando indispensável à atividade profissional.
5º, XVI|Cumpridos os demais requisitos constitucionais, uma reunião pacífica e sem armas em praça pública _ autorização estatal.|dispensa|exige|Exige-se prévio aviso e respeito à reunião anterior, sem licença da autoridade.
5º, XVII|Uma associação de caráter paramilitar _ pela liberdade constitucional de associação.|não é protegida|é protegida|A Constituição veda a associação de caráter paramilitar.
5º, XIX|Para dissolver compulsoriamente uma associação, uma decisão judicial ainda recorrível _.|não é suficiente|é suficiente|A dissolução, diferentemente da mera suspensão, exige trânsito em julgado.
5º, XX|Quem integra associação civil _ ser compelido pelo Estado a permanecer associado.|não pode|pode|A liberdade associativa inclui o direito de se desligar.
5º, LXXIX|O direito fundamental à proteção dos dados pessoais _ meios digitais.|abrange também os|não alcança os|A proteção constitucional inclui expressamente dados em ambiente digital.
`);
  bloco(C,'Garantias penais e processuais','CF','Analise as garantias constitucionais em matéria criminal.',`
5º, XXXVII|Um tribunal de exceção criado para julgar um fato específico _ admitido.|não é|é|A Constituição afasta juízo e tribunal de exceção.
5º, XXXVIII, a|No Tribunal do Júri, a garantia constitucional específica da defesa recebe o nome de _.|plenitude de defesa|defesa documental restrita|A plenitude da defesa é garantia própria do júri.
5º, XXXVIII, b|No Tribunal do Júri, o voto individual dos jurados é _.|sigiloso|necessariamente público|A Constituição assegura o sigilo das votações.
5º, XXXVIII, d|Em regra, os crimes dolosos contra a vida são da competência _.|do Tribunal do Júri|do juizado especial criminal|A competência mínima constitucional do júri inclui os crimes dolosos contra a vida.
5º, XLII|A prática do racismo é crime inafiançável e _.|imprescritível|prescritível em cinco anos|A Constituição exclui a prescrição e a fiança para o racismo.
5º, XLV|A obrigação de reparar dano transmissível aos herdeiros fica limitada _.|ao valor do patrimônio transferido|ao dobro do valor da herança|A pena é pessoal e a obrigação patrimonial alcança a herança dentro do seu valor.
5º, XLVII, a|A ressalva expressa à proibição da pena de morte ocorre em caso de _.|guerra declarada nos termos constitucionais|simples estado de defesa|A exceção constitucional é específica para a guerra declarada.
5º, XLVII, b|A imposição de pena de caráter perpétuo é _.|proibida|permitida para crime hediondo|A proibição constitucional das penas perpétuas também alcança crimes hediondos.
5º, XLIX|A pessoa presa tem proteção constitucional de sua integridade _.|física e moral|apenas física|A custódia preserva o direito a ambas as dimensões da integridade.
5º, LIV|A privação de bens pelo Estado _ a observância do devido processo legal.|exige|dispensa|O devido processo protege tanto a liberdade quanto os bens.
5º, LVI|A prova obtida por meio ilícito é, segundo a regra constitucional, _.|inadmissível no processo|admissível em toda ação penal pública|O texto constitucional determina a inadmissibilidade das provas ilícitas.
5º, LVII|Para considerar alguém culpado, a Constituição exige _ da sentença penal condenatória.|trânsito em julgado|somente publicação em primeiro grau|A presunção de não culpabilidade subsiste até a condenação definitiva.
5º, LXV|Diante de prisão ilegal, a autoridade judiciária deve _.|relaxá-la imediatamente|aguardar o término do inquérito|A resposta constitucional à ilegalidade é o relaxamento imediato.
`);
  bloco(C,'Remédios constitucionais e acesso à justiça','CF','Considere as vias de proteção dos direitos garantidas pelo art. 5º.',`
5º, XXXIV, a|A petição ao poder público contra abuso de poder _ pagamento de taxa.|dispensa|exige|A defesa de direitos por petição não depende de taxas.
5º, XXXIV, b|Para obter em repartição pública certidão destinada à defesa de direitos, a Constituição _ a cobrança de taxa.|afasta|exige|A certidão nessa finalidade é garantida independentemente de pagamento.
5º, XXXV|A proteção judicial alcança _ a direito.|lesão e ameaça|somente lesão já consumada|A garantia de acesso à jurisdição também é preventiva.
5º, LXVIII|Uma ameaça ilegal à liberdade de locomoção pode justificar _.|habeas corpus preventivo|habeas data|O habeas corpus alcança a coação ilegal já existente ou apenas ameaçada.
5º, LXIX|Diante de abuso de autoridade, o mandado de segurança tutela direito líquido e certo _ por habeas corpus ou habeas data.|não amparado|já amparado|A existência de remédio específico para locomoção ou dados afasta o mandado de segurança sobre o mesmo objeto.
5º, LXX, a|Um partido com representação no Congresso _ legitimado para impetrar mandado de segurança coletivo.|é|não é|A representação no Congresso Nacional atende ao requisito constitucional do partido.
5º, LXXI|Se a falta de norma regulamentadora inviabiliza o exercício de liberdade constitucional, cabe _.|mandado de injunção|habeas data|A injunção permite enfrentar a omissão normativa impeditiva.
5º, LXXII, a|Após negativa administrativa, para conhecer dados sobre si em cadastro governamental, o interessado pode usar _.|habeas data|ação popular|O habeas data permite acesso aos registros pessoais do próprio impetrante.
5º, LXXIII|Segundo a Constituição, a legitimidade individual para ajuizar ação popular cabe _.|ao cidadão|apenas ao promotor de justiça|A ação popular é instrumento constitucional de participação cidadã.
5º, LXXIII|Na ação popular, o autor de boa-fé está _ de custas judiciais e ônus de sucumbência.|isento|obrigado ao pagamento integral|A Constituição ressalva a hipótese de má-fé comprovada.
5º, LXXIV|A quem comprovar insuficiência de recursos, o Estado deve prestar assistência jurídica _.|integral e gratuita|parcial e paga|A garantia alcança a assistência jurídica integral sem cobrança.
5º, LXXVII|Habeas corpus e habeas data são ações _.|gratuitas|sujeitas a taxa constitucional obrigatória|A gratuidade das duas ações é expressa.
5º, LXXVIII|A garantia de duração razoável do processo _ o âmbito administrativo.|também alcança|não alcança|O direito se aplica aos processos administrativos e judiciais.
`);
  bloco(C,'Segurança pública','CF','Distinga as atribuições do art. 144 da Constituição Federal.',`
144, caput|A segurança pública é dever do Estado e responsabilidade _.|de todos|exclusiva de servidores policiais|O dever estatal convive com o direito e a responsabilidade de todos.
144, § 1º, II|A repressão ao contrabando integra as atribuições constitucionais da _.|Polícia Federal|polícia penal estadual|A atribuição da PF não prejudica a atuação de outros órgãos em suas áreas.
144, § 1º, III|O exercício das funções de polícia aeroportuária foi atribuído à _.|Polícia Federal|polícia civil estadual|A Constituição agrupa as funções aeroportuária, marítima e de fronteiras na PF.
144, § 1º, IV|A função de polícia judiciária da União é exercida com exclusividade pela _.|Polícia Federal|Polícia Rodoviária Federal|A exclusividade refere-se à polícia judiciária da União.
144, § 2º|O policiamento ostensivo das rodovias federais integra a destinação da _.|Polícia Rodoviária Federal|polícia penal estadual|A atuação nas rodovias federais está prevista nas atribuições da PRF.
144, § 4º|A direção das polícias civis estaduais compete a _.|delegados de polícia de carreira|promotores de justiça|A chefia policial civil é reservada a delegados de carreira.
144, § 4º|Ressalvada a competência da União, a polícia civil exerce funções _.|de polícia judiciária|de julgamento criminal|A polícia civil apura infrações e exerce polícia judiciária, sem proferir sentenças.
144, § 4º|As infrações penais militares _ da atribuição investigativa geral conferida à polícia civil.|estão excluídas|fazem parte|O constituinte ressalvou expressamente as infrações militares.
144, § 5º|A preservação da ordem pública e a polícia ostensiva estão entre as atribuições constitucionais _.|das polícias militares|das polícias penais|As duas atribuições são expressamente conferidas às polícias militares.
144, § 5º|A execução das atividades de defesa civil é atribuída, entre outras funções, _.|aos corpos de bombeiros militares|às polícias penais|Os corpos de bombeiros militares têm atribuição constitucional na defesa civil.
144, § 5º-A|A segurança dos estabelecimentos penais é função constitucional _.|das polícias penais|da Polícia Rodoviária Federal|A polícia penal está ligada ao órgão gestor do sistema penal correspondente.
144, § 6º|No plano estadual, a polícia civil subordina-se _.|ao governador|ao presidente do Tribunal de Justiça|A subordinação administrativa estadual é ao governador.
144, § 7º|A organização e o funcionamento dos órgãos responsáveis pela segurança pública devem ser disciplinados _.|por lei|exclusivamente por instrução interna|A Constituição remete à lei a disciplina voltada à eficiência das atividades.
`);
  bloco(A,'Administração pública e agentes','CF','Examine as regras constitucionais aplicáveis à Administração e a seus agentes.',`
37, caput|O princípio da eficiência vincula _ de todos os entes federativos.|a Administração direta e a indireta|somente a Administração direta|O caput alcança as duas formas de organização administrativa em todos os Poderes.
37, I|Estrangeiros _ ter acesso a cargos públicos, na forma da lei.|podem|jamais podem|A lei pode permitir o acesso dos estrangeiros a cargos públicos.
37, II|A investidura em cargo público efetivo depende, como regra, de _.|aprovação prévia em concurso público|simples indicação política|O concurso pode ser de provas ou de provas e títulos, segundo a legislação.
37, III|O prazo inicial máximo de validade de um concurso público é de _ anos.|dois|quatro|A validade inicial vai até dois anos, independentemente da eventual prorrogação.
37, III|Um concurso com validade inicial de um ano pode ser prorrogado _.|uma vez por mais um ano|duas vezes por mais um ano cada|Admite-se uma única prorrogação por período igual ao original.
37, V|O exercício de função de confiança é reservado _.|a ocupantes de cargo efetivo|a pessoas sem vínculo efetivo|A função de confiança exige vínculo efetivo.
37, V|Criar cargo em comissão exclusivamente para tarefas rotineiras de digitação _ a regra constitucional sobre suas atribuições.|contraria|atende|Os cargos em comissão destinam-se apenas a direção, chefia e assessoramento.
37, VI|O servidor público civil _ direito à livre associação sindical.|tem|não tem|A associação sindical do servidor civil é constitucionalmente garantida.
37, X|Em regra, a fixação da remuneração de servidores públicos exige _.|lei específica|portaria administrativa autônoma|Deve-se respeitar a iniciativa competente e editar lei específica.
37, XIX|A criação de autarquia depende de _.|lei específica que a crie|registro de contrato particular apenas|A autarquia nasce por lei específica, ao passo que a empresa pública é autorizada por lei.
37, § 1º|A publicidade oficial com imagem que caracterize promoção pessoal da autoridade é _.|vedada|admitida em ano não eleitoral|A publicidade institucional deve ter caráter educativo, informativo ou de orientação social.
41, caput|Para a estabilidade do servidor concursado em cargo efetivo, o prazo constitucional de exercício é de _ anos.|três|dois|São três anos de efetivo exercício, além da avaliação especial.
41, § 4º|Para aquisição da estabilidade, a avaliação especial de desempenho por comissão própria é _.|obrigatória|dispensada para quem passou em concurso|A comissão instituída para esse fim deve avaliar o desempenho do servidor.
`);
  bloco(A,'Processo administrativo federal','Lei 9.784/1999','Aplique a Lei 9.784/1999 a processos da Administração Pública federal.',`
2º, parágrafo único, XIII|Uma interpretação administrativa nova _ ser aplicada retroativamente por simples opção do órgão.|não pode|pode|A lei veda aplicação retroativa de nova interpretação administrativa.
5º|O processo _ começar por iniciativa da própria Administração.|pode|não pode|A instauração admite iniciativa de ofício ou pedido de interessado.
6º, parágrafo único|Ao receber documentos com falhas corrigíveis, a Administração _ recusar o recebimento sem motivação.|não pode|pode|O servidor deve orientar o interessado sobre como suprir as falhas.
11|A competência atribuída ao órgão é, em regra, _.|irrenunciável|livremente renunciável|A delegação e a avocação legais não se confundem com renúncia à competência.
12|Satisfeitos os requisitos legais, parte da competência _ ser delegada a órgão não subordinado.|pode|não pode|A delegação não exige vínculo hierárquico entre os órgãos.
13, I|A edição de atos de caráter normativo é matéria _.|indelegável|delegável por motivo técnico|A lei exclui expressamente os atos normativos do âmbito de delegação.
13, II|A decisão de recurso administrativo _ ser objeto de delegação.|não pode|pode sempre|O recurso deve ser decidido pela autoridade competente, sem delegação.
14|A revogação da delegação _ publicação em meio oficial.|exige|dispensa|A publicidade oficial se exige tanto na delegação como na sua revogação.
15|A avocação legal de competência de órgão hierarquicamente inferior é excepcional e _.|temporária|definitiva|A medida temporária exige motivação relevante e justificada.
18, I|A autoridade com interesse direto na matéria _ atuar no processo.|está impedida de|pode livremente|O interesse direto ou indireto gera impedimento.
20|A amizade íntima da autoridade com o interessado é fundamento para arguir _.|suspeição|incompetência territorial|A amizade íntima e a inimizade notória podem levantar suspeição.
27|A falta de resposta à intimação, por si só, _ renúncia a direito pelo administrado.|não implica|implica|O desatendimento não torna os fatos verdadeiros nem importa renúncia.
30|Provas obtidas por meios ilícitos são _ no processo administrativo federal.|inadmissíveis|admitidas livremente|A vedação à prova ilícita vale também para a instrução administrativa.
`);
  bloco(A,'Atos, recursos e revisão','Lei 9.784/1999','Resolva as situações segundo a lei geral do processo administrativo federal.',`
49|Concluída a instrução, a Administração tem, em regra, até _ dias para decidir antes de eventual prorrogação.|trinta|sessenta|O prazo inicial de trinta dias admite prorrogação por igual período, expressamente motivada.
50, I|O ato administrativo que limita direitos _ ser motivado.|deve|não precisa|A motivação indica fatos e fundamentos jurídicos que justificam a limitação.
51, § 2º|Depois da desistência do interessado, a Administração _ prosseguir se houver interesse público.|pode|não pode|O interesse público pode justificar a continuidade do processo.
53|Ao desfazer ato válido e revogável por conveniência e oportunidade, respeitados os direitos adquiridos, a Administração pratica _.|revogação|anulação|A revogação decorre de juízo sobre o mérito administrativo.
53|Para desfazer por ilegalidade um ato insanável, observados os limites legais, cabe _.|anulação|revogação|O vício de legalidade é fundamento de anulação.
54|Em regra, sem má-fé comprovada, o prazo decadencial para anular ato administrativo favorável é de _ anos.|cinco|dois|A lei prevê cinco anos para a anulação de atos favoráveis, salvo má-fé.
55|Sem lesão ao interesse público ou prejuízo a terceiros, atos com vícios sanáveis _ ser convalidados.|podem|não podem|A convalidação corrige defeitos sanáveis nessas condições.
56|A impugnação por recurso administrativo pode versar _.|sobre legalidade e mérito|somente sobre legalidade|O administrado pode questionar também as razões de mérito da decisão.
57|Salvo regra diversa, o recurso tramitará por no máximo _ instâncias administrativas.|três|cinco|A lei geral estabelece o teto de três instâncias.
59|Na ausência de disposição específica, o prazo para interpor recurso é de _ dias.|dez|quinze|A contagem parte da ciência ou divulgação oficial da decisão.
61|Como regra, o recurso administrativo _ efeito suspensivo automático.|não produz|produz|A suspensão depende de previsão diversa ou de concessão nas condições da lei.
65, parágrafo único|No processo de revisão de sanção administrativa, o agravamento da penalidade é _.|vedado|obrigatório|A revisão não pode piorar a sanção anteriormente aplicada.
66|Na contagem ordinária dos prazos, _ o dia do começo e inclui-se o do vencimento.|exclui-se|inclui-se|O dia da cientificação oficial é excluído da contagem.
`);
  bloco(L,'Lei Maria da Penha','Lei 11.340/2006','Examine os casos de violência doméstica e familiar contra a mulher segundo a Lei Maria da Penha.',`
5º, III|A incidência da lei em uma relação íntima de afeto com convivência atual ou passada _ coabitação.|dispensa|exige|A convivência afetiva relevante pode existir mesmo em casas separadas.
5º, parágrafo único|O alcance da proteção legal nas relações pessoais _ orientação sexual.|independe da|depende da|A lei abrange relações pessoais independentemente da orientação sexual.
7º, IV|Reter intencionalmente documentos pessoais da ofendida para privá-la deles é exemplo de violência _.|patrimonial|exclusivamente física|A lei inclui a retenção de documentos na proteção patrimonial.
7º, V|Uma calúnia contra a ofendida é expressamente classificada como violência _.|moral|exclusivamente física|Calúnia, difamação e injúria integram a modalidade moral.
10-A|O atendimento policial e pericial especializado deve ser realizado por pessoal capacitado, _ do sexo feminino.|preferencialmente|exclusivamente|O texto estabelece preferência pelo atendimento por servidoras capacitadas.
11, I|Havendo necessidade, a autoridade policial _ garantir proteção policial e comunicar de imediato o MP e o Judiciário.|deve|está impedida de|A proteção policial necessária integra as providências imediatas.
12, III|Após o registro, o pedido de medidas protetivas deve ser encaminhado em expediente separado ao juiz em até _ horas.|48|96|O prazo policial de remessa é de 48 horas.
12, § 3º|Prontuários fornecidos por hospitais _ ser admitidos como prova.|podem|não podem|A lei admite prontuários e laudos de hospitais e postos de saúde.
19, § 1º|O juiz _ conceder de imediato medida protetiva sem aguardar audiência das partes.|pode|não pode|A proteção pode ser imediata e o MP deve ser prontamente comunicado.
19, § 2º|Duas medidas protetivas de urgência compatíveis _ ser aplicadas em conjunto.|podem|não podem|A aplicação pode ser isolada ou cumulativa.
19, § 5º|A concessão de medida protetiva _ da existência de inquérito policial.|independe|depende|A tutela de urgência é autônoma em relação ao inquérito e à ação judicial.
19, § 6º|A duração das medidas protetivas vincula-se _.|à persistência do risco|sempre a um prazo fixo de trinta dias|O risco relevante é o que atinge a ofendida ou seus dependentes.
21, parágrafo único|A ofendida _ entregar a intimação ao próprio agressor.|não pode|deve|A lei afasta expressamente essa tarefa para preservar a vítima.
`);
  bloco(L,'Lei de Drogas','Lei 11.343/2006','Analise os tipos penais e o procedimento especial da Lei de Drogas.',`
33, caput|A entrega gratuita de cocaína ilícita para distribuição a terceiros, fora da hipótese de consumo compartilhado, _ configurar tráfico.|pode|jamais pode|O fornecimento ilícito pode ser gratuito, sem necessidade de lucro.
33, § 1º, III|Quem conscientemente cede seu imóvel de graça para o tráfico ilícito de drogas _ incorrer nas penas do tráfico.|pode|não pode|A cessão para essa finalidade é alcançada mesmo sem remuneração.
33, § 2º|Induzir especificamente outra pessoa ao uso indevido de droga é conduta _ na lei.|tipificada|não prevista|A lei prevê induzir, instigar ou auxiliar o uso indevido.
33, § 3º|Oferecer eventualmente cocaína a amigo, sem lucro, para consumo conjunto _ previsão penal específica.|tem|não tem|A oferta eventual, sem lucro, a pessoa do relacionamento para consumo em conjunto tem tipo próprio.
35|O número mínimo de pessoas para associação estável destinada ao tráfico é _.|dois|quatro|O art. 35 exige duas ou mais pessoas com vínculo associativo.
36|O financiamento autônomo do tráfico ilícito por quem só o custeia _ tipo penal específico.|tem|não tem|A lei autonomiza a conduta de financiar ou custear os delitos indicados.
37|Colaborar como informante de grupo dedicado ao tráfico, sem integrá-lo, _ previsto na lei.|é|não é|A figura do informante constitui delito próprio na legislação de drogas.
38|A prescrição culposa de droga em dose excessiva por profissional habilitado _ tipificada na Lei de Drogas.|é|não é|A modalidade culposa é expressamente prevista para prescrição ou administração indevida.
50, § 1º|Para lavrar o auto de flagrante, a lei considera _ o laudo regular de constatação da natureza e quantidade da droga.|suficiente|insuficiente|A constatação preliminar atende à fase de flagrante e não se confunde com o laudo definitivo.
50, § 2º|Ter assinado o laudo de constatação _ o perito de participar do laudo definitivo.|não impede|impede|A participação na primeira análise não gera impedimento automático para a segunda.
51|Com o indiciado preso por tráfico, o prazo inicial especial para concluir o inquérito é de _ dias.|30|10|O prazo próprio do inquérito com indiciado preso é de trinta dias.
51|Com o indiciado solto, o prazo inicial especial de conclusão do inquérito por tráfico é de _ dias.|90|30|A Lei de Drogas fixa noventa dias para o indiciado solto.
51, parágrafo único|A duplicação dos prazos do inquérito, após pedido policial justificado e oitiva do MP, cabe _.|ao juiz|unicamente ao delegado|A autoridade judiciária decide sobre o pedido de duplicação.
`);
  bloco(L,'Crimes de tortura','Lei 9.455/1997','Considere a definição legal da tortura e as consequências da condenação.',`
1º, I, a|Constranger alguém com grave ameaça, causando sofrimento mental para extrair confissão de terceiro, _ configurar tortura.|pode|não pode|A finalidade pode envolver confissão da vítima ou de outra pessoa.
1º, I, b|Empregar violência com sofrimento físico para forçar a vítima a praticar crime _ uma finalidade prevista para a tortura.|atende a|não atende a|Forçar ação ou omissão criminosa é uma das finalidades legais.
1º, I, c|Causar sofrimento mental por grave ameaça em razão de discriminação religiosa _ enquadrar-se na tortura.|pode|não pode|A discriminação religiosa é expressamente contemplada, ao lado da racial.
1º, II|Quem submete pessoa sob sua autoridade a intenso sofrimento físico mediante violência, como castigo pessoal, _ responder por tortura.|pode|não pode|A tortura-castigo exige o vínculo de guarda, poder ou autoridade e o sofrimento intenso.
1º, § 1º|Impor a uma pessoa presa sofrimento mental por ato sem previsão legal ou sem suporte em medida legal _ modalidade de tortura.|pode caracterizar|não pode caracterizar|A lei protege a pessoa presa ou sujeita a medida de segurança também contra sofrimento mental.
1º, § 2º|Quem tem o dever de apurar a tortura e dolosamente se omite _ a figura penal omissiva.|pode realizar|jamais realiza|O dever de apurar ou de evitar a conduta fundamenta a responsabilização pela omissão.
1º, § 3º|Se a tortura resulta em lesão grave, a lei estabelece _ em relação à forma básica.|pena mais elevada|pena menor|A lesão grave ou gravíssima qualifica o delito pelo resultado.
1º, § 4º, I|Ser o autor agente público é causa específica de _ da pena.|aumento|redução|A condição de agente público agrava a resposta penal nos termos da lei especial.
1º, § 4º, II|A prática de tortura contra gestante _ causa legal de aumento.|é|não é|A gestante integra o rol de vítimas que justificam a majorante.
1º, § 4º, III|Se o crime é praticado mediante sequestro, a lei _ elevação específica da pena.|prevê|não prevê|O sequestro é uma das causas de aumento de um sexto a um terço.
1º, § 5º|Segundo a lei, a interdição para exercício de função pública decorrente da condenação dura _.|o dobro do prazo da pena aplicada|metade do prazo da pena aplicada|Além da perda do vínculo público, prevê-se interdição pelo dobro do tempo da pena.
1º, § 6º|O crime de tortura _ fiança.|não admite|admite|Além de inafiançável, a tortura é insuscetível de graça ou anistia.
2º|Segundo a regra territorial especial, se a vítima é brasileira, a lei _ atingir fato cometido no exterior.|pode|não pode|A nacionalidade brasileira da vítima é uma das conexões expressas com o crime no exterior.
`);
  bloco(L,'Estatuto do Desarmamento','Lei 10.826/2003','Aplique o Estatuto do Desarmamento, considerando presentes os demais requisitos legais.',`
2º, I|Identificar por cadastro as características e a propriedade de armas integra as atribuições _.|do Sinarm|exclusivas do Ministério Público|A identificação cadastral é função do Sistema Nacional de Armas.
2º, III|O Sinarm _ cadastrar as renovações de autorização de porte expedidas pela Polícia Federal.|deve|não pode|O cadastro abrange tanto a autorização como suas renovações.
2º, VII|O registro de apreensões pelo Sinarm _ as ligadas a procedimentos judiciais.|inclui|exclui|O registro das apreensões abrange procedimentos policiais e judiciais no âmbito do sistema.
3º, caput|O registro de arma de fogo no órgão competente é _.|obrigatório|mera faculdade do proprietário|A obrigatoriedade do registro independe de se pretender portar a arma.
4º, II|Na aquisição comum por particular de arma de uso permitido, a comprovação de ocupação lícita e residência certa é _.|exigida|dispensada|A lei exige documentação comprobatória para ambas.
4º, III|Para a aquisição comum de arma por particular, comprovar apenas capacidade técnica _ a exigência de aptidão psicológica.|não substitui|substitui|As duas comprovações são cumulativas.
12|O particular que mantém irregularmente em casa arma de fogo funcional de uso permitido, sem autorização, incorre, em tese, em _.|posse irregular|tráfico internacional|A manutenção da arma na residência, nessa situação, integra o tipo de posse irregular.
13|Se a falta das cautelas exigidas permite que adolescente se apodere da arma sob guarda do agente, pode haver _.|omissão de cautela|crime de disparo|O delito alcança a omissão de cuidados que viabiliza o apoderamento pelo menor.
14|Levar arma funcional de uso permitido em via pública sem porte ou autorização e contra a lei configura, em tese, _.|porte ilegal|mera posse residencial irregular|A circulação indevida em via pública distingue a situação da guarda no domicílio.
15|A figura autônoma do disparo em via pública pressupõe que a conduta _ como finalidade praticar outro crime.|não tenha|tenha|A finalidade de praticar outro crime afasta a incidência autônoma desse tipo subsidiário.
16, § 1º, IV|O porte de arma de fogo com numeração suprimida _ previsão penal específica.|tem|não tem|A supressão de sinal identificador caracteriza hipótese legal equiparada.
16, § 1º, V|Entregar intencionalmente arma de fogo a adolescente em desacordo com a lei _ ser crime mesmo sem pagamento.|pode|não pode|A entrega gratuita também é abrangida pelo Estatuto.
18|Importar arma de fogo sem autorização, contra a lei, pode caracterizar _.|tráfico internacional de arma de fogo|simples omissão de cautela|A importação ilícita integra o tipo de tráfico internacional.
`);
  bloco('Legislação Geral','Lei Orgânica da PCBA','Lei BA 11.370/2009','Considere as atribuições e os princípios da Polícia Civil da Bahia na Lei estadual 11.370/2009.',`
2º|A Polícia Civil da Bahia integra a estrutura _.|da Secretaria da Segurança Pública|do Ministério Público|A Polícia Civil integra a estrutura estadual de segurança pública.
2º|Quanto à organização administrativa, a PCBA é órgão em regime especial da Administração _.|direta|indireta|A Lei Orgânica a situa na Administração direta estadual.
3º, V e VI|Hierarquia e disciplina funcionais _ princípios institucionais da PCBA.|são|não são|Ambos os princípios constam expressamente da lei.
3º, IX|Na apuração policial, a Lei Orgânica prestigia a _ da investigação.|interdisciplinaridade|proibição de colaboração entre áreas|A interação entre áreas do conhecimento integra o desenho institucional da investigação.
3º, X|Quanto às atribuições funcionais, a lei enuncia a _.|indelegabilidade|livre delegação a particulares|A indelegabilidade funcional consta do rol de princípios institucionais.
3º, XI|A proteção da dignidade humana _ os princípios institucionais da PCBA.|integra|não integra|A lei prevê a proteção e a promoção dos direitos ligados à dignidade humana.
3º, parágrafo único|A atuação da PCBA perante os demais órgãos do Sistema de Defesa Social deve ser _.|integrada|necessariamente isolada|A articulação busca preservar a segurança e a ordem pública.
4º, parágrafo único|A escrituração dos inquéritos _ no caráter técnico-científico da investigação.|está incluída|não está incluída|O texto inclui atos de escrituração em inquéritos e outros procedimentos.
5º, parágrafo único|O ciclo da investigação policial tem início com _.|a notícia da infração|a sentença condenatória|A notícia da infração desencadeia as ações continuadas de apuração.
5º, parágrafo único|As ações de natureza cartorial _ o ciclo da investigação policial.|integram|não integram|A formalização das provas inclui as atividades cartoriais.
6º, II|O cumprimento de mandados judiciais _ entre as competências da Polícia Civil baiana.|está|não está|A lei também contempla diligências requisitadas e informações para instrução processual.
6º, III|A PCBA _ requisitar exames periciais na apuração de infrações.|pode|não pode|A Lei Orgânica inclui a requisição de exames entre as medidas de produção de prova.
6º, VI|A promoção do aperfeiçoamento profissional dos servidores _ competência institucional da PCBA.|é|não é|A formação e o desenvolvimento profissional constam expressamente das atribuições.
`);
  bloco('Legislação Geral','Estatuto dos servidores da Bahia','Lei BA 6.677/1994','Considere as regras gerais da Lei 6.677/1994 do Estado da Bahia, sem regime especial.',`
1º|O Estatuto baiano alcança os servidores públicos civis _ do Estado.|das autarquias|somente da administração direta|O âmbito da lei abrange servidores das autarquias e fundações públicas estaduais.
2º|A definição de servidor público no Estatuto pressupõe _.|investidura legal em cargo público|simples aprovação em concurso|A aprovação no certame, por si só, não configura investidura.
3º|O cargo público, segundo o Estatuto, deve ter criação _.|por lei|por ordem verbal do dirigente|A criação legal acompanha denominação própria e número certo de cargos.
6º|O quadro abrange cargos de provimento _.|permanente e temporário|exclusivamente permanente|As duas categorias integram o quadro descrito no Estatuto.
7º|A prestação de serviço gratuito, fora das hipóteses previstas em lei, é _.|proibida|permitida a critério exclusivo da chefia|A permissão depende de previsão legal específica.
12|A nomeação para a classe inicial de carreira deve observar _ do concurso.|a ordem de classificação e a validade|a idade dos aprovados, independentemente da classificação|A classificação e o prazo de validade vinculam as nomeações.
13|Segundo o Estatuto, um concurso público _ consistir apenas em análise de títulos.|não pode|pode|O modelo exige provas, às quais podem ser somados títulos.
16|Para a lei baiana, o ato de investidura em cargo público chama-se _.|posse|exercício|A posse formaliza a investidura e o exercício corresponde ao desempenho das funções.
17|Cabe à autoridade que dá posse _ os requisitos legais e regulamentares de investidura.|verificar|dispensar livremente|A autoridade responde por não conferir os requisitos exigidos.
19|O prazo inicial de posse a partir da publicação da nomeação é de _ dias.|30|15|O prazo original é de trinta dias e pode ser prorrogado mediante pedido tempestivo.
20|A posse no cargo depende de inspeção médica oficial _.|prévia|somente após o início do exercício|O exame oficial deve anteceder a posse.
21|O desempenho efetivo das atribuições do cargo corresponde _.|ao exercício|à mera nomeação|O exercício marca a atuação concreta do servidor no cargo.
22|A interrupção e o reinício do exercício _ ser registrados no assentamento do servidor.|devem|não podem|Início, suspensão, interrupção e reinício são registrados no assentamento.
`);
  bloco('Medicina Legal','Exames cadavéricos e lesões corporais','CPP','Aplique as regras médico-legais do CPP à documentação e à realização dos exames.',`
162|Em regra, a autópsia deve aguardar pelo menos _ após o óbito.|seis horas|vinte e quatro horas|O prazo ordinário é de seis horas, com exceção justificada pelos sinais de morte.
162|Se os sinais de morte forem evidentes, os peritos _ antecipar a autópsia, declarando a circunstância no auto.|podem|não podem|O próprio Código ressalva a antecipação quando os sinais a justificarem.
162, parágrafo único|Na morte violenta sem infração penal a apurar, o exame externo _ ser suficiente segundo o CPP.|pode|não pode|A inexistência de infração penal a apurar é uma das hipóteses de suficiência do exame externo.
163|Na exumação para exame cadavérico, a autoridade deve providenciar a lavratura de _.|auto circunstanciado|mero aviso verbal à família|O procedimento exige dia e hora previamente marcados e registro circunstanciado.
163, parágrafo único|Na exumação legal, o administrador de cemitério particular _ indicar a sepultura.|deve|está dispensado de|A obrigação alcança o administrador de cemitério público ou privado.
164|O registro fotográfico do cadáver deve retratar a posição _.|em que foi encontrado|escolhida posteriormente para apresentação|A documentação deve preservar a posição observada na cena.
165|Quando possível, fotografias, esquemas ou desenhos rubricados _ integrar o laudo para representar lesões cadavéricas.|devem|não podem|A documentação ilustrativa complementa a representação das lesões.
166|Havendo dúvida sobre a identidade do cadáver exumado, o CPP _ a inquirição de testemunhas para reconhecimento.|admite|proíbe|Além do reconhecimento institucional, o CPP prevê a via testemunhal.
166, parágrafo único|Objetos encontrados que auxiliem a identificação cadavérica devem ser _.|arrecadados e autenticados|descartados antes do reconhecimento|Os elementos úteis à identificação precisam ser preservados e autenticados.
168|Se o primeiro exame de lesões corporais ficou incompleto, a autoridade policial _ determinar exame complementar.|pode|não pode|A determinação do complemento pode partir da autoridade policial ou judicial.
168, § 1º|No exame complementar de lesões, os peritos devem _ o auto inicial de corpo de delito.|considerar|ignorar|O auto inicial serve de base para corrigir ou suprir deficiências.
168, § 2º|Para aferir incapacidade habitual superior a trinta dias, o exame complementar deve ocorrer logo após os trinta dias contados _.|do crime|da assinatura do primeiro laudo|A referência legal para o prazo é a data do crime.
168, § 3º|A prova testemunhal _ suprir a falta de exame complementar de lesões corporais.|pode|não pode|O Código admite expressamente o suprimento do exame complementar por testemunhos.
`);
  bloco('Direito Civil','Pessoas naturais e personalidade','CC','Aplique o Código Civil brasileiro às situações descritas.',`
2º|Segundo o texto do Código, a personalidade civil começa _.|com o nascimento com vida|aos dezesseis anos|Apesar de a personalidade começar no nascimento com vida, a lei protege os direitos do nascituro desde a concepção.
3º|Uma pessoa com quinze anos é _ de exercer pessoalmente os atos da vida civil.|absolutamente incapaz|relativamente incapaz|A incapacidade absoluta por idade alcança os menores de dezesseis anos.
4º, I|Uma pessoa de dezessete anos não emancipada é _.|relativamente incapaz|absolutamente incapaz|O maior de dezesseis e menor de dezoito não emancipado integra a faixa da incapacidade relativa.
4º, III|A impossibilidade transitória de exprimir a própria vontade enquadra-se na incapacidade _.|relativa|absoluta|A causa pode ser transitória ou permanente, conforme o texto do Código.
5º, caput|Segundo o Código Civil, a menoridade cessa aos _ anos completos.|dezoito|vinte e um|A maioridade civil se completa aos dezoito anos.
5º, parágrafo único, II|O casamento válido de pessoa com dezessete anos _ a incapacidade decorrente da menoridade.|faz cessar|mantém|O casamento é hipótese de emancipação legal.
8º|Duas pessoas morrem no mesmo evento sem ser possível identificar quem morreu antes. Presume-se que _.|morreram simultaneamente|a mais velha morreu primeiro|A comoriência presume mortes simultâneas diante da impossibilidade de estabelecer a ordem.
11|Fora das exceções legais, os direitos da personalidade são _.|intransmissíveis e irrenunciáveis|livremente transferíveis|A lei restringe a disponibilidade dos direitos da personalidade.
12|Antes que a lesão ao direito da personalidade se consume, _ exigir a cessação da ameaça.|é possível|não é possível|A tutela pode ser preventiva e também permite reclamar perdas e danos.
16|Na proteção ao nome civil, incluem-se _.|prenome e sobrenome|apenas os sobrenomes|O direito ao nome abrange os dois elementos.
17|A exposição do nome de alguém ao desprezo público em publicação é vedada _ intenção difamatória.|mesmo sem|somente com prova de|A proteção do nome independe de intenção difamatória nessa hipótese.
18|O uso do nome de outra pessoa em propaganda comercial _ autorização.|exige|dispensa|A utilização comercial do nome alheio está condicionada a autorização.
19|Um pseudônimo adotado para atividades lícitas _ a proteção conferida ao nome.|recebe|não recebe|O pseudônimo lícito também é protegido pelo Código.
`,'D');
  bloco('Direito Civil','Domicílio, bens e negócios jurídicos','CC','Examine as regras da parte geral do Código Civil.',`
70|Como regra, o domicílio da pessoa natural é o lugar onde estabelece residência _.|com intenção definitiva|apenas para uma visita breve|A intenção de permanência distingue domicílio de uma estadia ocasional.
71|Se alguém vive alternadamente em duas residências, o domicílio pode ser _.|qualquer delas|apenas a mais antiga|O Código admite pluralidade de domicílios nessa hipótese.
72|Para as relações profissionais, o lugar onde a profissão é exercida _ ser considerado domicílio.|pode|não pode|O domicílio profissional se refere especificamente às relações dessa atividade.
73|Para quem não tem residência habitual, considera-se domicílio o lugar _.|em que for encontrado|onde nasceu, obrigatoriamente|A regra é a do lugar onde se encontrar a pessoa sem residência habitual.
79|Uma construção incorporada definitivamente ao solo é bem _.|imóvel|móvel|A incorporação natural ou artificial ao solo caracteriza o imóvel.
84|Antes de serem utilizados, tijolos destinados a uma construção conservam a natureza de bens _.|móveis|imóveis|A mera destinação futura à obra não incorpora o material ao solo.
85|Bens móveis substituíveis por outros da mesma espécie, qualidade e quantidade são _.|fungíveis|infungíveis|A possibilidade de substituição equivalente define a fungibilidade.
88|Um bem naturalmente divisível _ tornar-se indivisível por vontade das partes.|pode|não pode|A indivisibilidade também pode decorrer de convenção ou da lei.
95|Antes de separados do bem principal, os frutos _ ser objeto de negócio jurídico.|podem|não podem|A negociação dos frutos e produtos pode anteceder a separação física.
99, I|Uma praça pública municipal aberta à coletividade é exemplo de bem de _.|uso comum do povo|uso especial exclusivo da repartição|Praças e ruas públicas são exemplos de uso comum.
102|Os bens públicos dominicais _ ser adquiridos por usucapião.|não podem|podem|A vedação da usucapião alcança todos os bens públicos, inclusive os dominicais.
104, II|A validade do negócio _ que o objeto seja lícito, possível e determinado ou determinável.|exige|dispensa|Esses atributos do objeto são requisitos legais de validade.
107|Se a lei não exige forma especial para a declaração de vontade, prevalece a _.|liberdade de forma|obrigatoriedade de escritura pública|A forma especial depende de exigência legal expressa.
`,'D');
  bloco('Direitos Humanos','Convenção Americana sobre Direitos Humanos','CADH','Resolva os itens com base no Pacto de São José da Costa Rica.',`
4.3|Um Estado que aboliu a pena de morte _ restabelecê-la livremente segundo a Convenção.|não pode|pode|O tratado impede o retorno da pena capital nos Estados que a aboliram.
5.3|A pena criminal _ ultrapassar a pessoa do infrator.|não pode|pode|O princípio da pessoalidade impede a transmissão da pena a terceiros.
5.6|A finalidade essencial das penas privativas de liberdade inclui _.|a readaptação social do condenado|a exclusão social permanente|O texto menciona a reforma e a readaptação social das pessoas condenadas.
7.4|A pessoa detida _ ser informada das razões da detenção.|tem direito a|não tem direito a|A Convenção exige informar a razão da detenção e notificar sem demora sobre as acusações.
7.5|O preso deve ser apresentado sem demora a juiz ou outra autoridade legalmente habilitada a exercer funções _.|judiciais|apenas administrativas|O controle da detenção requer autoridade com funções judiciais.
7.6|Outra pessoa _ apresentar o recurso que questiona a legalidade da privação de liberdade em favor do preso.|pode|não pode|A legitimação alcança o próprio detido e terceiros.
8.2.a|Se o acusado não compreende o idioma do juízo, a assistência de intérprete é _.|gratuita|condicionada a depósito prévio|A barreira linguística deve ser superada sem cobrança ao acusado.
8.2.d|O acusado tem direito de se comunicar com o defensor _.|livremente e em particular|somente na presença da acusação|A comunicação reservada integra as garantias mínimas de defesa.
8.2.g|A Convenção _ que se obrigue o acusado a declarar contra si mesmo.|proíbe|autoriza|A garantia contra a autoincriminação abrange a confissão forçada.
8.2.h|A garantia de impugnar a sentença perante juiz ou tribunal superior _ previsão expressa no tratado.|tem|não tem|O direito ao recurso consta das garantias judiciais mínimas.
8.3|Uma confissão obtida por coação _ válida segundo o tratado.|não é|é|A Convenção exige ausência de coação de qualquer natureza.
8.4|Uma pessoa absolvida definitivamente _ ser submetida a novo processo criminal pelos mesmos fatos.|não pode|pode sempre|O tratado protege o absolvido por decisão final contra nova persecução pelos mesmos fatos.
10|A condenação definitiva decorrente de erro judiciário _ direito à indenização nos termos legais.|gera|não gera|A reparação do erro judiciário é assegurada pela Convenção.
`,'D');
  bloco('Direitos Humanos','Sistema interamericano','CADH','Considere a estrutura e os procedimentos do sistema interamericano segundo a Convenção Americana.',`
33|Nos termos da Convenção, a proteção internacional é atribuída à Comissão e à _.|Corte Interamericana de Direitos Humanos|Corte Internacional de Justiça|Comissão e Corte Interamericanas são os dois órgãos previstos no tratado.
34|A Comissão Interamericana tem _ integrantes.|sete|nove|A Convenção fixa sete membros para a Comissão.
36.1|Os integrantes da Comissão são eleitos _.|a título pessoal|como delegados vinculados ao governo de origem|A eleição pela Assembleia Geral da OEA é pessoal.
37.1|O mandato ordinário na Comissão é de _ anos, admitida uma reeleição.|quatro|seis|O prazo de quatro anos é o da Comissão, enquanto o da Corte é de seis.
37.2|A Comissão _ ter simultaneamente dois integrantes da mesma nacionalidade.|não pode|pode|A Convenção limita a um nacional por Estado a composição da Comissão.
44|Um grupo de pessoas _ apresentar à Comissão petição que denuncie violação da Convenção por Estado parte.|pode|não pode|Pessoas, grupos e determinadas organizações podem peticionar perante a Comissão.
46.1.a|Em regra, para admitir a petição, a Convenção _ o esgotamento dos recursos internos.|exige|proíbe|A utilização prévia dos recursos internos é requisito sujeito às exceções do tratado.
46.2.c|A demora injustificada na decisão dos recursos internos _ uma exceção ao requisito de esgotamento.|pode configurar|jamais configura|A Convenção excepciona expressamente a situação de atraso injustificado.
52.1|A Corte Interamericana é composta por _ juízes.|sete|onze|A Convenção fixa sete juízes eleitos a título pessoal.
54.1|O mandato ordinário dos juízes da Corte é de _ anos, permitida uma reeleição.|seis|quatro|O mandato dos juízes dura seis anos.
61.1|Podem submeter diretamente um caso contencioso à decisão da Corte _.|a Comissão e os Estados partes|quaisquer indivíduos, sem passar pela Comissão|A legitimidade para apresentar o caso à Corte é diferente da legitimidade para peticionar à Comissão.
63.2|Em extrema gravidade e urgência, para evitar danos irreparáveis às pessoas, a Corte _ adotar medidas provisórias em caso sob seu exame.|pode|não pode|A medida provisória protege pessoas diante de risco excepcional.
67|A sentença da Corte é _.|definitiva e inapelável|apelável à Comissão Interamericana|A possibilidade de pedir interpretação da sentença não cria recurso de apelação.
`,'D');
  bloco('Criminologia','Vitimologia, controle e prevenção','UFBA · Criminologia','Adote a classificação didática de vitimização, prevenção e controle social.',`
Vitimologia|O prejuízo material diretamente causado à vítima no momento de um furto exemplifica _.|vitimização primária|vitimização secundária|A lesão inicial decorre do próprio delito.
Vitimologia|Uma pessoa sofre novo constrangimento pelo tratamento humilhante de uma instituição ao registrar o delito. É exemplo de _.|vitimização secundária|vitimização primária|O dano adicional é produzido pela resposta institucional.
Vitimologia|Após o crime, vizinhos isolam a vítima e a culpabilizam pela violência sofrida. Nessa classificação, trata-se de _.|vitimização terciária|vitimização primária|A reação social estigmatizante prolonga o sofrimento da vítima.
Controle social|A repressão estatal exercida pela polícia em sua função institucional integra o controle social _.|formal|informal|A atuação de uma instituição oficial é exemplo de controle formal.
Controle social|A censura cotidiana dos familiares a uma conduta reprovável, sem intervenção estatal, integra o controle social _.|informal|formal|A família exerce influência social fora do sistema oficial de sanções.
Controle social|A imposição de uma sanção criminal pelo Poder Judiciário exemplifica controle _.|formal|informal|O exercício do poder sancionador pelo Estado pertence à esfera formal.
Prevenção|Uma política universal de acesso à educação, voltada às causas sociais da violência em longo prazo, exemplifica prevenção _.|primária|terciária|A ação estrutural antecede os processos de criminalização individual.
Prevenção|Uma intervenção policial preventiva focada em áreas de concentração de roubos ilustra a prevenção _.|secundária|primária|O risco concentrado no território orienta uma ação focalizada.
Prevenção|Um programa prisional de reintegração social voltado a evitar a reincidência exemplifica prevenção _.|terciária|primária|A iniciativa atua sobre pessoas que já passaram pelo processo de criminalização.
Escola de Chicago|A relação entre espaço urbano e distribuição da criminalidade é central na abordagem _.|ecológica da Escola de Chicago|biológica de Lombroso|A perspectiva ecológica investiga as relações entre ambiente e criminalidade.
Associação diferencial|A aprendizagem de condutas delitivas na interação com grupos próximos está associada à teoria _.|da associação diferencial|do criminoso nato|A associação diferencial concentra-se na aquisição de comportamentos e definições por interação social.
Anomia|O descompasso entre metas culturais e meios institucionalizados para alcançá-las remete à leitura de anomia de _.|Robert Merton|Cesare Lombroso|Merton relaciona a tensão social às oportunidades disponíveis para alcançar metas valorizadas.
Reação social|O estudo dos efeitos do rótulo de desviante aplicado pelas agências de controle caracteriza a teoria _.|do etiquetamento|do criminoso nato|O foco do etiquetamento recai na reação social e nos efeitos da estigmatização.
`,'D');
}
