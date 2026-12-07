/* js/properties-data.js — dados compartilhados (fonte única) entre Hero, galeria do imóvel e cards.
   Antes esses dados viviam dentro de js/script.js e eram renderizados via SPA (#imovel/...).
   Agora: a home usa só name/shortLocation para o Hero; as páginas em /imoveis/ já trazem o
   conteúdo no HTML (SEO) e usam só photos[] para a galeria. */
(() => {
  "use strict";

  function getBasePath() {
    // /imoveis/*.html está 1 nível abaixo da raiz; index.html está na raiz.
    return window.location.pathname.includes("/imoveis/") ? "../" : "./";
  }

  const LOCAL_VARIANTS_BY_ID = {
    8134849: { "1920x1200": [1920, 1200] },
    28652349: { "1920x1200": [1920, 1200] },
    40808027: { "1920x1200": [1920, 1200] },
    8134748: {
      "1000x780": [1000, 780],
      "1600x1000": [1600, 1000],
      "420x315": [420, 315],
    },
    17947890: { "1000x780": [1000, 780] },
    34569487: { "1000x780": [1000, 780] },
    12441654: { "420x315": [420, 315], "1600x1000": [1600, 1000] },
    3935315: { "420x315": [420, 315], "1600x1000": [1600, 1000] },
    8134746: { "420x315": [420, 315], "1600x1000": [1600, 1000] },
  };

  const pickVariant = (image, width, height) => {
    const variantes = LOCAL_VARIANTS_BY_ID[String(image)];
    if (!variantes) return null;
    const exato = `${width}x${height}`;
    if (variantes[exato]) return exato;
    const w = Number(width) || 0;
    const candidatos = Object.entries(variantes)
      .map(([nome, [vw]]) => ({ nome, vw }))
      .sort((a, b) => a.vw - b.vw);
    const found =
      candidatos.find((v) => v.vw >= w) || candidatos[candidatos.length - 1];
    return found ? found.nome : null;
  };

  // Antes: `./img/...` fixo. Agora: base conforme a página (./ na raiz, ../ em /imoveis/).
  const imgUrl = (image, width, height) => {
    const variante = pickVariant(image, width, height);
    const base = getBasePath();
    if (variante) return `${base}img/${image}/${variante}.jpeg`;
    return `https://images.pexels.com/photos/${image}/pexels-photo-${image}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&h=${height}`;
  };

  const properties = {
    horizonte: {
      name: "Casa Horizonte",
      code: "CDS-0248",
      tag: "Exclusividade",
      shortLocation: "Garopaba · Santa Catarina",
      location: "Garopaba · Santa Catarina, SC",
      price: "R$ 12.800.000",
      priceNote: "Condomínio e IPTU sob consulta",
      stats: ["4 suítes", "620 m² construídos", "5 vagas"],
      headline: "Uma casa feita para <em>viver por inteiro.</em>",
      paragraphs: [
        "Entre a arquitetura contemporânea e a tranquilidade de um jardim generoso, a Casa Horizonte oferece uma experiência rara no coração de São Paulo. Ambientes amplos, luz natural em todos os espaços e uma integração que convida a viver cada momento com calma.",
        "O projeto combina materiais naturais, linhas atemporais e privacidade absoluta — uma casa que impressiona sem precisar dizer uma palavra.",
      ],
      features: [
        "Piscina com borda infinita",
        "Jardim paisagístico",
        "Cozinha gourmet",
        "Suíte master com closet",
        "Automação residencial",
        "Adega climatizada",
      ],
      agent: {
        initials: "MC",
        name: "Marina Costa",
        role: "Consultora imobiliária",
      },
      leadCopy:
        "Agende uma visita ou fale diretamente com nossa especialista sobre a Casa Horizonte.",
      formIntro:
        "Fale sobre a Casa Horizonte e escolha o melhor horário para sua visita.",
      photos: [
        {
          image: 8134748,
          label: "Fachada e jardim",
          alt: "Fachada contemporânea da Casa Horizonte com piscina e jardim",
        },
        {
          image: 12441654,
          label: "Sala de estar",
          alt: "Sala de estar da Casa Horizonte com mobiliário contemporâneo e luz natural",
        },
        {
          image: 3935315,
          label: "Living integrado",
          alt: "Living integrado da Casa Horizonte com janelas amplas e piso de madeira",
        },
        {
          image: 8134746,
          label: "Área externa",
          alt: "Área externa da Casa Horizonte com piscina e deck",
        },
      ],
    },
    "villa-serena": {
      name: "Villa Serena",
      code: "CDS-0251",
      tag: "Recém-chegada",
      shortLocation: "Garopaba · Santa Catarina",
      location: "Garopaba · Santa Catarina, SC",
      price: "R$ 18.500.000",
      priceNote: "Condomínio, IPTU e mobiliário sob consulta",
      stats: ["4 suítes", "540 m² construídos", "4 vagas"],
      headline: "Um refúgio urbano com <em>alma clássica.</em>",
      paragraphs: [
        "Villa Serena traduz a elegância clássica em uma linguagem contemporânea. Ambientes generosos se conectam por uma circulação fluida, com acabamentos nobres e luz natural em todos os períodos do dia.",
        "O jardim privativo e a casa de hóspedes completam um endereço pensado para receber — e para ficar.",
      ],
      features: [
        "Salão com pé-direito alto",
        "Casa de hóspedes independente",
        "Adega e tasting room",
        "Cozinha assinada",
        "Suíte master com varanda",
        "Garagens com carregador elétrico",
      ],
      agent: {
        initials: "RA",
        name: "Rafael Almeida",
        role: "Consultor sênior",
      },
      leadCopy:
        "Agende uma visita ou fale diretamente com nosso consultor sobre a Villa Serena.",
      formIntro:
        "Fale sobre a Villa Serena e escolha o melhor horário para sua visita.",
      photos: [
        {
          image: 17947890,
          label: "Living e escadaria",
          alt: "Living da Villa Serena com escadaria de mármore e mobiliário elegante",
        },
        {
          image: 6957083,
          label: "Hall de entrada",
          alt: "Hall de entrada clássico da Villa Serena com colunas e escada espiral",
        },
        {
          image: 39829283,
          label: "Sala íntima",
          alt: "Sala íntima da Villa Serena com mobiliário sofisticado",
        },
        {
          image: 8134750,
          label: "Jardim e piscina",
          alt: "Jardim e piscina da Villa Serena com arquitetura contemporânea",
        },
      ],
    },
    "refugio-da-mata": {
      name: "Refúgio da Mata",
      code: "CDS-0255",
      tag: "Seleção Casa",
      shortLocation: "Garopaba · Santa Catarina",
      location: "Garopaba · Santa Catarina, SC",
      price: "R$ 9.400.000",
      priceNote: "IPTU sob consulta · Condomínio sem mensalidade",
      stats: ["5 suítes", "710 m² construídos", "6 vagas"],
      headline: "Onde a cidade encontra <em>a natureza.</em>",
      paragraphs: [
        "O Refúgio da Mata nasceu da vontade de trazer a natureza para dentro de casa. Grandes planos de vidro, madeira e concreto se abrem para uma vegetação madura que garante privacidade em todos os ambientes.",
        "Um endereço para desacelerar sem sair de São Paulo, com áreas de lazer integradas e uma atmosfera de casa de campo dentro do bairro.",
      ],
      features: [
        "Mata nativa preservada",
        "Spa e sauna",
        "Piscina aquecida",
        "Estúdio independente",
        "Painéis solares",
        "Segurança 24 horas",
      ],
      agent: {
        initials: "HP",
        name: "Helena Prado",
        role: "Especialista em casas",
      },
      leadCopy:
        "Agende uma visita ou fale diretamente com nossa especialista sobre o Refúgio da Mata.",
      formIntro:
        "Fale sobre o Refúgio da Mata e escolha o melhor horário para sua visita.",
      photos: [
        {
          image: 34569487,
          label: "Terraço e piscina",
          alt: "Terraço do Refúgio da Mata com piscina e palmeiras ao pôr do sol",
        },
        {
          image: 28586197,
          label: "Living integrado",
          alt: "Living integrado do Refúgio da Mata com cozinha e mobiliário moderno",
        },
        {
          image: 7722168,
          label: "Detalhes de arquitetura",
          alt: "Detalhes de arquitetura e escada do Refúgio da Mata",
        },
        {
          image: 40808027,
          label: "Lazer externo",
          alt: "Área de lazer externa do Refúgio da Mata com piscina e espreguiçadeiras",
        },
      ],
    },
  };

  const heroSlides = [
    { id: "horizonte", image: 8134849 },
    { id: "villa-serena", image: 28652349 },
    { id: "refugio-da-mata", image: 40808027 },
  ];

  window.CasaDosSonhos = window.CasaDosSonhos || {};
  window.CasaDosSonhos.getBasePath = getBasePath;
  window.CasaDosSonhos.properties = properties;
  window.CasaDosSonhos.heroSlides = heroSlides;
  window.CasaDosSonhos.imgUrl = imgUrl;
  window.CasaDosSonhos.pickVariant = pickVariant;
})();
