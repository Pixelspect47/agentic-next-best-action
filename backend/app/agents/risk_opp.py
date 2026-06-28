import datetime
from app.state.agent_state import AgentState, AgentStepLog

def run_risk_opp_agent(state: AgentState) -> AgentState:
    signals = state.get("key_signals", [])
    text = state.get("interaction_text", "").lower()
    
    risks = []
    opportunities = []
    
    if "pricing" in text or "concerned" in text:
        risks.append("Price sensitivity could delay contract signing if enterprise value is not proven.")
    if "security" in text or "soc2" in text:
        risks.append("Security audit roadblock if SOC2 documentation is delayed.")
        
    if "liked" in text or "demo" in text or "enterprise" in text:
        opportunities.append("High intent for Enterprise Plan expansion across multiple departments.")
    if "next week" in text or "decision" in text:
        opportunities.append("Shortened deal cycle potential with active decision deadline next week.")
        
    if not risks:
        risks = ["Standard pipeline execution risks."]
    if not opportunities:
        opportunities = ["Core product value positioning."]
        
    log: AgentStepLog = {
        "agent_name": "Risk & Opportunity Agent",
        "status": "completed",
        "timestamp": datetime.datetime.now().isoformat(),
        "message": f"Identified {len(risks)} deal risks and {len(opportunities)} growth opportunities."
    }
    
    state["risks"] = risks
    state["opportunities"] = opportunities
    state["execution_logs"].append(log)
    state["current_step"] = "risk_opp_completed"
    return state
