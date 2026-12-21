import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-placeholder',
  template: `
    <div class="placeholder-page">
      <div class="placeholder-icon">◇</div>
      <h1>Module workspace</h1>
      <p>This ERP module will connect to the Python API in a later phase.</p>
      @if (loading()) {
        <div class="loading-line" role="status" aria-label="Loading"></div>
      } @else {
        <button type="button" (click)="loading.set(true)">Refresh</button>
      }
    </div>
  `,
  styles: [`
    .placeholder-page{max-width:520px;margin:15vh auto;text-align:center;padding:24px}.placeholder-icon{width:54px;height:54px;margin:auto;display:grid;place-items:center;border-radius:14px;background:#eee8ed;color:#714b67;font-size:28px}.placeholder-page h1{margin:14px 0 6px}.placeholder-page p{color:#6b778c}.placeholder-page button{min-height:42px;border:1px solid #dfe3e8;border-radius:8px;background:#fff;color:#44546f;font-weight:700}.loading-line{width:160px;height:4px;margin:20px auto;border-radius:999px;background:linear-gradient(90deg,#714b67 35%,#d8cbd5 35%);background-size:200% 100%;animation:load 1s infinite}@keyframes load{to{background-position:-200% 0}}
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Placeholder {
  protected readonly loading = signal(false);
}
