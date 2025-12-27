from fastapi import APIRouter
from app.api.v1.endpoints import analysis, history, statistics

api_router = APIRouter()

api_router.include_router(analysis.router, tags=["analysis"])
api_router.include_router(history.router, tags=["history"])
api_router.include_router(statistics.router, tags=["statistics"])
