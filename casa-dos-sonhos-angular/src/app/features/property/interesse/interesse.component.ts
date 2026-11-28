import { Component, Input, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { Property } from '../../../core/models/property';
import { UiService } from '../../../core/services/ui.service';

@Component({
  selector: 'app-interesse',
  standalone: true,
  imports: [FormsModule, UpperCasePipe],
  templateUrl: './interesse.component.html',
  styleUrl: './interesse.component.css',
})
export class InteresseComponent {
  @Input({ required: true }) property!: Property;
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
