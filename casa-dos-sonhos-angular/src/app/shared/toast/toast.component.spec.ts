import { TestBed } from '@angular/core/testing';
import { ToastComponent } from './toast.component';
describe('ToastComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [ToastComponent] }).compileComponents();
    expect(TestBed.createComponent(ToastComponent).componentInstance).toBeTruthy();
  });
});
