import { Component, Input, OnChanges, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Property } from '../../../core/models/property';
import { PropertiesService } from '../../../core/services/properties.service';
import { UiService } from '../../../core/services/ui.service';

@Component({
  selector: 'app-imovel-detalhe',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './imovel-detalhe.component.html',
  styleUrl: './imovel-detalhe.component.css',
})
export class ImovelDetalheComponent implements OnChanges {
  @Input({ required: true }) property!: Property;
  private readonly propertiesService = inject(PropertiesService);
  readonly ui = inject(UiService);
  private readonly platformId = inject(PLATFORM_ID);
  readonly galleryIndex = signal(0);
  readonly shareLabel = signal('Compartilhar');

  ngOnChanges(): void {
    // Ao trocar de imóvel (mesmo componente reutilizado), voltar para a primeira foto.
    this.galleryIndex.set(0);
    this.shareLabel.set('Compartilhar');
  }

  currentPhoto = computed(() => this.property.photos[this.galleryIndex()] ?? this.property.photos[0]);

  galleryImgUrl(image: number, width: number, height: number): string {
    return this.propertiesService.imgUrl(image, width, height);
  }
  thumbImgUrl(image: number): string {
    return this.propertiesService.imgUrl(image, 420, 315);
  }
  showPhoto(index: number): void {
    const total = this.property.photos.length;
    this.galleryIndex.set((index + total) % total);
  }
  prevPhoto(): void { this.showPhoto(this.galleryIndex() - 1); }
  nextPhoto(): void { this.showPhoto(this.galleryIndex() + 1); }

  onGalleryKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') { event.preventDefault(); this.nextPhoto(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); this.prevPhoto(); }
  }

  async shareProperty(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    const url = window.location.href;
    const shareData = { title: document.title, text: `Conheça a ${this.property.name} na Casa dos Sonhos.`, url };
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share(shareData); return; }
      catch (error) { if (error && (error as Error).name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      this.ui.showToast('Link do imóvel copiado.');
      this.flashCopied();
    } catch {
      const helper = document.createElement('textarea');
      helper.value = url; helper.setAttribute('readonly', ''); helper.style.position = 'fixed'; helper.style.opacity = '0';
      document.body.appendChild(helper); helper.select();
      try { document.execCommand('copy'); this.ui.showToast('Link do imóvel copiado.'); this.flashCopied(); }
      catch { this.ui.showToast('Copie o endereço da página para compartilhar.'); }
      helper.remove();
    }
  }

  private flashCopied(): void {
    this.shareLabel.set('Link copiado');
    setTimeout(() => this.shareLabel.set('Compartilhar'), 2200);
  }
}
