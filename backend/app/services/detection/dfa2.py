import re
from urllib.parse import urlparse
from .base import BaseDetector, DetectionResult

class DFA2Detector(BaseDetector):
    """
    Two-Way DFA (2DFA) for deep URL analysis (Homographs, Subdomain complexity).
    """

    async def analyze(self, text: str) -> DetectionResult:
        score = 0
        details = []
        urls = re.findall(r'https?://\S+', text)
        
        if not urls:
            return DetectionResult(score=0, details=[], meta={"url_count": 0})

        for url in urls:
            try:
                parsed = urlparse(url)
                domain = parsed.netloc
                
                # Check 1: Homograph / Non-ASCII
                if not all(ord(c) < 128 for c in domain):
                    score += 1
                    details.append(f"Homograph/Non-ASCII detected: {domain}")
                
                # Check 2: Complex Subdomains (>3 dots)
                if domain.count('.') > 3:
                    score += 1
                    details.append(f"Complex subdomain structure: {domain}")
                    
            except Exception as e:
                details.append(f"Error parsing URL {url}: {str(e)}")

        return DetectionResult(
            score=min(score, 2),
            details=details,
            meta={"url_count": len(urls)}
        )
