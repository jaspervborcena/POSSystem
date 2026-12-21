import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: 'Available' | 'Low stock';
  accent: string;
}

@Component({
  standalone: true,
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrl: './products.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Products {
  readonly query = signal('');
  readonly category = signal('All');
  readonly view = signal<'grid' | 'table'>('grid');

  readonly products = signal<readonly Product[]>([
    { id: 1, name: 'Iced Coffee', sku: 'DRK-001', category: 'Drinks', price: 4.5, stock: 48, status: 'Available', accent: '#714b67' },
    { id: 2, name: 'Chicken Sandwich', sku: 'FOD-014', category: 'Food', price: 8.75, stock: 12, status: 'Available', accent: '#b7791f' },
    { id: 3, name: 'Chocolate Cake', sku: 'DES-008', category: 'Desserts', price: 6.25, stock: 4, status: 'Low stock', accent: '#8a4d3f' },
    { id: 4, name: 'Mineral Water', sku: 'DRK-022', category: 'Drinks', price: 2, stock: 96, status: 'Available', accent: '#4c78a8' },
    { id: 5, name: 'Caesar Salad', sku: 'FOD-031', category: 'Food', price: 9.5, stock: 8, status: 'Available', accent: '#4f772d' },
    { id: 6, name: 'Croissant', sku: 'BRD-003', category: 'Bakery', price: 3.75, stock: 3, status: 'Low stock', accent: '#c29a5b' },
  ]);

  readonly categories = computed(() =>
    ['All', ...Array.from(new Set(this.products().map((product) => product.category)))],
  );

  readonly filteredProducts = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.category();
    return this.products().filter((product) =>
      (category === 'All' || product.category === category) &&
      (!query || product.name.toLowerCase().includes(query) || product.sku.toLowerCase().includes(query)),
    );
  });

  setQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  setCategory(category: string): void {
    this.category.set(category);
  }

  setView(view: 'grid' | 'table'): void {
    this.view.set(view);
  }
}
