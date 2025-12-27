from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional

class AnalysisLog(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    text: str
    score: int
    level: str
    details_json: str  # Storing details as JSON string for simplicity in SQLite
    client_ip: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.now)
