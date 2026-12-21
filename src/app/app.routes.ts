import { Routes } from '@angular/router';
import { permissionGuard } from './core/access/permission.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
    canActivate: [permissionGuard('dashboard', 'view')],
  },
  { path: 'pos', loadComponent: () => import('./features/pos/pos').then((m) => m.Pos), canActivate: [permissionGuard('pos', 'view')] },
  { path: 'orders', loadComponent: () => import('./features/placeholder/placeholder').then((m) => m.Placeholder), canActivate: [permissionGuard('pos', 'sell')] },
  { path: 'products', loadComponent: () => import('./features/placeholder/placeholder').then((m) => m.Placeholder), canActivate: [permissionGuard('products', 'view')] },
  { path: 'inventory', loadComponent: () => import('./features/placeholder/placeholder').then((m) => m.Placeholder), canActivate: [permissionGuard('inventory', 'view')] },
  { path: 'customers', loadComponent: () => import('./features/placeholder/placeholder').then((m) => m.Placeholder), canActivate: [permissionGuard('customers', 'view')] },
  { path: 'access-management', loadComponent: () => import('./features/access-management/access-management').then((m) => m.AccessManagement), canActivate: [permissionGuard('roles', 'view')] },
  { path: 'access-denied', loadComponent: () => import('./features/access-denied/access-denied').then((m) => m.AccessDenied) },
  { path: '**', redirectTo: 'dashboard' },
];
