<div align="center">

# 🛡️ FormalPhish

**Phishing Detection System using Formal Language Theory**

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

*An academic project demonstrating the practical application of Automata Theory concepts for cybersecurity*

[Features](#-features) • [Quick Start](#-quick-start) • [Architecture](#-architecture) • [API](#-api-reference) • [Contributing](#-contributing)

</div>

---

## 📖 Overview

**FormalPhish** is a phishing message detection system that applies concepts from **Formal Language Theory** to identify malicious content. The system uses multiple automata working together to analyze text and calculate a risk score.

### 🎓 Academic Concepts Used

| Concept | Application |
|---------|-------------|
| **DFA** (Deterministic Finite Automaton) | Keyword detection and URL pattern matching |
| **2DFA** (Two-way DFA) | Bidirectional URL analysis for homograph attacks |
| **CFG** (Context-Free Grammar) | Sentence structure analysis (Threat + Command patterns) |
| **Mealy Machine** | Score aggregation and final decision output |

---

## ✨ Features

### Backend
- 🔍 **Multi-layer Analysis**: DFA, 2DFA, CFG, and Mealy Machine working in pipeline
- 🚀 **Fast API**: Built with FastAPI for high performance
- 📊 **Statistics & History**: Track all analyses with detailed breakdowns
- 🔒 **Rate Limiting**: Built-in request throttling with SlowAPI
- 🐳 **Docker Ready**: Full containerization support

### Frontend
- 🎨 **Modern UI**: Beautiful dark theme with glassmorphism effects
- 📈 **Real-time Visualization**: Watch automata states in real-time
- 🧪 **Attack Playground**: Test system with SQL Injection, XSS scenarios
- 🔊 **Sonification**: Audio feedback for analysis results
- 📑 **PDF Reports**: Export analysis results as PDF
- 🌐 **Internationalization**: Multi-language support (EN/TR)

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- Git

### Option 1: Manual Setup

**Backend:**
```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate  # Windows
# source .venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### Option 2: Docker
```bash
docker-compose up --build
```

**Access:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 🏗️ Architecture

```
formalphish/
├── backend/                 # FastAPI Backend
│   ├── app/
│   │   ├── api/v1/         # API Endpoints
│   │   ├── core/           # Configuration
│   │   ├── db/             # Database (SQLite + SQLModel)
│   │   ├── models/         # Database Models
│   │   ├── schemas/        # Pydantic Schemas
│   │   └── services/       # Formal Method Implementations
│   │       ├── dfa.py      # Keyword & URL Detection
│   │       ├── two_dfa.py  # Homograph Detection
│   │       ├── cfg.py      # Sentence Pattern Analysis
│   │       └── mealy.py    # Risk Score Aggregation
│   └── tests/              # Unit & Integration Tests
├── frontend/               # React Frontend
│   └── src/
│       ├── components/     # UI Components
│       ├── pages/          # Page Components
│       ├── hooks/          # Custom Hooks
│       └── utils/          # Utilities
└── docs/                   # Documentation
```

### Detection Pipeline

```mermaid
graph LR
    A[Input Text] --> B[DFA]
    A --> C[2DFA]
    A --> D[CFG]
    B --> E[Mealy Machine]
    C --> E
    D --> E
    E --> F{Risk Level}
    F -->|0-3| G[Low Risk]
    F -->|4-5| H[Medium Risk]
    F -->|6-8| I[High Risk]
```

---

## 📡 API Reference

### Analyze Message
```http
POST /api/v1/analyze
Content-Type: application/json

{
  "text": "Your account is suspended. Click here immediately: http://fake-bank.com"
}
```

**Response:**
```json
{
  "score": 7,
  "level": "High",
  "details": {
    "dfa": { "score": 2, "detected_keywords": ["suspended"], "has_url": true },
    "two_dfa": { "score": 1, "details": ["Complex subdomain structure"] },
    "cfg": { "score": 2, "matches": ["Threat pattern", "Command pattern"] }
  }
}
```

### Other Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/history` | Get analysis history |
| `GET` | `/api/v1/statistics` | Get statistics |
| `GET` | `/health` | Health check |

📚 **Full API Documentation:** http://localhost:8000/docs

---

## 🧪 Testing

```bash
cd backend
pytest -v
```

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Hamed** - Academic Project for Formal Languages & Automata Theory Course

---

<div align="center">

Made with ❤️ using Formal Language Theory

</div>
