class MealyMachine:
    def __init__(self):
        pass

    def calculate_risk(self, dfa_score: int, two_dfa_score: int, cfg_score: int) -> dict:
        """
        Aggregates scores and determines the risk level.
        Total Max Score: 8
        """
        total_score = dfa_score + two_dfa_score + cfg_score
        
        # Decision Rule
        # 0 - 3: Low Risk
        # 4 - 5: Medium Risk
        # 6 - 8: High Risk
        
        if total_score <= 3:
            risk_level = "Low"
        elif total_score <= 5:
            risk_level = "Medium"
        else:
            risk_level = "High"
            
        return {
            "total_score": total_score,
            "risk_level": risk_level
        }
