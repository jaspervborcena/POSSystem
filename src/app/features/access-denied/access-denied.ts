import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-access-denied',
  imports: [RouterLink],
  template: `
    <section class="denied">
      <span aria-hidden="true">🔒</span>
      <h1>Access denied</h1>
      <p>Your account does not have permission to view this page.</p>
      <a routerLink="/dashboard">Return to dashboard</a>
    </section>
  `,
  styles: [`
    .denied{max-width:520px;margin:15vh auto;text-align:center;padding:24px}.denied>span{font-size:48px}.denied h1{margin:12px 0 6px}.denied p{color:#6b778c}.denied a{display:inline-flex;min-height:44px;align-items:center;border-radius:8px;padding:0 16px;background:#714b67;color:#fff;text-decoration:none;font-weight:750}
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessDenied {}
