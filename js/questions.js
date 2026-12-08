// Banco de questões — q1..q60 do texto original + q61..q120 das aulas/PDFs e vídeos.
// NÃO editar à mão: regenerar com tools/gen_questions.py / tools/add_questions.py.
// `var` (não `const`) para ficar acessível como window.BIOQUEST_QUESTIONS.
var BIOQUEST_QUESTIONS = [
 {
  "id": "q1",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Nas células eucarióticas, onde fica a maior parte do material genético (DNA)?",
  "options": [
   {
    "id": "1-A",
    "text": "No citoplasma."
   },
   {
    "id": "1-B",
    "text": "No núcleo."
   },
   {
    "id": "1-C",
    "text": "Nos ribossomos."
   },
   {
    "id": "1-D",
    "text": "Na membrana plasmática."
   }
  ],
  "correctId": "1-B",
  "explanation": "O núcleo abriga a maior parte do DNA das células eucarióticas, organizado em cromossomos."
 },
 {
  "id": "q2",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Qual é uma das principais funções do nucléolo?",
  "options": [
   {
    "id": "2-A",
    "text": "Armazenar lipídios."
   },
   {
    "id": "2-B",
    "text": "Produzir ATP."
   },
   {
    "id": "2-C",
    "text": "Participar da produção de RNA ribossômico e da montagem das subunidades dos ribossomos."
   },
   {
    "id": "2-D",
    "text": "Controlar a entrada de água na célula."
   }
  ],
  "correctId": "2-C",
  "explanation": "O nucléolo participa da produção dos componentes que formam os ribossomos, responsáveis pela síntese de proteínas."
 },
 {
  "id": "q3",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Como é chamada a estrutura que envolve o núcleo celular?",
  "options": [
   {
    "id": "3-A",
    "text": "Carioteca, formada por duas membranas."
   },
   {
    "id": "3-B",
    "text": "Parede celular, formada por uma membrana."
   },
   {
    "id": "3-C",
    "text": "Membrana mitocondrial."
   },
   {
    "id": "3-D",
    "text": "Parede de celulose."
   }
  ],
  "correctId": "3-A",
  "explanation": "A carioteca, também chamada de envelope nuclear, separa o conteúdo do núcleo do citoplasma."
 },
 {
  "id": "q4",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Qual é a função dos poros da carioteca?",
  "options": [
   {
    "id": "4-A",
    "text": "Produzir glicose."
   },
   {
    "id": "4-B",
    "text": "Realizar a respiração celular."
   },
   {
    "id": "4-C",
    "text": "Duplicar os cromossomos."
   },
   {
    "id": "4-D",
    "text": "Regular a passagem de substâncias entre o núcleo e o citoplasma."
   }
  ],
  "correctId": "4-D",
  "explanation": "Os poros nucleares permitem e controlam a troca de moléculas, como RNAs e proteínas, entre núcleo e citoplasma."
 },
 {
  "id": "q5",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "O que é cromatina?",
  "options": [
   {
    "id": "5-A",
    "text": "Uma estrutura formada exclusivamente por lipídios."
   },
   {
    "id": "5-B",
    "text": "O conjunto de DNA associado a proteínas no núcleo."
   },
   {
    "id": "5-C",
    "text": "Uma organela responsável pela produção de energia."
   },
   {
    "id": "5-D",
    "text": "Um tipo de membrana celular."
   }
  ],
  "correctId": "5-B",
  "explanation": "A cromatina é formada principalmente por DNA e proteínas. Ela pode se compactar para formar os cromossomos visíveis durante a divisão celular."
 },
 {
  "id": "q6",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Durante a divisão celular, a cromatina se compacta e forma estruturas mais facilmente observáveis. Como são chamadas essas estruturas?",
  "options": [
   {
    "id": "6-A",
    "text": "Ribossomos."
   },
   {
    "id": "6-B",
    "text": "Lisossomos."
   },
   {
    "id": "6-C",
    "text": "Cromossomos."
   },
   {
    "id": "6-D",
    "text": "Centríolos."
   }
  ],
  "correctId": "6-C",
  "explanation": "Os cromossomos são formados pela compactação da cromatina e carregam as informações genéticas."
 },
 {
  "id": "q7",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Como é chamado o material fluido que preenche o interior do núcleo?",
  "options": [
   {
    "id": "7-A",
    "text": "Nucleoplasma."
   },
   {
    "id": "7-B",
    "text": "Citoplasma."
   },
   {
    "id": "7-C",
    "text": "Estroma."
   },
   {
    "id": "7-D",
    "text": "Matriz mitocondrial."
   }
  ],
  "correctId": "7-A",
  "explanation": "O nucleoplasma é o meio interno do núcleo, onde ficam estruturas como a cromatina e o nucléolo."
 },
 {
  "id": "q8",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Qual afirmação sobre as células procarióticas está correta?",
  "options": [
   {
    "id": "8-A",
    "text": "Todas possuem núcleo organizado."
   },
   {
    "id": "8-B",
    "text": "Possuem DNA dentro de mitocôndrias."
   },
   {
    "id": "8-C",
    "text": "Não possuem material genético."
   },
   {
    "id": "8-D",
    "text": "Não possuem núcleo delimitado por membrana; seu DNA fica na região chamada nucleoide."
   }
  ],
  "correctId": "8-D",
  "explanation": "Bactérias e arqueias são procariontes. Elas possuem DNA, mas não têm núcleo envolvido por carioteca."
 },
 {
  "id": "q9",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "O que acontece principalmente durante a interfase?",
  "options": [
   {
    "id": "9-A",
    "text": "A célula permanece completamente inativa."
   },
   {
    "id": "9-B",
    "text": "O núcleo desaparece definitivamente."
   },
   {
    "id": "9-C",
    "text": "A célula cresce, realiza suas funções e se prepara para a divisão."
   },
   {
    "id": "9-D",
    "text": "O citoplasma é dividido em duas partes."
   }
  ],
  "correctId": "9-C",
  "explanation": "A interfase é um período de intensa atividade celular, no qual a célula cresce e se prepara para uma possível divisão."
 },
 {
  "id": "q10",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Qual é a principal característica da fase G1?",
  "options": [
   {
    "id": "10-A",
    "text": "Separação das cromátides-irmãs."
   },
   {
    "id": "10-B",
    "text": "Crescimento celular e produção de componentes necessários à célula."
   },
   {
    "id": "10-C",
    "text": "Divisão do citoplasma."
   },
   {
    "id": "10-D",
    "text": "Formação de quatro células haploides."
   }
  ],
  "correctId": "10-B",
  "explanation": "Na G1, a célula cresce, realiza suas atividades e produz moléculas e estruturas necessárias."
 },
 {
  "id": "q11",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Em qual fase da interfase acontece a duplicação do DNA?",
  "options": [
   {
    "id": "11-A",
    "text": "Fase S."
   },
   {
    "id": "11-B",
    "text": "Fase G1."
   },
   {
    "id": "11-C",
    "text": "Fase G2."
   },
   {
    "id": "11-D",
    "text": "Citocinese."
   }
  ],
  "correctId": "11-A",
  "explanation": "A letra S vem de síntese. É nessa fase que o DNA é replicado."
 },
 {
  "id": "q12",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Qual é a principal função da fase G2?",
  "options": [
   {
    "id": "12-A",
    "text": "Separar os cromossomos homólogos."
   },
   {
    "id": "12-B",
    "text": "Realizar a fecundação."
   },
   {
    "id": "12-C",
    "text": "Dividir o citoplasma."
   },
   {
    "id": "12-D",
    "text": "Continuar o crescimento e preparar a célula para a divisão."
   }
  ],
  "correctId": "12-D",
  "explanation": "Na G2, a célula continua se preparando para a divisão e verifica se está pronta para avançar."
 },
 {
  "id": "q13",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Depois da duplicação do DNA, cada cromossomo passa a apresentar:",
  "options": [
   {
    "id": "13-A",
    "text": "Dois núcleos independentes."
   },
   {
    "id": "13-B",
    "text": "Duas membranas nucleares."
   },
   {
    "id": "13-C",
    "text": "Duas cromátides-irmãs unidas pelo centrômero."
   },
   {
    "id": "13-D",
    "text": "Duas células completas."
   }
  ],
  "correctId": "13-C",
  "explanation": "Após a replicação, o cromossomo apresenta duas cromátides-irmãs, que contêm cópias do DNA."
 },
 {
  "id": "q14",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Qual etapa geralmente ocupa a maior parte do ciclo celular?",
  "options": [
   {
    "id": "14-A",
    "text": "Anáfase."
   },
   {
    "id": "14-B",
    "text": "Interfase."
   },
   {
    "id": "14-C",
    "text": "Telófase."
   },
   {
    "id": "14-D",
    "text": "Citocinese."
   }
  ],
  "correctId": "14-B",
  "explanation": "A interfase costuma ser a etapa mais longa, pois nela a célula realiza suas atividades e se prepara para dividir."
 },
 {
  "id": "q15",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Para que servem os pontos de verificação do ciclo celular?",
  "options": [
   {
    "id": "15-A",
    "text": "Verificar condições celulares e possíveis problemas no DNA antes de avançar para outras etapas."
   },
   {
    "id": "15-B",
    "text": "Produzir oxigênio."
   },
   {
    "id": "15-C",
    "text": "Transformar proteínas em glicose."
   },
   {
    "id": "15-D",
    "text": "Destruir o núcleo celular."
   }
  ],
  "correctId": "15-A",
  "explanation": "Os pontos de verificação ajudam a impedir que a célula avance na divisão quando existem problemas importantes."
 },
 {
  "id": "q16",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Qual é uma das principais funções da mitose em organismos multicelulares?",
  "options": [
   {
    "id": "16-A",
    "text": "Produzir exclusivamente células reprodutivas."
   },
   {
    "id": "16-B",
    "text": "Reduzir pela metade o número de cromossomos."
   },
   {
    "id": "16-C",
    "text": "Realizar a fecundação."
   },
   {
    "id": "16-D",
    "text": "Permitir crescimento, renovação e reparação de tecidos."
   }
  ],
  "correctId": "16-D",
  "explanation": "A mitose permite que o organismo produza novas células para crescer e substituir células antigas ou danificadas."
 },
 {
  "id": "q17",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Em condições normais, qual é o resultado de uma divisão mitótica?",
  "options": [
   {
    "id": "17-A",
    "text": "Duas células-filhas com o mesmo número de cromossomos da célula original."
   },
   {
    "id": "17-B",
    "text": "Quatro células com metade dos cromossomos."
   },
   {
    "id": "17-C",
    "text": "Uma única célula sem DNA."
   },
   {
    "id": "17-D",
    "text": "Duas células com metade dos cromossomos."
   }
  ],
  "correctId": "17-A",
  "explanation": "A mitose conserva o número de cromossomos, formando geralmente duas células-filhas geneticamente muito semelhantes."
 },
 {
  "id": "q18",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que caracteriza principalmente a prófase da mitose?",
  "options": [
   {
    "id": "18-A",
    "text": "Separação das cromátides-irmãs."
   },
   {
    "id": "18-B",
    "text": "Divisão do citoplasma."
   },
   {
    "id": "18-C",
    "text": "Compactação da cromatina em cromossomos e início da organização do fuso."
   },
   {
    "id": "18-D",
    "text": "Reaparecimento dos núcleos-filhos."
   }
  ],
  "correctId": "18-C",
  "explanation": "Na prófase, os cromossomos ficam mais compactos e o fuso celular começa a se organizar."
 },
 {
  "id": "q19",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Em qual fase da mitose os cromossomos ficam alinhados na região central da célula?",
  "options": [
   {
    "id": "19-A",
    "text": "Telófase."
   },
   {
    "id": "19-B",
    "text": "Metáfase."
   },
   {
    "id": "19-C",
    "text": "Anáfase."
   },
   {
    "id": "19-D",
    "text": "G1."
   }
  ],
  "correctId": "19-B",
  "explanation": "Na metáfase, os cromossomos se alinham na região equatorial da célula, preparando-se para a separação."
 },
 {
  "id": "q20",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que acontece principalmente durante a anáfase da mitose?",
  "options": [
   {
    "id": "20-A",
    "text": "O DNA é duplicado."
   },
   {
    "id": "20-B",
    "text": "A carioteca se forma novamente."
   },
   {
    "id": "20-C",
    "text": "O citoplasma é dividido."
   },
   {
    "id": "20-D",
    "text": "As cromátides-irmãs se separam e migram para polos opostos."
   }
  ],
  "correctId": "20-D",
  "explanation": "Na anáfase, as cromátides-irmãs são separadas e conduzidas para lados opostos da célula."
 },
 {
  "id": "q21",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Qual acontecimento caracteriza a telófase?",
  "options": [
   {
    "id": "21-A",
    "text": "Reorganização dos núcleos ao redor dos conjuntos de cromossomos."
   },
   {
    "id": "21-B",
    "text": "Duplicação do DNA."
   },
   {
    "id": "21-C",
    "text": "União dos gametas."
   },
   {
    "id": "21-D",
    "text": "Pareamento dos cromossomos homólogos."
   }
  ],
  "correctId": "21-A",
  "explanation": "Na telófase, os núcleos-filhos começam a se reorganizar e os cromossomos tendem a descompactar."
 },
 {
  "id": "q22",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que é citocinese?",
  "options": [
   {
    "id": "22-A",
    "text": "Duplicação do material genético."
   },
   {
    "id": "22-B",
    "text": "Compactação da cromatina."
   },
   {
    "id": "22-C",
    "text": "Divisão do citoplasma, formando células separadas."
   },
   {
    "id": "22-D",
    "text": "Produção de ribossomos."
   }
  ],
  "correctId": "22-C",
  "explanation": "A citocinese é a divisão do citoplasma, geralmente concluindo a separação das células-filhas."
 },
 {
  "id": "q23",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Qual é o resultado típico da meiose a partir de uma célula diploide?",
  "options": [
   {
    "id": "23-A",
    "text": "Duas células diploides."
   },
   {
    "id": "23-B",
    "text": "Quatro células haploides."
   },
   {
    "id": "23-C",
    "text": "Uma célula sem cromossomos."
   },
   {
    "id": "23-D",
    "text": "Duas células sem material genético."
   }
  ],
  "correctId": "23-B",
  "explanation": "A meiose envolve duas divisões celulares e normalmente produz quatro células com metade do número de cromossomos da célula inicial."
 },
 {
  "id": "q24",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Em qual etapa da meiose pode ocorrer o crossing-over, que promove troca de segmentos entre cromossomos homólogos?",
  "options": [
   {
    "id": "24-A",
    "text": "Metáfase II."
   },
   {
    "id": "24-B",
    "text": "Anáfase II."
   },
   {
    "id": "24-C",
    "text": "Telófase II."
   },
   {
    "id": "24-D",
    "text": "Prófase I."
   }
  ],
  "correctId": "24-D",
  "explanation": "Na prófase I, cromossomos homólogos podem trocar segmentos de DNA, aumentando a variabilidade genética."
 },
 {
  "id": "q25",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Qual é a principal diferença entre a quantidade de cromossomos de uma célula diploide e de uma célula haploide?",
  "options": [
   {
    "id": "25-A",
    "text": "A célula haploide possui metade do número de cromossomos."
   },
   {
    "id": "25-B",
    "text": "A célula haploide possui o dobro."
   },
   {
    "id": "25-C",
    "text": "Ambas sempre possuem a mesma quantidade."
   },
   {
    "id": "25-D",
    "text": "A célula haploide não possui cromossomos."
   }
  ],
  "correctId": "25-A",
  "explanation": "Células diploides possuem dois conjuntos de cromossomos (2n), enquanto células haploides possuem apenas um (n)."
 },
 {
  "id": "q26",
  "category": "Metabolismo energético",
  "subcategory": "Respiração celular",
  "question": "Qual é o principal objetivo da respiração celular?",
  "options": [
   {
    "id": "26-A",
    "text": "Armazenar DNA."
   },
   {
    "id": "26-B",
    "text": "Produzir cromossomos."
   },
   {
    "id": "26-C",
    "text": "Liberar energia de moléculas orgânicas para produzir ATP."
   },
   {
    "id": "26-D",
    "text": "Fabricar luz solar."
   }
  ],
  "correctId": "26-C",
  "explanation": "A respiração celular libera energia de moléculas como a glicose, permitindo a produção de ATP, que fornece energia para a célula."
 },
 {
  "id": "q27",
  "category": "Metabolismo energético",
  "subcategory": "Respiração celular",
  "question": "Na respiração aeróbica, qual é a função do oxigênio na cadeia transportadora de elétrons?",
  "options": [
   {
    "id": "27-A",
    "text": "Ser transformado diretamente em glicose."
   },
   {
    "id": "27-B",
    "text": "Atuar como aceptor final de elétrons."
   },
   {
    "id": "27-C",
    "text": "Produzir DNA."
   },
   {
    "id": "27-D",
    "text": "Transformar proteínas em cromossomos."
   }
  ],
  "correctId": "27-B",
  "explanation": "O oxigênio recebe elétrons no final da cadeia transportadora, permitindo que esse processo da respiração aeróbica continue."
 },
 {
  "id": "q28",
  "category": "Metabolismo energético",
  "subcategory": "Respiração celular",
  "question": "Em células eucarióticas, onde ocorre a maior parte das etapas da respiração aeróbica?",
  "options": [
   {
    "id": "28-A",
    "text": "No nucléolo."
   },
   {
    "id": "28-B",
    "text": "Na membrana plasmática."
   },
   {
    "id": "28-C",
    "text": "Nos ribossomos."
   },
   {
    "id": "28-D",
    "text": "Nas mitocôndrias."
   }
  ],
  "correctId": "28-D",
  "explanation": "A maior parte das etapas da respiração aeróbica ocorre nas mitocôndrias. A glicólise, porém, acontece no citoplasma."
 },
 {
  "id": "q29",
  "category": "Metabolismo energético",
  "subcategory": "Respiração celular",
  "question": "Quais são produtos da respiração aeróbica da glicose?",
  "options": [
   {
    "id": "29-A",
    "text": "Gás carbônico, água e ATP."
   },
   {
    "id": "29-B",
    "text": "Apenas oxigênio e glicose."
   },
   {
    "id": "29-C",
    "text": "Nitrogênio e proteínas."
   },
   {
    "id": "29-D",
    "text": "DNA e RNA."
   }
  ],
  "correctId": "29-A",
  "explanation": "Na respiração aeróbica, a glicose é degradada, formando gás carbônico e água, com liberação de energia armazenada em ATP."
 },
 {
  "id": "q30",
  "category": "Metabolismo energético",
  "subcategory": "Fermentação",
  "question": "Qual afirmação sobre a fermentação está correta?",
  "options": [
   {
    "id": "30-A",
    "text": "Sempre precisa de luz solar."
   },
   {
    "id": "30-B",
    "text": "Acontece exclusivamente dentro do núcleo."
   },
   {
    "id": "30-C",
    "text": "Pode ocorrer sem a utilização de oxigênio."
   },
   {
    "id": "30-D",
    "text": "Só acontece em células vegetais."
   }
  ],
  "correctId": "30-C",
  "explanation": "A fermentação não utiliza oxigênio como aceptor final de elétrons e permite obter ATP mesmo quando não há respiração aeróbica."
 },
 {
  "id": "q31",
  "category": "Metabolismo energético",
  "subcategory": "Fermentação",
  "question": "O que caracteriza a fermentação lática?",
  "options": [
   {
    "id": "31-A",
    "text": "Formação de lactato e regeneração de NAD+, permitindo a continuidade da glicólise."
   },
   {
    "id": "31-B",
    "text": "Produção de etanol como principal produto."
   },
   {
    "id": "31-C",
    "text": "Liberação de oxigênio."
   },
   {
    "id": "31-D",
    "text": "Produção de glicose dentro do cloroplasto."
   }
  ],
  "correctId": "31-A",
  "explanation": "Na fermentação lática, ocorre formação de lactato e regeneração de NAD+, que permite a continuidade da glicólise."
 },
 {
  "id": "q32",
  "category": "Metabolismo energético",
  "subcategory": "Fermentação",
  "question": "Qual é um dos produtos característicos da fermentação alcoólica realizada por leveduras?",
  "options": [
   {
    "id": "32-A",
    "text": "Oxigênio."
   },
   {
    "id": "32-B",
    "text": "Clorofila."
   },
   {
    "id": "32-C",
    "text": "Gás nitrogênio."
   },
   {
    "id": "32-D",
    "text": "Etanol e gás carbônico."
   }
  ],
  "correctId": "32-D",
  "explanation": "Leveduras podem realizar fermentação alcoólica, formando etanol e gás carbônico."
 },
 {
  "id": "q33",
  "category": "Metabolismo energético",
  "subcategory": "Fotossíntese",
  "question": "Em qual organela acontece a fotossíntese nas células vegetais?",
  "options": [
   {
    "id": "33-A",
    "text": "Lisossomo."
   },
   {
    "id": "33-B",
    "text": "Cloroplasto."
   },
   {
    "id": "33-C",
    "text": "Mitocôndria."
   },
   {
    "id": "33-D",
    "text": "Ribossomo."
   }
  ],
  "correctId": "33-B",
  "explanation": "A fotossíntese ocorre nos cloroplastos, que contêm pigmentos como a clorofila."
 },
 {
  "id": "q34",
  "category": "Metabolismo energético",
  "subcategory": "Fotossíntese",
  "question": "Quais são os principais elementos utilizados na fotossíntese?",
  "options": [
   {
    "id": "34-A",
    "text": "Apenas oxigênio e glicose."
   },
   {
    "id": "34-B",
    "text": "Nitrogênio e ATP exclusivamente."
   },
   {
    "id": "34-C",
    "text": "Gás carbônico, água e energia luminosa."
   },
   {
    "id": "34-D",
    "text": "Proteínas e sais minerais exclusivamente."
   }
  ],
  "correctId": "34-C",
  "explanation": "A fotossíntese utiliza energia da luz para transformar água e gás carbônico em matéria orgânica."
 },
 {
  "id": "q35",
  "category": "Metabolismo energético",
  "subcategory": "Fotossíntese",
  "question": "Quais são produtos gerais da fotossíntese?",
  "options": [
   {
    "id": "35-A",
    "text": "Matéria orgânica, como glicose, e oxigênio."
   },
   {
    "id": "35-B",
    "text": "Apenas gás carbônico."
   },
   {
    "id": "35-C",
    "text": "Somente nitrogênio."
   },
   {
    "id": "35-D",
    "text": "Apenas sais minerais."
   }
  ],
  "correctId": "35-A",
  "explanation": "A fotossíntese produz moléculas orgânicas que armazenam energia química e libera oxigênio."
 },
 {
  "id": "q36",
  "category": "Metabolismo energético",
  "subcategory": "Fotossíntese",
  "question": "De qual substância vem o oxigênio liberado durante a fotossíntese?",
  "options": [
   {
    "id": "36-A",
    "text": "Do gás carbônico."
   },
   {
    "id": "36-B",
    "text": "Da glicose."
   },
   {
    "id": "36-C",
    "text": "Da clorofila."
   },
   {
    "id": "36-D",
    "text": "Da água."
   }
  ],
  "correctId": "36-D",
  "explanation": "O oxigênio liberado na fotossíntese vem da quebra de moléculas de água durante as reações dependentes de luz."
 },
 {
  "id": "q37",
  "category": "Metabolismo energético",
  "subcategory": "Quimiossíntese",
  "question": "De onde vem a energia utilizada na quimiossíntese?",
  "options": [
   {
    "id": "37-A",
    "text": "Exclusivamente da luz solar."
   },
   {
    "id": "37-B",
    "text": "Do movimento dos animais."
   },
   {
    "id": "37-C",
    "text": "Da energia química liberada por reações envolvendo substâncias inorgânicas."
   },
   {
    "id": "37-D",
    "text": "Da energia elétrica das tempestades."
   }
  ],
  "correctId": "37-C",
  "explanation": "Na quimiossíntese, certos organismos utilizam energia de reações químicas com substâncias inorgânicas para produzir matéria orgânica."
 },
 {
  "id": "q38",
  "category": "Metabolismo energético",
  "subcategory": "Quimiossíntese",
  "question": "Quais organismos podem realizar quimiossíntese?",
  "options": [
   {
    "id": "38-A",
    "text": "Todos os animais."
   },
   {
    "id": "38-B",
    "text": "Certas bactérias e arqueias."
   },
   {
    "id": "38-C",
    "text": "Todos os fungos."
   },
   {
    "id": "38-D",
    "text": "Exclusivamente as plantas."
   }
  ],
  "correctId": "38-B",
  "explanation": "Algumas bactérias e arqueias conseguem obter energia de reações químicas, sem depender da luz solar."
 },
 {
  "id": "q39",
  "category": "Metabolismo energético",
  "subcategory": "Quimiossíntese",
  "question": "Qual afirmação explica melhor a importância da quimiossíntese?",
  "options": [
   {
    "id": "39-A",
    "text": "Permite produzir matéria orgânica a partir de carbono inorgânico usando energia química, mesmo sem luz solar."
   },
   {
    "id": "39-B",
    "text": "Não necessita de energia."
   },
   {
    "id": "39-C",
    "text": "Transforma ATP em luz."
   },
   {
    "id": "39-D",
    "text": "Acontece em todos os animais."
   }
  ],
  "correctId": "39-A",
  "explanation": "A quimiossíntese permite que certos organismos sejam produtores em ambientes onde a luz solar não está disponível."
 },
 {
  "id": "q40",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "O que é fecundação?",
  "options": [
   {
    "id": "40-A",
    "text": "A divisão do citoplasma."
   },
   {
    "id": "40-B",
    "text": "A implantação do embrião."
   },
   {
    "id": "40-C",
    "text": "A produção de hormônios."
   },
   {
    "id": "40-D",
    "text": "A união dos gametas masculino e feminino."
   }
  ],
  "correctId": "40-D",
  "explanation": "A fecundação é a união dos gametas, formando a primeira célula do novo organismo."
 },
 {
  "id": "q41",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "Como é chamada a primeira célula formada após a fecundação?",
  "options": [
   {
    "id": "41-A",
    "text": "Morula."
   },
   {
    "id": "41-B",
    "text": "Zigoto."
   },
   {
    "id": "41-C",
    "text": "Blastocisto."
   },
   {
    "id": "41-D",
    "text": "Placenta."
   }
  ],
  "correctId": "41-B",
  "explanation": "O zigoto é a célula formada pela união dos gametas e dá início ao desenvolvimento embrionário."
 },
 {
  "id": "q42",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "O que acontece durante a segmentação embrionária?",
  "options": [
   {
    "id": "42-A",
    "text": "O zigoto passa por sucessivas divisões mitóticas, formando células chamadas blastômeros."
   },
   {
    "id": "42-B",
    "text": "O embrião realiza fotossíntese."
   },
   {
    "id": "42-C",
    "text": "O blastocisto se implanta no útero."
   },
   {
    "id": "42-D",
    "text": "São produzidos gametas adultos."
   }
  ],
  "correctId": "42-A",
  "explanation": "Na segmentação, o zigoto se divide repetidamente por mitose, formando várias células embrionárias."
 },
 {
  "id": "q43",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "O que é implantação (nidação)?",
  "options": [
   {
    "id": "43-A",
    "text": "A união dos gametas."
   },
   {
    "id": "43-B",
    "text": "A liberação do óvulo pelo ovário."
   },
   {
    "id": "43-C",
    "text": "A fixação do blastocisto no endométrio do útero."
   },
   {
    "id": "43-D",
    "text": "A produção de espermatozoides."
   }
  ],
  "correctId": "43-C",
  "explanation": "A implantação ocorre quando o blastocisto se fixa no endométrio, que reveste internamente o útero."
 },
 {
  "id": "q44",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Métodos contraceptivos",
  "question": "Qual método contraceptivo também ajuda a reduzir o risco de transmissão de muitas ISTs?",
  "options": [
   {
    "id": "44-A",
    "text": "Pílula hormonal."
   },
   {
    "id": "44-B",
    "text": "Preservativo (camisinha)."
   },
   {
    "id": "44-C",
    "text": "DIU de cobre."
   },
   {
    "id": "44-D",
    "text": "Antibiótico."
   }
  ],
  "correctId": "44-B",
  "explanation": "O preservativo é um método de barreira que reduz o risco de gravidez e de transmissão de muitas ISTs quando utilizado corretamente."
 },
 {
  "id": "q45",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Métodos contraceptivos",
  "question": "Qual afirmação sobre a pílula anticoncepcional hormonal está correta?",
  "options": [
   {
    "id": "45-A",
    "text": "Pode impedir a ovulação, mas não protege contra ISTs."
   },
   {
    "id": "45-B",
    "text": "É uma vacina contra vírus."
   },
   {
    "id": "45-C",
    "text": "Funciona apenas como método de barreira."
   },
   {
    "id": "45-D",
    "text": "Elimina todas as infecções bacterianas."
   }
  ],
  "correctId": "45-A",
  "explanation": "Muitos anticoncepcionais hormonais agem inibindo a ovulação. Eles não oferecem proteção contra ISTs."
 },
 {
  "id": "q46",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Métodos contraceptivos",
  "question": "Qual é uma característica do DIU de cobre?",
  "options": [
   {
    "id": "46-A",
    "text": "É um método que libera espermatozoides."
   },
   {
    "id": "46-B",
    "text": "É uma pílula hormonal."
   },
   {
    "id": "46-C",
    "text": "É um dispositivo sem hormônios que dificulta a ação dos espermatozoides."
   },
   {
    "id": "46-D",
    "text": "É uma vacina."
   }
  ],
  "correctId": "46-C",
  "explanation": "O DIU de cobre não contém hormônios. O cobre interfere na função dos espermatozoides e dificulta a fecundação."
 },
 {
  "id": "q47",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Métodos contraceptivos",
  "question": "Qual afirmação sobre a contracepção de emergência está correta?",
  "options": [
   {
    "id": "47-A",
    "text": "Protege contra todas as ISTs."
   },
   {
    "id": "47-B",
    "text": "É um método de proteção permanente."
   },
   {
    "id": "47-C",
    "text": "Interrompe uma gravidez já estabelecida."
   },
   {
    "id": "47-D",
    "text": "Pode reduzir o risco de gravidez principalmente atrasando ou impedindo a ovulação, mas não protege contra ISTs."
   }
  ],
  "correctId": "47-D",
  "explanation": "A contracepção de emergência pode reduzir o risco de gravidez após uma relação desprotegida. Não é método de prevenção de ISTs nem interrompe uma gravidez já estabelecida."
 },
 {
  "id": "q48",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "ISTs",
  "question": "Qual destas ISTs é causada por uma bactéria chamada Treponema pallidum?",
  "options": [
   {
    "id": "48-A",
    "text": "Sífilis."
   },
   {
    "id": "48-B",
    "text": "HPV."
   },
   {
    "id": "48-C",
    "text": "HIV/AIDS."
   },
   {
    "id": "48-D",
    "text": "Herpes."
   }
  ],
  "correctId": "48-A",
  "explanation": "A sífilis é uma infecção bacteriana causada pela bactéria Treponema pallidum."
 },
 {
  "id": "q49",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "ISTs",
  "question": "Qual é uma característica do HIV?",
  "options": [
   {
    "id": "49-A",
    "text": "Ataca diretamente os ossos."
   },
   {
    "id": "49-B",
    "text": "Altera o tipo sanguíneo."
   },
   {
    "id": "49-C",
    "text": "Afeta o sistema imunológico, especialmente os linfócitos T CD4."
   },
   {
    "id": "49-D",
    "text": "É uma bactéria que provoca problemas digestivos."
   }
  ],
  "correctId": "49-C",
  "explanation": "O HIV ataca células importantes da defesa do organismo, especialmente os linfócitos T CD4."
 },
 {
  "id": "q50",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "ISTs",
  "question": "Qual afirmação sobre as ISTs é verdadeira?",
  "options": [
   {
    "id": "50-A",
    "text": "Todas causam sintomas imediatamente."
   },
   {
    "id": "50-B",
    "text": "Todas são causadas por bactérias."
   },
   {
    "id": "50-C",
    "text": "Só podem afetar adultos."
   },
   {
    "id": "50-D",
    "text": "Algumas podem não apresentar sintomas visíveis."
   }
  ],
  "correctId": "50-D",
  "explanation": "Muitas ISTs podem ser assintomáticas. Por isso, prevenção, testagem e acompanhamento de saúde são importantes."
 },
 {
  "id": "q51",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "ISTs",
  "question": "Qual afirmação sobre a vacina contra o HPV está correta?",
  "options": [
   {
    "id": "51-A",
    "text": "Protege contra todas as ISTs existentes."
   },
   {
    "id": "51-B",
    "text": "Reduz o risco de infecção por tipos de HPV associados a alguns cânceres e verrugas, mas não protege contra todas as ISTs."
   },
   {
    "id": "51-C",
    "text": "É um tratamento para HIV."
   },
   {
    "id": "51-D",
    "text": "Previne todas as doenças bacterianas."
   }
  ],
  "correctId": "51-B",
  "explanation": "A vacinação contra HPV ajuda a prevenir infecções por tipos importantes do vírus, mas não substitui outros cuidados de prevenção."
 },
 {
  "id": "q52",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "O que é estudado pela Histologia?",
  "options": [
   {
    "id": "52-A",
    "text": "Planetas."
   },
   {
    "id": "52-B",
    "text": "Apenas genes."
   },
   {
    "id": "52-C",
    "text": "Tecidos dos seres vivos."
   },
   {
    "id": "52-D",
    "text": "Átomos."
   }
  ],
  "correctId": "52-C",
  "explanation": "A Histologia é a área da Biologia que estuda os tecidos, sua organização e suas funções."
 },
 {
  "id": "q53",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "Qual é uma das funções do tecido epitelial?",
  "options": [
   {
    "id": "53-A",
    "text": "Revestir superfícies, revestir cavidades e formar glândulas."
   },
   {
    "id": "53-B",
    "text": "Armazenar exclusivamente DNA."
   },
   {
    "id": "53-C",
    "text": "Produzir tecido ósseo por contração."
   },
   {
    "id": "53-D",
    "text": "Realizar apenas impulsos nervosos."
   }
  ],
  "correctId": "53-A",
  "explanation": "O tecido epitelial reveste o corpo e órgãos, além de formar glândulas que produzem substâncias."
 },
 {
  "id": "q54",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "Qual característica é típica do tecido epitelial?",
  "options": [
   {
    "id": "54-A",
    "text": "Células muito afastadas e matriz extracelular abundante."
   },
   {
    "id": "54-B",
    "text": "Apenas células em meio líquido."
   },
   {
    "id": "54-C",
    "text": "É formado exclusivamente por minerais."
   },
   {
    "id": "54-D",
    "text": "Células muito próximas umas das outras, com pouca matriz extracelular."
   }
  ],
  "correctId": "54-D",
  "explanation": "As células epiteliais ficam bem unidas, formando revestimentos e estruturas de proteção ou secreção."
 },
 {
  "id": "q55",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "Qual é uma das principais funções do tecido conjuntivo?",
  "options": [
   {
    "id": "55-A",
    "text": "Transmitir impulsos nervosos exclusivamente."
   },
   {
    "id": "55-B",
    "text": "Sustentar, conectar e preencher estruturas do organismo."
   },
   {
    "id": "55-C",
    "text": "Realizar contrações para gerar movimento."
   },
   {
    "id": "55-D",
    "text": "Revestir exclusivamente o intestino."
   }
  ],
  "correctId": "55-B",
  "explanation": "O tecido conjuntivo ajuda a sustentar e conectar outras estruturas, geralmente apresentando bastante matriz extracelular."
 },
 {
  "id": "q56",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "O que caracteriza o tecido muscular?",
  "options": [
   {
    "id": "56-A",
    "text": "Armazenamento de informações genéticas."
   },
   {
    "id": "56-B",
    "text": "Transporte exclusivo de oxigênio."
   },
   {
    "id": "56-C",
    "text": "Capacidade de contração, permitindo movimentos."
   },
   {
    "id": "56-D",
    "text": "Produção exclusiva de anticorpos."
   }
  ],
  "correctId": "56-C",
  "explanation": "As células musculares conseguem se contrair, produzindo movimentos do corpo e de órgãos internos."
 },
 {
  "id": "q57",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "Qual é a principal função do tecido nervoso?",
  "options": [
   {
    "id": "57-A",
    "text": "Receber, processar e transmitir informações por sinais nervosos."
   },
   {
    "id": "57-B",
    "text": "Armazenar gordura exclusivamente."
   },
   {
    "id": "57-C",
    "text": "Revestir a superfície da pele."
   },
   {
    "id": "57-D",
    "text": "Formar a matriz dos ossos."
   }
  ],
  "correctId": "57-A",
  "explanation": "O tecido nervoso participa da comunicação e coordenação das atividades do organismo."
 },
 {
  "id": "q58",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "Por que o sangue é classificado como tecido conjuntivo?",
  "options": [
   {
    "id": "58-A",
    "text": "Porque é formado por células musculares."
   },
   {
    "id": "58-B",
    "text": "Porque reveste a superfície do corpo."
   },
   {
    "id": "58-C",
    "text": "Porque transmite apenas impulsos elétricos."
   },
   {
    "id": "58-D",
    "text": "Porque possui células suspensas em uma matriz extracelular líquida chamada plasma."
   }
  ],
  "correctId": "58-D",
  "explanation": "O sangue é um tecido conjuntivo especializado, com células e componentes celulares suspensos no plasma."
 },
 {
  "id": "q59",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "O que caracteriza a cartilagem?",
  "options": [
   {
    "id": "59-A",
    "text": "É um tecido muscular que se contrai."
   },
   {
    "id": "59-B",
    "text": "É um tecido conjuntivo com matriz flexível, que oferece suporte e amortecimento."
   },
   {
    "id": "59-C",
    "text": "É um tecido epitelial que reveste cavidades."
   },
   {
    "id": "59-D",
    "text": "É um tecido nervoso que transmite impulsos."
   }
  ],
  "correctId": "59-B",
  "explanation": "A cartilagem é um tecido conjuntivo resistente e flexível, importante para sustentação e amortecimento."
 },
 {
  "id": "q60",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "Qual afirmação sobre o tecido muscular cardíaco está correta?",
  "options": [
   {
    "id": "60-A",
    "text": "É voluntário e não estriado."
   },
   {
    "id": "60-B",
    "text": "É voluntário e estriado."
   },
   {
    "id": "60-C",
    "text": "É estriado e involuntário, com contração rítmica (sístole e diástole)."
   },
   {
    "id": "60-D",
    "text": "Todos os músculos são voluntários."
   }
  ],
  "correctId": "60-C",
  "explanation": "O músculo cardíaco é estriado (com estrias), mas funciona involuntariamente, com contrações rítmicas vigorosas. Células uni ou binucleadas, núcleo central."
 },
 {
  "id": "q61",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Quais são os quatro componentes básicos do núcleo de uma célula eucariótica?",
  "options": [
   {
    "id": "61-A",
    "text": "Carioteca, cromatina, nucléolo e nucleoplasma."
   },
   {
    "id": "61-B",
    "text": "Carioteca, RNA, DNA e nucleossomo."
   },
   {
    "id": "61-C",
    "text": "Nucleossomo, histonas, ribossomos e centríolos."
   },
   {
    "id": "61-D",
    "text": "Membrana plasmática, citoplasma, DNA e ribossomos."
   }
  ],
  "correctId": "61-A",
  "explanation": "Os quatro componentes básicos são carioteca, cromatina, nucléolo e nucleoplasma."
 },
 {
  "id": "q62",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Qual função pode ser atribuída diretamente ao núcleo da célula?",
  "options": [
   {
    "id": "62-A",
    "text": "Realizar a fotossíntese."
   },
   {
    "id": "62-B",
    "text": "Realizar a digestão intracelular."
   },
   {
    "id": "62-C",
    "text": "Direcionar a síntese de proteínas por meio da produção de RNA mensageiro."
   },
   {
    "id": "62-D",
    "text": "Realizar a respiração celular."
   }
  ],
  "correctId": "62-C",
  "explanation": "O núcleo direciona a síntese de proteínas produzindo RNA mensageiro a partir das informações do DNA."
 },
 {
  "id": "q63",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "O que são os nucleossomos, as unidades que formam a cromatina?",
  "options": [
   {
    "id": "63-A",
    "text": "Discos de proteínas chamadas histonas com o DNA enrolado ao redor delas."
   },
   {
    "id": "63-B",
    "text": "Pequenas organelas responsáveis pela produção de ATP."
   },
   {
    "id": "63-C",
    "text": "Poros que selecionam o que entra e sai do núcleo."
   },
   {
    "id": "63-D",
    "text": "Filamentos de RNA produzidos no nucléolo."
   }
  ],
  "correctId": "63-A",
  "explanation": "A cromatina é formada por DNA enrolado em proteínas chamadas histonas, formando os nucleossomos."
 },
 {
  "id": "q64",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Qual é a diferença entre eucromatina e heterocromatina?",
  "options": [
   {
    "id": "64-A",
    "text": "A eucromatina é geralmente mais acessível e transcrita (nucleossomos mais separados) e a heterocromatina é geralmente mais condensada e menos transcrita."
   },
   {
    "id": "64-B",
    "text": "A eucromatina fica no citoplasma e a heterocromatina fica no núcleo."
   },
   {
    "id": "64-C",
    "text": "São dois tipos de ribossomos encontrados na célula."
   },
   {
    "id": "64-D",
    "text": "A eucromatina produz ATP e a heterocromatina produz glicose."
   }
  ],
  "correctId": "64-A",
  "explanation": "Na eucromatina os nucleossomos ficam mais separados e o DNA tende a ser lido; na heterocromatina ficam mais condensados e tendem a não ser transcritos. É um gradiente: a heterocromatina facultativa pode ser ativada."
 },
 {
  "id": "q65",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Quantos cromossomos possui uma célula somática humana típica e como eles se organizam?",
  "options": [
   {
    "id": "65-A",
    "text": "23 cromossomos, todos sexuais."
   },
   {
    "id": "65-B",
    "text": "46 cromossomos, sendo 45 autossomos e 1 sexual."
   },
   {
    "id": "65-C",
    "text": "46 cromossomos em 23 pares (22 pares de autossomos e 1 par sexual)."
   },
   {
    "id": "65-D",
    "text": "23 pares, sendo dois pares sexuais e o restante autossomos."
   }
  ],
  "correctId": "65-C",
  "explanation": "A célula somática humana tem 46 cromossomos: 22 pares de autossomos e 1 par sexual (23 pares no total)."
 },
 {
  "id": "q66",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "O que são cromossomos homólogos?",
  "options": [
   {
    "id": "66-A",
    "text": "Cromossomos idênticos localizados em células diferentes."
   },
   {
    "id": "66-B",
    "text": "Pares com mesmo tamanho, mesma forma e genes equivalentes, um de origem paterna e um materna."
   },
   {
    "id": "66-C",
    "text": "Cromossomos sem genes, formados apenas por histonas."
   },
   {
    "id": "66-D",
    "text": "Cromossomos encontrados apenas nos gametas."
   }
  ],
  "correctId": "66-B",
  "explanation": "Homólogos são pares correspondentes (mesmo tamanho, forma e genes), um herdado do pai e outro da mãe."
 },
 {
  "id": "q67",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "O que é um gene?",
  "options": [
   {
    "id": "67-A",
    "text": "Uma organela que produz proteínas."
   },
   {
    "id": "67-B",
    "text": "A unidade física e funcional básica da hereditariedade."
   },
   {
    "id": "67-C",
    "text": "Um tipo de membrana nuclear."
   },
   {
    "id": "67-D",
    "text": "Uma proteína que forma os nucleossomos."
   }
  ],
  "correctId": "67-B",
  "explanation": "Gene é a unidade física e funcional básica da hereditariedade, um trecho de DNA com uma função."
 },
 {
  "id": "q68",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "Qual é a diferença entre éxons e íntrons?",
  "options": [
   {
    "id": "68-A",
    "text": "Éxons são regiões codificantes e íntrons são regiões não codificantes do gene."
   },
   {
    "id": "68-B",
    "text": "Éxons ficam no núcleo e íntrons ficam na mitocôndria."
   },
   {
    "id": "68-C",
    "text": "São dois tipos de histonas que formam a cromatina."
   },
   {
    "id": "68-D",
    "text": "Íntrons codificam proteínas e éxons não codificam nada."
   }
  ],
  "correctId": "68-A",
  "explanation": "Os éxons são as regiões codificantes do gene; os íntrons são regiões não codificantes."
 },
 {
  "id": "q69",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "O que diferencia uma célula somática de uma célula germinativa (gameta)?",
  "options": [
   {
    "id": "69-A",
    "text": "A somática tem metade dos cromossomos e o gameta tem o dobro."
   },
   {
    "id": "69-B",
    "text": "A somática divide-se por meiose e o gameta por mitose."
   },
   {
    "id": "69-C",
    "text": "A somática forma gametas; a germinativa mantém o organismo."
   },
   {
    "id": "69-D",
    "text": "A somática tem o número completo (2n) e garante o funcionamento do organismo; o gameta tem metade (n)."
   }
  ],
  "correctId": "69-D",
  "explanation": "Células somáticas são diploides (2n) e mantêm o organismo; gametas são haploides (n), com metade dos cromossomos."
 },
 {
  "id": "q70",
  "category": "Núcleo",
  "subcategory": "Organização celular",
  "question": "O que é o cariótipo de uma espécie?",
  "options": [
   {
    "id": "70-A",
    "text": "A quantidade total de DNA em metros dentro de uma célula."
   },
   {
    "id": "70-B",
    "text": "O conjunto de cromossomos de uma célula, com número, forma e tamanho característicos da espécie."
   },
   {
    "id": "70-C",
    "text": "O líquido gelatinoso que preenche o núcleo."
   },
   {
    "id": "70-D",
    "text": "A velocidade com que a célula se divide."
   }
  ],
  "correctId": "70-B",
  "explanation": "O cariótipo é o conjunto de cromossomos (número, forma e posição do centrômero) característico de cada espécie."
 },
 {
  "id": "q71",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "O que acontece com a quantidade de DNA de uma célula entre o início de G1 e o fim de G2?",
  "options": [
   {
    "id": "71-A",
    "text": "Ela é cortada pela metade em G1 e restaurada em G2."
   },
   {
    "id": "71-B",
    "text": "Ela permanece a mesma durante toda a interfase."
   },
   {
    "id": "71-C",
    "text": "Em G1 a célula tem metade do DNA; após a fase S (duplicação), em G2 ela tem o dobro."
   },
   {
    "id": "71-D",
    "text": "Ela dobra em G1 e volta ao normal em G2."
   }
  ],
  "correctId": "71-C",
  "explanation": "Em G1 a célula tem a quantidade normal de DNA; na fase S o DNA é duplicado, por isso em G2 há o dobro."
 },
 {
  "id": "q72",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Em células animais, além do DNA, o que também é duplicado durante a fase S da interfase?",
  "options": [
   {
    "id": "72-A",
    "text": "O nucléolo e a carioteca."
   },
   {
    "id": "72-B",
    "text": "Os centríolos."
   },
   {
    "id": "72-C",
    "text": "Os ribossomos e os lisossomos."
   },
   {
    "id": "72-D",
    "text": "A membrana plasmática."
   }
  ],
  "correctId": "72-B",
  "explanation": "Em células animais, na fase S são duplicados o DNA e o centrossomo (centríolos), preparando a célula para a divisão. Células vegetais superiores não têm centríolos."
 },
 {
  "id": "q73",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Qual das atividades abaixo ocorre principalmente durante a interfase?",
  "options": [
   {
    "id": "73-A",
    "text": "Produção de RNA, proteínas, organelas e ATP, com aumento do volume celular."
   },
   {
    "id": "73-B",
    "text": "Separação das cromátides-irmãs."
   },
   {
    "id": "73-C",
    "text": "Formação de quatro células haploides."
   },
   {
    "id": "73-D",
    "text": "União dos gametas na fecundação."
   }
  ],
  "correctId": "73-A",
  "explanation": "Na interfase a célula produz RNA, proteínas, organelas e ATP, além de aumentar de volume."
 },
 {
  "id": "q74",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "O que acontece se, no ponto de checagem de G2, a duplicação do DNA estiver incorreta e o dano não puder ser reparado?",
  "options": [
   {
    "id": "74-A",
    "text": "A célula se divide mesmo assim, sem problema."
   },
   {
    "id": "74-B",
    "text": "A célula volta para G1 e perde todo o DNA."
   },
   {
    "id": "74-C",
    "text": "Ocorre a apoptose (morte programada da célula), para o dano não passar às gerações seguintes."
   },
   {
    "id": "74-D",
    "text": "A célula vira um gameta haploide."
   }
  ],
  "correctId": "74-C",
  "explanation": "Se o dano ao DNA não pode ser reparado, a célula entra em apoptose, evitando transmitir erros às células-filhas."
 },
 {
  "id": "q75",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Qual é a consequência de um erro no controle da multiplicação celular?",
  "options": [
   {
    "id": "75-A",
    "text": "A formação de um tumor (multiplicação descontrolada de células)."
   },
   {
    "id": "75-B",
    "text": "A célula para de produzir ATP definitivamente."
   },
   {
    "id": "75-C",
    "text": "A célula perde o núcleo e vira um gameta."
   },
   {
    "id": "75-D",
    "text": "A célula realiza fotossíntese."
   }
  ],
  "correctId": "75-A",
  "explanation": "Quando o controle da multiplicação falha, as células se dividem sem parar, formando um tumor."
 },
 {
  "id": "q76",
  "category": "Interfase",
  "subcategory": "Ciclo celular",
  "question": "Qual etapa ocupa a maior parte do ciclo celular?",
  "options": [
   {
    "id": "76-A",
    "text": "A meiose."
   },
   {
    "id": "76-B",
    "text": "A interfase."
   },
   {
    "id": "76-C",
    "text": "A citocinese."
   },
   {
    "id": "76-D",
    "text": "A telófase."
   }
  ],
  "correctId": "76-B",
  "explanation": "A interfase é a fase mais longa do ciclo celular (os slides indicam cerca de 90% do ciclo), pois nela a célula realiza suas atividades e se prepara para dividir."
 },
 {
  "id": "q77",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Quais são, em ordem, as etapas da mitose?",
  "options": [
   {
    "id": "77-A",
    "text": "Anáfase, prófase, telófase e metáfase."
   },
   {
    "id": "77-B",
    "text": "Prófase, metáfase, anáfase e telófase."
   },
   {
    "id": "77-C",
    "text": "G1, S, G2 e citocinese."
   },
   {
    "id": "77-D",
    "text": "Metáfase I, anáfase I, metáfase II e anáfase II."
   }
  ],
  "correctId": "77-B",
  "explanation": "A mitose segue prófase → metáfase → anáfase → telófase, acompanhada da citocinese."
 },
 {
  "id": "q78",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que acontece com o par de centríolos durante a prófase da mitose?",
  "options": [
   {
    "id": "78-A",
    "text": "Eles se afastam para polos opostos e iniciam a formação das fibras do fuso."
   },
   {
    "id": "78-B",
    "text": "Eles desaparecem e são formados de novo na telófase."
   },
   {
    "id": "78-C",
    "text": "Eles se fundem ao centrômero dos cromossomos."
   },
   {
    "id": "78-D",
    "text": "Eles produzem gametas haploides."
   }
  ],
  "correctId": "78-A",
  "explanation": "Na prófase o par de centríolos se afasta para os polos e começa a organizar o fuso mitótico."
 },
 {
  "id": "q79",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Por que a metáfase é considerada a melhor fase para contar cromossomos e analisar o cariótipo?",
  "options": [
   {
    "id": "79-A",
    "text": "Porque nela o DNA se duplica pela segunda vez."
   },
   {
    "id": "79-B",
    "text": "Porque nela os cromossomos atingem o maior grau de condensação, ficando mais visíveis."
   },
   {
    "id": "79-C",
    "text": "Porque nela as cromátides-irmãs se separam."
   },
   {
    "id": "79-D",
    "text": "Porque nela a carioteca se refaz."
   }
  ],
  "correctId": "79-B",
  "explanation": "Na metáfase os cromossomos ficam no máximo de condensação e alinhados, o que facilita contar e analisar o cariótipo."
 },
 {
  "id": "q80",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Para que se usa a colchicina nos estudos de cariótipo?",
  "options": [
   {
    "id": "80-A",
    "text": "Para duplicar o DNA mais rapidamente."
   },
   {
    "id": "80-B",
    "text": "Para impedir a formação das fibras do fuso mitótico, travando as células em metáfase."
   },
   {
    "id": "80-C",
    "text": "Para separar os cromossomos homólogos."
   },
   {
    "id": "80-D",
    "text": "Para aumentar a velocidade da meiose."
   }
  ],
  "correctId": "80-B",
  "explanation": "A colchicina impede a formação do fuso, prendendo as células em metáfase para a análise do cariótipo."
 },
 {
  "id": "q81",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Em quantas divisões a meiose se organiza e qual é o caráter de cada uma?",
  "options": [
   {
    "id": "81-A",
    "text": "Duas divisões: a meiose I é reducional e a meiose II é equacional (semelhante à mitose)."
   },
   {
    "id": "81-B",
    "text": "Uma única divisão, que reduz o número de cromossomos pela metade."
   },
   {
    "id": "81-C",
    "text": "Duas divisões, ambas reducional."
   },
   {
    "id": "81-D",
    "text": "Três divisões: G1, S e G2."
   }
  ],
  "correctId": "81-A",
  "explanation": "A meiose I é reducional (diploide → haploide) e a meiose II é equacional, parecida com uma mitose."
 },
 {
  "id": "q82",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Por que a meiose precisa reduzir o número de cromossomos pela metade?",
  "options": [
   {
    "id": "82-A",
    "text": "Para economizar energia durante a divisão."
   },
   {
    "id": "82-B",
    "text": "Para manter constante o número de cromossomos da espécie após a fecundação (zigoto volta a ser diploide)."
   },
   {
    "id": "82-C",
    "text": "Para produzir células sem DNA."
   },
   {
    "id": "82-D",
    "text": "Para evitar a citocinese."
   }
  ],
  "correctId": "82-B",
  "explanation": "A redução garante que, após a fecundação, o zigoto recupere o número diploide típico da espécie."
 },
 {
  "id": "q83",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que caracteriza a metáfase I da meiose (em relação à metáfase da mitose)?",
  "options": [
   {
    "id": "83-A",
    "text": "Os cromossomos homólogos se alinham na placa metafásica como bivalentes (pares), prontos para se separar na anáfase I."
   },
   {
    "id": "83-B",
    "text": "As cromátides-irmãs se alinham uma a uma no centro."
   },
   {
    "id": "83-C",
    "text": "Ocorre a separação das cromátides-irmãs."
   },
   {
    "id": "83-D",
    "text": "Os núcleos-filhos se recompõem."
   }
  ],
  "correctId": "83-A",
  "explanation": "Na metáfase I, os pares de homólogos (bivalentes) se orientam na placa metafásica. Os quiasmas, da prófase I, mantêm os homólogos pareados até a anáfase I."
 },
 {
  "id": "q84",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que se separa na anáfase I da meiose?",
  "options": [
   {
    "id": "84-A",
    "text": "As cromátides-irmãs de cada cromossomo."
   },
   {
    "id": "84-B",
    "text": "Os cromossomos homólogos (o cromossomo duplicado inteiro migra para cada polo)."
   },
   {
    "id": "84-C",
    "text": "Os centríolos da célula."
   },
   {
    "id": "84-D",
    "text": "As duas células-filhas na citocinese."
   }
  ],
  "correctId": "84-B",
  "explanation": "Na anáfase I migram os cromossomos homólogos inteiros (ainda duplicados), não as cromátides-irmãs."
 },
 {
  "id": "q85",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Qual é o resultado da telófase I (com a citocinese I)?",
  "options": [
   {
    "id": "85-A",
    "text": "Uma célula diploide com cromossomos simples."
   },
   {
    "id": "85-B",
    "text": "Quatro células haploides com cromossomos simples."
   },
   {
    "id": "85-C",
    "text": "Duas células haploides, mas com cromossomos duplicados."
   },
   {
    "id": "85-D",
    "text": "Duas células sem carioteca."
   }
  ],
  "correctId": "85-C",
  "explanation": "Após a meiose I formam-se duas células haploides, porém os cromossomos ainda estão duplicados (duas cromátides)."
 },
 {
  "id": "q86",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que caracteriza a prófase I e por que ela é considerada a fase mais longa da meiose?",
  "options": [
   {
    "id": "86-A",
    "text": "Os homólogos se pareiam, o nucléolo e a carioteca desaparecem e pode ocorrer o crossing-over."
   },
   {
    "id": "86-B",
    "text": "As cromátides-irmãs se separam imediatamente."
   },
   {
    "id": "86-C",
    "text": "O DNA é duplicado nessa fase."
   },
   {
    "id": "86-D",
    "text": "Forma-se o zigoto por fecundação."
   }
  ],
  "correctId": "86-A",
  "explanation": "Na prófase I ocorre o pareamento dos homólogos e o crossing-over; é a etapa mais longa e trabalhosa da meiose."
 },
 {
  "id": "q87",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que acontece na anáfase II da meiose?",
  "options": [
   {
    "id": "87-A",
    "text": "Os cromossomos homólogos se separam."
   },
   {
    "id": "87-B",
    "text": "Os centrômeros se dividem e as cromátides-irmãs se separam (como na anáfase da mitose)."
   },
   {
    "id": "87-C",
    "text": "Ocorre o crossing-over entre homólogos."
   },
   {
    "id": "87-D",
    "text": "O DNA é duplicado pela segunda vez."
   }
  ],
  "correctId": "87-B",
  "explanation": "Na anáfase II, os centrômeros se dividem e as cromátides-irmãs migram para polos opostos."
 },
 {
  "id": "q88",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que são os quiasmas formados durante a prófase I?",
  "options": [
   {
    "id": "88-A",
    "text": "Pontos onde os cromossomos homólogos pareados trocam segmentos (crossing-over)."
   },
   {
    "id": "88-B",
    "text": "Organelas que produzem ATP na mitocôndria."
   },
   {
    "id": "88-C",
    "text": "Espaços entre a carioteca e o núcleo."
   },
   {
    "id": "88-D",
    "text": "Células germinativas imaturas."
   }
  ],
  "correctId": "88-A",
  "explanation": "Quiasmas são os pontos de contato entre homólogos onde ocorre a troca de segmentos de DNA (crossing-over)."
 },
 {
  "id": "q89",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "Quais são as etapas da espermatogênese (produção de gametas masculinos)?",
  "options": [
   {
    "id": "89-A",
    "text": "Multiplicação, crescimento, maturação e diferenciação, ocorrendo no testículo."
   },
   {
    "id": "89-B",
    "text": "Apenas diferenciação, ocorrendo no ovário."
   },
   {
    "id": "89-C",
    "text": "Crescimento e maturação, encerrando-se na ovulação."
   },
   {
    "id": "89-D",
    "text": "Segmentação, gastrulação e organogênese."
   }
  ],
  "correctId": "89-A",
  "explanation": "Na espermatogênese (testículo) ocorrem multiplicação, crescimento, maturação e diferenciação, intensa após a puberdade."
 },
 {
  "id": "q90",
  "category": "Mitose e meiose",
  "subcategory": "Divisão celular",
  "question": "O que caracteriza a ovogênese e quando o gameta feminino é liberado?",
  "options": [
   {
    "id": "90-A",
    "text": "Ocorre no testículo e termina na diferenciação."
   },
   {
    "id": "90-B",
    "text": "Tem multiplicação no ovário, crescimento e maturação; a célula é liberada na ovulação."
   },
   {
    "id": "90-C",
    "text": "Produz quatro gametas férteis por meiose."
   },
   {
    "id": "90-D",
    "text": "Começa apenas depois da fecundação."
   }
  ],
  "correctId": "90-B",
  "explanation": "Na ovogênese, a multiplicação ocorre no ovário, seguida de crescimento e maturação, com liberação na ovulação."
 },
 {
  "id": "q91",
  "category": "Metabolismo energético",
  "subcategory": "Respiração celular",
  "question": "O que é metabolismo e como se dividem anabolismo e catabolismo?",
  "options": [
   {
    "id": "91-A",
    "text": "Metabolismo é o conjunto de reações químicas do organismo; catabolismo quebra moléculas liberando energia e anabolismo constrói moléculas consumindo energia."
   },
   {
    "id": "91-B",
    "text": "Metabolismo é apenas a respiração; anabolismo e catabolismo são a mesma coisa."
   },
   {
    "id": "91-C",
    "text": "Anabolismo quebra moléculas e catabolismo constrói moléculas."
   },
   {
    "id": "91-D",
    "text": "Metabolismo é a divisão celular; catabolismo produz novas células."
   }
  ],
  "correctId": "91-A",
  "explanation": "Catabolismo quebra moléculas e libera energia (ex.: digestão); anabolismo constrói moléculas gastando energia (ex.: síntese de proteínas)."
 },
 {
  "id": "q92",
  "category": "Metabolismo energético",
  "subcategory": "Respiração celular",
  "question": "Qual é o papel do ATP no metabolismo celular?",
  "options": [
   {
    "id": "92-A",
    "text": "É o intermediário que liga catabolismo e anabolismo, armazenando e liberando energia utilizável."
   },
   {
    "id": "92-B",
    "text": "É o fragmento de DNA que comanda a divisão celular."
   },
   {
    "id": "92-C",
    "text": "É uma enzima que quebra a glicose no núcleo."
   },
   {
    "id": "92-D",
    "text": "É o pigmento responsável pela fotossíntese."
   }
  ],
  "correctId": "92-A",
  "explanation": "O ATP é o intermediário energético: guarda a energia do catabolismo e a entrega ao anabolismo (ATP ↔ ADP + Pi)."
 },
 {
  "id": "q93",
  "category": "Metabolismo energético",
  "subcategory": "Respiração celular",
  "question": "Quais são as quatro etapas da respiração aeróbica e onde cada uma ocorre?",
  "options": [
   {
    "id": "93-A",
    "text": "Glicólise (citosol), formação de acetil-CoA (matriz), ciclo de Krebs (matriz) e cadeia respiratória (cristas da mitocôndria)."
   },
   {
    "id": "93-B",
    "text": "Todas ocorrem no núcleo celular."
   },
   {
    "id": "93-C",
    "text": "Ciclo de Krebs no citosol e glicólise nas cristas."
   },
   {
    "id": "93-D",
    "text": "Apenas glicólise e cadeia respiratória, ambas no cloroplasto."
   }
  ],
  "correctId": "93-A",
  "explanation": "Glicólise no citosol; acetil-CoA e ciclo de Krebs na matriz mitocondrial; cadeia respiratória nas cristas."
 },
 {
  "id": "q94",
  "category": "Metabolismo energético",
  "subcategory": "Respiração celular",
  "question": "Qual é o balanço de ATP da oxidação completa de uma molécula de glicose (38 ATPs no material da aula)?",
  "options": [
   {
    "id": "94-A",
    "text": "Glicólise: 2 ATPs líquidos; ciclo de Krebs: 2 ATPs; cadeia transportadora: cerca de 26 a 28 ATPs; total aproximado de 30 a 32 ATPs (modelos didáticos antigos citavam 38)."
   },
   {
    "id": "94-B",
    "text": "Glicólise: 34 ATPs; ciclo de Krebs: 2 ATPs; total 36 ATPs."
   },
   {
    "id": "94-C",
    "text": "Apenas 2 ATPs, como na fermentação."
   },
   {
    "id": "94-D",
    "text": "100 ATPs por glicose."
   }
  ],
  "correctId": "94-A",
  "explanation": "Pelas contas atuais, a glicose rende cerca de 30 a 32 ATPs (glicólise 2 líquidos, ciclo de Krebs 2 e cadeia transportadora 26–28, conforme a lançadeira de NADH). O valor clássico de 38 ATPs era teórico e hoje é considerado superestimado."
 },
 {
  "id": "q95",
  "category": "Metabolismo energético",
  "subcategory": "Respiração celular",
  "question": "Além de ATP, o que mais a respiração celular fornece para a célula?",
  "options": [
   {
    "id": "95-A",
    "text": "Esqueletos de carbono, utilizados na biossíntese de outras moléculas."
   },
   {
    "id": "95-B",
    "text": "Novos cromossomos para a divisão celular."
   },
   {
    "id": "95-C",
    "text": "Luz solar para a fotossíntese."
   },
   {
    "id": "95-D",
    "text": "Anticorpos contra vírus."
   }
  ],
  "correctId": "95-A",
  "explanation": "A respiração produz ATP e esqueletos de carbono, matérias-primas para construir outras moléculas da célula."
 },
 {
  "id": "q96",
  "category": "Metabolismo energético",
  "subcategory": "Fermentação",
  "question": "Por que a célula recorre à fermentação quando falta oxigênio?",
  "options": [
   {
    "id": "96-A",
    "text": "Para produzir ATP sem usar O2, transformando o piruvato em lactato ou etanol."
   },
   {
    "id": "96-B",
    "text": "Para fazer fotossíntese no escuro."
   },
   {
    "id": "96-C",
    "text": "Para duplicar o DNA mais rápido."
   },
   {
    "id": "96-D",
    "text": "Para parar completamente a produção de energia."
   }
  ],
  "correctId": "96-A",
  "explanation": "Sem oxigênio, o piruvato é convertido em lactato ou etanol (fermentação), permitindo continuar produzindo ATP."
 },
 {
  "id": "q97",
  "category": "Metabolismo energético",
  "subcategory": "Fermentação",
  "question": "Compare o balanço energético da fermentação com o da respiração aeróbica.",
  "options": [
   {
    "id": "97-A",
    "text": "Fermentação: 38 ATPs; respiração: 2 ATPs."
   },
   {
    "id": "97-B",
    "text": "Ambos produzem exatamente a mesma quantidade de ATP."
   },
   {
    "id": "97-C",
    "text": "Fermentação: 2 ATPs; respiração aeróbica: cerca de 30 ATPs."
   },
   {
    "id": "97-D",
    "text": "Fermentação produz mais ATP porque libera mais energia da glicose."
   }
  ],
  "correctId": "97-C",
  "explanation": "A fermentação rende só 2 ATPs (apenas a glicólise), muito menos que os cerca de 30 ATPs da respiração aeróbica completa (modelos antigos citavam 38)."
 },
 {
  "id": "q98",
  "category": "Metabolismo energético",
  "subcategory": "Fermentação",
  "question": "Qual é um exemplo cotidiano da fermentação lática e um sintoma ligado ao exercício intenso?",
  "options": [
   {
    "id": "98-A",
    "text": "O sabor azedo das coalhadas e dos iogurtes (acúmulo de ácido lático) e a fadiga muscular em exercícios intensos com baixa oferta de oxigênio."
   },
   {
    "id": "98-B",
    "text": "A produção de vinho e a formação de pão."
   },
   {
    "id": "98-C",
    "text": "A fotossíntese das algas e a respiração das plantas."
   },
   {
    "id": "98-D",
    "text": "A fabricação de cerveja e a liberação de oxigênio."
   }
  ],
  "correctId": "98-A",
  "explanation": "O ácido lático dá o sabor azedo a iogurtes e coalhadas. No músculo, em esforço intenso com pouca oferta de oxigênio, a célula recorre à fermentação lática — o lactato não é a causa direta da câimbra, que é multifatorial."
 },
 {
  "id": "q99",
  "category": "Metabolismo energético",
  "subcategory": "Fermentação",
  "question": "O que produz a fermentação alcoólica de leveduras como a Saccharomyces cerevisiae?",
  "options": [
   {
    "id": "99-A",
    "text": "2 moléculas de etanol, 2 de CO2 e 2 ATPs (usada em pão, cerveja e vinho)."
   },
   {
    "id": "99-B",
    "text": "Lactato e grandes quantidades de oxigênio."
   },
   {
    "id": "99-C",
    "text": "38 ATPs e água, como na respiração."
   },
   {
    "id": "99-D",
    "text": "Glicose a partir de CO2 e luz."
   }
  ],
  "correctId": "99-A",
  "explanation": "A levedura Saccharomyces cerevisiae fermenta produzindo etanol, CO2 e 2 ATPs — base de pães, cerveja e vinho."
 },
 {
  "id": "q100",
  "category": "Metabolismo energético",
  "subcategory": "Fotossíntese",
  "question": "Quais organismos realizam fotossíntese, segundo a aula?",
  "options": [
   {
    "id": "100-A",
    "text": "Apenas os animais."
   },
   {
    "id": "100-B",
    "text": "Plantas, algas eucariontes e cianobactérias (e casos especiais como a lesma Elysia chlorotica)."
   },
   {
    "id": "100-C",
    "text": "Todos os fungos e bactérias."
   },
   {
    "id": "100-D",
    "text": "Exclusivamente as bactérias sem clorofila."
   }
  ],
  "correctId": "100-B",
  "explanation": "Fotossintetizam plantas, algas eucariontes e cianobactérias; a lesma Elysia chlorotica é a exceção que rouba cloroplastos de algas."
 },
 {
  "id": "q101",
  "category": "Metabolismo energético",
  "subcategory": "Fotossíntese",
  "question": "Qual é a relação entre fotossíntese e respiração celular?",
  "options": [
   {
    "id": "101-A",
    "text": "São processos independentes, sem nenhuma relação."
   },
   {
    "id": "101-B",
    "text": "A fotossíntese produz glicose e oxigênio; a respiração usa glicose e oxigênio e libera CO2 e água — são complementares."
   },
   {
    "id": "101-C",
    "text": "A fotossíntese consome o oxigênio produzido pela respiração."
   },
   {
    "id": "101-D",
    "text": "A respiração produz clorofila para a fotossíntese."
   }
  ],
  "correctId": "101-B",
  "explanation": "Fotossíntese e respiração são complementares: uma produz o que a outra consome (glicose/O2 × CO2/água)."
 },
 {
  "id": "q102",
  "category": "Metabolismo energético",
  "subcategory": "Fotossíntese",
  "question": "Quais são as duas fases da fotossíntese?",
  "options": [
   {
    "id": "102-A",
    "text": "Glicólise e ciclo de Krebs."
   },
   {
    "id": "102-B",
    "text": "Fase fotoquímica (dependente de luz) e fase bioquímica."
   },
   {
    "id": "102-C",
    "text": "Fermentação lática e alcoólica."
   },
   {
    "id": "102-D",
    "text": "Prófase e telófase."
   }
  ],
  "correctId": "102-B",
  "explanation": "A fotossíntese tem fase fotoquímica (com luz) e fase bioquímica, ambas no cloroplasto."
 },
 {
  "id": "q103",
  "category": "Metabolismo energético",
  "subcategory": "Fotossíntese",
  "question": "O que torna a lesma marinha Elysia chlorotica capaz de fazer fotossíntese?",
  "options": [
   {
    "id": "103-A",
    "text": "Ela possui mitocôndrias que produzem clorofila."
   },
   {
    "id": "103-B",
    "text": "Ela sequestra e mantém funcionais por algum tempo os cloroplastos das algas de que se alimenta (kleptoplastia); a transferência de genes algais é debatida."
   },
   {
    "id": "103-C",
    "text": "Ela desenvolve folhas como as plantas terrestres."
   },
   {
    "id": "103-D",
    "text": "Ela respira por quimiossíntese no fundo do mar."
   }
  ],
  "correctId": "103-B",
  "explanation": "Elysia chlorotica retém cloroplastos funcionais das algas (kleptoplastia) e fotossintetiza por semanas. Se genes da alga foram incorporados ao seu genoma é controverso — a hipótese clássica apoia-se em poucos genes relatados, contestados por estudos genômicos posteriores."
 },
 {
  "id": "q104",
  "category": "Metabolismo energético",
  "subcategory": "Quimiossíntese",
  "question": "Onde a quimiossíntese pode ocorrer e quais são seus exemplos clássicos da aula?",
  "options": [
   {
    "id": "104-A",
    "text": "Apenas na superfície iluminada dos oceanos."
   },
   {
    "id": "104-B",
    "text": "Em ambientes sem luz e sem matéria orgânica: arqueas (metano/ácido sulfúrico) e bactérias nitrificantes do solo."
   },
   {
    "id": "104-C",
    "text": "Somente dentro das células dos animais."
   },
   {
    "id": "104-D",
    "text": "Exclusivamente nas plantas durante a noite."
   }
  ],
  "correctId": "104-B",
  "explanation": "A quimiossíntese ocorre sem luz: arqueas de ambientes extremos e bactérias nitrificantes do solo são os exemplos da aula."
 },
 {
  "id": "q105",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "Quais são, em ordem, as etapas do desenvolvimento embrionário?",
  "options": [
   {
    "id": "105-A",
    "text": "Gastrulação, segmentação e organogênese."
   },
   {
    "id": "105-B",
    "text": "Segmentação (clivagem), gastrulação e organogênese."
   },
   {
    "id": "105-C",
    "text": "Organogênese, segmentação e gastrulação."
   },
   {
    "id": "105-D",
    "text": "Fecundação, implantação e nascimento, sem outras etapas."
   }
  ],
  "correctId": "105-B",
  "explanation": "O desenvolvimento embrionário segue: segmentação (clivagem) → gastrulação → organogênese."
 },
 {
  "id": "q106",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "O que caracteriza a mórula durante a segmentação?",
  "options": [
   {
    "id": "106-A",
    "text": "É uma única célula com o dobro do volume do zigoto."
   },
   {
    "id": "106-B",
    "text": "É um maciço de blastômeros (cerca de 12 a 32 células), com o mesmo volume total do zigoto."
   },
   {
    "id": "106-C",
    "text": "É o estágio em que os órgãos já estão formados."
   },
   {
    "id": "106-D",
    "text": "É a cavidade digestiva primitiva do embrião."
   }
  ],
  "correctId": "106-B",
  "explanation": "Na mórula há de 12 a 32 blastômeros, mas o volume total continua o mesmo do zigoto (células menores)."
 },
 {
  "id": "q107",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "O que acontece na formação da blástula/blastocisto?",
  "options": [
   {
    "id": "107-A",
    "text": "Os blastômeros migram para a periferia e surge uma cavidade central com líquido, a blastocele."
   },
   {
    "id": "107-B",
    "text": "O embrião se fixa no endométrio e forma a placenta."
   },
   {
    "id": "107-C",
    "text": "Formam-se os três folhetos embrionários."
   },
   {
    "id": "107-D",
    "text": "O tubo neural se forma e inicia a organogênese."
   }
  ],
  "correctId": "107-A",
  "explanation": "Na blástula os blastômeros vão para a periferia (blastoderme) e o interior vira a blastocele cheia de líquido."
 },
 {
  "id": "q108",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "No blastocisto de mamíferos, qual é a função do trofoblasto e do embrioblasto?",
  "options": [
   {
    "id": "108-A",
    "text": "O trofoblasto forma o embrião e o embrioblasto forma a placenta."
   },
   {
    "id": "108-B",
    "text": "O trofoblasto forma os anexos embrionários (parte da placenta) e o embrioblasto forma o embrião."
   },
   {
    "id": "108-C",
    "text": "Ambos formam apenas o sistema nervoso."
   },
   {
    "id": "108-D",
    "text": "O trofoblasto vira o líquido amniótico e o embrioblasto vira o cordão umbilical."
   }
  ],
  "correctId": "108-B",
  "explanation": "No blastocisto, o trofoblasto origina anexos/placenta e o embrioblasto origina o embrião (fonte de células-tronco)."
 },
 {
  "id": "q109",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "O que acontece durante a gastrulação?",
  "options": [
   {
    "id": "109-A",
    "text": "Formam-se os primórdios do sistema digestivo e os três folhetos embrionários, a partir de uma invaginação."
   },
   {
    "id": "109-B",
    "text": "O zigoto se divide em blastômeros sem mudar de volume."
   },
   {
    "id": "109-C",
    "text": "Os órgãos se formam a partir dos folhetos."
   },
   {
    "id": "109-D",
    "text": "O blastocisto se implanta no útero."
   }
  ],
  "correctId": "109-A",
  "explanation": "Na gastrulação, por invaginação, forma-se o arquêntero (cavidade digestiva) e surgem ectoderme, mesoderme e endoderme."
 },
 {
  "id": "q110",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "Quais estruturas derivam da ectoderme, da mesoderme e da endoderme, respectivamente?",
  "options": [
   {
    "id": "110-A",
    "text": "Ectoderme: sistema digestivo; mesoderme: epiderme; endoderme: ossos."
   },
   {
    "id": "110-B",
    "text": "Ectoderme: epiderme e sistema nervoso; mesoderme: músculos, ossos e coração; endoderme: sistema digestivo e respiratório."
   },
   {
    "id": "110-C",
    "text": "Todos os três folhetos originam apenas a pele."
   },
   {
    "id": "110-D",
    "text": "Ectoderme: ossos; mesoderme: nervos; endoderme: músculos."
   }
  ],
  "correctId": "110-B",
  "explanation": "Ectoderme → epiderme e sistema nervoso; mesoderme → músculos, ossos, vasos e coração; endoderme → digestivo e respiratório."
 },
 {
  "id": "q111",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "O que é a nêurula e qual é a primeira estrutura da organogênese?",
  "options": [
   {
    "id": "111-A",
    "text": "A cavidade onde ficam os órgãos (celoma)."
   },
   {
    "id": "111-B",
    "text": "A primeira etapa da organogênese, com a formação do tubo neural (futuro sistema nervoso)."
   },
   {
    "id": "111-C",
    "text": "O rompimento da cavidade amniótica no parto."
   },
   {
    "id": "111-D",
    "text": "A fixação do blastocisto no endométrio."
   }
  ],
  "correctId": "111-B",
  "explanation": "A nêurula marca o início da organogênese com a formação do tubo neural, que originará o sistema nervoso."
 },
 {
  "id": "q112",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "A partir de quando o embrião passa a ser chamado de feto?",
  "options": [
   {
    "id": "112-A",
    "text": "Logo após a fecundação, ainda como zigoto."
   },
   {
    "id": "112-B",
    "text": "Ao final da 8ª semana após a fecundação, quando os órgãos primordiais já se formaram e predomina o crescimento."
   },
   {
    "id": "112-C",
    "text": "Somente no momento do nascimento."
   },
   {
    "id": "112-D",
    "text": "Durante a segmentação, na fase de mórula."
   }
  ],
  "correctId": "112-B",
  "explanation": "Entre a 3ª e a 8ª semana os folhetos se transformam em órgãos (organogênese). Ao final da 8ª semana após a fecundação termina o período embrionário e começa o período fetal, de crescimento e maturação."
 },
 {
  "id": "q113",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Embriologia",
  "question": "O que é a fertilização in vitro (FIV)?",
  "options": [
   {
    "id": "113-A",
    "text": "Um método contraceptivo permanente."
   },
   {
    "id": "113-B",
    "text": "Uma técnica de reprodução assistida em que a fecundação é realizada fora do corpo humano."
   },
   {
    "id": "113-C",
    "text": "A implantação natural do blastocisto no útero."
   },
   {
    "id": "113-D",
    "text": "A produção de gametas nos testículos."
   }
  ],
  "correctId": "113-B",
  "explanation": "Na FIV, a fecundação acontece fora do corpo, em laboratório, como técnica de reprodução assistida."
 },
 {
  "id": "q114",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Métodos contraceptivos",
  "question": "Como funcionam o anticoncepcional injetável e o adesivo anticoncepcional?",
  "options": [
   {
    "id": "114-A",
    "text": "São métodos de barreira que impedem a entrada dos espermatozoides."
   },
   {
    "id": "114-B",
    "text": "Impedem a ovulação e a passagem dos espermatozoides para o útero; eficácia de até 99,8% com uso correto e consistente (no uso típico, menor)."
   },
   {
    "id": "114-C",
    "text": "Protegem contra todas as ISTs, inclusive o HIV."
   },
   {
    "id": "114-D",
    "text": "São dispositivos de cobre sem hormônios."
   }
  ],
  "correctId": "114-B",
  "explanation": "Injetável e adesivo são hormonais: inibem a ovulação e dificultam a passagem dos espermatozoides. Os 99,8% valem para o uso correto e consistente; no uso típico a eficácia é menor."
 },
 {
  "id": "q115",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Métodos contraceptivos",
  "question": "O que é o implanon (implante subdérmico)?",
  "options": [
   {
    "id": "115-A",
    "text": "Um pequeno bastão sob a pele do braço que libera hormônios continuamente, evitando a gravidez."
   },
   {
    "id": "115-B",
    "text": "Um adesivo aplicado na pele por sete dias."
   },
   {
    "id": "115-C",
    "text": "Uma injeção mensal de progesterona."
   },
   {
    "id": "115-D",
    "text": "Um dispositivo intrauterino de cobre."
   }
  ],
  "correctId": "115-A",
  "explanation": "O implanon é um bastãozinho sob a pele do braço que libera hormônios de forma contínua contra a gravidez."
 },
 {
  "id": "q116",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "Métodos contraceptivos",
  "question": "Qual é o prazo e o cuidado da pílula do dia seguinte (contracepção de emergência)?",
  "options": [
   {
    "id": "116-A",
    "text": "A pílula de levonorgestrel deve ser tomada idealmente até 72 horas após a relação (quanto antes, melhor); outros esquemas podem ser usados até 5 dias, conforme orientação médica — e não protege contra ISTs."
   },
   {
    "id": "116-B",
    "text": "Pode ser usada como método regular toda semana sem efeitos."
   },
   {
    "id": "116-C",
    "text": "Protege contra ISTs e dispensa a camisinha."
   },
   {
    "id": "116-D",
    "text": "Interrompe uma gravidez já estabelecida."
   }
  ],
  "correctId": "116-A",
  "explanation": "A contracepção de emergência de levonorgestrel funciona melhor nas primeiras 72h; a OMS admite outros esquemas até 5 dias. Não protege contra ISTs nem interrompe gravidez estabelecida."
 },
 {
  "id": "q117",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "ISTs",
  "question": "Quais são as características típicas do herpes genital, segundo a aula?",
  "options": [
   {
    "id": "117-A",
    "text": "É uma infecção bacteriana curável com antibiótico em uma dose."
   },
   {
    "id": "117-B",
    "text": "Não tem cura, fica ativa no corpo, causa ardência/coceira/dor e as bolhas podem voltar conforme a imunidade."
   },
   {
    "id": "117-C",
    "text": "É prevenível apenas com a vacina contra HPV."
   },
   {
    "id": "117-D",
    "text": "Afeta apenas os ossos e o sangue."
   }
  ],
  "correctId": "117-B",
  "explanation": "O herpes genital não tem cura: permanece no corpo e as bolhas podem reaparecer, causando ardência, coceira e dor."
 },
 {
  "id": "q118",
  "category": "Embriologia, contracepção e ISTs",
  "subcategory": "ISTs",
  "question": "Qual é a importância do câncer do colo do útero no contexto do HPV?",
  "options": [
   {
    "id": "118-A",
    "text": "É o câncer mais raro entre as mulheres brasileiras."
   },
   {
    "id": "118-B",
    "text": "É um dos cânceres mais incidentes entre as mulheres no Brasil, associado a tipos de HPV preveníveis por vacina."
   },
   {
    "id": "118-C",
    "text": "Não tem nenhuma relação com ISTs."
   },
   {
    "id": "118-D",
    "text": "É causado pela bactéria Treponema pallidum."
   }
  ],
  "correctId": "118-B",
  "explanation": "O câncer do colo do útero está entre os mais incidentes entre mulheres no Brasil e é causado por tipos oncogênicos de HPV, preveníveis por vacinação."
 },
 {
  "id": "q119",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "O que é a matriz extracelular e quais são suas funções?",
  "options": [
   {
    "id": "119-A",
    "text": "É o material entre as células (substância fundamental amorfa + fibras proteicas), com funções de ancoragem, resistência, preenchimento e transporte."
   },
   {
    "id": "119-B",
    "text": "É o nome dado ao citoplasma das células epiteliais."
   },
   {
    "id": "119-C",
    "text": "É uma membrana que envolve apenas o tecido nervoso."
   },
   {
    "id": "119-D",
    "text": "São organelas que produzem hormônios nas glândulas."
   }
  ],
  "correctId": "119-A",
  "explanation": "A matriz extracelular (água/íons + fibras elásticas, colágenas e reticulares) ancora, resiste, preenche e transporta entre as células."
 },
 {
  "id": "q120",
  "category": "Histologia",
  "subcategory": "Tecidos",
  "question": "Quais características definem o tecido epitelial quanto a células, matriz, vascularização e origem embrionária?",
  "options": [
   {
    "id": "120-A",
    "text": "Células afastadas, muita matriz, vascularizado e origem apenas na mesoderme."
   },
   {
    "id": "120-B",
    "text": "Células justapostas, pouca matriz, avascularizado (nutrido por difusão a partir do conjuntivo subjacente, através da lâmina basal) e único tecido com origem nos três folhetos."
   },
   {
    "id": "120-C",
    "text": "Células que se contraem e poucos vasos, originado só da ectoderme."
   },
   {
    "id": "120-D",
    "text": "Matriz líquida abundante e células sem núcleo."
   }
  ],
  "correctId": "120-B",
  "explanation": "O epitélio tem células justapostas, pouca matriz, é avascularizado e é o único tecido derivado dos três folhetos."
 }
];

if (typeof window !== "undefined") { window.BIOQUEST_QUESTIONS = BIOQUEST_QUESTIONS; }
if (typeof module !== "undefined" && module.exports) { module.exports = BIOQUEST_QUESTIONS; }
