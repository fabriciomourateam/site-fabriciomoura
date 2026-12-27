// Conteúdo padrão do site. O CMS (/admin) salva uma cópia editável deste objeto.
// Nos textos: **palavra** = negrito (nos títulos grandes = amarelo). Enter = quebra de linha.
const resA = ["12", "13", "14", "15", "16", "17", "11"];
const resB = ["2", "3", "4", "5", "6", "7", "8", "9", "1"];
const ALT_RES = "Antes e depois de aluno do Time Fabricio Moura";

export const DEFAULT_CONTENT = {
  seo: {
    title: "Fabricio Moura | Nutrição e Treinamento",
    description: "Consiga um físico forte e definido, sem treinos malucos, sem abrir mão de comer o que você gosta e sem passar fome!",
  },
  contato: {
    whatsapp: "5511914849797",
    // msgAgendar propositalmente igual à msgPadrao (o dono quer a mesma mensagem em todos os botões, como no WordPress).
    msgPadrao: "{cod} Oi Fabricio!! Vim através do seu site! Gostaria de saber como funciona seu acompanhamento.",
    msgAgendar: "{cod} Oi Fabricio!! Vim através do seu site! Gostaria de saber como funciona seu acompanhamento.",
    instagram: "https://www.instagram.com/fabriciomourateam/",
  },
  rastreio: {
    // GTM-NVTZQGZ2 é OBRIGATÓRIO: é ele que dispara a conversão "Botão WhatsApp" do Google Ads
    // (AW-16613160058, ação principal das campanhas) e o Pixel da Meta. Removê-lo em 24/09/2026
    // zerou as conversões e derrubou os leads do Google. Ver CLAUDE.md > Rastreamento.
    gtm: "GTM-NVTZQGZ2",
    googleTag: "",
    metaPixel: "",
  },
  hero: {
    titulo: "Perca gordura ganhando músculo",
    subtitulo: "Conquiste a definição que sempre sonhou em um tempo recorde!",
    texto: "Você vai **conseguir um físico forte e definido,** sem treinos malucos, sem abrir mão de comer o que você gosta e sem passar fome!",
    chamada: "Clique abaixo para saber como funciona!",
    botao: "Agendar um horário",
    abre: "Abre o WhatsApp com a mensagem pronta",
    imgDesktop: { src: "/img/hero-desktop.png", w: 1600, h: 900 },
    imgMobile: { src: "/img/hero-mobile.png", w: 676, h: 682 },
    alt: "Fabricio Moura, Consultoria Premium: transformo o seu corpo em 06 meses",
  },
  dor: {
    titulo: "Eu sei que você não está feliz com seus resultados e eu posso te ajudar!",
    perguntas: "Sua **autoestima** está péssima e você se sente **sem motivação**?\nTem dificuldades em seguir sua **dieta**, pois ela é totalmente fora da sua realidade?\nSeu **treino** não está fazendo nenhum efeito?",
    texto: "Esses problemas são mais comuns do que você imagina e é **por causa deles** que você **não consegue** ter o corpo que tanto deseja!",
    botao: "Quero saber como funciona",
  },
  prova: {
    titulo: "99 kg antes. 99 kg depois.",
    texto: "O peso é o mesmo, **o corpo não**. Arraste e veja outros alunos do Time.",
    botao: "Quero começar a minha mudança",
  },
  resultados1: resA.map((n) => ({ src: `/img/res-a-${n}.png`, w: 1080, h: 1920, alt: ALT_RES })),
  impede: {
    titulo: "Eu sei o que impede os seus resultados:",
    texto: "**Alcançar o físico que você deseja vai além de prescrições genéricas!**\n\nA origem de toda essa dificuldade está na falta de um acompanhamento personalizado e de alguém que esteja ao seu lado durante todo o processo.\nAlguém que te faça ter **RESULTADO DE VERDADE,** de maneira **MAIS RÁPIDA** e **MAIS FÁCIL!**",
    botao: "Quero saber como funciona",
  },
  resultados2: resB.map((n) => ({ src: `/img/res-b-${n}.png`, w: 1080, h: 1220, alt: ALT_RES })),
  incluso: {
    titulo: "Veja tudo que estará\nincluso no seu **acompanhamento**",
    cardTitulo: "Consultoria\nPremium",
    itens: [
      "Acompanhamento de Perto",
      "Planejamento Alimentar",
      "Planejamento de Treino",
      "Suplementação e Manipulados",
      "Aplicativo de Dieta",
      "Aplicativo de Treino com Vídeos",
      "Avaliação Física Periódica",
      "Suporte diário pelo WhatsApp",
      "Acesso a Comunidade VIP do Time",
      "Área de Membros Exclusiva",
      "Análise de Exames Laboratoriais",
      "Bioimpedância Digital",
    ],
    // Cartões de arrastar (Incluso.jsx). itens = posições da lista acima que aparecem em cada um (os 12 aparecem uma vez).
    capitulos: [
      { nome: "Dieta", tela: "dieta", texto: "Montada para a sua rotina, com trocas na hora.", itens: [1, 3, 4] },
      { nome: "Treino", tela: "treino", texto: "Vídeo de cada exercício e cargas anotadas.", itens: [2, 5] },
      { nome: "Evolução", tela: "evolucao", texto: "Seu corpo mudando mês a mês.", itens: [6, 10, 11] },
      { nome: "Time", tela: "time", texto: "Um time inteiro treinando com você.", itens: [0, 7, 8, 9] },
    ],
    nota: "Telas do aplicativo com dados de exemplo.",
    botao: "Eu quero agendar um horário",
  },
  // Filme do aplicativo: primeiro cartão do incluso. Só baixa quando a pessoa chega perto dele.
  filme: {
    nome: "Tudo no seu celular",
    itens: ["Dieta montada para a sua rotina", "Treino com vídeo de cada exercício", "Avaliação todo mês", "Suporte no WhatsApp"],
    src: "/video/app-celular.mp4", capa: "/video/app-celular.webp",
  },
  quemE: {
    titulo: "Quem é\nFabricio Moura?",
    texto: "Empresário, construiu um **ecossistema todo voltado para os alunos do Time**, unindo nutrição e treinamento no processo, já ajudou mais de **2.000 pessoas** a chegarem no objetivo que buscavam, alcançando um físico estético e saudável!",
    numeros: [
      { n: "+18", t: "anos de experiência prática" },
      { n: "+12", t: "títulos no BodyBuilding" },
      { n: "2", t: "formações e diversas especializações" },
    ],
    especTitulo: "Especializações do Time:",
    espec: ["BodyBuilding Coach", "Compulsão alimentar", "Ansiedade e emagrecimento", "Hipertrofia e ganho muscular"],
    conquista: "Mais de **12 Títulos no BodyBuilding**",
    fechamento: "Com mais de **18 anos de experiência prática** na área, minha vida inteira tive a musculação, a alimentação e a qualidade de vida como base.",
    convite: "E hoje estou aqui pra te convidar para entrar no Time e ter sua vida totalmente transformada!",
    foto: { src: "/img/fabricio-palco.webp", w: 640, h: 910 },
    fotoAlt: "Fabricio Moura em foto de fisiculturismo",
    botao: "Quero fazer parte do time de resultados",
  },
  faq: [
    { q: "Qual o diferencial de sua consultoria?", a: "O acompanhamento de perto nos traz uma proximidade muito maior, além disso meu olhar humanizado, clínico, tendo a experiência teórica e prática, vai te trazer o melhor caminho para o resultado que deseja, de forma leve e sem radicalismo." },
    { q: "Você atende apenas atletas?", a: "Não, atendo todo tipo de público, de adolescentes até idosos. Quem deseja emagrecer, ganhar massa muscular, melhorar a qualidade de vida, ter maior performance na vida pessoal e profissional. Incluindo atletas e não atletas." },
    { q: "Quanto tempo para obter os resultados?", a: "Meu papel é facilitar todo o processo para que você tenha resultados eficientes e rápidos, com 1 mês já notará melhora em diversos aspectos do seu físico e saúde." },
  ],
  // Avaliações reais do Google em texto (o Google e a IA dele leem texto, não imagem).
  // Copiadas sem alterar do perfil do Google em 21/11/2026. Sem estrelas em dados estruturados:
  // o Google não mostra estrelas de avaliações que o próprio negócio publica no site.
  // mostrar: false esconde a seção. link vazio esconde o link "Ver todas".
  avaliacoes: {
    mostrar: true,
    titulo: "O que dizem os alunos",
    nota: "5,0",
    resumo: "Mais de 800 avaliações no Google",
    link: "",
    linkTexto: "Ver todas as avaliações no Google",
    itens: [
      { nome: "Vagner C.", texto: "Ótimo atendimento, séries maravilhosas o cara não te abandona!" },
      { nome: "Lucas E.", texto: "Consultoria ótima, e super atencioso. Melhor que ja fechei ate hoje." },
      { nome: "Eduardo L.", texto: "Excelente profissional, muito atencioso, faz o planejamento individual e de acordo com os objetivos do aluno." },
      { nome: "Gabriel L.", texto: "Acompanhamento super próximo e personalizado para atingirmos os nossos resultados esperados." },
      { nome: "Juliano G.", texto: "Profissional diferenciado no atendimento ao no acompanhamento diário da evolução do aluno." },
      { nome: "Clint C.", texto: "acessória top , contato sempre direto com o coach , dieta personalizada" },
      { nome: "Miguel", texto: "Muito boa, estou começando agora com o Fabricio, mas já estou sentindo grandes resultados." },
      { nome: "Gessica F.", texto: "Ótimo profissional, muito atencioso, comecei agora o acompanhamento com ele mas já estou adorado." },
    ],
  },
  // Seção de texto extra (aparece antes das perguntas). Deixe o título vazio para esconder.
  pratica: { titulo: "", texto: "" },
  barra: {
    texto: "",
    botaoWhats: "Falar no WhatsApp",
    botaoAgendar: "Agendar horário",
  },
  rodape: {
    legal: "Fabricio Moura, Nutricionista **CRN3 95563/P** | Educador Físico **CREF 201974-G/SP**\nCNPJ 53.348.650/0001-99 | Fabricio Moura Consultoria Esportiva Ltda",
  },
  // Páginas de campanha. Tudo que não estiver aqui vem da página inicial (imagens, carrosséis, artes, rodapé).
  paginas: {
    esportivo: {
      rota: "/acompanhamento-esportivo/",
      seo: {
        title: "Nutricionista Esportivo Online | Fabricio Moura",
        description: "Nutricionista Esportivo Online: perca gordura ganhando músculo com método e garantia de resultados. Acompanhamento individual de nutrição e treino. Fale no WhatsApp.",
      },
      hero: {
        selo: "Consulta online com nutricionista esportivo",
        titulo: "Perca gordura ganhando músculo",
        subtitulo: "Conquiste a definição que sempre sonhou em um tempo recorde!",
        texto: "Com o acompanhamento de um **nutricionista esportivo**, você vai conseguir um **físico forte e definido**, sem treinos malucos, sem abrir mão de comer o que gosta e sem passar fome!",
      },
      dor: {
        titulo: "Treina, faz dieta e o corpo travou?\nTe ajudo a mudar isso!",
        perguntas: "Treina há anos e o **corpo estagnou**?\nA dieta é **impossível de seguir** no seu dia a dia?\nSegue o treino e **não vê resultado**?",
        texto: "Não é falta de esforço. **Dieta genérica de internet não muda quando o seu corpo trava.** Aqui um nutricionista esportivo acompanha você de perto e ajusta a dieta e o treino.",
      },
      impede: {
        titulo: "O que trava os seus resultados:",
        texto: "Alcançar o físico que você deseja vai muito além de uma dieta genérica de internet!\n\nA diferença está em ter alguém te acompanhando de perto, ajustando a nutrição e o treino para o seu corpo. Alguém que te faça ter **RESULTADO DE VERDADE**, de maneira **MAIS RÁPIDA** e **MAIS FÁCIL**!",
      },
      pratica: {
        titulo: "Como será seu acompanhamento na prática:",
        intro: "É como ter um **nutricionista esportivo** e um treinador no bolso, resolvendo o que sempre te fez parar.",
        cenas: [
          { q: "Enjoou da comida?", a: "Suas refeições têm outra opção pronta, **já calculada**. Você troca no aplicativo e continua na dieta.", icone: "dieta" },
          { q: "Aparelho ocupado?", a: "Você troca o exercício ali mesmo, vê o vídeo e **não perde o treino**. Sem ficar perdido na academia.", icone: "treino" },
          { q: "A balança não mexeu?", a: "Todo mês eu avalio o que é gordura e o que é músculo. **Travou, eu ajusto** a dieta e o treino.", icone: "evolucao" },
          { q: "Deu vontade de parar?", a: "O suporte está no seu WhatsApp e tem um Time inteiro treinando com você. **Aqui ninguém some.**", icone: "time" },
        ],
        fecho: "Quantas vezes você já parou **porque estava sozinho nessa?**",
        botao: "Quero esse acompanhamento",
      },
      faq: [
        { q: "Quanto custa?", a: "Depende do plano que combina com o seu objetivo. Chame no WhatsApp, conte onde você quer chegar e receba as opções e os valores." },
        { q: "O que faz um nutricionista esportivo?", a: "O nutricionista esportivo alinha nutrição, treino e performance para melhorar a sua composição corporal, perdendo gordura e ganhando massa muscular, de maneira tranquila e sem radicalismo." },
        { q: "Vale a pena um nutricionista esportivo online?", a: "Sim. O acompanhamento online entrega a mesma estratégia individual, com a flexibilidade de fazer no seu ritmo e de onde você estiver." },
        { q: "Em quanto tempo vejo resultado?", a: "Meu papel é facilitar todo o processo para você ter resultados eficientes e rápidos: já no primeiro mês você nota melhora em diversos aspectos!" },
        { q: "Nutricionista esportivo prescreve treino?", a: "Fabricio Moura é nutricionista (CRN3 95563/P) e também educador físico (CREF 201974-G/SP), o que permite prescrever tanto o plano alimentar quanto o treino de forma integrada. Algo raro no mercado e que potencializa os seus resultados." },
        { q: "Como funciona a consulta com nutricionista esportivo online?", a: "Tudo acontece online: você conta sua rotina, objetivos e histórico, e a partir disso eu monto seu plano alimentar e de treino, com ajustes contínuos e suporte direto pelo WhatsApp." },
      ],
    },
    online: {
      rota: "/acompanhamento-online/",
      seo: {
        title: "Nutricionista Online | Fabricio Moura",
        description: "Nutricionista Online: perca gordura ganhando músculo com método e garantia de resultados. Acompanhamento individual de nutrição e treino. Um acompanhamento muito mais completo que presencial, onde você pode tirar dúvidas a qualquer momento!",
      },
      hero: {
        selo: "Consulta com nutricionista online",
        titulo: "Perca gordura ganhando músculo",
        subtitulo: "Conquiste o corpo que sempre sonhou em um tempo recorde!",
        texto: "Com um **Nutricionista Online**, você vai conseguir um **físico forte e definido independente do local onde esteja**, com um acompanhamento **MUITO** mais próximo do que presencial, sem treinos malucos e sem abrir mão de comer o que gosta!",
      },
      dor: {
        titulo: "Rotina corrida, treina, faz dieta e o corpo travou?\nEu posso te ajudar a mudar isso!",
        perguntas: "Treina há anos e o **corpo estagnou**?\nA dieta é **impossível de seguir** no seu dia a dia?\nSegue o treino e **não vê resultado**?",
        texto: "Esses obstáculos somem quando você tem um acompanhamento online individual, feito pro seu corpo e pra sua rotina, com alguém te guiando de perto, tirando dúvidas e te orientando sempre que você precisar!",
      },
      impede: {
        titulo: "O que trava os seus resultados:",
        texto: "Seguir uma **dieta genérica** baixada na internet quase nunca dá certo.\n\nA diferença está em ter um nutricionista online te acompanhando de perto, ajustando a dieta e o treino para o seu corpo e de acordo com a sua rotina. Alguém que te faça ter RESULTADO DE VERDADE, de maneira MAIS RÁPIDA e MAIS FÁCIL!",
      },
      pratica: {
        titulo: "Como funciona o acompanhamento com nutricionista online?",
        intro: "É como ter um **nutricionista online** e um treinador no bolso, resolvendo o que sempre te fez parar.",
        cenas: [
          { q: "Enjoou da comida?", a: "Suas refeições têm outra opção pronta, **já calculada**. Você troca no aplicativo e continua na dieta.", icone: "dieta" },
          { q: "Aparelho ocupado?", a: "Você troca o exercício ali mesmo, vê o vídeo e **não perde o treino**. Sem ficar perdido na academia.", icone: "treino" },
          { q: "A balança não mexeu?", a: "Todo mês eu avalio o que é gordura e o que é músculo. **Travou, eu ajusto** a dieta e o treino.", icone: "evolucao" },
          { q: "Deu vontade de parar?", a: "O suporte está no seu WhatsApp e tem um Time inteiro treinando com você. **Aqui ninguém some.**", icone: "time" },
        ],
        fecho: "Quantas vezes você já parou **porque estava sozinho nessa?**",
        botao: "Quero esse acompanhamento",
      },
      faq: [
        { q: "Quanto custa?", a: "Depende do plano que combina com o seu objetivo. Chame no WhatsApp, conte onde você quer chegar e receba as opções e os valores." },
        { q: "Como funciona o acompanhamento online?", a: "Todo o acompanhamento é feito através de avaliação, plano de nutrição e treino individuais, ajustes contínuos e suporte por WhatsApp. Você faz no seu ritmo, de onde estiver. Eu faço toda avaliação por fotos, peso, medidas, dados antropométricos e tenho uma Bioimpedância desenvolvida por mim, com tecnologia de ponta!" },
        { q: "Nutricionista online funciona tão bem quanto presencial?", a: "Sim. E eu digo que funciona mais do que presencial, pois você pode tirar dúvidas e ter orientação a qualquer momento e de todo lugar, não tendo que depender de ir em consultas a cada dois meses, ficando boa parte do tempo sem saber o que fazer nos momentos em que mais precisa. Hoje atendo pessoas em vários lugares, do Brasil e em mais de 7 países com essa estratégia." },
        { q: "Em quanto tempo vejo resultado com um nutricionista online?", a: "Meu papel é facilitar todo o processo para você ter resultados eficientes e rápidos: já no primeiro mês você nota melhora em diversos aspectos do seu físico e da sua saúde, e tudo através de um método com garantia de resultados!" },
        { q: "O nutricionista online prescreve treino também?", a: "Fabricio Moura é nutricionista (CRN3 95563/P) e educador físico (CREF 201974-G/SP). Isso permite montar nutrição e treino de forma integrada no mesmo acompanhamento, sem precisar contratar dois profissionais separados." },
        { q: "O acompanhamento online inclui suporte por WhatsApp?", a: "Sim. O suporte por WhatsApp é parte do acompanhamento. Você pode tirar dúvidas sobre alimentação, treino, suplementação e ajustes do protocolo diretamente comigo, a qualquer momento." },
        { q: "Preciso morar em São Paulo para fazer o acompanhamento?", a: "Não. O acompanhamento é 100% online e atende pessoas de qualquer cidade ou país. Já atendi mais de 2.000 pessoas em 7 países diferentes." },
        { q: "Como funciona a consulta nutricional online?", a: "Tudo acontece online: você conta sua rotina, objetivos e histórico, e a partir disso eu monto seu plano alimentar e de treino, com ajustes contínuos e suporte direto pelo WhatsApp." },
      ],
    },
  },
};
