from fastapi.testclient import TestClient
from app.core.config import settings

def test_get_statistics(client: TestClient):
    response = client.get(f"{settings.API_V1_STR}/statistics")
    assert response.status_code == 200
    data = response.json()
    assert "total_scans" in data
    assert "high_risk_count" in data
    assert "medium_risk_count" in data
    assert "low_risk_count" in data

def test_statistics_update(client: TestClient):
    # Get initial stats
    initial_response = client.get(f"{settings.API_V1_STR}/statistics")
    initial_total = initial_response.json()["total_scans"]
    
    # Perform analysis
    client.post(f"{settings.API_V1_STR}/analyze", json={"text": "test"})
    
    # Check stats updated
    new_response = client.get(f"{settings.API_V1_STR}/statistics")
    new_total = new_response.json()["total_scans"]
    
    assert new_total == initial_total + 1
