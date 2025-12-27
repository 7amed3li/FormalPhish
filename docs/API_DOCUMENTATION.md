# API Documentation - FormalPhish

## Base URL
```
http://localhost:8000/api/v1
```

## Authentication
Currently, no authentication is required. Rate limiting is applied (10 requests/minute per IP).

---

## Endpoints

### 1. Analyze Message
Analyze a text message for phishing indicators using formal methods.

**Endpoint:** `POST /analyze`

**Request Body:**
```json
{
  "text": "Your account has been suspended. Click here immediately: http://fake-bank.com"
}
```

**Response (200 OK):**
```json
{
  "score": 7,
  "level": "High",
  "details": {
    "dfa": {
      "score": 2,
      "detected_keywords": ["suspended"],
      "has_url": true
    },
    "two_dfa": {
      "score": 1,
      "details": ["Complex subdomain structure: fake-bank.com"]
    },
    "cfg": {
      "score": 2,
      "matches": ["Threat pattern detected", "Command pattern detected"]
    }
  }
}
```

**Risk Levels:**
| Score | Level |
|-------|-------|
| 0-3 | Low |
| 4-5 | Medium |
| 6-8 | High |

---

### 2. Get Analysis History
Retrieve past analysis results.

**Endpoint:** `GET /history`

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| skip | int | 0 | Number of records to skip |
| limit | int | 100 | Maximum records to return |

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "text": "Suspicious message...",
    "score": 6,
    "level": "High",
    "timestamp": "2024-12-27T12:00:00Z"
  }
]
```

---

### 3. Get Statistics
Get aggregate statistics of all analyses.

**Endpoint:** `GET /statistics`

**Response (200 OK):**
```json
{
  "total_scans": 150,
  "high_risk_count": 45,
  "medium_risk_count": 30,
  "low_risk_count": 75
}
```

---

### 4. Health Check
Check if the API is running.

**Endpoint:** `GET /health`

**Response (200 OK):**
```json
{
  "status": "healthy",
  "version": "0.1.0"
}
```

---

## Error Responses

**Rate Limit Exceeded (429):**
```json
{
  "detail": "Rate limit exceeded: 10 per 1 minute"
}
```

**Validation Error (422):**
```json
{
  "detail": [
    {
      "loc": ["body", "text"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

---

## Interactive Documentation
FastAPI provides automatic interactive documentation:
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc
