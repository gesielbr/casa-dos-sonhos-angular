import { Injectable } from '@angular/core';
import { HERO_SLIDES, PROPERTIES, getOtherProperties, getPropertyBySlug, imgUrl } from '../data/properties-data';
import { Property } from '../models/property';

@Injectable({ providedIn: 'root' })
export class PropertiesService {
  readonly properties = PROPERTIES;
  readonly heroSlides = HERO_SLIDES;
  getBySlug(slug: string | null): Property | undefined { return getPropertyBySlug(slug); }
  getOthers(slug: string): Property[] { return getOtherProperties(slug); }
  imgUrl(image: number, width: number, height: number): string { return imgUrl(image, width, height); }
}
