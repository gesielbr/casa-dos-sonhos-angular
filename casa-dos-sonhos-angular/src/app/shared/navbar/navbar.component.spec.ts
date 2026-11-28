import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavbarComponent } from './navbar.component';
describe('NavbarComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [NavbarComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(NavbarComponent).componentInstance).toBeTruthy();
  });
});
