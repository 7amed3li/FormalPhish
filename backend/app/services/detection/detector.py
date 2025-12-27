import asyncio
from typing import Dict, Any
from .dfa import DFADetector
from .dfa2 import DFA2Detector
from .cfg import CFGDetector
from .mealy import MealyMachine

class PhishingDetector:
    """
    Orchestrator service that coordinates all detection components.
    Executes detectors in parallel for optimal performance.
    """
    
    def __init__(self):
        self.dfa = DFADetector()
        self.dfa2 = DFA2Detector()
        self.cfg = CFGDetector()
        self.mealy = MealyMachine()

    async def analyze_message(self, text: str) -> Dict[str, Any]:
        """
        Analyzes the message using all detectors concurrently.
        """
        # Run detectors in parallel using asyncio.gather
        dfa_task = self.dfa.analyze(text)
        dfa2_task = self.dfa2.analyze(text)
        cfg_task = self.cfg.analyze(text)

        # Await all results
        dfa_res, dfa2_res, cfg_res = await asyncio.gather(dfa_task, dfa2_task, cfg_task)

        # Calculate final risk using Mealy Machine
        risk_assessment = self.mealy.calculate(dfa_res, dfa2_res, cfg_res)

        return {
            "score": risk_assessment["total_score"],
            "level": risk_assessment["risk_level"],
            "details": {
                "dfa": dfa_res.model_dump(),
                "two_dfa": dfa2_res.model_dump(),
                "cfg": cfg_res.model_dump()
            }
        }
