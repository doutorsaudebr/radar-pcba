const editions={
 "2013": {
  "bank": "CESPE",
  "book": "PCBA13_003_26",
  "key": "ECEECEEECXEEEECECECEECCXECECCEECCECEEEEECCECCECCCEECECCCEEEECCECECCECECEECEEECECEEECCXEXCEXEEEECEEXE",
  "pages": [2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7],
  "url": "https://cdn.cebraspe.org.br/concursos/PC_BA_13/arquivos/PCBA13_003_26.pdf",
  "url2": "https://cdn.cebraspe.org.br/concursos/PC_BA_13/arquivos/Gab_definitivo_PCBA13_003_26.PDF",
  "other": null,
  "negative": [],
  "split": 30
 },
 "2018": {
  "bank": "Vunesp",
  "book": "Caderno 003",
  "key": "CEBADBECADXACDEAAECBDAEBCDCDBADADBCDCDCDBAEDBECABDEECDABDCBAADADEBBDDEACECACEBXDBACDBCBAEDCBEDACBAED",
  "pages": [2,2,2,2,3,3,3,3,3,4,4,4,4,4,4,5,5,5,5,6,6,6,6,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,9,10,10,10,10,10,11,11,11,11,11,12,12,12,12,12,12,13,13,13,13,13,14,14,14,14,14,15,15,15,15,15,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,20,21,21,21,22,22,22,22,23,23],
  "url": "https://arquivos.qconcursos.com/prova/arquivo_prova/56975/vunesp-2018-pc-ba-investigador-de-policia-prova.pdf",
  "url2": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/56975/vunesp-2018-pc-ba-investigador-de-policia-gabarito.pdf",
  "other": "https://agenciasertao.com/wp-content/uploads/2018/05/resultado_provisorio_concurso_pc_ba_2018_bocaonews.pdf#page=50",
  "negative": [],
  "split": 30
 },
 "2022": {
  "bank": "IBFC",
  "book": "Versão A",
  "key": "DCDEABCBECXBDCDBABDCAACECXBCDCXXCACDDBEBBDCAEADEDBDCBEADAACCCBADBBCDABCBADECDAXXAEDBABDCEBDBEDAADEDA",
  "pages": [3,3,3,3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,7,7,8,8,9,9,9,9,9,9,9,10,10,10,10,10,11,11,11,11,11,11,12,12,12,12,13,13,13,13,13,14,14,14,14,14,15,15,15,15,15,15,16,16,16,16,16,16,16,17,17,17,17,17,17,17,18,18,18,18,18,19,19,19,19,19,20,20,20,20,20,21,21,21,21,21],
  "url": "https://fs.ibfc.org.br/arquivos/2211/qkwejOQIQ213L_ASE1Caderno/pdf/CADERNO_IBFC_02A.pdf",
  "url2": "https://fs.ibfc.org.br/arquivos/2211/qkwejOQIQ213LD_Gab_Defin_Escriv_Investig/pdf/GABARITO_IBFC_02_VERSAO_A_posrecursos.pdf",
  "other": null,
  "negative": [25,32,52,59,70,73,74,75,77,81,82,85,86,87,88,89,90,91,96,97,99],
  "split": 40
 },
 "2026": {
  "bank": "AOCP",
  "book": "Tipo 01",
  "key": "BBECDADACDCAEBBEBECADDEBCCEBAEBDCDEACDABCAEADECBCDBAECACECDABDDCCACDABBCEDABAECCEBDEBCEADBCADCBEABAE",
  "pages": [3,3,3,3,4,4,4,4,5,5,5,6,6,6,6,7,7,7,8,8,9,9,10,10,10,10,11,11,11,12,12,12,12,12,13,13,13,13,13,13,14,14,14,14,14,15,15,15,15,15,16,16,16,16,17,17,17,18,18,18,18,18,18,19,19,20,20,20,21,21,21,21,21,22,22,22,22,22,23,23,23,23,24,24,24,24,25,25,25,25,25,26,26,26,26,26,26,27,27,27],
  "url": "https://arquivos.qconcursos.com/prova/arquivo_prova/167680/instituto-aocp-2026-pc-ba-investigador-de-policia-civil-prova.pdf",
  "url2": "https://passapro.com.br/blog/pc-ba-2026-investigador-tipo-01-gabarito",
  "other": "https://link.institutoaocp.org.br/visualizar-prova-public/index.jsp?concurso=706",
  "negative": [1,6,22,40,53,59,78,86],
  "split": 40
 }
};
const disciplines={
  port:"Língua Portuguesa", log:"Raciocínio Lógico", at:"Atualidades", inf:"Informática", ig:"Igualdade Racial e de Gênero", med:"Medicina Legal", adm:"Administração", leg:"Legislação Geral", cont:"Contabilidade", da:"Direito Administrativo", dc:"Direito Constitucional", dp:"Direito Penal", pp:"Direito Processual Penal", le:"Legislação Extravagante", est:"Estatística"
};
// Cada sequência segue a numeração do caderno. O trecho antes de " · " é o tema de comparação.
const labels = {
2013:[
['port',12,'Reescrita · sentido|Pontuação · expressão de realce|Interpretação de texto|Crase|Coesão referencial|Coesão referencial|Pontuação|Concordância verbal|Orações de finalidade|Interpretação de texto|Redação oficial · clareza e concisão|Redação oficial · pronomes de tratamento'],
['inf',6,'Navegadores · favoritos|Backup · compactação|Assinatura digital|Segurança da informação · antivírus e firewall|Buscadores|Criptografia de disco'],
['ig',6,'Representação racial na publicidade|Igualdade na Constituição · racismo|Discriminação no serviço público|História afro-brasileira no ensino|Tratados contra a discriminação racial|Reparação coletiva por discriminação'],
['med',6,'Documentos médico-legais|Perícia · atuação do perito|Tanatologia · causa jurídica da morte|Traumatologia forense|Sexologia forense|Tanatologia · rigidez cadavérica'],
['dp',18,'Lei penal no espaço · extraterritorialidade|Lei penal no tempo|Lei penal no tempo · crime continuado|Exclusão da ilicitude|Concurso de crimes · formal|Concurso de pessoas · coautoria|Crimes contra a honra|Cárcere privado|Abandono de incapaz|Crimes contra o patrimônio · roubo e extorsão|Crimes contra o patrimônio · sequestro simulado|Crimes contra o patrimônio · furto privilegiado|Falsidade documental · uso de documento falso|Falsidade documental · supressão de documento|Falsidade documental · atestado falso|Crimes funcionais · corrupção passiva|Crimes funcionais · condescendência criminosa|Crimes funcionais · concussão'],
['pp',17,'Presunção de inocência|Defesa no flagrante|Inquérito policial · contraditório|Direito ao silêncio|Sigilo das comunicações|Habeas corpus · defesa técnica|Prova pericial|Competência federal|Fiança policial|Confissão · valor probatório|Assistente de acusação|Retratação da representação|Prisões cautelares · temporária|Procedimento em crimes funcionais|Inquérito policial · trancamento|Inquérito policial · arquivamento|Lei processual no tempo'],
['dc',17,'Cláusulas pétreas|Princípio republicano|Federação|Tortura · dever de proteção|Legalidade penal|Prova ilícita e silêncio|Sigilo bancário|Acesso da defesa às provas|Federação · vedações|Competências legislativas · polícia|Servidores públicos · estabilidade|Servidores públicos · acumulação|Controle externo da polícia|Foro por prerrogativa|CPI · poderes|Iniciativa legislativa|Responsabilidade presidencial'],
['da',18,'Atos administrativos · anulação|Atos de direito privado|Atos administrativos · autorização|Poderes administrativos · hierarquia|Poderes administrativos · regulamentar|Poderes administrativos · revisão e hierarquia|Poderes administrativos · abuso em concurso|Improbidade administrativa · contratação temporária|Improbidade administrativa · dano ao erário|Princípios administrativos|Serviços públicos · concessionárias|Serviços públicos · área social|Concurso público · isonomia|Processo disciplinar|Empresas estatais · regime jurídico|Organização administrativa · agências reguladoras|Empresas estatais · execução|Responsabilidade civil · concessionária']
],
2018:[
['port',6,'Interpretação de texto|Coesão referencial · pronomes|Sentido e regência|Concordância verbal|Reescrita|Redação oficial'],
['inf',4,'Word|Thunderbird|Diretórios|Backup'],
['log',3,'Análise combinatória|Lógica de argumentação|Negação lógica · proposições'],
['at',2,'Coreia do Norte|Migração venezuelana'],
['ig',3,'Igualdade na Constituição · direitos fundamentais|Lei Maria da Penha|Estatuto da Igualdade Racial'],
['med',2,'Tanatologia|Sexologia forense'],
['adm',6,'Gestão por resultados|Estrutura organizacional|Gestão por competências|Ciclo PDCA|Cadeia de valor|Aprendizagem organizacional'],
['leg',4,'Servidores da Bahia · regime disciplinar|Licitações · legislação estadual|Lei Orgânica da PC-BA · atribuições do investigador|Processo administrativo estadual'],
['dp',14,'Legalidade penal|Contagem de prazo penal|Exclusão da ilicitude|Tempo do crime|Lei penal no espaço|Culpabilidade|Concurso de crimes|Crimes contra a vida|Moeda falsa|Abuso de autoridade|Crimes contra a vida · tentativa de homicídio|Concurso de pessoas|Crimes contra o patrimônio|Crimes hediondos'],
['pp',14,'Lei processual especial|Juiz natural|Requisição de dados|Ação penal|Interceptação telefônica|Prova pericial · corpo de delito|Interrogatório|Confissão|Busca e apreensão|Assistente de acusação|Mandado de prisão|Prisões cautelares · preventiva|Habeas corpus|Habeas corpus'],
['le',14,'ECA|Juizados especiais criminais|Execução penal|Declaração Universal dos Direitos Humanos|Estatuto da Pessoa Idosa|Improbidade administrativa|Crimes contra o sistema financeiro|Crimes tributários|Crimes eleitorais|Documento de identidade|ECA|Execução penal|Crimes contra o consumidor|Interceptação telefônica'],
['dc',14,'CPI|Segurança pública|Nacionalidade|Partidos políticos|Normas programáticas|Competências legislativas|Ordem social|Eleição presidencial|Poder Judiciário|CNJ|Direitos políticos · elegibilidade|Meio ambiente|Administração pública na Constituição|Emenda constitucional'],
['da',14,'Princípios administrativos · interesse público|Princípios administrativos · finalidade|Atos administrativos|Atos administrativos|Concurso público|Processo administrativo|Poderes administrativos · hierarquia|Responsabilidade civil|Improbidade administrativa|Serviços públicos|Organização administrativa · administração direta|Organização administrativa|Controle da administração · externo|Atos administrativos']
],
2022:[
['port',8,'Interpretação de texto · descrição|Conjunções|Crase|Classes de palavras|Pontuação|Coesão referencial · pronomes|Redação oficial|Redação oficial'],
['log',8,'Conectivos|Lógica de argumentação · quantificadores|Implicações lógicas|Conectivos|Tabela-verdade|Equivalência lógica|Conjuntos|Negação lógica'],
['at',4,'OTAN e Ucrânia|Desmatamento e monitoramento|Tecnologia 5G|Sincretismo religioso na Bahia'],
['inf',4,'IP e IMEI|Segurança da informação · malware|Formatos de arquivo|Planilhas · fórmulas'],
['ig',4,'Tortura|Normas antidiscriminação|Igualdade na Constituição · Bahia|Estatuto da Igualdade Racial'],
['med',4,'Documentos médico-legais|Documentos médico-legais|Perícia · processo civil|Perícia · local de crime'],
['leg',8,'Lei Orgânica da PC-BA · estrutura|Lei Orgânica da PC-BA · direção|Lei Orgânica da PC-BA · penalidades|Lei Orgânica da PC-BA · faltas|Processo administrativo estadual|Processo administrativo estadual|Licitações · equilíbrio contratual na Bahia|Licitações · obras e serviços na Bahia'],
['cont',10,'Capitalização e juros|Recebimento de duplicatas|Passivo circulante|Apuração do lucro · mercadorias|Patrimônio líquido|Natureza das contas|Apuração do lucro · DRE|Fatos contábeis|Payback|Custo médio de capital'],
['da',10,'Empresas estatais · auditoria|Empresas estatais · função social|Licitações · modalidades|Licitações · princípios|Licitações · segregação de funções|Atos administrativos · conteúdo|Atos administrativos · forma|Servidores da Bahia · exercício|Agentes públicos|Lei Orgânica da PC-BA · princípios'],
['dc',10,'Nacionalidade · cargos privativos|Direitos políticos|Partidos políticos|Federação · reorganização dos estados|Federação · autonomia estadual|Federação · territórios|Nacionalidade · perda|Ordem social|Seguridade social|Família'],
['dp',10,'Princípio da ofensividade|Lei penal no espaço · extraterritorialidade|Teoria do crime · tentativa e causalidade|Teoria do crime · erro e causalidade|Exclusão da ilicitude|Crimes contra a vida · homicídio qualificado|Imputabilidade|Lesão corporal grave|Dignidade sexual|Crimes contra o patrimônio · furto'],
['pp',10,'Inquérito policial|Inquérito policial|Inquérito policial · atribuições|Inquérito policial · arquivamento|Preservação do local de crime|Preservação do local de crime|Reconhecimento de pessoas e coisas|Prova documental|Prova documental|Busca e apreensão'],
['le',10,'Execução penal · egresso|ECA · medidas de proteção|Crimes contra o consumidor|Declaração Universal dos Direitos Humanos|Improbidade administrativa|Execução penal · trabalho|Juizados especiais criminais|Crimes eleitorais|Crimes contra o sistema financeiro|Estatuto da Pessoa Idosa · crimes']
],
2026:[
['port',8,'Interpretação de texto|Classes de palavras · funções do “que”|Voz passiva|Análise linguística|Conjunções · equivalência de sentido|Reescrita · norma-padrão|Informalidade na linguagem|Pontuação · vírgula'],
['log',8,'Tabela-verdade · condicional|Divisão proporcional|Negação lógica · quantificadores|Probabilidade · escolha de equipes|Sistemas lineares|Progressão geométrica|Lógica de argumentação · dedução|Funções e gráficos'],
['at',3,'G7 e relações internacionais|Produção nacional de medicamentos|Terras raras'],
['inf',6,'Planilhas · Excel|Segurança da informação · ransomware|Windows · gerenciamento de janelas|Windows · exclusão de arquivos|Intranet|PowerPoint · slide mestre'],
['ig',4,'Estatuto da Igualdade Racial · Bahia|Estatuto da Igualdade Racial · educação|Igualdade na Constituição · discriminação|Convenção contra a discriminação da mulher'],
['med',4,'Tanatologia · intervalo pós-morte|Perícia · vestígios de disparo|Identificação humana|Perícia · violência de gênero'],
['leg',7,'Servidores da Bahia · investidura|Servidores da Bahia · compromisso disciplinar|Licitações · alienação de imóvel na Bahia|Processo administrativo estadual · convalidação|Lei Orgânica da PC-BA · designação|Lei Orgânica da PC-BA · demissão|Estatuto da Advocacia'],
['cont',10,'Depreciação linear|Balanço patrimonial|Patrimônio líquido|Apuração do lucro · lucro bruto|Retificação de lançamento|Capital de giro líquido|Fatos contábeis|Matemática financeira · quitação antecipada|Adiantamento de clientes|Espécies tributárias'],
['da',8,'Lei Orgânica da PC-BA · jornada|Organização administrativa · desconcentração|Licitações · objetivos|Controle da administração|Lei Orgânica da PC-BA · poder de polícia|Administração pública na Constituição|Agentes públicos · categorias|Responsabilidade civil · Estado'],
['dc',9,'Federação · organização político-administrativa|Federação · Distrito Federal|Congresso Nacional|Ação popular|Conselho da República|Garantias penais na Constituição|Servidores públicos · provimento de cargos|Servidores públicos · direitos e aposentadoria|Nacionalidade'],
['dp',8,'Insignificância imprópria|Tempo do crime|Exclusão da ilicitude|Erro de proibição|Concurso de crimes|Crimes contra o patrimônio · apropriação indébita|Crimes funcionais|Crimes contra a honra'],
['pp',8,'Nulidades|Apelação do ofendido|Recurso em sentido estrito|Fiança policial|Interrogatório · videoconferência|Prisões cautelares · domiciliar|Acordo de não persecução penal|Inquérito policial · instauração'],
['le',8,'Organizações criminosas · infiltração|Abuso de autoridade|Crimes hediondos|Lei Maria da Penha|Lei de Drogas · defesa|Juizados especiais criminais|Estatuto do Desarmamento · porte|Improbidade administrativa'],
['est',9,'Porcentagem|Amostragem|Distribuição de frequências|Probabilidade · sem reposição|Amplitude|Média · efeito de zeros|Média · recolhimento mensal|Probabilidade · Bayes|Probabilidade · interseção de conjuntos']
]};
const items=[];
for(const [year,e] of Object.entries(editions)){
 let n=0;
 for(const [subject,count,raw] of labels[year]){
  const names=raw.split('|');
  if(!disciplines[subject]||names.length!==count)throw Error(year+' '+subject);
  for(const title of names){
    n++;
    items.push({year,subject,n,title,topic:title.split(' · ')[0],block:n>e.split?'Específicos':'Gerais',id:year+'-'+n,key:e.key[n-1],negative:e.negative.includes(n),page:e.pages[n-1]});
  }
 }
 if(n!==100||e.key.length!==100||e.pages.length!==100)throw Error(year);
}
