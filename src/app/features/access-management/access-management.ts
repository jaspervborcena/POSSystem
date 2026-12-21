import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AccessStateService, RoleCode } from '../../core/access/access-state.service';

interface RoleDefinition {
  code: RoleCode;
  name: string;
  description: string;
  system: boolean;
}

@Component({
  standalone: true,
  selector: 'app-access-management',
  imports: [ReactiveFormsModule],
  templateUrl: './access-management.html',
  styleUrl: './access-management.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessManagement {
  private readonly access = inject(AccessStateService);
  private readonly fb = inject(FormBuilder);

  readonly roles = signal<readonly RoleDefinition[]>([
    { code: 'owner', name: 'Owner', description: 'Company-level management', system: true },
    { code: 'store_manager', name: 'Store Manager', description: 'Assigned store management', system: true },
    { code: 'cashier', name: 'Cashier', description: 'POS operations', system: true },
    { code: 'visitor', name: 'Visitor', description: 'Public and guest access', system: true },
    { code: 'custom', name: 'Inventory Clerk', description: 'Custom inventory role', system: false },
  ]);
  readonly selectedRole = signal<RoleCode>('owner');
  readonly roleForm = this.fb.nonNullable.group({
    name: ['Owner', Validators.required],
    description: ['Company-level management', Validators.required],
  });
  readonly permissionGroups = [
    { name: 'Dashboard', permissions: ['dashboard.view'] },
    { name: 'Company', permissions: ['company.view', 'company.edit'] },
    { name: 'Stores', permissions: ['store.view', 'store.create', 'store.edit', 'store.manage'] },
    { name: 'Products', permissions: ['products.view', 'products.create', 'products.edit', 'products.archive'] },
    { name: 'Inventory', permissions: ['inventory.view', 'inventory.adjust', 'inventory.transfer'] },
    { name: 'POS', permissions: ['pos.view', 'pos.sell', 'pos.refund', 'pos.discount', 'pos.open_session', 'pos.close_session'] },
    { name: 'Customers', permissions: ['customers.view', 'customers.create', 'customers.edit'] },
    { name: 'Employees', permissions: ['employees.view', 'employees.create', 'employees.edit'] },
    { name: 'Accounting & Reports', permissions: ['accounting.view', 'accounting.manage', 'reports.view', 'reports.export'] },
    { name: 'Roles', permissions: ['roles.view', 'roles.create', 'roles.edit', 'roles.assign'] },
    { name: 'QR', permissions: ['qr.scan', 'qr.generate', 'qr.configure'] },
  ] as const;
  readonly selectedPermissions = signal<ReadonlySet<string>>(new Set(this.access.effectivePermissions()));
  readonly feedback = signal('');

  readonly selectedRoleDefinition = computed(() =>
    this.roles().find((role) => role.code === this.selectedRole()) ?? this.roles()[0],
  );

  selectRole(role: RoleDefinition): void {
    this.selectedRole.set(role.code);
    this.roleForm.reset({ name: role.name, description: role.description });
  }

  isChecked(permission: string): boolean {
    return this.selectedPermissions().has(permission);
  }

  togglePermission(permission: string): void {
    this.selectedPermissions.update((current) => {
      const next = new Set(current);
      if (next.has(permission)) next.delete(permission);
      else next.add(permission);
      return next;
    });
  }

  createCustomRole(): void {
    if (!this.access.can('roles', 'create')) {
      this.feedback.set('You do not have permission to create a role.');
      return;
    }
    const customRole: RoleDefinition = {
      code: 'custom',
      name: `Custom Role ${this.roles().length}`,
      description: 'Role configured for selected permissions',
      system: false,
    };
    this.roles.update((roles) => [...roles, customRole]);
    this.selectRole(customRole);
    this.feedback.set('Draft custom role created.');
  }

  savePermissions(): void {
    if (!this.access.can('roles', 'edit')) {
      this.feedback.set('You do not have permission to edit role permissions.');
      return;
    }
    if (this.roleForm.invalid) {
      this.feedback.set('Role name and description are required.');
      return;
    }
    this.feedback.set(`Changes saved for ${this.roleForm.controls.name.value}.`);
  }

  resetChanges(): void {
    this.selectedPermissions.set(new Set(this.access.effectivePermissions()));
    this.feedback.set('Unsaved permission changes reset.');
  }
}
