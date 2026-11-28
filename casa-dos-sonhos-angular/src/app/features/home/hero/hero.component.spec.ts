import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HeroComponent } from './hero.component';
describe('HeroComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [HeroComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(HeroComponent).componentInstance).toBeTruthy();
  });
});
