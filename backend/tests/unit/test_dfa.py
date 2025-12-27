import pytest
from app.services.detection.dfa import DFADetector

@pytest.mark.asyncio
async def test_dfa_initialization():
    dfa = DFADetector()
    # Adjust assertions based on actual implementation of DFADetector
    assert dfa is not None

@pytest.mark.asyncio
async def test_dfa_detection():
    dfa = DFADetector()
    # Use keywords that are actually in dfa.py: verify, account, bank
    text = "Please verify your bank account information."
    result = await dfa.analyze(text)
    
    assert result.meta["keywords_count"] > 0
    # Check for keywords that exist in the detector
    found_details = " ".join(result.details).lower()
    assert "verify" in found_details or "account" in found_details
    assert result.score > 0

@pytest.mark.asyncio
async def test_dfa_no_detection():
    dfa = DFADetector()
    text = "This is a safe meeting reminder."
    result = await dfa.analyze(text)
    
    assert result.meta["keywords_count"] == 0
    assert len(result.details) == 0
    assert result.score == 0
