import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HeaderComponent } from './header.component';
describe('HeaderComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [HeaderComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(HeaderComponent).componentInstance).toBeTruthy();
  });
});
