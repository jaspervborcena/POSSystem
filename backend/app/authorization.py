from dataclasses import dataclass
from enum import Enum


class AccessScope(str, Enum):
    PLATFORM = "platform"
    COMPANY = "company"
    STORE = "store"
    REGISTER = "register"
    OWN_RECORD = "own_record"
    PUBLIC = "public"


SYSTEM_ROLE_PERMISSIONS: dict[str, frozenset[str]] = {
    "owner": frozenset({
        "company.view", "company.edit", "store.view", "store.create", "store.edit",
        "store.manage", "products.view", "products.create", "products.edit",
        "inventory.view", "inventory.adjust", "inventory.transfer", "customers.view",
        "employees.view", "employees.create", "employees.edit", "roles.view",
        "roles.create", "roles.edit", "roles.assign", "reports.view", "reports.export",
        "accounting.view", "accounting.manage", "pos.view", "pos.sell",
        "pos.refund", "pos.discount", "pos.open_session", "pos.close_session",
        "qr.scan", "qr.generate", "qr.configure",
    }),
    "store_manager": frozenset({
        "store.view", "store.edit", "store.manage", "products.view", "products.edit",
        "inventory.view", "inventory.adjust", "inventory.transfer", "customers.view",
        "customers.edit", "employees.view", "employees.edit", "reports.view",
        "pos.view", "pos.sell", "pos.refund", "pos.discount",
        "pos.open_session", "pos.close_session", "qr.scan",
    }),
    "cashier": frozenset({
        "products.view", "inventory.view", "customers.view", "customers.create",
        "pos.view", "pos.sell", "pos.open_session", "pos.close_session", "qr.scan",
    }),
    "visitor": frozenset({"products.view", "qr.scan"}),
}


@dataclass(frozen=True)
class AccessContext:
    user_id: str
    company_id: str | None
    store_id: str | None
    register_id: str | None
    role_codes: frozenset[str]
    permissions: frozenset[str]
    authorized_company_ids: frozenset[str]
    authorized_store_ids: frozenset[str]
    authorized_register_ids: frozenset[str]


class AuthorizationError(PermissionError):
    pass


class Authorizer:
    @staticmethod
    def can(context: AccessContext, permission: str) -> bool:
        if not context.user_id or not permission:
            return False
        return permission in context.permissions

    @classmethod
    def require_permission(cls, context: AccessContext, permission: str) -> None:
        if not cls.can(context, permission):
            raise AuthorizationError(f"Missing required permission: {permission}")

    @classmethod
    def require_company(cls, context: AccessContext, company_id: str) -> None:
        if company_id not in context.authorized_company_ids:
            raise AuthorizationError("Company access denied")

    @classmethod
    def require_store(cls, context: AccessContext, store_id: str) -> None:
        if store_id not in context.authorized_store_ids:
            raise AuthorizationError("Store access denied")

    @classmethod
    def require_register(cls, context: AccessContext, register_id: str) -> None:
        if register_id not in context.authorized_register_ids:
            raise AuthorizationError("Register access denied")
