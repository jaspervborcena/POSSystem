from fastapi import FastAPI
from pydantic import BaseModel

from app.authorization import SYSTEM_ROLE_PERMISSIONS

app = FastAPI(
    title="POSSystem API",
    version="0.1.0",
)


class RoleCatalogItem(BaseModel):
    code: str
    name: str
    permission_count: int
    protected: bool


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/v1/access/roles", response_model=list[RoleCatalogItem])
async def list_system_roles() -> list[RoleCatalogItem]:
    names = {
        "owner": "Owner",
        "store_manager": "Store Manager",
        "cashier": "Cashier",
        "visitor": "Visitor",
    }
    return [
        RoleCatalogItem(
            code=code,
            name=name,
            permission_count=len(permissions),
            protected=True,
        )
        for code, permissions in SYSTEM_ROLE_PERMISSIONS.items()
        for name in [names[code]]
    ]
