import re

class DFA:
    def __init__(self):
        # Keywords that trigger the DFA
        self.keywords = [
            "hemen", 
            "acil", 
            "askıya alınmıştır", 
            "suspicious", 
            "danger",
            "verify",
            "update"
        ]
        # Regex for URL detection (http/https)
        self.url_pattern = re.compile(r'https?://\S+')

    def analyze(self, text: str) -> dict:
        """
        Analyzes the text for keywords and URLs.
        Returns a dictionary with detected items and a score.
        Max Score: 4 (+2 for keywords, +2 for URL presence)
        """
        score = 0
        detected_keywords = []
        has_url = False
        
        text_lower = text.lower()

        # Check for keywords
        for kw in self.keywords:
            if kw in text_lower:
                detected_keywords.append(kw)
        
        if detected_keywords:
            score += 2

        # Check for URL
        if self.url_pattern.search(text_lower):
            has_url = True
            score += 2

        return {
            "score": min(score, 4),
            "detected_keywords": detected_keywords,
            "has_url": has_url
        }
