from .base import DetectionResult

class MealyMachine:
    """
    Mealy Machine for final risk assessment based on aggregated scores.
    """
    
    def calculate(self, dfa_res: DetectionResult, dfa2_res: DetectionResult, cfg_res: DetectionResult) -> dict:
        total_score = dfa_res.score + dfa2_res.score + cfg_res.score
        
        if total_score <= 3:
            risk_level = "Low"
        elif total_score <= 5:
            risk_level = "Medium"
        else:
            risk_level = "High"
            
        return {
            "total_score": total_score,
            "risk_level": risk_level,
            "max_possible_score": 8
        }
