import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PropertyPageComponent } from './property-page.component';
describe('PropertyPageComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [PropertyPageComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(PropertyPageComponent).componentInstance).toBeTruthy();
  });
});
