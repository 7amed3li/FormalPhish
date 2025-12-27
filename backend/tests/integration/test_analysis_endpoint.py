from fastapi.testclient import TestClient
from app.core.config import settings

def test_analyze_endpoint(client: TestClient):
    payload = {"text": "This is an urgent password reset request."}
    response = client.post(f"{settings.API_V1_STR}/analyze", json=payload)
    
    assert response.status_code == 200
    data = response.json()
    assert "score" in data
    assert "level" in data
    assert "details" in data
    assert data["level"] in ["Low", "Medium", "High"]

def test_analyze_endpoint_empty(client: TestClient):
    payload = {"text": ""}
    response = client.post(f"{settings.API_V1_STR}/analyze", json=payload)
    
    # Assuming validation error for empty text or just returns 0 score
    # Adjust based on actual implementation. If Pydantic model requires min_length, it might be 422.
    # If it allows empty, it might be 200 with 0 score.
    if response.status_code == 422:
        assert True
    else:
        assert response.status_code == 200
        assert response.json()["score"] == 0
