from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.detection.detector import PhishingDetector

router = APIRouter()
# Instantiate detector once (singleton-like)
detector = PhishingDetector()

class PhishingRequest(BaseModel):
    text: str

class PhishingResponse(BaseModel):
    score: int
    level: str
    details: dict

@router.post("/phishing/score", response_model=PhishingResponse)
async def get_phishing_score(payload: PhishingRequest):
    if not payload.text:
        raise HTTPException(status_code=400, detail="Text is required")
    
    result = await detector.analyze_message(payload.text)
    
    return PhishingResponse(**result)

