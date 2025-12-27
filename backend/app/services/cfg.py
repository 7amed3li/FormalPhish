import re

class CFG:
    def __init__(self):
        # Patterns representing "Threat" + "Command" structure
        # Threat: "Hesabınız askıya alınmıştır"
        # Command: "Hemen ... yapınız"
        self.threat_patterns = [
            r"hesabınız askıya alınmıştır",
            r"account.*suspended",
            r"security.*alert"
        ]
        self.command_patterns = [
            r"hemen.*yapınız",
            r"immediately.*verify",
            r"click.*here",
            r"tıklayınız"
        ]

    def analyze(self, text: str) -> dict:
        """
        Analyzes the text for specific grammatical patterns (Threat + Command).
        Returns a score.
        Max Score: 2 (if both threat and command patterns are found)
        """
        score = 0
        text_lower = text.lower()
        
        has_threat = any(re.search(p, text_lower) for p in self.threat_patterns)
        has_command = any(re.search(p, text_lower) for p in self.command_patterns)
        
        matches = []
        if has_threat:
            matches.append("Threat pattern detected")
        if has_command:
            matches.append("Command pattern detected")

        # Requirement: "Tehdit ve emir cümlelerinin birleşimi" -> +2
        # We can be strict (AND) or lenient (OR). The prompt implies the combination is the key.
        # Let's give +2 if BOTH are present, or maybe +1 for each?
        # Prompt says: "Mesaj, tanımlanan bir tehdit/emir kalıbına uyarsa +2 Risk Puanı eklenir"
        # Let's assume if it fits the "Threat + Command" context -> +2.
        
        if has_threat and has_command:
            score = 2
        elif has_threat or has_command:
             # Partial match, maybe give 1? The prompt says max 2. 
             # Let's stick to the prompt's "Threat/Order pattern" -> +2.
             # If it looks like a phishing grammar, we flag it.
             score = 1 # Giving partial score for partial match

        return {
            "score": score,
            "matches": matches
        }
