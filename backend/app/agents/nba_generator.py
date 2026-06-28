import datetime
import uuid
from typing import List
from app.state.agent_state import AgentState, AgentStepLog

def run_nba_generator_agent(state: AgentState) -> AgentState:
    text = state.get("interaction_text", "").lower()
    actions = []
    
    if "pricing" in text or "cost" in text or "demo" in text:
        actions.append({
            "id": f"nba-{uuid.uuid4().hex[:6]}",
            "title": "Send Enterprise Pricing Document & Custom Tier Breakdown",
            "priority": "High",
            "confidence": 96,
            "stage": "Pricing Discussion",
            "expected_impact": "Reduce deal slippage and increase likelihood of progressing to Negotiation stage.",
            "suggested_timeline": "Within 24 hours",
            "assigned_owner": "Assigned Account Executive",
            "reasoning": "Customer expressed strong interest in Enterprise features but raised explicit pricing concerns post-demo.",
            "evidence": [
                {"category": "Sales Playbook", "title": "Enterprise Pricing Guidelines", "content": "When an enterprise customer expresses interest in the Enterprise Plan but shows pricing hesitation: Send the Enterprise Pricing & Feature Tier matrix detailing volume discounts and offer custom annual billing options with a 10-15% discount."},
                {"category": "CRM Insights", "title": "Customer Intent Signal", "content": "Customer liked demo but explicitly raised concerns regarding pricing for 50+ seats."}
            ],
            "status": "pending"
        })
        
    if "soc2" in text or "security" in text:
        actions.append({
            "id": f"nba-{uuid.uuid4().hex[:6]}",
            "title": "Send SOC2 Compliance Package & Schedule Security Deep-Dive",
            "priority": "High",
            "confidence": 94,
            "stage": "Technical Discussion",
            "expected_impact": "Clear technical roadblock and accelerate enterprise security clearance.",
            "suggested_timeline": "Immediate (Within 12 hours)",
            "assigned_owner": "Solutions Architect & Sales Rep",
            "reasoning": "Prospect requested formal SOC2 compliance documentation to pass internal enterprise security clearance.",
            "evidence": [
                {"category": "Compliance Documentation", "title": "SOC2 Type II Overview", "content": "Our platform undergoes annual independent audits to maintain SOC2 Type II compliance across Trust Services Criteria: Security, Availability, and Confidentiality. Includes AES-256 encryption at rest and TLS 1.3 in transit."},
                {"category": "CRM Insights", "title": "Security Audit Signal", "content": "Customer requested official SOC2 security package before executive sign-off next week."}
            ],
            "status": "pending"
        })
        
    if "next week" in text or "decision" in text:
        actions.append({
            "id": f"nba-{uuid.uuid4().hex[:6]}",
            "title": "Schedule Executive Follow-up & Decision Alignment Call for Next Week",
            "priority": "Medium",
            "confidence": 91,
            "stage": "Negotiation",
            "expected_impact": "Maintain deal momentum and lock in definitive evaluation commitment.",
            "suggested_timeline": "By end of day",
            "assigned_owner": "Account Executive",
            "reasoning": "Customer indicated a definitive evaluation deadline next week; locking in calendar time ensures momentum.",
            "evidence": [
                {"category": "Sales Playbook", "title": "Follow-Up Cadence Post Demo", "content": "Within 24 hours of completing a product demo, schedule a decision follow-up session for the following week."},
                {"category": "CRM Insights", "title": "Timeline Signal", "content": "Active evaluation timeline confirmed for next week."}
            ],
            "status": "pending"
        })
        
    if not actions:
        actions.append({
            "id": f"nba-{uuid.uuid4().hex[:6]}",
            "title": "Send Solution Overview & Schedule Next Discovery Sync",
            "priority": "Medium",
            "confidence": 85,
            "stage": "Discovery Call",
            "expected_impact": "Establish clear evaluation next steps.",
            "suggested_timeline": "Within 48 hours",
            "assigned_owner": "Sales Rep",
            "reasoning": "Standard follow-up action to establish clear next steps following general interaction.",
            "evidence": [
                {"category": "Sales Playbook", "title": "Standard Sales Guide", "content": "Send post-call recap and schedule discovery follow-up."}
            ],
            "status": "pending"
        })
        
    log = {
        "agent_name": "Next Best Action Generator",
        "status": "completed",
        "timestamp": datetime.datetime.now().isoformat(),
        "message": f"Generated {len(actions)} ranked Next Best Action recommendations with confidence scores."
    }
    
    state["next_best_actions"] = actions
    state["execution_logs"].append(log)
    state["current_step"] = "nba_generation_completed"
    return state
