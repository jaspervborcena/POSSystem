import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly sidebarCollapsed = signal(false);
  protected readonly mobileMenuOpen = signal(false);
  protected readonly searchQuery = signal('');
  protected readonly currentContext = signal('Downtown Store');
  protected readonly navItems = [
    { label: 'Overview', icon: 'grid', route: '/dashboard' },
    { label: 'Point of Sale', icon: 'pos', route: '/pos' },
    { label: 'Orders', icon: 'receipt', route: '/orders' },
    { label: 'Products', icon: 'box', route: '/products' },
    { label: 'Inventory', icon: 'layers', route: '/inventory' },
    { label: 'Customers', icon: 'users', route: '/customers' },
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
