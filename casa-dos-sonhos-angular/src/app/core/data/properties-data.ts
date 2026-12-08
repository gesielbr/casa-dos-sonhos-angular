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

// ============================================================================
// [CONTRATO DO IMÓVEL -> PRONTO PARA BANCO DE DADOS]
// Cada imóvel fornece sua própria `ogImageUrl` (ex.: coluna `og_image_url` no DB).
// ============================================================================
interface PropertySeoInput {
  name: string;
  slug: string;
  city: string;
  state: string;
  neighborhood?: string;
  bedrooms: number;
  area: number;
  priceValue: number;
  headlineText: string;
  highlights: string[];
  image: number;
  imageAlt: string;
  ogImageUrl: string; // <-- Individual por imóvel (virá do DB para cada registro)
  ogImageAlt?: string;
  ogImageType?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  datePosted?: string;
}

function listingJsonLd(input: {
  name: string;
  slug: string;
  city: string;
  state: string;
  neighborhood?: string;
  description: string;
  priceValue: number;
  headlineText: string;
  bedrooms: number;
  area: number;
  image: number;
  datePosted: string;
}): unknown {
  const url = `${SITE}/imoveis/${input.slug}`;
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: input.city,
    addressRegion: input.state,
    addressCountry: "BR",
  };

  if (input.neighborhood) {
    address["addressNeighborhood"] = input.neighborhood;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateListing",
        name: `Casa de Alto Padrão ${input.name} em ${input.city} (${input.state}) | Casa dos Sonhos`,
        url,
        description: input.description,
        datePosted: input.datePosted,
        offers: {
          "@type": "Offer",
          price: input.priceValue,
          priceCurrency: "BRL",
          availability: "https://schema.org/InStock",
        },
        itemOffered: {
          "@type": "House",
          name: input.name,
          description: input.headlineText,
          address,
          numberOfBedrooms: input.bedrooms,
          floorSize: {
            "@type": "QuantitativeValue",
            value: input.area,
            unitCode: "MTK",
          },
          image: `${SITE}/img/${input.image}/1000x780.jpeg`,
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
            name: `Imóveis em ${input.city}`,
            item: `${SITE}/#selecionados`,
          },
          { "@type": "ListItem", position: 3, name: input.name, item: url },
        ],
      },
    ],
  };
}

// ============================================================================
// [BUILDER DE SEO DO IMÓVEL]
// Aplica o padrão de SEO e usa a `ogImageUrl` específica daquele imóvel.
// ============================================================================
function buildPropertySeo(input: PropertySeoInput) {
  const locationLabel = input.neighborhood
    ? `${input.neighborhood}, ${input.city} - ${input.state}`
    : `${input.city} - ${input.state}`;

  const topFeatures = input.highlights.slice(0, 2).join(" e ").toLowerCase();
  const title = `Casa de Alto Padrão em ${input.city} (${input.state}) - ${input.bedrooms} Suítes | ${input.name}`;
  const description = `${input.name} à venda em ${locationLabel}: ${input.bedrooms} suítes, ${input.area} m²${topFeatures ? `, ${topFeatures}` : ""}. Fale com nossos corretores e agende sua visita.`;
  const canonical = `${SITE}/imoveis/${input.slug}`;

  // Cada imóvel traz a sua própria imagem OG (não compartilhada via constante global de imóvel)
  const ogImage = input.ogImageUrl;
  const ogImageAlt =
    input.ogImageAlt ?? "Casa de alto padrão em Garopaba, Santa Catarina";
  const ogImageType = input.ogImageType ?? "image/jpeg";
  const ogImageWidth = input.ogImageWidth ?? 1200;
  const ogImageHeight = input.ogImageHeight ?? 630;
  const datePosted = input.datePosted ?? "2026-01-15";

  return {
    title,
    description,
    canonical,
    ogTitle: title,
    ogDescription: description,
    ogType: "website" as const,
    ogUrl: canonical,
    ogImage,
    ogImageSecureUrl: ogImage,
    ogImageType,
    ogImageWidth,
    ogImageHeight,
    ogImageAlt,
    twitterCard: "summary_large_image" as const,
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: ogImage,
    twitterImageAlt: ogImageAlt,
    jsonLd: listingJsonLd({
      name: input.name,
      slug: input.slug,
      city: input.city,
      state: input.state,
      neighborhood: input.neighborhood,
      description,
      priceValue: input.priceValue,
      headlineText: input.headlineText,
      bedrooms: input.bedrooms,
      area: input.area,
      image: input.image,
      datePosted,
    }),
  };
}

// ============================================================================
// [HOME] SEO independente da página inicial (/)
// ============================================================================
const HOME_OG_IMAGE = `${SITE}/img/og-capa-garopaba.jpg`;
const HOME_OG_ALT = "Casa de alto padrão e luxo no Brasil | Casa dos Sonhos";

export const HOME_SEO = {
  title: "Casas de Alto Padrão e Luxo à Venda no Brasil | Casa dos Sonhos",
  description:
    "Plataforma de casas de alto padrão e imóveis de luxo no Brasil. Conectamos você a corretores especialistas para agendar visitas e negociar com segurança.",
  canonical: `${SITE}/`,
  ogTitle: "Casas de Alto Padrão e Luxo à Venda no Brasil | Casa dos Sonhos",
  ogDescription:
    "Casas de alto padrão e luxo no Brasil e atendimento direto com corretores especialistas em imóveis de luxo.",
  ogType: "website" as const,
  ogUrl: `${SITE}/`,
  ogImage: HOME_OG_IMAGE,
  ogImageSecureUrl: HOME_OG_IMAGE,
  ogImageType: "image/jpeg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: HOME_OG_ALT,
  twitterCard: "summary_large_image" as const,
  twitterTitle:
    "Casas de Alto Padrão e Luxo à Venda no Brasil | Casa dos Sonhos",
  twitterDescription:
    "Casas de alto padrão e luxo no Brasil e atendimento direto com corretores especialistas em imóveis de luxo.",
  twitterImage: HOME_OG_IMAGE,
  twitterImageAlt: HOME_OG_ALT,
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Casa dos Sonhos",
    url: `${SITE}/`,
    telephone: "+55-51-99703-2022",
    email: "contato@casadossonhos.com.br",
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ana Marcelina Custódio, 108",
      addressLocality: "Imbituba",
      addressRegion: "SC",
      addressCountry: "BR",
    },
  },
};

// ============================================================================
// [IMÓVEIS] Cada registro define sua própria `ogImageUrl` (ex.: do banco)
// ============================================================================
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
    cardAlt:
      "Casa contemporânea de alto padrão com piscina e jardim em Garopaba, SC",
    selecionadosAriaLabel:
      "Conhecer a Casa Horizonte, em Garopaba, Santa Catarina",
    headline: "Uma casa feita para <em>viver por inteiro.</em>",
    paragraphs: [
      "Entre a arquitetura contemporânea e a tranquilidade de um jardim generoso, a Casa Horizonte oferece uma experiência rara em Garopaba, Santa Catarina. Ambientes amplos, luz natural em todos os espaços e uma integração que convida a viver cada momento com calma.",
      "O projeto combina materiais naturais, linhas atemporais e privacidade absoluta — uma casa de alto padrão que impressiona sem precisar dizer uma palavra.",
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
      "Agende uma visita ou fale diretamente com nossa especialista sobre a Casa Horizonte em Garopaba.",
    formIntro:
      "Fale com o corretor sobre a Casa Horizonte e escolha o melhor horário para sua visita.",
    photos: [
      {
        image: 8134748,
        label: "Fachada e jardim",
        alt: "Fachada contemporânea da Casa Horizonte com piscina e jardim em Garopaba",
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
    seo: buildPropertySeo({
      name: "Casa Horizonte",
      slug: "casa-horizonte",
      city: "Garopaba",
      state: "SC",
      bedrooms: 4,
      area: 620,
      priceValue: 12800000,
      headlineText:
        "Entre a arquitetura contemporânea e a tranquilidade de um jardim generoso, a Casa Horizonte oferece uma experiência rara em Garopaba, Santa Catarina. Ambientes amplos, luz natural em todos os espaços e uma integração que convida a viver cada momento com calma.",
      highlights: ["Piscina com borda infinita", "Jardim paisagístico"],
      image: 8134748,
      imageAlt:
        "Casa contemporânea de alto padrão com piscina e jardim em Garopaba, SC",
      // OG individual da Casa Horizonte (no futuro: propertyFromDb.ogImageUrl)
      ogImageUrl: `${SITE}/img/og-capa-garopaba.jpg`,
      ogImageAlt: "Casa de alto padrão em Garopaba, Santa Catarina",
      datePosted: "2026-01-15",
    }),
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
    cardAlt:
      "Living elegante com mármore e escada da Villa Serena em Garopaba, SC",
    selecionadosAriaLabel:
      "Conhecer a Villa Serena, em Garopaba, Santa Catarina",
    headline: "Um refúgio com <em>alma clássica.</em>",
    paragraphs: [
      "Villa Serena traduz a elegância clássica em uma linguagem contemporânea em Garopaba, Santa Catarina. Ambientes generosos se conectam por uma circulação fluida, com acabamentos nobres e luz natural em todos os períodos do dia.",
      "O jardim privativo e a casa de hóspedes completam uma residência de alto padrão pensada para receber — e para ficar.",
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
      "Agende uma visita ou fale diretamente com nosso consultor sobre a Villa Serena em Garopaba.",
    formIntro:
      "Fale com o corretor sobre a Villa Serena e escolha o melhor horário para sua visita.",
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
    seo: buildPropertySeo({
      name: "Villa Serena",
      slug: "villa-serena",
      city: "Garopaba",
      state: "SC",
      bedrooms: 4,
      area: 540,
      priceValue: 18500000,
      headlineText:
        "Villa Serena traduz a elegância clássica em uma linguagem contemporânea em Garopaba, Santa Catarina. Ambientes generosos se conectam por uma circulação fluida, com acabamentos nobres e luz natural em todos os períodos do dia.",
      highlights: [
        "Salão com pé-direito alto",
        "Casa de hóspedes independente",
      ],
      image: 17947890,
      imageAlt:
        "Living elegante com mármore e escada da Villa Serena em Garopaba, SC",
      // OG individual da Villa Serena (no futuro: propertyFromDb.ogImageUrl)
      ogImageUrl: `${SITE}/img/og-capa-garopaba.jpg`,
      ogImageAlt: "Casa de alto padrão em Garopaba, Santa Catarina",
      datePosted: "2026-02-10",
    }),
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
    cardAlt:
      "Casa de alto padrão cercada por vegetação e piscina ao pôr do sol em Garopaba, SC",
    selecionadosAriaLabel:
      "Conhecer o Refúgio da Mata, em Garopaba, Santa Catarina",
    headline: "Onde a arquitetura encontra <em>a natureza.</em>",
    paragraphs: [
      "O Refúgio da Mata nasceu da vontade de trazer a natureza para dentro de casa em Garopaba, Santa Catarina. Grandes planos de vidro, madeira e concreto se abrem para uma vegetação madura que garante privacidade em todos os ambientes.",
      "Uma casa de alto padrão para desacelerar com tranquilidade, contando com áreas de lazer integradas e privacidade.",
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
      "Agende uma visita ou fale diretamente com nossa especialista sobre o Refúgio da Mata em Garopaba.",
    formIntro:
      "Fale com o corretor sobre o Refúgio da Mata e escolha o melhor horário para sua visita.",
    photos: [
      {
        image: 34569487,
        label: "Terraço e piscina",
        alt: "Terraço do Refúgio da Mata com piscina e vegetação ao pôr do sol",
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
    seo: buildPropertySeo({
      name: "Refúgio da Mata",
      slug: "refugio-da-mata",
      city: "Garopaba",
      state: "SC",
      bedrooms: 5,
      area: 710,
      priceValue: 9400000,
      headlineText:
        "O Refúgio da Mata nasceu da vontade de trazer a natureza para dentro de casa em Garopaba, Santa Catarina. Grandes planos de vidro, madeira e concreto se abrem para uma vegetação madura que garante privacidade em todos os ambientes.",
      highlights: ["Mata nativa preservada", "Spa e sauna"],
      image: 34569487,
      imageAlt:
        "Casa de alto padrão cercada por vegetação e piscina ao pôr do sol em Garopaba, SC",
      // OG individual do Refúgio da Mata (no futuro: propertyFromDb.ogImageUrl)
      ogImageUrl: `${SITE}/img/og-capa-garopaba.jpg`,
      ogImageAlt: "Casa de alto padrão em Garopaba, Santa Catarina",
      datePosted: "2026-03-05",
    }),
  },
];

export function getPropertyBySlug(slug: string | null): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getOtherProperties(slug: string): Property[] {
  return PROPERTIES.filter((p) => p.slug !== slug);
}
