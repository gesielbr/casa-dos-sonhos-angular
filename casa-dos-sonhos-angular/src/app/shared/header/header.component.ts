import { Component, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { UiService } from '../../core/services/ui.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  readonly ui = inject(UiService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  readonly isSolid = signal(false);
  readonly isPropertyPage = signal(false);

  constructor() {
    this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)).subscribe((e) => {
      this.isPropertyPage.set(e.urlAfterRedirects.startsWith('/imoveis'));
      this.syncHeader();
    });
    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(() => {
        this.syncHeader();
        window.addEventListener('scroll', () => this.syncHeader(), { passive: true });
      });
    }
  }

  private syncHeader(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.isSolid.set(this.isPropertyPage() || window.scrollY > 30);
  }
}
