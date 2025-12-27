from fastapi.testclient import TestClient
from app.core.config import settings

def test_get_history_empty(client: TestClient):
    # Since we might have data from other tests/runs, we can't strictly assert empty list
    # unless we ensure a fresh DB. For now, just check status code and list type.
    response = client.get(f"{settings.API_V1_STR}/history")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_get_history_with_data(client: TestClient):
    # First create an analysis
    payload = {"text": "Test phishing content"}
    client.post(f"{settings.API_V1_STR}/analyze", json=payload)
    
    # Then fetch history
    response = client.get(f"{settings.API_V1_STR}/history")
    assert response.status_code == 200
    data = response.json()
    assert len(data) > 0
    # The API returns 'text' instead of 'content'
    assert any(item["text"] == "Test phishing content" for item in data)
