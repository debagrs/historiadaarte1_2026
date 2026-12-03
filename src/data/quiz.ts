/**
 * Laboratório de perguntas — História da Arte I (2026/2).
 *
 * Cada questão traz a obra de referência com legenda completa. As imagens vêm do
 * Wikimedia Commons: `arquivo` aponta para um arquivo específico; `artigos` lista
 * verbetes da Wikipédia (em inglês) cuja imagem principal é a própria obra — o
 * primeiro que tiver imagem é usado. Nenhuma imagem é substituída por obra de outro
 * período: se não carregar, a questão mostra a legenda e o link para a fonte.
 */

export type ObraQuiz = {
  legenda: string;
  arquivo?: string;
  artigos?: string[];
};

export type QuestaoQuiz = {
  periodo: Periodo;
  eixo: string;
  obra: ObraQuiz;
  pergunta: string;
  alternativas: [string, string, string, string];
  correta: 0 | 1 | 2 | 3;
  comentario: string;
  design: string;
  aula: number;
};

export const periodosQuiz = [
  "Pré-História",
  "Mesopotâmia",
  "Egito",
  "Grécia",
  "Roma",
  "Medieval",
  "Renascimento",
  "Maneirismo",
  "Barroco",
  "Rococó",
  "Neoclassicismo",
  "Romantismo",
  "Realismo",
  "Teoria e método",
] as const;

export type Periodo = (typeof periodosQuiz)[number];

export const questoes: QuestaoQuiz[] = [
  // ───────────────────────── PRÉ-HISTÓRIA ─────────────────────────
  {
    periodo: "Pré-História",
    eixo: "Observação",
    obra: {
      legenda:
        "Pinturas da caverna de Lascaux (Dordonha, França), c. 17.000 anos AP",
      arquivo: "Lascaux painting.jpg",
      artigos: ["Lascaux"],
    },
    pergunta:
      "Ao examinar os auroques e cavalos pintados em Lascaux, por que é metodologicamente frágil descrevê-los como “primeiras tentativas de representar a natureza”?",
    alternativas: [
      "Porque as figuras são esquemáticas demais para permitir a identificação das espécies representadas.",
      "Porque o aproveitamento do relevo da rocha, as sobreposições e o movimento revelam decisões visuais elaboradas — e “tentativa” supõe uma evolução rumo a um padrão posterior.",
      "Porque a datação mostrou que Lascaux é mais recente do que outras cavernas pintadas, não podendo ser considerada “primeira”.",
      "Porque a etnografia comparada já demonstrou que todas as figuras eram espíritos protetores da caça, e não animais observados.",
    ],
    correta: 1,
    comentario:
      "A observação formal sustenta hipóteses, mas não autoriza tratar o conjunto como etapa imatura de uma linha evolutiva. A alternativa C traz um dado verdadeiro (Chauvet é mais antiga), mas não responde ao problema; a D converte uma hipótese em certeza.",
    design:
      "Como o suporte — a curvatura da parede, a tela, a embalagem — altera o sentido de uma imagem?",
    aula: 3,
  },
  {
    periodo: "Pré-História",
    eixo: "Contexto",
    obra: {
      legenda:
        "Painel dos cavalos, caverna de Chauvet-Pont-d’Arc (Ardèche, França), c. 36.000–30.000 anos AP",
      arquivo: "Chauvet´s cave horses.jpg",
      artigos: ["Chauvet Cave"],
    },
    pergunta:
      "Diante de uma parede com figuras animais de épocas distintas, qual evidência põe mais diretamente em crise a ideia de uma obra unitária, feita num único momento?",
    alternativas: [
      "A coerência cromática entre as figuras, todas em tons de ocre e carvão.",
      "A repetição do mesmo animal em diferentes pontos do painel.",
      "A identificação de camadas, retoques e sobreposições com datações potencialmente diferentes.",
      "A ausência de uma linha de chão comum sobre a qual as figuras se apoiam.",
    ],
    correta: 2,
    comentario:
      "A parede pode ser um suporte acumulativo, usado por gerações. A unidade que vemos hoje — sobretudo numa fotografia — não equivale a uma única ação original. Cor semelhante e repetição de motivos são compatíveis tanto com um autor quanto com muitos.",
    design:
      "Como uma interface pode mostrar camadas, versões e autorias sem apagar a história do documento?",
    aula: 3,
  },
  {
    periodo: "Pré-História",
    eixo: "Técnica",
    obra: {
      legenda:
        "Vênus de Willendorf, c. 25.000 a.C., calcário oolítico com ocre vermelho, 11 cm. Naturhistorisches Museum, Viena",
      arquivo: "Venus von Willendorf 01.jpg",
      artigos: ["Venus of Willendorf"],
    },
    pergunta:
      "A estatueta conhecida como Vênus de Willendorf costuma ser legendada como “símbolo universal da fertilidade”. Qual alteração torna a legenda mais rigorosa?",
    alternativas: [
      "Apresentar a fertilidade como hipótese, separar dados materiais (pedra, ocre, 11 cm) das inferências e explicar que “Vênus” é um nome moderno.",
      "Trocar “símbolo da fertilidade” por “deusa-mãe”, termo mais adequado às religiões paleolíticas.",
      "Retirar a informação sobre o tamanho, para não diminuir a importância simbólica da peça.",
      "Indicar que se trata do retrato de uma mulher específica da comunidade que a produziu.",
    ],
    correta: 0,
    comentario:
      "“Deusa-mãe” e “retrato” substituem uma suposição por outra. O nome “Vênus” foi dado no século XX e carrega um padrão de beleza clássico e irônico; a escala — cabe na palma da mão — é um dado decisivo sobre uso e manuseio.",
    design:
      "Como o tamanho de um objeto (portátil, monumental, de bolso) define a relação de uso com o corpo?",
    aula: 3,
  },
  {
    periodo: "Pré-História",
    eixo: "Constelação",
    obra: {
      legenda:
        "Pintura rupestre — referência para uma montagem com ícones de interface",
      artigos: ["Cave painting"],
    },
    pergunta:
      "Uma curadoria coloca pinturas rupestres ao lado de ícones de um aplicativo. O que transforma essa aproximação numa constelação crítica, e não numa falsa genealogia?",
    alternativas: [
      "Apresentar as pinturas como origem dos ícones, já que ambos sintetizam formas para comunicar rapidamente.",
      "Aproximar as imagens só pela semelhança de contorno e deixar o público tirar as próprias conclusões.",
      "Expor os dois conjuntos em salas separadas, para evitar qualquer anacronismo.",
      "Explicitar o critério da montagem, as diferenças de função e contexto e as lacunas históricas entre os objetos.",
    ],
    correta: 3,
    comentario:
      "A montagem warburguiana formula problemas; ela não pressupõe linhas de influência. Separar tudo em salas evita o erro, mas também abandona o pensamento por relações — o objetivo é aproximar com critérios declarados.",
    design:
      "Qual critério explícito sustentaria essa aproximação numa peça de design?",
    aula: 6,
  },
  {
    periodo: "Pré-História",
    eixo: "Análise",
    obra: {
      legenda:
        "Bisão policromado, teto da caverna de Altamira (Cantábria, Espanha), c. 15.000 anos AP",
      arquivo: "9 Bisonte Magdaleniense polícromo.jpg",
      artigos: ["Cave of Altamira"],
    },
    pergunta:
      "Diante de uma figura rupestre parcialmente apagada, qual procedimento impede melhor que a interpretação substitua aquilo que ainda é visível?",
    alternativas: [
      "Completar digitalmente as áreas perdidas para facilitar a leitura do público.",
      "Separar o inventário dos traços observáveis, as hipóteses de identificação e os limites da imagem disponível.",
      "Adotar a identificação proposta pelo primeiro pesquisador que estudou o sítio.",
      "Descrever apenas o que é visível e não registrar nenhuma hipótese interpretativa.",
    ],
    correta: 1,
    comentario:
      "Descrição, hipótese e incerteza ocupam camadas diferentes do registro. Recusar qualquer hipótese (D) parece prudente, mas empobrece a pesquisa; o problema não é interpretar, é não declarar o grau de certeza.",
    design:
      "Como indicar graus de certeza (documentado, provável, hipotético) numa legenda ou ficha digital?",
    aula: 3,
  },

  // ───────────────────────── MESOPOTÂMIA ─────────────────────────
  {
    periodo: "Mesopotâmia",
    eixo: "Poder",
    obra: {
      legenda:
        "Estela do Código de Hamurábi, c. 1754 a.C., basalto, 2,25 m. Museu do Louvre, Paris",
      artigos: ["Code of Hammurabi"],
    },
    pergunta:
      "No topo da estela, Hamurábi aparece diante do deus Shamash, acima de um longo texto jurídico. Que efeito essa posição produz na leitura do objeto?",
    alternativas: [
      "Ilustra uma das leis do código, funcionando como exemplo visual de um julgamento.",
      "Articula visualmente a legitimação divina do rei e a enunciação das normas — sem provar, porém, como cada pessoa recebia o monumento.",
      "Indica que o texto era destinado apenas aos sacerdotes, únicos capazes de interpretar a imagem.",
      "Funciona como assinatura do escultor responsável pela gravação das leis.",
    ],
    correta: 1,
    comentario:
      "A relação espacial entre relevo, inscrição e suporte faz parte da construção pública da autoridade: a lei aparece como algo concedido sob proteção divina. A recepção, contudo, é outra pergunta — numa sociedade de poucos letrados, ver não era o mesmo que ler.",
    design:
      "Que recursos gráficos (selos, brasões, assinaturas) conferem legitimidade a um documento hoje?",
    aula: 3,
  },
  {
    periodo: "Mesopotâmia",
    eixo: "Narrativa",
    obra: {
      legenda:
        "Caça aos leões de Assurbanipal, relevos do Palácio Norte de Nínive, c. 645–635 a.C. British Museum, Londres",
      artigos: ["Lion Hunt of Ashurbanipal"],
    },
    pergunta:
      "Nos relevos da caça aos leões, o que se perde quando a cena é tratada apenas como prova do talento naturalista dos escultores?",
    alternativas: [
      "A identificação das espécies de leão que viviam na região naquela época.",
      "A compreensão da técnica de baixo-relevo empregada nas lajes do palácio.",
      "A encenação ritual da violência régia — leões soltos em arena — e a transformação da caça em discurso de poder imperial.",
      "A origem geológica das placas de pedra utilizadas no palácio.",
    ],
    correta: 2,
    comentario:
      "O naturalismo dos animais feridos é real, mas não neutro: a cena seleciona ações e as organiza a favor do soberano, que aparece como protetor da ordem contra o caos.",
    design:
      "Como fluxos narrativos em relatórios e painéis institucionais selecionam o que mostrar?",
    aula: 3,
  },
  {
    periodo: "Mesopotâmia",
    eixo: "Arquitetura",
    obra: {
      legenda:
        "Zigurate de Ur (atual Iraque), c. século XXI a.C. — fachada parcialmente reconstruída no século XX",
      arquivo: "Ancient ziggurat at Ali Air Base Iraq 2005.jpg",
      artigos: ["Ziggurat of Ur"],
    },
    pergunta:
      "Ao observar o Zigurate de Ur, qual pergunta desloca a análise da forma escalonada para a produção social do espaço?",
    alternativas: [
      "Qual era a altura exata alcançada pela construção original?",
      "Quantos tijolos foram necessários para erguer cada terraço?",
      "Qual o efeito estético dos terraços quando vistos à distância?",
      "Quem podia acessar cada nível, e como forma, ritual e autoridade organizavam esse percurso?",
    ],
    correta: 3,
    comentario:
      "Altura, quantidade de material e efeito visual são perguntas legítimas, mas permanecem no objeto. O edifício também organiza movimentos, visibilidades e hierarquias. Note ainda que boa parte do que se vê hoje é reconstrução moderna.",
    design:
      "Que espaços — físicos ou digitais — produzem hierarquia pelo controle de acesso?",
    aula: 3,
  },

  // ───────────────────────── EGITO ─────────────────────────
  {
    periodo: "Egito",
    eixo: "Representação",
    obra: {
      legenda:
        "Nebamun caçando nos pântanos, pintura mural da tumba de Nebamun, Tebas, c. 1350 a.C. British Museum, Londres",
      artigos: ["Tomb of Nebamun"],
    },
    pergunta:
      "Uma figura egípcia combina olho frontal, rosto de perfil e torso frontal. O que essa convenção revela sobre o uso de “realismo” como critério universal?",
    alternativas: [
      "Que os pintores egípcios não dominavam o escorço e recorriam a fórmulas para contornar a dificuldade.",
      "Que o sistema seleciona os aspectos mais característicos de cada parte do corpo segundo regras culturais, e não segundo um único ponto de vista óptico.",
      "Que as figuras deveriam ser vistas de diferentes pontos da sala, como se fossem esculturas.",
      "Que cada pintor de tumba escolhia livremente o modo de representar o corpo humano.",
    ],
    correta: 1,
    comentario:
      "O modelo composto é uma estratégia de inteligibilidade e permanência, não uma perspectiva “errada”. A mesma tumba mostra animais e peixes observados com enorme precisão — prova de que não se trata de incapacidade.",
    design:
      "Que convenções de interface (ícone de disquete, hambúrguer, lixeira) parecem naturais apenas por hábito?",
    aula: 3,
  },
  {
    periodo: "Egito",
    eixo: "Poder",
    obra: {
      legenda:
        "Paleta de Narmer, c. 3100 a.C., grauvaque, 64 cm. Museu Egípcio do Cairo",
      artigos: ["Narmer Palette"],
    },
    pergunta:
      "Quando a figura do rei aparece muito maior que as demais, como distinguir hierarquia simbólica de profundidade espacial?",
    alternativas: [
      "Pela sobreposição das figuras: quem está à frente estaria mais perto do observador.",
      "Pela comparação com registros escritos sobre a estatura real das pessoas representadas.",
      "Pelo exame das convenções do conjunto, da posição social das personagens e das relações recorrentes entre escala e poder.",
      "Pela linha do horizonte, que permitiria calcular a distância de cada figura.",
    ],
    correta: 2,
    comentario:
      "A dimensão marca importância política e religiosa, e não distância. Só a análise do sistema de convenções — e não de uma figura isolada — permite afirmar isso.",
    design:
      "Quando o tamanho tipográfico indica autoridade, e não apenas legibilidade?",
    aula: 3,
  },
  {
    periodo: "Egito",
    eixo: "Arquitetura",
    obra: {
      legenda:
        "Complexo das pirâmides de Gizé, c. 2600–2500 a.C. (IV Dinastia)",
      artigos: ["Giza pyramid complex", "Great Pyramid of Giza"],
    },
    pergunta:
      "Um infográfico apresenta as pirâmides como obra de “gênios isolados”. Que correção transforma a narrativa em história material da arquitetura?",
    alternativas: [
      "Incluir o trabalho organizado de equipes, a extração e o transporte da pedra, o saber técnico acumulado e a estrutura estatal que tornou a obra possível.",
      "Destacar que foram construídas por multidões de escravos estrangeiros, como contam os relatos antigos.",
      "Concentrar a narrativa no arquiteto Imhotep, autor do projeto das pirâmides de Gizé.",
      "Priorizar a geometria e as orientações astronômicas, que explicam melhor o monumento.",
    ],
    correta: 0,
    comentario:
      "A imagem de escravos estrangeiros vem de Heródoto e do cinema; a arqueologia de vilas operárias aponta trabalhadores egípcios organizados e alimentados pelo Estado. Imhotep está associado à pirâmide de degraus de Djoser, cerca de um século antes de Gizé.",
    design: "O que uma obra monumental torna invisível sobre quem a fez?",
    aula: 3,
  },
  {
    periodo: "Egito",
    eixo: "Objeto",
    obra: {
      legenda:
        "Máscara funerária de Tutancâmon, c. 1323 a.C., ouro, vidro e pedras semipreciosas. Museu Egípcio do Cairo",
      artigos: ["Mask of Tutankhamun"],
    },
    pergunta:
      "A máscara de Tutancâmon aparece numa campanha como símbolo de “luxo antigo”. Qual informação mudaria de modo mais decisivo essa leitura?",
    alternativas: [
      "O peso do ouro e o valor estimado do material no mercado atual.",
      "O nome do arqueólogo que a encontrou, como garantia de autenticidade.",
      "A comparação técnica com outras máscaras do mesmo período.",
      "Sua função nas práticas funerárias, as condições da escavação iniciada em 1922 e a história de sua circulação e exibição.",
    ],
    correta: 3,
    comentario:
      "A biografia de um objeto inclui função, deslocamentos, apropriações e condições de exibição. A máscara não foi feita para ser vista por um público, mas para proteger o corpo do rei.",
    design:
      "Como indicar proveniência e deslocamentos numa ficha de acervo digital?",
    aula: 3,
  },

  // ───────────────────────── GRÉCIA ─────────────────────────
  {
    periodo: "Grécia",
    eixo: "Proporção",
    obra: {
      legenda:
        "Doríforo, cópia romana em mármore de original em bronze de Policleto (c. 440 a.C.). Museu Arqueológico Nacional de Nápoles",
      artigos: ["Doryphoros"],
    },
    pergunta:
      "O Doríforo é frequentemente apresentado como o corpo “perfeito”. Qual pergunta torna essa afirmação historicamente crítica?",
    alternativas: [
      "Quais medidas exatas Policleto usou e como reaplicá-las hoje?",
      "Que ideais de corpo e de cidadania foram naturalizados como norma — e quais corpos ficaram fora dela?",
      "Por que a cópia romana em mármore é menos perfeita que o bronze original perdido?",
      "Como o contrapposto cria a ilusão de movimento na figura?",
    ],
    correta: 1,
    comentario:
      "O contrapposto (D) é uma boa pergunta formal, mas não interroga a ideia de perfeição. O cânone articula proporção e normatividade: um corpo masculino, jovem, atlético e livre, numa pólis que excluía mulheres e escravizados da cidadania.",
    design:
      "Quais corpos são excluídos por medidas-padrão em ergonomia e design?",
    aula: 3,
  },
  {
    periodo: "Grécia",
    eixo: "Arquitetura",
    obra: {
      legenda:
        "Partenon, Acrópole de Atenas, 447–432 a.C. — Ictino, Calícrates e Fídias",
      arquivo: "The Parthenon in Athens.jpg",
      artigos: ["Parthenon"],
    },
    pergunta:
      "O Partenon costuma ser fotografado como ruína branca e autônoma. Qual montagem reabre sua dimensão histórica?",
    alternativas: [
      "Uma série de fotografias da ruína sob diferentes luzes do dia.",
      "Uma reconstituição digital do templo intacto e todo branco, como teria sido na origem.",
      "Imagens da policromia investigada, de seus usos como templo, igreja e mesquita, da explosão de 1687 e das disputas sobre os mármores levados a Londres.",
      "Uma comparação entre suas proporções e as de edifícios neoclássicos.",
    ],
    correta: 2,
    comentario:
      "A ruína atual é uma etapa da biografia do edifício. A reconstituição “branca” repete um mito: o templo e suas esculturas eram pintados. Fotografia, restauro e disputas de patrimônio moldam o que chamamos de “clássico”.",
    design:
      "Como um edifício — ou um site institucional — comunica pertencimento e exclusão?",
    aula: 3,
  },
  {
    periodo: "Grécia",
    eixo: "Imagem",
    obra: {
      legenda:
        "Cerâmica ática de figuras vermelhas (técnica surgida em Atenas c. 530 a.C.)",
      artigos: ["Red-figure pottery"],
    },
    pergunta:
      "Uma ânfora de figuras vermelhas distribui a cena ao redor do vaso. Qual problema surge ao apresentá-la apenas numa fotografia frontal?",
    alternativas: [
      "Perde-se a relação entre narrativa, rotação do objeto, uso e corporeidade do suporte.",
      "Perde-se a diferença técnica entre figuras vermelhas e figuras negras.",
      "Perde-se a informação sobre a cor original da argila.",
      "Perde-se a datação, que só pode ser feita observando o vaso inteiro.",
    ],
    correta: 0,
    comentario:
      "A fotografia isolada oculta o encontro sequencial com um objeto tridimensional, que era manuseado, girado e usado em banquetes, rituais e no comércio.",
    design:
      "Que histórias uma embalagem conta à medida que giramos o produto nas mãos?",
    aula: 3,
  },
  {
    periodo: "Grécia",
    eixo: "Crítica",
    obra: {
      legenda:
        "Apolo do Belvedere, cópia romana (c. 120–140 d.C.) de bronze grego atribuído a Leócares. Museus Vaticanos",
      artigos: ["Apollo Belvedere"],
    },
    pergunta:
      "Uma coleção online usa o Apolo do Belvedere como imagem da “beleza universal”. Qual crítica é a mais consistente?",
    alternativas: [
      "Afirmar que, para os padrões atuais, a escultura não é mais considerada bela.",
      "Lembrar que a peça é uma cópia romana, o que invalida qualquer análise sobre a Grécia.",
      "Propor trocar a imagem por outra escultura grega mais representativa do período.",
      "Mostrar que o ideal clássico é situado, mediado por cópias, restauros, seleções de museu e pela recepção posterior — como a de Winckelmann no século XVIII.",
    ],
    correta: 3,
    comentario:
      "A “universalidade” é produto da história de circulação e valorização dessas obras. Ser cópia não invalida a análise (B), mas exige incluir a cópia na história. Trocar de imagem (C) mantém intacto o problema.",
    design: "Como incluir outros corpos e referências num design system?",
    aula: 3,
  },

  // ───────────────────────── ROMA ─────────────────────────
  {
    periodo: "Roma",
    eixo: "Engenharia",
    obra: {
      legenda:
        "Panteão, Roma, c. 113–125 d.C. — cúpula de concreto com óculo central",
      artigos: ["Pantheon, Rome"],
    },
    pergunta:
      "A cúpula do Panteão impressiona por sua geometria. Que análise transforma a admiração formal em investigação tecnológica?",
    alternativas: [
      "Comparar a cúpula à de Santa Sofia para decidir qual é mais harmoniosa.",
      "Relacionar o concreto, a redução de espessura e de peso dos agregados em direção ao topo, a luz do óculo, a experiência espacial e a capacidade construtiva romana.",
      "Medir o diâmetro e compará-lo às cúpulas construídas no século XX.",
      "Concentrar-se no pórtico de colunas, que é a parte mais clássica do edifício.",
    ],
    correta: 1,
    comentario:
      "A forma é inseparável de materiais, técnica, luz e usos. A cúpula usa agregados mais leves e paredes mais finas à medida que sobe — uma decisão de engenharia que também é estética.",
    design:
      "Que infraestrutura invisível sustenta uma experiência pública fluida?",
    aula: 3,
  },
  {
    periodo: "Roma",
    eixo: "Imagem",
    obra: {
      legenda:
        "Patrício Torlonia, busto em mármore — cópia do séc. I d.C. de original de c. 80–70 a.C. Coleção Torlonia, Roma",
      artigos: ["Patrician Torlonia", "Roman sculpture"],
    },
    pergunta:
      "Em retratos romanos republicanos, rugas e sinais de idade são acentuados. Qual leitura evita tratar a imagem como uma fotografia neutra?",
    alternativas: [
      "Concluir que o escultor buscava registrar a aparência exata da pessoa, sem outra intenção.",
      "Atribuir as rugas ao desgaste da pedra ao longo dos séculos.",
      "Investigar o verismo como código de virtude, experiência e autoridade pública associado à elite republicana.",
      "Ler as marcas da idade como crítica do artista à pessoa retratada.",
    ],
    correta: 2,
    comentario:
      "A verossimilhança funciona como linguagem pública: rugas significam gravidade, serviço à república e autoridade dos mais velhos. Parecer real é, aqui, uma escolha retórica.",
    design:
      "Como fotos de perfil, avatares e retratos institucionais produzem credibilidade?",
    aula: 3,
  },
  {
    periodo: "Roma",
    eixo: "Narrativa",
    obra: {
      legenda:
        "Coluna de Trajano, Roma, 113 d.C. — friso helicoidal de cerca de 190 m sobre as guerras dácias",
      arquivo: "Trajan column (Rome) September 2015-2.jpg",
      artigos: ["Trajan's Column"],
    },
    pergunta:
      "O friso em espiral da Coluna de Trajano organiza uma longa sequência militar. Que problema de interface ele permite pensar por analogia, sem supor influência direta?",
    alternativas: [
      "Como o deslocamento de quem observa e a ordem das cenas condicionam o acesso a uma narrativa extensa.",
      "Como compactar toda a informação para que seja vista de um único ponto.",
      "Como um índice textual pode substituir a sequência de imagens.",
      "Como garantir que todos os detalhes sejam igualmente visíveis para qualquer público.",
    ],
    correta: 0,
    comentario:
      "Sequência e posição de leitura importam — embora seja debatido o quanto das cenas superiores era efetivamente visível a partir do chão. A analogia é útil justamente por não ser genealogia.",
    design:
      "Como uma pessoa percorre uma narrativa longa na tela — e o que ela deixa de ver?",
    aula: 3,
  },
  {
    periodo: "Roma",
    eixo: "Comparação",
    obra: {
      legenda:
        "Fórum Romano, Roma — ruínas de edifícios de diferentes séculos (séc. VII a.C.–IV d.C.)",
      artigos: ["Roman Forum"],
    },
    pergunta:
      "Ao comparar o Fórum Romano a uma praça atual, qual escolha evita reduzir os dois espaços a plantas baixas semelhantes?",
    alternativas: [
      "Comparar a disposição das colunas e a proporção dos espaços abertos.",
      "Comparar os materiais de construção e sua durabilidade.",
      "Comparar a quantidade de monumentos e estátuas em cada espaço.",
      "Analisar quem tinha acesso, as práticas de cidadania, a circulação, a propaganda e as exclusões em cada contexto.",
    ],
    correta: 3,
    comentario:
      "Espaços públicos são também regimes de pertencimento, poder e circulação. A forma semelhante pode abrigar práticas muito diferentes.",
    design:
      "Quem pode entrar, permanecer e falar num espaço público — físico ou digital?",
    aula: 3,
  },

  // ───────────────────────── MEDIEVAL ─────────────────────────
  {
    periodo: "Medieval",
    eixo: "Imagem e culto",
    obra: {
      legenda:
        "Cristo Pantocrator, ícone em encáustica sobre madeira, séc. VI. Mosteiro de Santa Catarina, Sinai",
      artigos: ["Christ Pantocrator (Sinai)"],
    },
    pergunta:
      "O ícone do Cristo Pantocrator pode ser descrito como “menos realista” que um retrato moderno. Por que essa hierarquia é insuficiente?",
    alternativas: [
      "Porque, observado com atenção, o ícone é mais naturalista do que a maioria dos retratos modernos.",
      "Porque presença, devoção, mediação ritual e estatuto da imagem podem importar mais do que a semelhança naturalista.",
      "Porque a pintura bizantina não tinha qualquer interesse pela anatomia humana.",
      "Porque o critério de realismo só se aplica corretamente à fotografia.",
    ],
    correta: 1,
    comentario:
      "Com Hans Belting, o estatuto social da imagem excede a classificação por estilos. O ícone era venerado, tocado, levado em procissão — sua eficácia não dependia de parecer um retrato.",
    design:
      "Como a função (culto, prova, propaganda, interface) muda a leitura de uma imagem?",
    aula: 4,
  },
  {
    periodo: "Medieval",
    eixo: "Arquitetura",
    obra: {
      legenda:
        "Catedral de Notre-Dame de Chartres, França — reconstruída a partir de 1194",
      artigos: ["Chartres Cathedral"],
    },
    pergunta:
      "Uma fotografia da Catedral de Chartres realça a fachada, mas omite a experiência de entrada. Que dimensão do edifício fica invisível?",
    alternativas: [
      "A existência de vitrais coloridos no interior.",
      "A diferença de estilo entre as duas torres da fachada.",
      "O percurso corporal entre portal, nave, luz, escala, ritos e imagens que orientam a atenção.",
      "A data de início da construção gótica.",
    ],
    correta: 2,
    comentario:
      "A arquitetura é experimentada no tempo e pelo movimento do corpo: limiar, nave, deslocamento em direção ao altar, mudança de luz.",
    design:
      "Que paralelos existem com arquitetura de informação e jornadas de navegação?",
    aula: 5,
  },
  {
    periodo: "Medieval",
    eixo: "Luz",
    obra: {
      legenda:
        "Notre-Dame de la Belle Verrière, vitral da Catedral de Chartres, séc. XII (Virgem) e XIII (moldura)",
      arquivo: "Chartres - cathédrale - ND de la belle verrière.JPG",
      artigos: ["Chartres Cathedral"],
    },
    pergunta:
      "Um vitral gótico aparece numa reprodução digital sobre fundo branco. O que precisa ser reintroduzido para interpretar sua ação no espaço?",
    alternativas: [
      "A incidência da luz, suas mudanças ao longo do dia e do ano e o efeito das cores no espaço compartilhado.",
      "A identificação de cada cena narrativa representada no vitral.",
      "As dimensões exatas de cada painel de vidro.",
      "A técnica de pintura com grisalha usada nos rostos.",
    ],
    correta: 0,
    comentario:
      "Cenas, medidas e técnica são informações valiosas, mas não devolvem a experiência. O vitral é luz colorida projetada num ambiente; fora dele, torna-se outra coisa.",
    design:
      "Como cor, transparência e luz reorganizam a atenção numa interface?",
    aula: 5,
  },
  {
    periodo: "Medieval",
    eixo: "Materialidade",
    obra: {
      legenda:
        "Livro de Kells, fólio 34r (monograma Chi-Rho), c. 800, pigmentos sobre velino. Trinity College, Dublin",
      artigos: ["Book of Kells"],
    },
    pergunta:
      "No Livro de Kells, a ornamentação ocupa intensamente a página. Qual leitura é mais rica para estudantes de design editorial?",
    alternativas: [
      "Tratar a ornamentação como ruído que dificultava o acesso ao texto sagrado.",
      "Avaliar a página segundo critérios atuais de legibilidade e contraste.",
      "Considerar o manuscrito um precursor direto do design gráfico moderno.",
      "Investigar a tensão entre palavra, imagem, ritmo de leitura, trabalho monástico e materialidade do códice.",
    ],
    correta: 3,
    comentario:
      "O livro era também objeto de culto, exibido em cerimônias: nem toda leitura era decodificação rápida. Manuscritos iluminados permitem discutir materialidade e regimes de atenção sem impor métricas contemporâneas.",
    design:
      "Como margens, capitulares e módulos podem inspirar a leitura digital?",
    aula: 5,
  },
  {
    periodo: "Medieval",
    eixo: "Global",
    obra: {
      legenda:
        "Santa Sofia, Constantinopla (Istambul), 532–537 — Antêmio de Trales e Isidoro de Mileto",
      arquivo: "Hagia Sophia Mars 2013.jpg",
      artigos: ["Hagia Sophia"],
    },
    pergunta:
      "Um panorama medieval reúne Chartres e Santa Sofia. Qual narrativa comparativa evita conceber a Idade Média como um bloco europeu homogêneo?",
    alternativas: [
      "Mostrar as duas como etapas sucessivas de um mesmo estilo cristão medieval.",
      "Situar tradições, geografias, usos e trocas específicas — incluindo as diferenças entre cristandades e a história de Santa Sofia como mesquita e museu.",
      "Comparar apenas as técnicas de abóbada e cúpula, por serem dados objetivos.",
      "Usar “medieval” como sinônimo de gótico, já que é o estilo mais conhecido do período.",
    ],
    correta: 1,
    comentario:
      "Santa Sofia é mais de seis séculos anterior a Chartres e pertence ao mundo bizantino. Comparar exige historicizar as tradições e suas trocas sem dissolvê-las numa linha única.",
    design:
      "Como prevenir uma curadoria (ou um banco de imagens) eurocêntrica?",
    aula: 5,
  },
  {
    periodo: "Medieval",
    eixo: "Ornamento",
    obra: {
      legenda:
        "Padrões geométricos na arte islâmica (exemplos de diferentes regiões e épocas)",
      artigos: ["Islamic geometric patterns"],
    },
    pergunta:
      "Ao observar uma composição geométrica da arte islâmica, o que é mais problemático afirmar sem investigar o contexto?",
    alternativas: [
      "Que ela apresenta uma organização matemática perceptível.",
      "Que padrões semelhantes aparecem em diferentes materiais, como azulejo, madeira e estuque.",
      "Que toda geometria decorre de uma proibição absoluta e uniforme de imagens figurativas.",
      "Que os padrões produzem ritmo visual e relações de simetria.",
    ],
    correta: 2,
    comentario:
      "Práticas anicônicas e figurativas variam entre épocas, regiões, encomendas e suportes — há abundante figuração em manuscritos e objetos de corte. Generalizações rígidas apagam essa diversidade.",
    design:
      "Como documentar com responsabilidade um padrão reaproveitado num projeto?",
    aula: 5,
  },

  // ───────────────────────── RENASCIMENTO ─────────────────────────
  {
    periodo: "Renascimento",
    eixo: "Perspectiva",
    obra: {
      legenda:
        "A Escola de Atenas, Rafael, 1509–1511, afresco. Stanza della Segnatura, Palácio Apostólico, Vaticano",
      arquivo: '"The School of Athens" by Raffaello Sanzio da Urbino.jpg',
      artigos: ["The School of Athens"],
    },
    pergunta:
      "Na Escola de Atenas, a perspectiva converge para Platão e Aristóteles. O que isso revela além da competência técnica de Rafael?",
    alternativas: [
      "A composição produz uma ordem intelectual e um lugar de observação, articulando espaço, autoridade e um projeto de conhecimento.",
      "A perspectiva serve apenas para criar profundidade, sem implicações simbólicas.",
      "Que a cena reproduz um encontro real entre filósofos de diferentes épocas.",
      "Que a perspectiva era usada para facilitar a leitura de quem estava distante.",
    ],
    correta: 0,
    comentario:
      "O dispositivo perspectivo é formal e também epistemológico: posiciona corpos e saberes, define um centro e uma hierarquia. A obra fica numa sala ligada à biblioteca e à justiça papal.",
    design: "Que ponto de vista uma interface escolhe para quem a usa?",
    aula: 7,
  },
  {
    periodo: "Renascimento",
    eixo: "Autoria",
    obra: {
      legenda:
        "A Última Ceia, Leonardo da Vinci, 1495–1498, têmpera e óleo sobre gesso. Santa Maria delle Grazie, Milão",
      artigos: ["The Last Supper (Leonardo)"],
    },
    pergunta:
      "A Última Ceia é frequentemente apresentada como realização individual de Leonardo. Qual pergunta aprofunda o estudo da autoria?",
    alternativas: [
      "Que traços de genialidade distinguem Leonardo de seus contemporâneos?",
      "Por que a obra se tornou uma das imagens mais reproduzidas do mundo?",
      "Qual o significado oculto da posição de cada apóstolo?",
      "Como a encomenda, o refeitório do convento, a técnica experimental, os colaboradores e séculos de restauro condicionaram a obra que vemos?",
    ],
    correta: 3,
    comentario:
      "A técnica experimental de Leonardo fez a pintura deteriorar-se rapidamente; o que vemos hoje resulta de sucessivas intervenções, a última concluída em 1999. Autoria renascentista envolve sistemas de trabalho, encomenda e conservação.",
    design: "Como creditar contribuições coletivas num projeto de design?",
    aula: 7,
  },
  {
    periodo: "Renascimento",
    eixo: "Imagem e ciência",
    obra: {
      legenda:
        "Homem Vitruviano, Leonardo da Vinci, c. 1490, pena e tinta sobre papel. Gallerie dell’Accademia, Veneza",
      arquivo: "Da Vinci Vitruve Luc Viatour.jpg",
      artigos: ["Vitruvian Man"],
    },
    pergunta:
      "O Homem Vitruviano relaciona figura, anotação e medida. Que leitura conecta o desenho ao debate atual sobre parâmetros de projeto?",
    alternativas: [
      "Tomar suas proporções como referência válida para o corpo humano contemporâneo.",
      "Examinar como um corpo exemplar se transforma em padrão — e quais variações ficam invisíveis nos sistemas normativos.",
      "Ler o desenho apenas como estudo artístico, sem relação com o texto que o acompanha.",
      "Tratar a figura como registro anatômico representativo da população do Renascimento.",
    ],
    correta: 1,
    comentario:
      "O desenho ilustra um texto de Vitrúvio que liga o corpo humano às proporções da arquitetura. Projetar a partir de um corpo idealizado implica escolhas políticas e de acessibilidade — o “homem-padrão” reaparece em manuais de ergonomia do século XX.",
    design:
      "Que desenhos ajudam a pensar antes de fabricar — e que corpos eles pressupõem?",
    aula: 7,
  },
  {
    periodo: "Renascimento",
    eixo: "Iconografia",
    obra: {
      legenda:
        "Primavera, Sandro Botticelli, c. 1480, têmpera sobre madeira. Galleria degli Uffizi, Florença",
      arquivo: "Sandro Botticelli - La Primavera - Google Art Project.jpg",
      artigos: ["Primavera (Botticelli)"],
    },
    pergunta:
      "Na Primavera de Botticelli, a multiplicidade de figuras favorece várias leituras. Qual atitude curatorial evita fechar prematuramente seus sentidos?",
    alternativas: [
      "Apresentar a interpretação neoplatônica mais citada como leitura definitiva.",
      "Deixar de lado o contexto humanista e a encomenda dos Médici, para não limitar a obra.",
      "Distinguir personagens identificáveis (Vênus, Mercúrio, as Graças), relações iconográficas documentadas e hipóteses interpretativas concorrentes.",
      "Afirmar que obras alegóricas não podem ser analisadas historicamente.",
    ],
    correta: 2,
    comentario:
      "Iconografia requer fontes e graus de certeza, sobretudo em programas alegóricos complexos. A pintura também ganhou outra vida como ícone de marca e estampa — história que pode entrar na curadoria.",
    design: "Como uma imagem histórica é transformada em ícone de marca?",
    aula: 7,
  },
  {
    periodo: "Renascimento",
    eixo: "Representação",
    obra: {
      legenda: "A Escola de Atenas, Rafael, 1509–1511 — estrutura compositiva",
      arquivo: '"The School of Athens" by Raffaello Sanzio da Urbino.jpg',
      artigos: ["The School of Athens"],
    },
    pergunta:
      "Um estudante aproxima a Escola de Atenas de um dashboard organizado em grid. Qual justificativa seria mais convincente?",
    alternativas: [
      "Ambos usam simetria, o que demonstra a permanência de uma mesma regra visual há cinco séculos.",
      "Analisar como eixos, hierarquia, agrupamentos e percurso do olhar estruturam interpretações, explicitando as diferenças de contexto e função.",
      "Copiar a arquitetura pintada para dar ao dashboard um “estilo renascentista”.",
      "Remover as legendas para que as duas imagens pareçam equivalentes.",
    ],
    correta: 1,
    comentario:
      "Analogia formal só vira análise crítica quando produz diferenças e relações verificáveis. A alternativa A parece analítica, mas transforma semelhança em lei.",
    design:
      "Que decisões de enquadramento governam o olhar num painel de dados?",
    aula: 7,
  },

  // ───────────────────────── MANEIRISMO ─────────────────────────
  {
    periodo: "Maneirismo",
    eixo: "Forma",
    obra: {
      legenda:
        "Madona do Pescoço Longo, Parmigianino, 1534–1540, óleo sobre madeira (inacabada). Galleria degli Uffizi, Florença",
      artigos: ["Madonna with the Long Neck"],
    },
    pergunta:
      "Na Madona do Pescoço Longo, as proporções excedem a anatomia esperada. Qual interpretação evita rotular o Maneirismo como “Renascimento malfeito”?",
    alternativas: [
      "Explicar as distorções pelo fato de a pintura ter ficado inacabada.",
      "Supor que o artista desconhecia as regras de proporção da geração anterior.",
      "Classificar as figuras alongadas como caricaturas involuntárias.",
      "Considerar alongamento e instabilidade como escolhas expressivas que tensionam convenções herdadas.",
    ],
    correta: 3,
    comentario:
      "A obra está de fato inacabada (ao fundo, uma coluna sem capitel), mas isso não explica o alongamento das figuras. Alterar a norma pode ser decisão poética — elegância, artifício, estranheza — e não incapacidade técnica.",
    design: "Quando romper a regularidade visual fortalece uma narrativa?",
    aula: 7,
  },
  {
    periodo: "Maneirismo",
    eixo: "Análise",
    obra: {
      legenda:
        "Deposição, Jacopo Pontormo, 1525–1528, óleo sobre madeira. Capela Capponi, Santa Felicita, Florença",
      artigos: [
        "The Deposition from the Cross (Pontormo)",
        "Deposition from the Cross (Pontormo)",
      ],
    },
    pergunta:
      "A Deposição de Pontormo apresenta corpos entrelaçados num espaço difícil de estabilizar. Qual pergunta examina esse efeito com mais precisão?",
    alternativas: [
      "Onde está o ponto de fuga que organiza a profundidade da cena?",
      "Como cores ácidas, torções, apoios ambíguos e relações entre corpos deslocam a expectativa de equilíbrio?",
      "Quantas figuras são necessárias para sustentar o corpo de Cristo?",
      "Qual episódio bíblico exato a pintura representa?",
    ],
    correta: 1,
    comentario:
      "Não há cruz, sepulcro nem chão claro: o modo de composição produz uma experiência de instabilidade e continuidade entre as figuras. Procurar o ponto de fuga (A) aplica um protocolo que a obra justamente evita.",
    design: "Como criar tensão visual sem comprometer a legibilidade?",
    aula: 7,
  },

  // ───────────────────────── BARROCO ─────────────────────────
  {
    periodo: "Barroco",
    eixo: "Dramatização",
    obra: {
      legenda:
        "A Vocação de São Mateus, Caravaggio, 1599–1600, óleo sobre tela. Capela Contarelli, San Luigi dei Francesi, Roma",
      arquivo: "Caravaggio — The Calling of Saint Matthew.jpg",
      artigos: ["The Calling of Saint Matthew"],
    },
    pergunta:
      "Na Vocação de São Mateus, a luz orienta a leitura da ação. Que interpretação vai além de dizer que Caravaggio “usa contraste”?",
    alternativas: [
      "A luz reproduz com fidelidade a iluminação de uma janela real da taverna.",
      "O fundo escuro serve sobretudo para economizar tinta e trabalho.",
      "A direção da luz, os gestos e as zonas de sombra constroem uma experiência de reconhecimento e chamado.",
      "O claro-escuro é um traço de estilo pessoal, sem relação com o tema.",
    ],
    correta: 2,
    comentario:
      "A luz entra na mesma direção do gesto de Cristo e encontra o grupo à mesa: ela é instrumento de focalização e dramatização, não só atributo estilístico. Há ainda o debate sobre qual figura é Mateus.",
    design:
      "O que um contraste extremo faz com a hierarquia visual de uma tela?",
    aula: 7,
  },
  {
    periodo: "Barroco",
    eixo: "Experiência",
    obra: {
      legenda:
        "Êxtase de Santa Teresa, Gian Lorenzo Bernini, 1647–1652, mármore. Capela Cornaro, Santa Maria della Vittoria, Roma",
      artigos: ["Ecstasy of Saint Teresa"],
    },
    pergunta:
      "No Êxtase de Santa Teresa, a experiência envolve escultura, arquitetura e luz. O que se perde ao recortar apenas o rosto da santa?",
    alternativas: [
      "A encenação espacial — luz natural oculta, raios dourados, camarotes com a família Cornaro — e o lugar do observador nessa cena teatral.",
      "A identificação do mármore como material da escultura.",
      "A expressão facial, que é o centro emocional da obra.",
      "A classificação cronológica da peça como barroca.",
    ],
    correta: 0,
    comentario:
      "A obra integra as artes e posiciona o corpo do observador numa situação espacial — Bernini inclui até “espectadores” esculpidos nas laterais. O recorte preserva o rosto (C), mas perde o dispositivo.",
    design:
      "Como projetar uma experiência que muda conforme o percurso de quem a atravessa?",
    aula: 7,
  },
  {
    periodo: "Barroco",
    eixo: "Olhar",
    obra: {
      legenda:
        "As Meninas, Diego Velázquez, 1656, óleo sobre tela. Museo del Prado, Madri",
      arquivo:
        "Las Meninas, by Diego Velázquez, from Prado in Google Earth.jpg",
      artigos: ["Las Meninas"],
    },
    pergunta:
      "As Meninas questiona a posição de quem vê. Qual pergunta explicita melhor esse problema de representação?",
    alternativas: [
      "Quem são, nominalmente, as personagens retratadas na sala?",
      "Que técnica de pincelada Velázquez usou nos tecidos?",
      "Por que o pintor se incluiu no quadro, se ele não era nobre?",
      "Quem olha quem, de que lugar, e como tela, espelho e o espaço fora do quadro reorganizam essa relação?",
    ],
    correta: 3,
    comentario:
      "Identificar as personagens é um primeiro passo, mas não o problema. A obra põe em jogo presença, representação, autorrepresentação e o próprio dispositivo do olhar — o espelho ao fundo sugere que o lugar do observador é o dos reis.",
    design:
      "Que lugar uma interface atribui a quem a usa — e quem fica fora do quadro?",
    aula: 8,
  },
  {
    periodo: "Barroco",
    eixo: "Colonialidade",
    obra: {
      legenda:
        "Profetas do Santuário do Bom Jesus de Matosinhos, Congonhas (MG), atribuídos a Aleijadinho e oficina, 1800–1805, pedra-sabão",
      artigos: ["Sanctuary of Bom Jesus de Congonhas", "Aleijadinho"],
    },
    pergunta:
      "Uma foto dos Profetas de Congonhas circula como “obra de Aleijadinho”, sem mencionar oficina ou contexto colonial. Que revisão é necessária?",
    alternativas: [
      "Tratar a atribuição como fato simples, já que o artista é amplamente reconhecido.",
      "Investigar atribuição, trabalho de oficina (incluindo escravizados e libertos), encomenda religiosa, relações coloniais e circulação da imagem.",
      "Evitar qualquer comparação com o Barroco europeu, para não submeter a obra a modelos externos.",
      "Destacar a biografia trágica do artista como chave principal de interpretação.",
    ],
    correta: 1,
    comentario:
      "Em contexto colonial, autoria, trabalho e redes de encomenda exigem investigação cuidadosa. A biografia mitificada (D) costuma ocupar o lugar da análise; e a comparação com a Europa (C) é útil se mostrar apropriações e transformações.",
    design:
      "Que repertórios foram apropriados e transformados — e quem recebe crédito por isso?",
    aula: 7,
  },

  // ───────────────────────── ROCOCÓ ─────────────────────────
  {
    periodo: "Rococó",
    eixo: "Visualidade",
    obra: {
      legenda:
        "O Balanço, Jean-Honoré Fragonard, c. 1767, óleo sobre tela. Wallace Collection, Londres",
      arquivo: "Fragonard, The Swing.jpg",
      artigos: ["The Swing (Fragonard)"],
    },
    pergunta:
      "Em O Balanço, de Fragonard, o jardim parece um espaço de puro prazer. Qual interpretação considera a construção social dessa cena?",
    alternativas: [
      "A pintura documenta um costume comum a todas as classes na França do século XVIII.",
      "O jardim é uma paisagem realista, observada ao ar livre pelo pintor.",
      "A composição encena desejo, olhar, sociabilidade aristocrática e códigos de privilégio — não apenas decoração agradável.",
      "A leveza do Rococó indica ausência de qualquer conteúdo social ou moral.",
    ],
    correta: 2,
    comentario:
      "A cena envolve quem olha (o jovem escondido sob a saia), quem empurra o balanço e quem é exibida. A leveza rococó pode ser analisada como encenação de relações de classe e de gênero.",
    design: "Como o ornamento comunica distinção social?",
    aula: 10,
  },

  // ───────────────────────── NEOCLASSICISMO ─────────────────────────
  {
    periodo: "Neoclassicismo",
    eixo: "Política",
    obra: {
      legenda:
        "A Morte de Marat, Jacques-Louis David, 1793, óleo sobre tela. Museus Reais de Belas-Artes da Bélgica, Bruxelas",
      arquivo:
        "Jacques-Louis David - Marat assassinated - Google Art Project 2.jpg",
      artigos: ["The Death of Marat"],
    },
    pergunta:
      "A Morte de Marat, de David, mobiliza uma linguagem visual austera. Qual leitura explica sua eficácia política?",
    alternativas: [
      "Recursos compositivos e citações à tradição religiosa (como a Pietà) elevam um episódio contemporâneo ao estatuto de imagem exemplar e mobilizadora.",
      "A austeridade demonstra que David evitou tomar partido e apenas registrou o fato.",
      "A pintura funciona como um laudo do crime, útil à investigação da época.",
      "Sua força depende sobretudo da inscrição escrita na caixa de madeira.",
    ],
    correta: 0,
    comentario:
      "David era deputado jacobino e amigo de Marat. A composição limpa, o braço pendente e a luz transformam o assassinato num martírio revolucionário — forma e circulação fazem do acontecimento um símbolo político.",
    design:
      "Como uma instituição mobiliza formas do passado para legitimar o presente?",
    aula: 10,
  },
  {
    periodo: "Neoclassicismo",
    eixo: "Gênero e cânone",
    obra: {
      legenda:
        "O Juramento dos Horácios, Jacques-Louis David, 1784, óleo sobre tela. Museu do Louvre, Paris",
      artigos: ["Oath of the Horatii"],
    },
    pergunta:
      "No Juramento dos Horácios, a clareza dos grupos e dos gestos organiza um conflito. Qual interpretação evidencia a dimensão ética e política da obra?",
    alternativas: [
      "A obra reproduz fielmente uma cena descrita em detalhe pelos historiadores romanos.",
      "A imagem é sobretudo um exercício de anatomia e de composição em friso.",
      "O quadro valoriza a vida privada e familiar em oposição ao Estado.",
      "A oposição entre homens rígidos que juram dever público e mulheres curvadas no luto constrói uma moral cívica — e uma divisão de gênero — historicamente situada.",
    ],
    correta: 3,
    comentario:
      "O juramento não aparece nas fontes antigas: é invenção de David. A apropriação da Antiguidade produz argumentos sobre virtude e cidadania, e distribui papéis: ação aos homens, afeto às mulheres.",
    design: "O que uma estética “institucional” procura naturalizar?",
    aula: 10,
  },

  // ───────────────────────── ROMANTISMO ─────────────────────────
  {
    periodo: "Romantismo",
    eixo: "Sublime",
    obra: {
      legenda:
        "Caminhante sobre o Mar de Névoa, Caspar David Friedrich, c. 1818, óleo sobre tela. Hamburger Kunsthalle",
      artigos: ["Wanderer above the Sea of Fog"],
    },
    pergunta:
      "No Caminhante sobre o Mar de Névoa, a figura está de costas. Como essa escolha transforma a posição do observador?",
    alternativas: [
      "Ela esconde a identidade de um retratado que não queria ser reconhecido.",
      "Ela convida a ocupar imaginariamente aquele ponto de vista e tensiona domínio da paisagem, subjetividade e desconhecido.",
      "Ela mostra que a paisagem é o único tema da obra e a figura é secundária.",
      "Ela transforma a pintura num registro topográfico preciso de uma montanha.",
    ],
    correta: 1,
    comentario:
      "A figura de costas (Rückenfigur) faz a mediação entre quem vê e a paisagem, sem reduzi-la a cenário. A paisagem, aliás, é composta a partir de vários estudos, e não de um único lugar.",
    design: "Como o design pode provocar contemplação — ou desorientação?",
    aula: 10,
  },
  {
    periodo: "Romantismo",
    eixo: "Poder",
    obra: {
      legenda:
        "A Liberdade Guiando o Povo, Eugène Delacroix, 1830, óleo sobre tela. Museu do Louvre, Paris",
      artigos: ["Liberty Leading the People"],
    },
    pergunta:
      "A Liberdade Guiando o Povo combina figura alegórica e corpos reconhecíveis da Paris de 1830. Qual tensão é decisiva para interpretá-la?",
    alternativas: [
      "A pretensão de registrar a Revolução de Julho com neutralidade jornalística.",
      "A recusa completa de qualquer repertório clássico.",
      "A aproximação entre evento político, alegoria nacional e construção seletiva de quem conta como “povo”.",
      "A ausência de violência, que torna a cena uma celebração pacífica.",
    ],
    correta: 2,
    comentario:
      "A tela é imagem de revolução e também construção de uma representação do coletivo: quem aparece, quem lidera, como os mortos ocupam o primeiro plano. A Liberdade em si tem algo de estátua clássica.",
    design:
      "Como imagens públicas constroem um sujeito coletivo — e quem fica de fora?",
    aula: 10,
  },
  {
    periodo: "Romantismo",
    eixo: "Comparação",
    obra: {
      legenda:
        "A Balsa da Medusa, Théodore Géricault, 1818–1819, óleo sobre tela, 4,9 × 7,2 m. Museu do Louvre, Paris",
      artigos: ["The Raft of the Medusa"],
    },
    pergunta:
      "Comparada à pintura de história neoclássica, o que ilumina melhor a ruptura romântica de A Balsa da Medusa?",
    alternativas: [
      "A monumentalização dramática de uma catástrofe recente e politicamente incômoda, em vez de uma lição heroica situada na Antiguidade.",
      "O abandono das composições em pirâmide herdadas da tradição acadêmica.",
      "A escolha de um formato pequeno, adequado a interiores burgueses.",
      "A pintura feita de imaginação, sem qualquer pesquisa documental.",
    ],
    correta: 0,
    comentario:
      "Géricault entrevistou sobreviventes, construiu uma maquete da balsa e estudou cadáveres — e manteve composições piramidais. A ruptura está em transformar um naufrágio causado por incompetência do governo num problema público.",
    design:
      "Como dar visibilidade a falhas e responsabilidades institucionais numa peça de comunicação?",
    aula: 10,
  },

  // ───────────────────────── REALISMO ─────────────────────────
  {
    periodo: "Realismo",
    eixo: "Trabalho",
    obra: {
      legenda:
        "Os Quebradores de Pedra, Gustave Courbet, 1849 — destruída em 1945; conhecida por reproduções fotográficas",
      artigos: ["The Stone Breakers"],
    },
    pergunta:
      "Os Quebradores de Pedra, de Courbet, só são conhecidos por reproduções de uma obra destruída. Que implicação isso tem para o estudo da imagem?",
    alternativas: [
      "As fotografias permitem reconstruir com segurança toda a experiência material do original.",
      "A destruição impede qualquer pergunta histórica sobre a obra.",
      "Por ser realista, a imagem dispensa interpretação política.",
      "É preciso distinguir obra original, documentação sobrevivente e efeitos da perda — além de analisar a representação do trabalho.",
    ],
    correta: 3,
    comentario:
      "A pintura foi destruída durante a Segunda Guerra Mundial. Reprodução não equivale à materialidade do original (escala, textura, cor); a história da conservação e da perda integra a interpretação.",
    design:
      "Que trabalhos e trabalhadores ficam fora das imagens de produtos e serviços?",
    aula: 10,
  },
  {
    periodo: "Realismo",
    eixo: "Vida cotidiana",
    obra: {
      legenda:
        "As Respigadoras, Jean-François Millet, 1857, óleo sobre tela. Musée d’Orsay, Paris",
      artigos: ["The Gleaners"],
    },
    pergunta:
      "Em As Respigadoras, de Millet, três mulheres ocupam o primeiro plano. Qual leitura é mais forte do que “a obra representa camponesas”?",
    alternativas: [
      "Ver a cena como idealização bucólica e harmoniosa da vida no campo.",
      "Examinar como escala, repetição dos gestos, horizonte e economia agrária tornam visível uma relação social de trabalho.",
      "Interpretar as figuras como alegorias das estações do ano.",
      "Concentrar-se na paleta de cores terrosas como marca do estilo do pintor.",
    ],
    correta: 1,
    comentario:
      "Respigar era recolher as sobras da colheita — direito concedido aos mais pobres. Em contraste, ao fundo, a colheita farta e o capataz a cavalo. O realismo articula descrição do cotidiano e desigualdade social.",
    design:
      "Que atividades são tornadas invisíveis numa imagem de marca ou de produto?",
    aula: 10,
  },
  {
    periodo: "Realismo",
    eixo: "Fotografia",
    obra: {
      legenda:
        "Boulevard du Temple, Louis Daguerre, 1838, daguerreótipo (imagem invertida lateralmente, como todo daguerreótipo)",
      arquivo: "Boulevard du Temple by Daguerre.jpg",
      artigos: ["Boulevard du Temple (photograph)"],
    },
    pergunta:
      "No daguerreótipo do Boulevard du Temple, uma rua movimentada parece vazia — só um homem parado, engraxando os sapatos, ficou registrado. Que problema técnico-social isso permite formular?",
    alternativas: [
      "Que a fotografia nasceu como reprodução automática, sem duração nem escolhas.",
      "Que a rua estava de fato deserta naquela manhã.",
      "Que o tempo de exposição seleciona o que se torna visível, condicionando a aparência “documental” do espaço urbano.",
      "Que a fotografia não transformou a experiência histórica do olhar.",
    ],
    correta: 2,
    comentario:
      "Os minutos de exposição apagaram carruagens e passantes; só quem ficou imóvel permaneceu. Tecnologia registra e filtra ao mesmo tempo: duração, ponto de vista e química decidem o arquivo.",
    design:
      "Como a IA generativa reabre os debates sobre prova, registro e representação?",
    aula: 10,
  },
  {
    periodo: "Realismo",
    eixo: "Crítica",
    obra: {
      legenda:
        "Um Enterro em Ornans, Gustave Courbet, 1849–1850, óleo sobre tela, 3,1 × 6,6 m. Musée d’Orsay, Paris",
      artigos: ["A Burial at Ornans"],
    },
    pergunta:
      "Em Um Enterro em Ornans, de Courbet, pessoas comuns ocupam um formato monumental. Qual deslocamento isso produz?",
    alternativas: [
      "A escala antes reservada a grandes temas históricos é transferida a um acontecimento ordinário, interrogando a hierarquia dos assuntos.",
      "A obra mostra que o Realismo abandona qualquer decisão de composição.",
      "O funeral é uma alegoria de um episódio da mitologia clássica.",
      "O grande formato confirma que só cerimônias religiosas mereciam telas monumentais.",
    ],
    correta: 0,
    comentario:
      "Cerca de 3 × 6,6 m para um enterro numa cidade do interior, com moradores identificáveis: a escolha da escala contesta a separação entre “grandes temas” e vida social comum — e causou escândalo no Salão de 1850–51.",
    design:
      "Que escolhas de escala fazem um gráfico ou uma página parecerem neutros — ou importantes?",
    aula: 10,
  },

  // ───────────────────────── TEORIA E MÉTODO ─────────────────────────
  {
    periodo: "Teoria e método",
    eixo: "Historiografia",
    obra: {
      legenda:
        "Página de rosto de Le Vite, de Giorgio Vasari (1550/1568) — matriz da narrativa da arte como progresso",
      arquivo: "Vite.jpg",
      artigos: [
        "Lives of the Most Excellent Painters, Sculptors, and Architects",
      ],
    },
    pergunta:
      "Um manual organiza a arte da Pré-História ao Realismo como progresso contínuo rumo à semelhança fotográfica — narrativa que remonta a Vasari. Qual objeção historiográfica é mais convincente?",
    alternativas: [
      "A cronologia deve ser abandonada por completo na pesquisa histórica.",
      "Todas as culturas produzem imagens com os mesmos propósitos, então não há progresso.",
      "A narrativa é correta para a Europa, bastando acrescentar capítulos sobre outras regiões.",
      "A narrativa transforma um critério situado em medida universal, apagando funções, técnicas e sistemas visuais distintos.",
    ],
    correta: 3,
    comentario:
      "Comparar estilos não obriga a adotar um eixo evolutivo único. “Acrescentar capítulos” (C) mantém a régua intacta; o problema está no próprio critério de medida.",
    design: "Como representar temporalidades não lineares numa linha do tempo?",
    aula: 5,
  },
  {
    periodo: "Teoria e método",
    eixo: "Atlas",
    obra: {
      legenda:
        "Laocoonte e seus filhos, mármore, c. séc. I a.C.–I d.C. Museus Vaticanos — exemplo de “fórmula de páthos” estudada por Warburg",
      arquivo: "Laocoon Pio-Clementino Inv1059-1064-1067.jpg",
      artigos: ["Laocoön and His Sons"],
    },
    pergunta:
      "Ao aproximar o Laocoonte de uma campanha publicitária atual com corpos em contorção, o que transforma o painel de referências numa investigação warburguiana?",
    alternativas: [
      "A coincidência das poses, suficiente para mostrar que a imagem antiga sobrevive.",
      "Uma hipótese argumentada sobre a sobrevivência de gestos ou fórmulas visuais, acompanhada de diferenças, contextos e fontes.",
      "A exclusão da cronologia, para que as imagens dialoguem livremente.",
      "A afirmação de que a escultura causou diretamente a campanha, mesmo sem documentos.",
    ],
    correta: 1,
    comentario:
      "Constelações são dispositivos de pesquisa: exigem seleção justificada, e não só semelhança. A sobrevivência (Nachleben) é uma hipótese a sustentar, não uma constatação automática.",
    design:
      "Que argumento aparece quando você muda duas imagens de posição no painel?",
    aula: 9,
  },
  {
    periodo: "Teoria e método",
    eixo: "Crítica feminista",
    obra: {
      legenda:
        "Autorretrato como Alegoria da Pintura, Artemisia Gentileschi, c. 1638–1639, óleo sobre tela. Royal Collection, Reino Unido",
      arquivo:
        "Self-portrait as the Allegory of Painting (La Pittura) - Artemisia Gentileschi.jpg",
      artigos: ["Self-Portrait as the Allegory of Painting"],
    },
    pergunta:
      "Se um atlas de arte mostra apenas “grandes mestres”, que pergunta inspirada em Linda Nochlin muda a investigação?",
    alternativas: [
      "Quais artistas mulheres foram tão geniais quanto os grandes mestres?",
      "Como reproduzir os critérios dos museus sem questioná-los?",
      "Que instituições, formação, exclusões e oportunidades produziram a desigualdade de acesso ao reconhecimento artístico?",
      "Como manter a análise estritamente formal, sem considerar gênero, trabalho e poder?",
    ],
    correta: 2,
    comentario:
      "A alternativa A parece feminista, mas é a resposta que Nochlin recusa: procurar “gênios esquecidos” mantém o mito do gênio. O cânone é estruturado por condições de formação (como o acesso ao modelo vivo) e de circulação. Artemisia, por exemplo, pôde pintar porque era filha de pintor.",
    design:
      "Quem recebe crédito numa equipe de criação — e quem tem acesso à formação?",
    aula: 3,
  },
  {
    periodo: "Teoria e método",
    eixo: "Verificação",
    obra: {
      legenda:
        "O Nascimento de Vênus, Sandro Botticelli, c. 1485. Galleria degli Uffizi — tema da tese de Aby Warburg (1893)",
      artigos: ["The Birth of Venus"],
    },
    pergunta:
      "Um podcast gerado por IA atribui a Warburg, sobre o Nascimento de Vênus, uma frase que não aparece na leitura indicada. Qual conduta corresponde ao método da disciplina?",
    alternativas: [
      "Confrontar a afirmação com a fonte, registrar a divergência, explicitar a incerteza e corrigir a atribuição.",
      "Manter a frase, já que ela é coerente com as ideias gerais de Warburg.",
      "Pedir à mesma IA que confirme se a frase é verdadeira.",
      "Remover qualquer citação de Warburg do trabalho para evitar erros.",
    ],
    correta: 0,
    comentario:
      "Uma frase plausível não é uma frase documentada; e perguntar à mesma ferramenta não é verificação independente. O uso crítico de IA depende de rastreabilidade e de confronto com as fontes.",
    design: "Como indicar certeza, fonte e lacunas numa resposta automatizada?",
    aula: 6,
  },
  {
    periodo: "Teoria e método",
    eixo: "Design",
    obra: {
      legenda:
        "Êxtase de Santa Teresa, Bernini, 1647–1652 — gesto barroco de êxtase em diálogo com a fotografia publicitária",
      artigos: ["Ecstasy of Saint Teresa"],
    },
    pergunta:
      "Um Atlas Mnemosyne estudantil aproxima a pose de uma santa barroca de uma fotografia publicitária. Qual fechamento converte a montagem em reflexão projetual?",
    alternativas: [
      "Reunir as duas imagens sob o mesmo rótulo estilístico, como “barroco contemporâneo”.",
      "Concluir que não há diferença entre experiência sagrada e apelo comercial.",
      "Apagar autoria e contexto para que a referência possa ser usada livremente.",
      "Explicitar escolhas de enquadramento, circulação e afeto, reconhecer as assimetrias históricas e propor uma decisão concreta de design.",
    ],
    correta: 3,
    comentario:
      "A montagem crítica ganha força quando os critérios da comparação se transformam em decisões projetuais documentadas — e não em rótulos ou em apropriação sem origem.",
    design:
      "O que o objeto histórico muda, concretamente, na sua forma de projetar?",
    aula: 9,
  },
];
