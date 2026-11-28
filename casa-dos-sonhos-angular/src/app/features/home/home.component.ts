import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { HOME_SEO } from '../../core/data/properties-data';
import { HeroComponent } from './hero/hero.component';
import { SobreComponent } from './sobre/sobre.component';
import { SelecionadosComponent } from './selecionados/selecionados.component';
import { ProprietariosComponent } from './proprietarios/proprietarios.component';
import { ContatoComponent } from './contato/contato.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, SobreComponent, SelecionadosComponent, ProprietariosComponent, ContatoComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  private readonly seo = inject(SeoService);
  ngOnInit(): void { this.seo.setSeo(HOME_SEO); }
}
