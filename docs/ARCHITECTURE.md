# FormalPhish Architecture

## Overview
FormalPhish is a Phishing Detection System based on Formal Methods (DFA, 2DFA, CFG, Mealy).

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Python, FastAPI
- **Database**: SQLite, SQLModel (ORM)
- **Formal Methods**: Custom Python implementations of Automata Theory concepts.

## Structure
- `frontend/`: React application.
- `backend/`: FastAPI application.
    - `app/core/`: Configuration.
    - `app/services/`: Formal method implementations (DFA, 2DFA, CFG, Mealy).
    - `app/api/`: API endpoints.
    - `app/models/`: Database models.

## Database Schema

The project uses **SQLite** with **SQLModel**. Below is the Entity Relationship Diagram (ERD):

```mermaid
erDiagram
    Message ||--|| AnalysisResult : "has one"
    
    Message {
        int id PK
        string content
        datetime created_at
        datetime updated_at
    }

    AnalysisResult {
        int id PK
        int message_id FK
        int dfa_score
        int dfa2_score
        int cfg_score
        int total_score
        string decision
        datetime created_at
    }

    ErrorLog {
        int id PK
        string error_message
        string stack_trace
        datetime created_at
    }

    Statistics {
        int id PK
        int total_messages
        int high_risk_count
        int medium_risk_count
        int low_risk_count
        datetime updated_at
    }
```
