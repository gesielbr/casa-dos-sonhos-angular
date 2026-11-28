import { DOCUMENT } from '@angular/common';
import { Injectable, RendererFactory2, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SeoData } from '../models/property';

/**
 * Único serviço centralizado de SEO (Core).
 * As páginas fornecem o SeoData; o serviço faz todo o trabalho e limpa o anterior
 * antes de inserir o novo, para navegar de um imóvel para outro não acumular metadado.
 * Chamado no ngOnInit da página, então roda no servidor (SSR) e aparece no HTML cru.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(RendererFactory2).createRenderer(null, null);

  setSeo(data: SeoData): void {
    this.title.setTitle(data.title);
    this.meta.updateTag({ name: 'description', content: data.description });
    this.meta.updateTag({ property: 'og:title', content: data.ogTitle });
    this.meta.updateTag({ property: 'og:description', content: data.ogDescription });
    this.meta.updateTag({ property: 'og:type', content: data.ogType });
    this.meta.updateTag({ property: 'og:locale', content: 'pt_BR' });
    this.meta.updateTag({ property: 'og:url', content: data.ogUrl });
    if (data.ogImage) {
      this.meta.updateTag({ property: 'og:image', content: data.ogImage });
    } else {
      this.meta.removeTag("property='og:image'");
    }
    if (data.ogImageAlt) {
      this.meta.updateTag({ property: 'og:image:alt', content: data.ogImageAlt });
    } else {
      this.meta.removeTag("property='og:image:alt'");
    }
    if (data.twitterCard && data.twitterTitle && data.twitterDescription && data.twitterImage) {
      this.meta.updateTag({ name: 'twitter:card', content: data.twitterCard });
      this.meta.updateTag({ name: 'twitter:title', content: data.twitterTitle });
      this.meta.updateTag({ name: 'twitter:description', content: data.twitterDescription });
      this.meta.updateTag({ name: 'twitter:image', content: data.twitterImage });
    } else {
      this.meta.removeTag("name='twitter:card'");
      this.meta.removeTag("name='twitter:title'");
      this.meta.removeTag("name='twitter:description'");
      this.meta.removeTag("name='twitter:image'");
    }
    // Canonical: remove o anterior e insere o novo.
    const head = this.document.head;
    const oldCanonical = head.querySelector("link[rel='canonical']");
    if (oldCanonical) head.removeChild(oldCanonical);
    const link = this.renderer.createElement('link');
    this.renderer.setAttribute(link, 'rel', 'canonical');
    this.renderer.setAttribute(link, 'href', data.canonical);
    this.renderer.appendChild(head, link);
    // JSON-LD: remove o anterior e insere o novo.
    const oldJsonLd = head.querySelector('script[data-seo-json-ld]');
    if (oldJsonLd) head.removeChild(oldJsonLd);
    const script = this.renderer.createElement('script');
    this.renderer.setAttribute(script, 'type', 'application/ld+json');
    this.renderer.setAttribute(script, 'data-seo-json-ld', '');
    script.textContent = JSON.stringify(data.jsonLd);
    this.renderer.appendChild(head, script);
  }
}
