from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_role_catalog_is_available_for_supported_role_metadata():
    response = client.get("/api/v1/access/roles")
    assert response.status_code == 200
    codes = {item["code"] for item in response.json()}
    assert codes == {"owner", "store_manager", "cashier", "visitor"}
