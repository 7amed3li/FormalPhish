from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from datetime import datetime

class AnalysisRequest(BaseModel):
    text: str

class AnalysisResponse(BaseModel):
    score: int
    level: str
    details: Dict[str, Any]
    timestamp: datetime = datetime.now()

class HistoryResponse(BaseModel):
    id: int
    text: str
    score: int
    level: str
    timestamp: datetime

class StatsResponse(BaseModel):
    total_scans: int
    high_risk_count: int
    medium_risk_count: int
    low_risk_count: int
