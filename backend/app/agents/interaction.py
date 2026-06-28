import datetime
from app.state.agent_state import AgentState, AgentStepLog

def run_interaction_agent(state: AgentState) -> AgentState:
    text = state.get("interaction_text", "")
    customer = state.get("customer_name", "Customer")
    
    # Analyze text and extract core signals
    signals = []
    text_lower = text.lower()
    
    if "demo" in text_lower or "liked" in text_lower:
        signals.append("Interested in Enterprise Demo")
    if "pricing" in text_lower or "cost" in text_lower or "expensive" in text_lower:
        signals.append("Pricing Hesitation")
    if "security" in text_lower or "soc2" in text_lower or "compliance" in text_lower:
        signals.append("SOC2 Security Audit Request")
    if "decision" in text_lower or "next week" in text_lower or "timeline" in text_lower:
        signals.append("Active Evaluation Timeline")
        
    if not signals:
        signals = ["General Sales Interaction"]
        
    summary = f"{customer} completed interaction. Key topics raised: {', '.join(signals)}."
    
    log: AgentStepLog = {
        "agent_name": "Interaction Analysis Agent",
        "status": "completed",
        "timestamp": datetime.datetime.now().isoformat(),
        "message": f"Extracted {len(signals)} key signals and generated interaction summary."
    }
    
    state["customer_summary"] = summary
    state["key_signals"] = signals
    state["execution_logs"].append(log)
    state["current_step"] = "interaction_analysis_completed"
    return state
