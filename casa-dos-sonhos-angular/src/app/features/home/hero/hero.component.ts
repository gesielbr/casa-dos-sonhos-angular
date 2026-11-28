import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PropertiesService } from '../../../core/services/properties.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  private readonly propertiesService = inject(PropertiesService);
  readonly slides = this.propertiesService.heroSlides;
  readonly properties = this.propertiesService.properties;
  readonly heroIndex = signal(0);
  readonly currentProperty = computed(() => {
    const slug = this.slides[this.heroIndex()]?.slug;
    return this.properties.find((p) => p.slug === slug) ?? this.properties[0];
  });
  private touchStartX: number | null = null;

  heroImgUrl(slideImage: number): string {
    return this.propertiesService.imgUrl(slideImage, 1920, 1200);
  }

  showSlide(next: number): void {
    this.heroIndex.set((next + this.slides.length) % this.slides.length);
  }
  prev(): void { this.showSlide(this.heroIndex() - 1); }
  next(): void { this.showSlide(this.heroIndex() + 1); }

  onTouchStart(event: TouchEvent): void { this.touchStartX = event.changedTouches[0].clientX; }
  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - this.touchStartX;
    if (Math.abs(distance) > 55) this.showSlide(this.heroIndex() + (distance < 0 ? 1 : -1));
    this.touchStartX = null;
  }
}
