import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  },
  { path: 'pos', loadComponent: () => import('./features/pos/pos').then((m) => m.Pos) },
  { path: 'orders', loadComponent: () => import('./features/placeholder/placeholder').then((m) => m.Placeholder) },
  { path: 'products', loadComponent: () => import('./features/placeholder/placeholder').then((m) => m.Placeholder) },
  { path: 'inventory', loadComponent: () => import('./features/placeholder/placeholder').then((m) => m.Placeholder) },
  { path: 'customers', loadComponent: () => import('./features/placeholder/placeholder').then((m) => m.Placeholder) },
  { path: '**', redirectTo: 'dashboard' },
];
