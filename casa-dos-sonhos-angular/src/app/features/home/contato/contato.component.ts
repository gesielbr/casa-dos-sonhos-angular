import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '../../../core/services/ui.service';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contato.component.html',
  styleUrl: './contato.component.css',
})
export class ContatoComponent {
  readonly ui = inject(UiService);
  readonly interest = signal('');

  constructor() {
    effect(() => {
      const preset = this.ui.presetInterest();
      if (preset) this.interest.set(preset);
    });
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    // Formulário é visual apenas: sem validação, sem envio, sem sucesso.
  }
}
