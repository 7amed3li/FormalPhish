from abc import ABC, abstractmethod
from typing import Dict, Any, List
from pydantic import BaseModel

class DetectionResult(BaseModel):
    score: int
    details: List[str]
    meta: Dict[str, Any] = {}

class BaseDetector(ABC):
    """
    Abstract base class for all detection components.
    Enforces a common interface and error handling.
    """
    
    @abstractmethod
    async def analyze(self, text: str) -> DetectionResult:
        """
        Analyze the given text and return a DetectionResult.
        Must be implemented by subclasses.
        """
        pass
