import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FooterComponent } from './footer.component';
describe('FooterComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [FooterComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(FooterComponent).componentInstance).toBeTruthy();
  });
});
