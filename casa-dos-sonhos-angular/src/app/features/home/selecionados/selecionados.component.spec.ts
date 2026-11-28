import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SelecionadosComponent } from './selecionados.component';
describe('SelecionadosComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [SelecionadosComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(SelecionadosComponent).componentInstance).toBeTruthy();
  });
});
