from fastapi import APIRouter, Depends
from sqlmodel import Session, select
from typing import List
from app.schemas.message import HistoryResponse
from app.db.models import AnalysisResult, Message
from app.api.dependencies import get_db

router = APIRouter()

@router.get("/history", response_model=List[HistoryResponse])
def get_history(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    # Join AnalysisResult with Message to get the content
    statement = select(AnalysisResult, Message).join(Message).offset(skip).limit(limit).order_by(AnalysisResult.created_at.desc())
    results = db.exec(statement).all()
    
    history_items = []
    for analysis, message in results:
        history_items.append(HistoryResponse(
            id=analysis.id,
            text=message.content,
            score=analysis.total_score,
            level=analysis.decision,
            timestamp=analysis.created_at
        ))
        
    return history_items
