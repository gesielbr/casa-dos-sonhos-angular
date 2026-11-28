import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OutrosImoveisComponent } from './outros-imoveis.component';
import { PROPERTIES } from '../../../core/data/properties-data';
describe('OutrosImoveisComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [OutrosImoveisComponent], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(OutrosImoveisComponent);
    fixture.componentInstance.others = PROPERTIES.slice(1);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
