from typing import TypedDict, List, Dict, Any, Optional

class AgentStepLog(TypedDict):
    agent_name: str
    status: str
    timestamp: str
    message: str

class NextBestActionItem(TypedDict):
    id: str
    title: str
    confidence: int  # percentage e.g. 96
    stage: str
    reasoning: str
    evidence: List[str]
    status: str  # pending, accepted, rejected, modified

class AgentState(TypedDict):
    # Inputs
    thread_id: str
    customer_name: str
    interaction_text: str
    crm_stage: str
    
    # Processed Intelligence
    customer_summary: Optional[str]
    key_signals: List[str]
    retrieved_knowledge: List[Dict[str, Any]]
    customer_context: Dict[str, Any]
    business_reasoning: Optional[str]
    risks: List[str]
    opportunities: List[str]
    
    # Outputs
    next_best_actions: List[NextBestActionItem]
    explanations: Dict[str, str]
    human_feedback: Optional[Dict[str, Any]]
    
    # Audit & Streaming execution log
    execution_logs: List[AgentStepLog]
    current_step: str
