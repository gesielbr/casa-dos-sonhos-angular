import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { PropertyPageComponent } from './features/property/property-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'imoveis/:slug', component: PropertyPageComponent },
  { path: '**', redirectTo: '' },
];
