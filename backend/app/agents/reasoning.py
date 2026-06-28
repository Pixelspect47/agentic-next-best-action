import datetime
from app.state.agent_state import AgentState, AgentStepLog

def run_reasoning_agent(state: AgentState) -> AgentState:
    signals = state.get("key_signals", [])
    knowledge = state.get("retrieved_knowledge", [])
    stage = state.get("crm_stage", "Product Demo")
    
    reasoning_summary = (
        f"Based on current stage '{stage}' and customer signals ({', '.join(signals)}), "
        f"the prospect is progressing well but requires immediate compliance and pricing clarity "
        f"to prevent deal slippage next week."
    )
    
    log: AgentStepLog = {
        "agent_name": "Business Reasoning Agent",
        "status": "completed",
        "timestamp": datetime.datetime.now().isoformat(),
        "message": "Synthesized business context and aligned playbooks with customer journey."
    }
    
    state["business_reasoning"] = reasoning_summary
    state["execution_logs"].append(log)
    state["current_step"] = "business_reasoning_completed"
    return state
