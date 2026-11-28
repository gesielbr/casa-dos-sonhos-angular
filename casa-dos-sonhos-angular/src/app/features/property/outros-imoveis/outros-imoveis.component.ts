import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Property } from '../../../core/models/property';
import { PropertiesService } from '../../../core/services/properties.service';
import { UiService } from '../../../core/services/ui.service';

@Component({
  selector: 'app-outros-imoveis',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './outros-imoveis.component.html',
  styleUrl: './outros-imoveis.component.css',
})
export class OutrosImoveisComponent {
  @Input({ required: true }) others!: Property[];
  private readonly propertiesService = inject(PropertiesService);
  readonly ui = inject(UiService);
  cardImgUrl(image: number): string { return this.propertiesService.imgUrl(image, 1000, 780); }
}
