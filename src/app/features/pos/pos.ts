import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-pos',
  template: `
    <div class="pos-placeholder">
      <span class="eyebrow">Point of Sale</span>
      <h1>Register workspace</h1>
      <p>Responsive POS register will be implemented in the next phase.</p>
      <button type="button" (click)="openScanner.set(!openScanner())">Scan QR</button>
      @if (openScanner()) { <div class="scanner-state">QR scanner ready</div> }
    </div>
  `,
  styles: [`
    :host { display:block }.pos-placeholder{max-width:720px;margin:32px auto;padding:24px}.pos-placeholder h1{margin:0 0 8px}.eyebrow{color:#8993a4;font-size:12px;font-weight:750;text-transform:uppercase}.pos-placeholder p{color:#6b778c}.pos-placeholder button{min-height:44px;border:0;border-radius:8px;padding:0 16px;background:#714b67;color:#fff;font-weight:700}.scanner-state{margin-top:12px;padding:16px;border:1px dashed #b8c1cc;border-radius:10px;color:#44546f}
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pos {
  protected readonly openScanner = signal(false);
}
