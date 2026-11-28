import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiService } from '../../../core/services/ui.service';

@Component({
  selector: 'app-proprietarios',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './proprietarios.component.html',
  styleUrl: './proprietarios.component.css',
})
export class ProprietariosComponent {
  readonly ui = inject(UiService);
}
