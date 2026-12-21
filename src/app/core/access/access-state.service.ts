import { Injectable, computed, signal } from '@angular/core';

export type RoleCode = 'owner' | 'store_manager' | 'cashier' | 'visitor' | 'custom';

export interface AccessUser {
  id: string;
  name: string;
}

export interface AccessAssignment {
  roleCode: RoleCode;
  companyId: string;
  storeId?: string;
  registerId?: string;
}

@Injectable({ providedIn: 'root' })
export class AccessStateService {
  readonly currentUser = signal<AccessUser | null>({ id: 'user-1', name: 'Jasper Borcena' });
  readonly activeCompany = signal<string | null>('company-1');
  readonly activeStore = signal<string | null>('store-1');
  readonly activeRegister = signal<string | null>('register-1');
  readonly assignedRoles = signal<readonly AccessAssignment[]>([
    { roleCode: 'owner', companyId: 'company-1' },
  ]);
  readonly effectivePermissions = signal<ReadonlySet<string>>(new Set([
    'dashboard.view', 'company.view', 'company.edit', 'store.view', 'store.create',
    'store.edit', 'store.manage', 'products.view', 'products.create', 'products.edit',
    'products.archive', 'inventory.view', 'inventory.adjust', 'inventory.transfer',
    'pos.view', 'pos.sell', 'pos.refund', 'pos.discount', 'pos.open_session',
    'pos.close_session', 'customers.view', 'customers.create', 'customers.edit',
    'employees.view', 'employees.create', 'employees.edit', 'roles.view',
    'roles.create', 'roles.edit', 'roles.assign', 'reports.view', 'reports.export',
    'accounting.view', 'accounting.manage', 'qr.scan', 'qr.generate', 'qr.configure',
  ]));
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isOwner = computed(() => this.hasRole('owner'));
  readonly isStoreManager = computed(() => this.hasRole('store_manager'));
  readonly isCashier = computed(() => this.hasRole('cashier'));
  readonly isVisitor = computed(() => this.hasRole('visitor'));

  can(resource: string, action: string): boolean {
    return this.effectivePermissions().has(`${resource}.${action}`);
  }

  canAccessCompany(companyId: string): boolean {
    return this.assignedRoles().some((assignment) => assignment.companyId === companyId);
  }

  canAccessStore(storeId: string): boolean {
    return this.assignedRoles().some((assignment) =>
      assignment.companyId === this.activeCompany() &&
      (!assignment.storeId || assignment.storeId === storeId),
    );
  }

  canAccessRegister(registerId: string): boolean {
    return this.assignedRoles().some((assignment) =>
      assignment.companyId === this.activeCompany() &&
      (!assignment.registerId || assignment.registerId === registerId),
    );
  }

  hasRole(roleCode: RoleCode): boolean {
    return this.assignedRoles().some((assignment) => assignment.roleCode === roleCode);
  }
}
