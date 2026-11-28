import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Estado de interface compartilhado (Core): menu mobile, toast e data-preset.
 * Nenhum deles é regra comercial: são comportamentos de interface.
 */
@Injectable({ providedIn: 'root' })
export class UiService {
  private readonly platformId = inject(PLATFORM_ID);
  readonly menuOpen = signal(false);
  readonly toastMessage = signal<string | null>(null);
  /** Valor do data-preset clicado (comprar / vender / conhecer / outro). */
  readonly presetInterest = signal<string | null>(null);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  openMenu(): void { this.menuOpen.set(true); }
  closeMenu(): void { this.menuOpen.set(false); }
  toggleMenu(): void { this.menuOpen.update((v) => !v); }

  setPreset(value: string): void { this.presetInterest.set(value); }

  showToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    if (isPlatformBrowser(this.platformId)) {
      this.toastTimer = setTimeout(() => this.toastMessage.set(null), 3400);
    }
  }
}
