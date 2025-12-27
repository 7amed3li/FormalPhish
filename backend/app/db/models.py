from typing import Optional
from datetime import datetime
from sqlmodel import SQLModel, Field, Relationship

class Message(SQLModel, table=True):
    __tablename__ = "messages"
    id: Optional[int] = Field(default=None, primary_key=True)
    content: str
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)
    
    # Relationship
    analysis_result: Optional["AnalysisResult"] = Relationship(back_populates="message")

class AnalysisResult(SQLModel, table=True):
    __tablename__ = "analysis_results"
    id: Optional[int] = Field(default=None, primary_key=True)
    message_id: int = Field(foreign_key="messages.id")
    dfa_score: int
    dfa2_score: int
    cfg_score: int
    total_score: int
    decision: str
    created_at: datetime = Field(default_factory=datetime.now)
    
    # Relationship
    message: Optional[Message] = Relationship(back_populates="analysis_result")

class ErrorLog(SQLModel, table=True):
    __tablename__ = "error_logs"
    id: Optional[int] = Field(default=None, primary_key=True)
    error_message: str
    stack_trace: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.now)

class Statistics(SQLModel, table=True):
    __tablename__ = "statistics"
    id: Optional[int] = Field(default=None, primary_key=True)
    total_messages: int = 0
    high_risk_count: int = 0
    medium_risk_count: int = 0
    low_risk_count: int = 0
    updated_at: datetime = Field(default_factory=datetime.now)
