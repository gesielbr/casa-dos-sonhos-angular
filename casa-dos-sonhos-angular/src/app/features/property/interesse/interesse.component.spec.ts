import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { InteresseComponent } from './interesse.component';
import { PROPERTIES } from '../../../core/data/properties-data';
describe('InteresseComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [InteresseComponent], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(InteresseComponent);
    fixture.componentInstance.property = PROPERTIES[0];
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
