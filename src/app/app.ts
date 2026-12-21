import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AccessStateService } from './core/access/access-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly access = inject(AccessStateService);
  protected readonly sidebarCollapsed = signal(false);
  protected readonly mobileMenuOpen = signal(false);
  protected readonly searchQuery = signal('');
  protected readonly currentContext = signal('Downtown Store');
  protected readonly navItems = [
    { label: 'Overview', icon: 'grid', route: '/dashboard', resource: 'dashboard', action: 'view' },
    { label: 'Point of Sale', icon: 'pos', route: '/pos', resource: 'pos', action: 'view' },
    { label: 'Orders', icon: 'receipt', route: '/orders', resource: 'pos', action: 'sell' },
    { label: 'Products', icon: 'box', route: '/products', resource: 'products', action: 'view' },
    { label: 'Inventory', icon: 'layers', route: '/inventory', resource: 'inventory', action: 'view' },
    { label: 'Customers', icon: 'users', route: '/customers', resource: 'customers', action: 'view' },
    { label: 'Access Management', icon: 'shield', route: '/access-management', resource: 'roles', action: 'view' },
  ] as const;
  protected readonly mobileNavItems = [
    { label: 'Home', icon: 'grid', route: '/dashboard' },
    { label: 'POS', icon: 'pos', route: '/pos' },
    { label: 'Orders', icon: 'receipt', route: '/orders' },
    { label: 'More', icon: 'menu', route: '/dashboard' },
  ] as const;
  protected readonly shellLabel = computed(() =>
    this.sidebarCollapsed() ? 'Expand navigation' : 'Collapse navigation',
  );

  protected toggleSidebar(): void {
    this.sidebarCollapsed.update((value) => !value);
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((value) => !value);
  }
}
