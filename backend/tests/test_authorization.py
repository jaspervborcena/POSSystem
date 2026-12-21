import pytest

from app.authorization import AccessContext, AuthorizationError, Authorizer


def context(*, roles=frozenset({"cashier"}), permissions=frozenset({"pos.sell", "qr.scan"})):
    return AccessContext(
        user_id="user-1",
        company_id="company-1",
        store_id="store-1",
        register_id="register-1",
        role_codes=roles,
        permissions=permissions,
        authorized_company_ids=frozenset({"company-1"}),
        authorized_store_ids=frozenset({"store-1"}),
        authorized_register_ids=frozenset({"register-1"}),
    )


def test_cashier_can_sell_assigned_register():
    assert Authorizer.can(context(), "pos.sell")


def test_cashier_cannot_manage_inventory():
    assert not Authorizer.can(context(), "inventory.adjust")


def test_company_access_isolated():
    with pytest.raises(AuthorizationError):
        Authorizer.require_company(context(), "company-2")


def test_store_access_isolated():
    with pytest.raises(AuthorizationError):
        Authorizer.require_store(context(), "store-2")


def test_register_access_isolated():
    with pytest.raises(AuthorizationError):
        Authorizer.require_register(context(), "register-2")


def test_missing_permission_is_deny_by_default():
    with pytest.raises(AuthorizationError):
        Authorizer.require_permission(context(), "roles.assign")
