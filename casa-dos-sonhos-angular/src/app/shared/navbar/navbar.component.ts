import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UiService } from '../../core/services/ui.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  readonly ui = inject(UiService);
  private readonly router = inject(Router);
  isPropertyPage(): boolean { return this.router.url.startsWith('/imoveis'); }
  close(): void { this.ui.closeMenu(); }
  setPreset(value: string): void { this.ui.setPreset(value); }
}
