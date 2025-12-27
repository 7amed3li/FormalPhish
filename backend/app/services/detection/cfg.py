import re
from .base import BaseDetector, DetectionResult

class CFGDetector(BaseDetector):
    """
    Context-Free Grammar (CFG) for detecting 'Threat + Command' patterns.
    """
    
    def __init__(self):
        self.threat_patterns = [
            r"hesabınız askıya alınmıştır",
            r"account.*suspended",
            r"security.*alert",
            r"unusual.*activity"
        ]
        self.command_patterns = [
            r"hemen.*yapınız",
            r"immediately.*verify",
            r"click.*here",
            r"tıklayınız",
            r"log.*in"
        ]

    async def analyze(self, text: str) -> DetectionResult:
        score = 0
        details = []
        text_lower = text.lower()
        
        has_threat = any(re.search(p, text_lower) for p in self.threat_patterns)
        has_command = any(re.search(p, text_lower) for p in self.command_patterns)
        
        if has_threat:
            details.append("Threat pattern detected")
        if has_command:
            details.append("Command pattern detected")

        if has_threat and has_command:
            score = 2
            details.append("High-risk grammar: Threat + Command combination")
        elif has_threat or has_command:
            score = 1
            details.append("Suspicious grammar detected")

        return DetectionResult(
            score=min(score, 2),
            details=details,
            meta={"has_threat": has_threat, "has_command": has_command}
        )
