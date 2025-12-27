import re
from urllib.parse import urlparse

class TwoDFA:
    def __init__(self):
        pass

    def analyze(self, text: str) -> dict:
        """
        Analyzes URLs in the text for homographs and complex subdomains.
        Returns a score and details.
        Max Score: 2 (+1 for homograph/suspicious chars, +1 for long/complex subdomains)
        """
        score = 0
        details = []
        
        # Extract URLs
        urls = re.findall(r'https?://\S+', text)
        
        if not urls:
            return {"score": 0, "details": []}

        for url in urls:
            try:
                parsed = urlparse(url)
                domain = parsed.netloc
                
                # Check 1: Homograph / Non-ASCII characters
                if not all(ord(c) < 128 for c in domain):
                    score += 1
                    details.append(f"Non-ASCII characters in domain: {domain}")
                
                # Check 2: Complex Subdomains (more than 3 dots is a heuristic for complexity)
                # e.g., xyz.co.banka.guvenlik.com
                if domain.count('.') > 3:
                    score += 1
                    details.append(f"Complex subdomain structure: {domain}")
                    
            except Exception:
                continue

        # Cap score at 2 as per requirements
        final_score = min(score, 2)
        
        return {
            "score": final_score,
            "details": details
        }
