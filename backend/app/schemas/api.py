from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class AnalyzeRequest(BaseModel):
    customer_name: str = Field(..., example="Acme Corp")
    interaction_text: str = Field(..., example="Customer liked demo. Interested in Enterprise Plan but concerned about security and pricing.")
    crm_stage: Optional[str] = Field(default="Product Demo")

class ActionReviewRequest(BaseModel):
    thread_id: str
    action_id: str
    decision: str = Field(..., example="accepted")  # accepted, rejected, modified
    modification_notes: Optional[str] = None

class ActionItemSchema(BaseModel):
    id: str
    title: str
    confidence: int
    stage: str
    reasoning: str
    evidence: List[str]
    status: str

class AnalyzeResponse(BaseModel):
    thread_id: str
    customer_name: str
    crm_stage: str
    customer_summary: str
    key_signals: List[str]
    risks: List[str]
    opportunities: List[str]
    next_best_actions: List[ActionItemSchema]
    retrieved_knowledge: List[Dict[str, Any]]
    execution_logs: List[Dict[str, Any]]
