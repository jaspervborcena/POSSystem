from datetime import datetime
from uuid import uuid4

from sqlalchemy import Boolean, DateTime, ForeignKey, Index, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.db import Base


def utcnow() -> datetime:
    return datetime.utcnow()


def uuid_value() -> str:
    return str(uuid4())


class AppUser(Base):
    __tablename__ = "app_users"
    __table_args__ = {"schema": "possystem"}

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uuid_value)
    external_identity: Mapped[str] = mapped_column(String(255), unique=True)
    display_name: Mapped[str] = mapped_column(String(255))
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=utcnow, onupdate=utcnow)


class Role(Base):
    __tablename__ = "roles"
    __table_args__ = (
        UniqueConstraint("company_id", "code", name="uq_roles_company_code"),
        {"schema": "possystem"},
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uuid_value)
    company_id: Mapped[str] = mapped_column(String(36), index=True)
    code: Mapped[str] = mapped_column(String(64))
    name: Mapped[str] = mapped_column(String(255))
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_system_role: Mapped[bool] = mapped_column(Boolean, default=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=utcnow, onupdate=utcnow)


class Permission(Base):
    __tablename__ = "permissions"
    __table_args__ = (
        UniqueConstraint("resource", "action", name="uq_permissions_resource_action"),
        {"schema": "possystem"},
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uuid_value)
    resource: Mapped[str] = mapped_column(String(64))
    action: Mapped[str] = mapped_column(String(64))
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=utcnow)


class RolePermission(Base):
    __tablename__ = "role_permissions"
    __table_args__ = (
        UniqueConstraint("role_id", "permission_id", name="uq_role_permission"),
        {"schema": "possystem"},
    )

    role_id: Mapped[str] = mapped_column(String(36), ForeignKey("possystem.roles.id"), primary_key=True)
    permission_id: Mapped[str] = mapped_column(String(36), ForeignKey("possystem.permissions.id"), primary_key=True)


class UserRoleAssignment(Base):
    __tablename__ = "user_role_assignments"
    __table_args__ = (
        Index("ix_user_role_assignment_user", "user_id"),
        Index("ix_user_role_assignment_scope", "company_id", "store_id", "register_id"),
        {"schema": "possystem"},
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uuid_value)
    user_id: Mapped[str] = mapped_column(String(36), ForeignKey("possystem.app_users.id"), index=True)
    role_id: Mapped[str] = mapped_column(String(36), ForeignKey("possystem.roles.id"), index=True)
    company_id: Mapped[str] = mapped_column(String(36))
    store_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    register_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=utcnow)
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)


class PermissionAuditLog(Base):
    __tablename__ = "permission_audit_logs"
    __table_args__ = (
        Index("ix_permission_audit_user", "actor_user_id", "created_at"),
        {"schema": "possystem"},
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uuid_value)
    actor_user_id: Mapped[str] = mapped_column(String(36))
    target_user_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    action: Mapped[str] = mapped_column(String(128))
    company_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    store_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    details: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=utcnow)
