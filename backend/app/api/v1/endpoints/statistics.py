from fastapi import APIRouter, Depends
from sqlmodel import Session
from app.schemas.message import StatsResponse
from app.db import crud
from app.api.dependencies import get_db

router = APIRouter()

@router.get("/statistics", response_model=StatsResponse)
def get_statistics(db: Session = Depends(get_db)):
    stats = crud.get_latest_statistics(db)
    
    return StatsResponse(
        total_scans=stats.total_messages,
        high_risk_count=stats.high_risk_count,
        medium_risk_count=stats.medium_risk_count,
        low_risk_count=stats.low_risk_count
    )
