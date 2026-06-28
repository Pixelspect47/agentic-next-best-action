import datetime
from app.state.agent_state import AgentState, AgentStepLog

def run_context_agent(state: AgentState) -> AgentState:
    customer = state.get("customer_name", "Customer")
    stage = state.get("crm_stage", "Product Demo")
    
    # Mock CRM Account Intelligence
    context_data = {
        "account_name": customer,
        "current_stage": stage,
        "account_tier": "Enterprise Prospect",
        "arr_potential": "$50,000 / year",
        "health_score": "High Interest",
        "last_activity": "Product Demo Completed"
    }
    
    log: AgentStepLog = {
        "agent_name": "Customer Context Agent",
        "status": "completed",
        "timestamp": datetime.datetime.now().isoformat(),
        "message": f"Retrieved CRM record for {customer}. Pipeline Stage: {stage}."
    }
    
    state["customer_context"] = context_data
    state["execution_logs"].append(log)
    state["current_step"] = "customer_context_completed"
    return state
