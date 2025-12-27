import re
from typing import List
from .base import BaseDetector, DetectionResult

class DFADetector(BaseDetector):
    """
    Deterministic Finite Automaton (DFA) for detecting suspicious keywords and URL presence.
    """
    
    def __init__(self):
        self.keywords = [
            "hemen", "acil", "askıya alınmıştır", "suspicious", "danger",
            "verify", "update", "confirm", "bank", "account", "suspended"
        ]
        self.url_pattern = re.compile(r'https?://\S+')

    async def analyze(self, text: str) -> DetectionResult:
        score = 0
        details: List[str] = []
        text_lower = text.lower()

        # Keyword Analysis
        found_keywords = [kw for kw in self.keywords if kw in text_lower]
        if found_keywords:
            score += 2
            details.append(f"Suspicious keywords found: {', '.join(found_keywords)}")

        # URL Presence Analysis
        if self.url_pattern.search(text_lower):
            score += 2
            details.append("URL detected in message")

        return DetectionResult(
            score=min(score, 4),
            details=details,
            meta={"keywords_count": len(found_keywords), "has_url": score >= 2}
        )
