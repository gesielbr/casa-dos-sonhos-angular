import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProprietariosComponent } from './proprietarios.component';
describe('ProprietariosComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [ProprietariosComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(ProprietariosComponent).componentInstance).toBeTruthy();
  });
});
