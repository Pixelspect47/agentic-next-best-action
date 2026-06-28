import datetime
from app.state.agent_state import AgentState, AgentStepLog

def run_explanation_agent(state: AgentState) -> AgentState:
    actions = state.get("next_best_actions", [])
    explanations = {}
    
    for act in actions:
        action_id = act.get("id", "")
        evidence_items = act.get("evidence", [])
        
        # Convert structured dictionary evidence into titles for explanation summary
        evidence_titles = []
        for ev in evidence_items:
            if isinstance(ev, dict):
                evidence_titles.append(f"[{ev.get('category', 'Evidence')}] {ev.get('title', '')}")
            else:
                evidence_titles.append(str(ev))
                
        explanations[action_id] = (
            f"Action '{act.get('title')}' is recommended with {act.get('confidence')}% confidence. "
            f"Key rationale: {act.get('reasoning')}. Supported by evidence: {', '.join(evidence_titles)}."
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
