# POSSystem Architecture

## 1. Audit result

- New repository: empty before this implementation.
- Angular: standalone Angular 20 application.
- Python: no existing Python framework or API structure was present.
- PostgreSQL/Supabase: no database configuration was present in the workspace.
- Odoo: no Odoo application server, version, or module inventory was discoverable from the repository. A runtime Odoo integration decision requires authenticated infrastructure details.
- No production database operations or migrations have been performed.

## 2. Target system

```text
Angular SPA
  -> FastAPI REST API
  -> Authorization/tenant policy
  -> Odoo supported XML-RPC/JSON-RPC integration
  -> Supabase PostgreSQL
       -> Odoo-owned schemas/tables: no direct writes
       -> Application-owned schemas/tables: SQLAlchemy + Alembic
```

The backend is authoritative for validation, tenant authorization, money calculations, inventory changes, and idempotency. The frontend contains presentation and interaction state only.

## 3. Responsive UI

- Desktop: collapsible sidebar, top navigation, context switcher, search, dashboard cards, tables, forms, kanban, reports.
- Tablet: 72px navigation, touch-sized controls, split POS layout, full-width dialogs, and responsive grids.
- Mobile: drawer navigation, 64px bottom navigation, compact topbar, full-screen patterns, cards, and QR scanner entry points.

The shell uses CSS layout changes rather than shrinking desktop components.

## 4. Angular feature structure

```text
src/app/
  core/          guards, interceptors, auth, tenant context
  features/
    dashboard/
    pos/
    qr/
    sales/
    products/
    inventory/
    purchasing/
    customers/
    suppliers/
    employees/
    accounting/
    reporting/
    restaurant/
  shared/
    ui/
    data/
    models/
```

## 5. Signals state architecture

- `signal()` owns local UI state and feature state.
- `computed()` derives presentation values.
- `linkedSignal()` will synchronize dependent selections after tenant/store changes.
- `input()`/`output()` define reusable component contracts.
- `inject()` provides services and stores.
- `effect()` is reserved for external side effects such as browser storage or accessibility synchronization.
- Server state remains behind typed API stores/adapters; it is not written by UI-derived effects.

## 6. Python API

The initial backend is FastAPI with Pydantic models, SQLAlchemy, psycopg 3, and Alembic. Recommended modules:

```text
backend/app/
  api/routes/       versioned HTTP endpoints
  auth/             identity and authorization
  tenants/          company/store/role isolation
  odoo/             supported Odoo adapter
  application/      application-owned domain models
  db/               SQLAlchemy engine and sessions
  audit/            audit event persistence
  qr/               QR identifiers and validation
  payments/         provider and payment reference workflows
```

No credential is accepted in QR payloads or returned to browser code.

## 7. PostgreSQL ownership

Application-owned objects must use a dedicated application schema or prefix and be managed through Alembic. Odoo-owned tables, views, sequences, and workflows remain Odoo-managed. Direct SQL writes to `res_*`, `product_*`, `stock_*`, `pos_*`, `account_*`, or Odoo extension tables are prohibited. Integration with Odoo is performed through an authenticated supported API adapter.

Before migration:

1. Record Odoo version and module inventory.
2. Confirm database owner and environment.
3. Confirm Odoo server endpoint and authentication method.
4. Define a schema boundary for application-owned objects.
5. Add least-privilege database roles.
6. Run migrations only in a non-production environment.

## 8. QR architecture

QR workflows share a validated opaque identifier envelope:

- `kind`: product, pos, restaurant-table, receipt, customer, or payment
- `identifier`: non-secret opaque public identifier
- `context`: optional tenant/store/register scope
- `expiresAt`: optional expiration

The backend resolves, authorizes, and validates every identifier. Payment QR codes carry provider references but never payment proof. Receipt verification, loyalty lookup, menu access, and order creation remain backend operations.

## 9. Implementation roadmap

1. Audit Odoo runtime and configure tenant/auth contracts.
2. Complete application shell and design system.
3. Implement authentication, company/store selection, and role navigation.
4. Add reusable form, table, kanban, dialog, report, and loading components.
5. Implement product and inventory read/write adapters.
6. Implement POS cart and transaction idempotency.
7. Implement the modular QR resolver and scanner.
8. Implement sales, purchasing, customers, suppliers, and restaurant operations.
9. Integrate accounting and reporting.
10. Run integration, authorization, security, and deployment tests.

## 10. RBAC implementation boundary

The application-owned RBAC schema is isolated in the `possystem` PostgreSQL schema. Odoo-owned roles and tables are not modified. The Angular access service is only a navigation and interaction aid; the Python `Authorizer` is the security boundary.

Supported scopes are platform, company, store, register, own-record, and public. A role assignment may include independent company, store, and register scope. Custom role privileges cannot exceed the creator's authority.

Authentication provider verification, database-backed role resolution, role mutation endpoints, and assignment revocation remain gated on completing identity integration. The initial migration is safe to review and apply only in a non-production database.
