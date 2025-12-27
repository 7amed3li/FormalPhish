from sqlmodel import Session, select
from datetime import datetime
from app.db.models import Message, AnalysisResult, ErrorLog, Statistics

def create_message(session: Session, content: str) -> Message:
    message = Message(content=content)
    session.add(message)
    session.commit()
    session.refresh(message)
    return message

def create_analysis_result(
    session: Session, 
    message_id: int, 
    dfa_score: int, 
    dfa2_score: int, 
    cfg_score: int, 
    total_score: int, 
    decision: str
) -> AnalysisResult:
    result = AnalysisResult(
        message_id=message_id,
        dfa_score=dfa_score,
        dfa2_score=dfa2_score,
        cfg_score=cfg_score,
        total_score=total_score,
        decision=decision
    )
    session.add(result)
    session.commit()
    session.refresh(result)
    
    # Update statistics
    update_statistics(session, decision)
    
    return result

def log_error(session: Session, error_message: str, stack_trace: str = None):
    error_log = ErrorLog(error_message=error_message, stack_trace=stack_trace)
    session.add(error_log)
    session.commit()

def update_statistics(session: Session, decision: str):
    stats = session.exec(select(Statistics)).first()
    if not stats:
        stats = Statistics()
        session.add(stats)
    
    stats.total_messages += 1
    if decision == "High":
        stats.high_risk_count += 1
    elif decision == "Medium":
        stats.medium_risk_count += 1
    else:
        stats.low_risk_count += 1
    
    stats.updated_at = datetime.now()
    session.add(stats)
    session.commit()
    session.refresh(stats)

def get_latest_statistics(session: Session) -> Statistics:
    stats = session.exec(select(Statistics)).first()
    if not stats:
        return Statistics()
    return stats
