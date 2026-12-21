import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

interface PosProduct {
  id: number;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  price: number;
  stock: number;
  accent: string;
}

interface CartItem {
  product: PosProduct;
  quantity: number;
}

interface BarcodeDetectorLike {
  detect(source: HTMLVideoElement): Promise<Array<{ rawValue: string }>>;
}

@Component({
  standalone: true,
  selector: 'app-pos',
  templateUrl: './pos.html',
  styleUrl: './pos.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pos {
  readonly query = signal('');
  readonly category = signal('All');
  readonly scannerOpen = signal(false);
  readonly scannerStatus = signal('');
  readonly cart = signal<readonly CartItem[]>([]);

  readonly products = signal<readonly PosProduct[]>([
    { id: 1, name: 'Iced Coffee', sku: 'DRK-001', barcode: '480000100001', category: 'Drinks', price: 4.5, stock: 48, accent: '#714b67' },
    { id: 2, name: 'Chicken Sandwich', sku: 'FOD-014', barcode: '480000100014', category: 'Food', price: 8.75, stock: 12, accent: '#b7791f' },
    { id: 3, name: 'Chocolate Cake', sku: 'DES-008', barcode: '480000100008', category: 'Desserts', price: 6.25, stock: 4, accent: '#8a4d3f' },
    { id: 4, name: 'Mineral Water', sku: 'DRK-022', barcode: '480000100022', category: 'Drinks', price: 2, stock: 96, accent: '#4c78a8' },
    { id: 5, name: 'Caesar Salad', sku: 'FOD-031', barcode: '480000100031', category: 'Food', price: 9.5, stock: 8, accent: '#4f772d' },
    { id: 6, name: 'Croissant', sku: 'BRD-003', barcode: '480000100003', category: 'Bakery', price: 3.75, stock: 3, accent: '#c29a5b' },
  ]);

  readonly categories = computed(() =>
    ['All', ...Array.from(new Set(this.products().map((product) => product.category)))],
  );

  readonly filteredProducts = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.category();
    return this.products().filter((product) =>
      (category === 'All' || product.category === category) &&
      (!query ||
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.barcode.includes(query)),
    );
  });

  readonly itemCount = computed(() =>
    this.cart().reduce((total, item) => total + item.quantity, 0),
  );

  readonly subtotal = computed(() =>
    this.cart().reduce((total, item) => total + item.product.price * item.quantity, 0),
  );

  readonly tax = computed(() => this.subtotal() * 0.12);
  readonly total = computed(() => this.subtotal() + this.tax());

  setQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  setCategory(category: string): void {
    this.category.set(category);
  }

  addProduct(product: PosProduct): void {
    this.cart.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  changeQuantity(productId: number, change: number): void {
    this.cart.update((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + change) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  removeItem(productId: number): void {
    this.cart.update((items) => items.filter((item) => item.product.id !== productId));
  }

  scanCode(code: string): void {
    const normalized = code.trim();
    const product = this.products().find((item) =>
      item.barcode === normalized || item.sku.toLowerCase() === normalized.toLowerCase(),
    );
    if (product) {
      this.addProduct(product);
      this.scannerStatus.set(`Added ${product.name}`);
      this.scannerOpen.set(false);
    } else {
      this.scannerStatus.set(`No item found for “${normalized}”`);
    }
  }

  async startScanner(): Promise<void> {
    this.scannerOpen.set(true);
    this.scannerStatus.set('Camera permission is required');

    const detectorConstructor = (
      window as unknown as {
        BarcodeDetector?: new (options: { formats: string[] }) => BarcodeDetectorLike;
      }
    ).BarcodeDetector;

    if (!detectorConstructor || !navigator.mediaDevices?.getUserMedia) {
      this.scannerStatus.set('Camera barcode scanning is unavailable. Enter or scan a code manually.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
      });
      const video = document.querySelector<HTMLVideoElement>('#pos-scanner-video');
      if (!video) return;
      video.srcObject = stream;
      await video.play();
      this.scannerStatus.set('Point the camera at a barcode');

      const detector = new detectorConstructor({
        formats: ['qr_code', 'ean_13', 'ean_8', 'code_128', 'code_39'],
      });

      for (;;) {
        if (!this.scannerOpen()) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        const codes = await detector.detect(video);
        if (codes.length > 0) {
          this.scanCode(codes[0].rawValue);
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        await new Promise((resolve) => window.setTimeout(resolve, 300));
      }
    } catch {
      this.scannerStatus.set('Camera access was denied or unavailable.');
    }
  }

  closeScanner(): void {
    this.scannerOpen.set(false);
  }
}
