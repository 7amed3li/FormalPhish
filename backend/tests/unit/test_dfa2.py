import pytest
from app.services.detection.dfa2 import DFA2Detector

@pytest.mark.asyncio
async def test_2dfa_initialization():
    two_dfa = DFA2Detector()
    assert two_dfa is not None

@pytest.mark.asyncio
async def test_2dfa_url_detection():
    two_dfa = DFA2Detector()
    text = "Please click here: http://suspicious-bank.com/login"
    result = await two_dfa.analyze(text)
    
    assert result.meta["url_count"] > 0
    assert result.score >= 0

@pytest.mark.asyncio
async def test_2dfa_safe_url():
    two_dfa = DFA2Detector()
    text = "Visit our site: https://google.com"
    result = await two_dfa.analyze(text)
    
    assert result.meta["url_count"] > 0

@pytest.mark.asyncio
async def test_2dfa_no_url():
    two_dfa = DFA2Detector()
    text = "Just a plain text message."
    result = await two_dfa.analyze(text)
    
    assert result.meta["url_count"] == 0
    assert result.score == 0
