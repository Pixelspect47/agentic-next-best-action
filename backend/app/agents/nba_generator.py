import datetime
import uuid
from typing import List
from app.state.agent_state import AgentState, AgentStepLog, NextBestActionItem

def run_nba_generator_agent(state: AgentState) -> AgentState:
    text = state.get("interaction_text", "").lower()
    actions: List[NextBestActionItem] = []
    
    if "pricing" in text or "cost" in text or "demo" in text:
        actions.append({
            "id": f"nba-{uuid.uuid4().hex[:6]}",
            "title": "Send Enterprise Pricing Document & Custom Tier Breakdown",
            "confidence": 96,
            "stage": "Pricing Discussion",
            "reasoning": "Customer expressed strong interest in Enterprise features but raised explicit pricing concerns post-demo.",
            "evidence": ["Playbook pb-01: Enterprise Pricing Guidelines", "Meeting note signal: Concerned about pricing"],
            "status": "pending"
        })
        
    if "soc2" in text or "security" in text:
        actions.append({
            "id": f"nba-{uuid.uuid4().hex[:6]}",
            "title": "Send SOC2 Compliance Package & Schedule Security Deep-Dive",
            "confidence": 94,
            "stage": "Technical Discussion",
            "reasoning": "Prospect requested formal SOC2 compliance documentation to pass internal enterprise security clearance.",
            "evidence": ["Doc soc2-01: SOC2 Type II Compliance Overview", "Meeting note signal: Requested SOC2 documentation"],
            "status": "pending"
        })
        
    if "next week" in text or "decision" in text:
        actions.append({
            "id": f"nba-{uuid.uuid4().hex[:6]}",
            "title": "Schedule Executive Follow-up & Decision Alignment Call for Next Week",
            "confidence": 91,
            "stage": "Negotiation",
            "reasoning": "Customer indicated a definitive evaluation deadline next week; locking in calendar time ensures momentum.",
            "evidence": ["Playbook pb-03: Follow-Up Cadence Post Demo", "Meeting note signal: Decision timeline next week"],
            "status": "pending"
        })
        
    if not actions:
        actions.append({
            "id": f"nba-{uuid.uuid4().hex[:6]}",
            "title": "Send Solution Overview & Schedule Next Discovery Sync",
            "confidence": 85,
            "stage": "Discovery Call",
            "reasoning": "Standard follow-up action to establish clear next steps following general interaction.",
            "evidence": ["Standard Sales Playbook Guide"],
            "status": "pending"
        })
        
    log: AgentStepLog = {
        "agent_name": "Next Best Action Generator",
        "status": "completed",
        "timestamp": datetime.datetime.now().isoformat(),
        "message": f"Generated {len(actions)} ranked Next Best Action recommendations with confidence scores."
    }
    
    state["next_best_actions"] = actions
    state["execution_logs"].append(log)
    state["current_step"] = "nba_generation_completed"
    return state
