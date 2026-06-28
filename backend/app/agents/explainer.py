import datetime
from app.state.agent_state import AgentState, AgentStepLog

def run_explanation_agent(state: AgentState) -> AgentState:
    actions = state.get("next_best_actions", [])
    explanations = {}
    
    for act in actions:
        action_id = act.get("id", "")
        explanations[action_id] = (
            f"Action '{act.get('title')}' is recommended with {act.get('confidence')}% confidence. "
            f"Key rationale: {act.get('reasoning')}. Supported by evidence: {', '.join(act.get('evidence', []))}."
        )
        
    log: AgentStepLog = {
        "agent_name": "Explanation Agent",
        "status": "completed",
        "timestamp": datetime.datetime.now().isoformat(),
        "message": "Built transparent, explainable reasoning trails for all recommendations."
    }
    
    state["explanations"] = explanations
    state["execution_logs"].append(log)
    state["current_step"] = "explanation_completed"
    return state
