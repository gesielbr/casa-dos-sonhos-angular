import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ContatoComponent } from './contato.component';
describe('ContatoComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [ContatoComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(ContatoComponent).componentInstance).toBeTruthy();
  });
});
