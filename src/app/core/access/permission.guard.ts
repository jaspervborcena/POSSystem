import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccessStateService } from './access-state.service';

export function permissionGuard(resource: string, action: string): CanActivateFn {
  return () => {
    const access = inject(AccessStateService);
    const router = inject(Router);
    return access.can(resource, action) ? true : router.createUrlTree(['/access-denied']);
  };
}
