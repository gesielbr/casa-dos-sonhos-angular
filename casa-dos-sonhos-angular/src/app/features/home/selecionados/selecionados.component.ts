import { Component, PLATFORM_ID, afterNextRender, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PropertiesService } from '../../../core/services/properties.service';
import { UiService } from '../../../core/services/ui.service';

@Component({
  selector: 'app-selecionados',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './selecionados.component.html',
  styleUrl: './selecionados.component.css',
})
export class SelecionadosComponent {
  private readonly propertiesService = inject(PropertiesService);
  readonly ui = inject(UiService);
  private readonly platformId = inject(PLATFORM_ID);
  readonly properties = this.propertiesService.properties;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const items = document.querySelectorAll('#selecionados .reveal');
        if (!items.length) return;
        if ('IntersectionObserver' in window && !reduceMotion) {
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
            });
          }, { threshold: 0.12, rootMargin: '0px 0px -38px 0px' });
          items.forEach((item) => observer.observe(item));
        } else {
          items.forEach((item) => item.classList.add('is-visible'));
        }
      });
    }
  }

  cardImgUrl(image: number): string { return this.propertiesService.imgUrl(image, 1000, 780); }
}
