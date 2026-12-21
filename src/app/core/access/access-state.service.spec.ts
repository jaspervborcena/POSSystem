import { TestBed } from '@angular/core/testing';
import { AccessStateService } from './access-state.service';

describe('AccessStateService', () => {
  let access: AccessStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    access = TestBed.inject(AccessStateService);
  });

  it('allows an owner to view company access', () => {
    expect(access.isOwner()).toBeTrue();
    expect(access.canAccessCompany('company-1')).toBeTrue();
  });

  it('denies an ungranted permission', () => {
    expect(access.can('employees', 'delete')).toBeFalse();
  });

  it('limits access to an authorized store', () => {
    expect(access.canAccessStore('store-1')).toBeTrue();
    access.assignedRoles.set([
      { roleCode: 'store_manager', companyId: 'company-1', storeId: 'store-1' },
    ]);
    expect(access.canAccessStore('store-2')).toBeFalse();
  });
});
