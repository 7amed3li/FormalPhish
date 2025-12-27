import pytest
from app.services.detection.cfg import CFGDetector

@pytest.mark.asyncio
async def test_cfg_initialization():
    cfg = CFGDetector()
    assert cfg is not None

@pytest.mark.asyncio
async def test_cfg_parsing():
    cfg = CFGDetector()
    # Use patterns that match cfg.py regexes:
    # Threat: "unusual.*activity"
    # Command: "immediately.*verify"
    text = "We detected unusual activity. You must immediately verify your identity." 
    result = await cfg.analyze(text)
    
    # Check if any details were added (meaning patterns were found)
    assert len(result.details) > 0 or result.score > 0
    assert result.score >= 0

@pytest.mark.asyncio
async def test_cfg_no_match():
    cfg = CFGDetector()
    text = "hello world"
    result = await cfg.analyze(text)
    
    assert len(result.details) == 0
    assert result.score == 0
