import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ImovelDetalheComponent } from './imovel-detalhe.component';
import { PROPERTIES } from '../../../core/data/properties-data';
describe('ImovelDetalheComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [ImovelDetalheComponent], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(ImovelDetalheComponent);
    fixture.componentInstance.property = PROPERTIES[0];
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
