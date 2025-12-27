from fastapi import APIRouter, Depends, Request
from sqlmodel import Session
from app.schemas.message import AnalysisRequest, AnalysisResponse
from app.services.detection.detector import PhishingDetector
from app.db import crud
from app.api.dependencies import get_db
from slowapi import Limiter
from slowapi.util import get_remote_address

router = APIRouter()
detector = PhishingDetector()
limiter = Limiter(key_func=get_remote_address)

@router.post("/analyze", response_model=AnalysisResponse)
@limiter.limit("10/minute")
async def analyze_message(
    request: Request,
    payload: AnalysisRequest,
    db: Session = Depends(get_db)
):
    # Perform analysis
    result = await detector.analyze_message(payload.text)
    
    # Save to DB using new schema
    # 1. Create Message
    message = crud.create_message(db, content=payload.text)
    
    # 2. Create Analysis Result
    analysis_result = crud.create_analysis_result(
        db,
        message_id=message.id,
        dfa_score=result["details"]["dfa"]["score"],
        dfa2_score=result["details"]["two_dfa"]["score"],
        cfg_score=result["details"]["cfg"]["score"],
        total_score=result["score"],
        decision=result["level"]
    )
    
    return AnalysisResponse(
        score=result["score"],
        level=result["level"],
        details=result["details"]
    )
