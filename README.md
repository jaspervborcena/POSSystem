# POSSystem

A modern Angular and Python Point of Sale / ERP application inspired by Odoo, built for desktop, tablet, touchscreen, and mobile use.

## Frontend

```powershell
npm install
npm start
```

Open `http://localhost:4200`.

Production build:

```powershell
npm run build
```

## Backend

The initial backend is FastAPI with SQLAlchemy, psycopg 3, and Alembic. It is server-only and must receive configuration through environment variables.

```powershell
cd backend
python -m pip install fastapi uvicorn sqlalchemy psycopg[binary] alembic pydantic-settings
python -m uvicorn app.main:app --reload
```

The API is available at `http://localhost:8000`; the health endpoint is `/health`.

## Configuration

Copy `.env.example` to a local `.env` file and fill server-only values. Never commit credentials or expose Supabase service-role keys to Angular.

No database migration or Odoo/Odoo-table write has been configured or executed.

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for the audit result, responsive UI specification, Angular feature structure, Signals state model, Python API model, database ownership boundaries, QR architecture, and implementation roadmap.

## RBAC

The application includes a deny-by-default RBAC foundation:

- System roles: Owner, Store Manager, Cashier, and Visitor
- Granular `resource.action` permissions
- Company, store, register, and record-level access scopes
- SQLAlchemy/Alembic application-owned RBAC models
- Central Python `Authorizer`
- Angular `AccessStateService`
- Permission-based route guards
- Responsive access management and assignment UI

No RBAC migration or production data operation is run automatically. Authentication must be integrated with the selected identity provider before role-management mutations are enabled.
