import { Property } from "../models/property";

const SITE = "https://www.casadossonhos.com.br";

const LOCAL_VARIANTS_BY_ID: Record<string, Record<string, [number, number]>> = {
  "8134849": { "1920x1200": [1920, 1200] },
  "28652349": { "1920x1200": [1920, 1200] },
  "40808027": { "1920x1200": [1920, 1200] },
  "8134748": {
    "1000x780": [1000, 780],
    "1600x1000": [1600, 1000],
    "420x315": [420, 315],
  },
  "17947890": { "1000x780": [1000, 780] },
  "34569487": { "1000x780": [1000, 780] },
  "12441654": { "420x315": [420, 315], "1600x1000": [1600, 1000] },
  "3935315": { "420x315": [420, 315], "1600x1000": [1600, 1000] },
  "8134746": { "420x315": [420, 315], "1600x1000": [1600, 1000] },
};

export function pickVariant(
  image: number,
  width: number,
  height: number,
): string | null {
  const variants = LOCAL_VARIANTS_BY_ID[String(image)];
  if (!variants) return null;
  const exact = `${width}x${height}`;
  if (variants[exact]) return exact;
  const candidates = Object.entries(variants)
    .map(([name, [vw]]) => ({ name, vw }))
    .sort((a, b) => a.vw - b.vw);
  const found =
    candidates.find((v) => v.vw >= width) || candidates[candidates.length - 1];
  return found ? found.name : null;
}

/** Mesmo comportamento do imgUrl() original: variante local quando existe, senão Pexels. */
export function imgUrl(image: number, width: number, height: number): string {
  const variant = pickVariant(image, width, height);
  if (variant) return `/img/${image}/${variant}.jpeg`;
  return `https://images.pexels.com/photos/${image}/pexels-photo-${image}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&h=${height}`;
}

export interface HeroSlide {
  slug: string;
  image: number;
}

export const HERO_SLIDES: HeroSlide[] = [
  { slug: "casa-horizonte", image: 8134849 },
  { slug: "villa-serena", image: 28652349 },
  { slug: "refugio-da-mata", image: 40808027 },
];

function listingJsonLd(p: {
  name: string;
  slug: string;
  description: string;
  priceValue: number;
  headlineText: string;
  bedrooms: number;
  area: number;
  image: number;
}): unknown {
  const url = `${SITE}/imoveis/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateListing",
        name: `${p.name} — Casa dos Sonhos`,
        url,
        description: p.description,
        datePosted: "2026-01-01",
        offers: {
          "@type": "Offer",
          price: p.priceValue,
          priceCurrency: "BRL",
          availability: "https://schema.org/InStock",
        },
        itemOffered: {
          "@type": "House",
          name: p.name,
          description: p.headlineText,
          address: {
            "@type": "PostalAddress",
            addressLocality: "São Paulo",
            addressRegion: "SP",
            addressCountry: "BR",
          },
          numberOfBedrooms: p.bedrooms,
          floorSize: {
            "@type": "QuantitativeValue",
            value: p.area,
            unitCode: "MTK",
          },
          image: `${SITE}/img/${p.image}/1000x780.jpeg`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: `${SITE}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Imóveis",
            item: `${SITE}/#selecionados`,
          },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
    ],
  };
}

export const HOME_SEO = {
  title: "Casa dos Sonhos | Imóveis com história",
  description:
    "Casa dos Sonhos: uma curadoria de imóveis extraordinários em São Paulo. Casas exclusivas, atendimento pessoal e histórias para morar.",
  canonical: `${SITE}/`,
  ogTitle: "Casa dos Sonhos | Imóveis com história",
  ogDescription:
    "Uma curadoria de casas singulares para quem sabe que luxo é encontrar o seu lugar no mundo.",
  ogType: "website" as const,
  ogUrl: `${SITE}/`,
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Casa dos Sonhos",
    url: `${SITE}/`,
    telephone: "+55-11-4002-8922",
    email: "ola@casadossonhos.com.br",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua Haddock Lobo, 1480 · Jardins",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      addressCountry: "BR",
    },
  },
};

export const PROPERTIES: Property[] = [
  {
    slug: "casa-horizonte",
    legacyId: "horizonte",
    name: "Casa Horizonte",
    code: "CDS-0248",
    tag: "Exclusividade",
    shortLocation: "Garopaba · Santa Catarina",
    location: "Garopaba · Santa Catarina, SC",
    price: "R$ 12.800.000",
    priceValue: 12800000,
    priceNote: "Condomínio e IPTU sob consulta",
    stats: ["4 suítes", "620 m² construídos", "5 vagas"],
    cardSuites: "4 suítes",
    cardArea: "620 m²",
    cardImage: 8134748,
    cardAlt: "Casa contemporânea com piscina e jardim da Casa Horizonte",
    selecionadosAriaLabel: "Conhecer a Casa Horizonte, no Jardim Europa",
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
    seo: {
      title: "Casa Horizonte | Casa dos Sonhos",
      description:
        "Casa Horizonte no Jardim Europa, São Paulo: 4 suítes, 620 m², piscina com borda infinita e jardim paisagístico. Agende uma visita com a Casa dos Sonhos.",
      canonical: `${SITE}/imoveis/casa-horizonte`,
      ogTitle: "Casa Horizonte | Casa dos Sonhos",
      ogDescription:
        "Casa Horizonte no Jardim Europa, São Paulo: 4 suítes, 620 m², piscina com borda infinita e jardim paisagístico. Agende uma visita com a Casa dos Sonhos.",
      ogType: "article",
      ogUrl: `${SITE}/imoveis/casa-horizonte`,
      ogImage: `${SITE}/img/8134748/1000x780.jpeg`,
      ogImageAlt: "Casa contemporânea com piscina e jardim da Casa Horizonte",
      twitterCard: "summary_large_image",
      twitterTitle: "Casa Horizonte | Casa dos Sonhos",
      twitterDescription:
        "Casa Horizonte no Jardim Europa, São Paulo: 4 suítes, 620 m², piscina com borda infinita e jardim paisagístico. Agende uma visita com a Casa dos Sonhos.",
      twitterImage: `${SITE}/img/8134748/1000x780.jpeg`,
      jsonLd: listingJsonLd({
        name: "Casa Horizonte",
        slug: "casa-horizonte",
        description:
          "Casa Horizonte no Jardim Europa, São Paulo: 4 suítes, 620 m², piscina com borda infinita e jardim paisagístico. Agende uma visita com a Casa dos Sonhos.",
        priceValue: 12800000,
        headlineText:
          "Entre a arquitetura contemporânea e a tranquilidade de um jardim generoso, a Casa Horizonte oferece uma experiência rara no coração de São Paulo. Ambientes amplos, luz natural em todos os espaços e uma integração que convida a viver cada momento com calma.",
        bedrooms: 4,
        area: 620,
        image: 8134748,
      }),
    },
  },
  {
    slug: "villa-serena",
    legacyId: "villa-serena",
    name: "Villa Serena",
    code: "CDS-0251",
    tag: "Recém-chegada",
    shortLocation: "Garopaba · Santa Catarina",
    location: "Garopaba · Santa Catarina, SC",
    price: "R$ 18.500.000",
    priceValue: 18500000,
    priceNote: "Condomínio, IPTU e mobiliário sob consulta",
    stats: ["4 suítes", "540 m² construídos", "4 vagas"],
    cardSuites: "4 suítes",
    cardArea: "540 m²",
    cardImage: 17947890,
    cardAlt: "Living elegante com mármore e escada da Villa Serena",
    selecionadosAriaLabel: "Conhecer a Villa Serena, no Jardim Paulistano",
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
    agent: { initials: "RA", name: "Rafael Almeida", role: "Consultor sênior" },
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
    seo: {
      title: "Villa Serena | Casa dos Sonhos",
      description:
        "Villa Serena no Jardim Paulistano, São Paulo: 4 suítes, 540 m², salão com pé-direito alto e casa de hóspedes. Agende uma visita com a Casa dos Sonhos.",
      canonical: `${SITE}/imoveis/villa-serena`,
      ogTitle: "Villa Serena | Casa dos Sonhos",
      ogDescription:
        "Villa Serena no Jardim Paulistano, São Paulo: 4 suítes, 540 m², salão com pé-direito alto e casa de hóspedes. Agende uma visita com a Casa dos Sonhos.",
      ogType: "article",
      ogUrl: `${SITE}/imoveis/villa-serena`,
      ogImage: `${SITE}/img/17947890/1000x780.jpeg`,
      ogImageAlt: "Living elegante com mármore e escada da Villa Serena",
      twitterCard: "summary_large_image",
      twitterTitle: "Villa Serena | Casa dos Sonhos",
      twitterDescription:
        "Villa Serena no Jardim Paulistano, São Paulo: 4 suítes, 540 m², salão com pé-direito alto e casa de hóspedes. Agende uma visita com a Casa dos Sonhos.",
      twitterImage: `${SITE}/img/17947890/1000x780.jpeg`,
      jsonLd: listingJsonLd({
        name: "Villa Serena",
        slug: "villa-serena",
        description:
          "Villa Serena no Jardim Paulistano, São Paulo: 4 suítes, 540 m², salão com pé-direito alto e casa de hóspedes. Agende uma visita com a Casa dos Sonhos.",
        priceValue: 18500000,
        headlineText:
          "Villa Serena traduz a elegância clássica em uma linguagem contemporânea. Ambientes generosos se conectam por uma circulação fluida, com acabamentos nobres e luz natural em todos os períodos do dia.",
        bedrooms: 4,
        area: 540,
        image: 17947890,
      }),
    },
  },
  {
    slug: "refugio-da-mata",
    legacyId: "refugio-da-mata",
    name: "Refúgio da Mata",
    code: "CDS-0255",
    tag: "Seleção Casa",
    shortLocation: "Garopaba · Santa Catarina",
    location: "Garopaba · Santa Catarina, SC",
    price: "R$ 9.400.000",
    priceValue: 9400000,
    priceNote: "IPTU sob consulta · Condomínio sem mensalidade",
    stats: ["5 suítes", "710 m² construídos", "6 vagas"],
    cardSuites: "5 suítes",
    cardArea: "710 m²",
    cardImage: 34569487,
    cardAlt: "Villa tropical cercada por vegetação e piscina ao pôr do sol",
    selecionadosAriaLabel: "Conhecer o Refúgio da Mata, no Alto de Pinheiros",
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
    seo: {
      title: "Refúgio da Mata | Casa dos Sonhos",
      description:
        "Refúgio da Mata no Alto de Pinheiros, São Paulo: 5 suítes, 710 m², mata nativa preservada, spa e piscina aquecida. Agende uma visita com a Casa dos Sonhos.",
      canonical: `${SITE}/imoveis/refugio-da-mata`,
      ogTitle: "Refúgio da Mata | Casa dos Sonhos",
      ogDescription:
        "Refúgio da Mata no Alto de Pinheiros, São Paulo: 5 suítes, 710 m², mata nativa preservada, spa e piscina aquecida. Agende uma visita com a Casa dos Sonhos.",
      ogType: "article",
      ogUrl: `${SITE}/imoveis/refugio-da-mata`,
      ogImage: `${SITE}/img/34569487/1000x780.jpeg`,
      ogImageAlt:
        "Villa tropical cercada por vegetação e piscina ao pôr do sol",
      twitterCard: "summary_large_image",
      twitterTitle: "Refúgio da Mata | Casa dos Sonhos",
      twitterDescription:
        "Refúgio da Mata no Alto de Pinheiros, São Paulo: 5 suítes, 710 m², mata nativa preservada, spa e piscina aquecida. Agende uma visita com a Casa dos Sonhos.",
      twitterImage: `${SITE}/img/34569487/1000x780.jpeg`,
      jsonLd: listingJsonLd({
        name: "Refúgio da Mata",
        slug: "refugio-da-mata",
        description:
          "Refúgio da Mata no Alto de Pinheiros, São Paulo: 5 suítes, 710 m², mata nativa preservada, spa e piscina aquecida. Agende uma visita com a Casa dos Sonhos.",
        priceValue: 9400000,
        headlineText:
          "O Refúgio da Mata nasceu da vontade de trazer a natureza para dentro de casa. Grandes planos de vidro, madeira e concreto se abrem para uma vegetação madura que garante privacidade em todos os ambientes.",
        bedrooms: 5,
        area: 710,
        image: 34569487,
      }),
    },
  },
];

export function getPropertyBySlug(slug: string | null): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getOtherProperties(slug: string): Property[] {
  return PROPERTIES.filter((p) => p.slug !== slug);
}
