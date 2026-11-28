import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Property } from '../../core/models/property';
import { PropertiesService } from '../../core/services/properties.service';
import { SeoService } from '../../core/services/seo.service';
import { ImovelDetalheComponent } from './imovel-detalhe/imovel-detalhe.component';
import { InteresseComponent } from './interesse/interesse.component';
import { OutrosImoveisComponent } from './outros-imoveis/outros-imoveis.component';

@Component({
  selector: 'app-property-page',
  standalone: true,
  imports: [ImovelDetalheComponent, InteresseComponent, OutrosImoveisComponent],
  templateUrl: './property-page.component.html',
  styleUrl: './property-page.component.css',
})
export class PropertyPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly propertiesService = inject(PropertiesService);
  private readonly seo = inject(SeoService);
  readonly property = signal<Property | undefined>(undefined);
  readonly others = computed(() => {
    const p = this.property();
    return p ? this.propertiesService.getOthers(p.slug) : [];
  });

  ngOnInit(): void {
    // Não usar snapshot: navegar de um imóvel para outro reutiliza este componente,
    // então é preciso reagir a cada mudança de :slug (e atualizar SEO + galeria).
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const slug = params.get('slug');
      const found = this.propertiesService.getBySlug(slug);
      if (!found) { this.router.navigate(['/']); return; }
      this.property.set(found);
      this.seo.setSeo(found.seo);
    });
  }
}
