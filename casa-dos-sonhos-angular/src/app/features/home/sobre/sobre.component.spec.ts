import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SobreComponent } from './sobre.component';
describe('SobreComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [SobreComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(SobreComponent).componentInstance).toBeTruthy();
  });
});
