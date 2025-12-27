import pytest
from app.services.detection.detector import PhishingDetector

@pytest.mark.asyncio
async def test_high_risk_phishing():
    detector = PhishingDetector()
    text = "Hesabınız askıya alınmıştır. Hemen http://xyz.co.banka.guvenlik.com/login adresine girip doğrulama yapınız."
    result = await detector.analyze_message(text)
    
    assert result["level"] == "High"
    assert result["score"] >= 6
    assert result["details"]["dfa"]["score"] == 4
    assert result["details"]["two_dfa"]["score"] >= 1
    assert result["details"]["cfg"]["score"] == 2

@pytest.mark.asyncio
async def test_safe_message():
    detector = PhishingDetector()
    text = "Merhaba, nasılsın? Yarın buluşalım mı?"
    result = await detector.analyze_message(text)
    
    assert result["level"] == "Low"
    assert result["score"] == 0

@pytest.mark.asyncio
async def test_url_only():
    detector = PhishingDetector()
    text = "Check this out: https://google.com"
    result = await detector.analyze_message(text)
    
    # DFA: URL (+2) = 2
    # 2DFA: Safe URL = 0
    # CFG: No threat = 0
    # Total: 2 -> Low
    assert result["level"] == "Low"
    assert result["score"] == 2
