import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./shared/presentation/views/home/home').then(m => m.Home)
  },
  {
    path: 'maintenance/efficiency-records/new',
    loadComponent: () => import('./maintenance/presentation/views/fuel-efficiency/fuel-efficiency').then(m => m.FuelEfficiency)
  },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: '**',
    loadComponent: () => import('./shared/presentation/views/page-not-found/page-not-found').then(m => m.PageNotFound)
  }
];
