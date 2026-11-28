export interface SeoData {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogType: 'website' | 'article';
  ogUrl: string;
  ogImage?: string;
  ogImageAlt?: string;
  twitterCard?: 'summary_large_image';
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  jsonLd: unknown;
}

export interface PropertyPhoto {
  image: number;
  label: string;
  alt: string;
}

export interface PropertyAgent {
  initials: string;
  name: string;
  role: string;
}

export interface Property {
  slug: string;
  legacyId: string;
  name: string;
  code: string;
  tag: string;
  shortLocation: string;
  location: string;
  price: string;
  priceValue: number;
  priceNote: string;
  stats: string[];
  cardSuites: string;
  cardArea: string;
  cardImage: number;
  cardAlt: string;
  selecionadosAriaLabel: string;
  headline: string;
  paragraphs: string[];
  features: string[];
  agent: PropertyAgent;
  leadCopy: string;
  formIntro: string;
  photos: PropertyPhoto[];
  seo: SeoData;
}
