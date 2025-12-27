import pytest
from app.services.detection.mealy import MealyMachine
from app.services.detection.base import DetectionResult

def test_mealy_initialization():
    mealy = MealyMachine()
    assert mealy is not None

def test_mealy_calculation():
    mealy = MealyMachine()
    
    # Mock results using DetectionResult
    dfa_res = DetectionResult(score=3, details=["keyword found"], meta={})
    dfa2_res = DetectionResult(score=2, details=["url found"], meta={})
    cfg_res = DetectionResult(score=1, details=["pattern match"], meta={})
    
    result = mealy.calculate(dfa_res, dfa2_res, cfg_res)
    
    assert result["total_score"] == 6
    assert result["risk_level"] == "High"

def test_mealy_low_risk():
    mealy = MealyMachine()
    
    dfa_res = DetectionResult(score=0, details=[], meta={})
    dfa2_res = DetectionResult(score=0, details=[], meta={})
    cfg_res = DetectionResult(score=0, details=[], meta={})
    
    result = mealy.calculate(dfa_res, dfa2_res, cfg_res)
    
    assert result["total_score"] == 0
    assert result["risk_level"] == "Low"
