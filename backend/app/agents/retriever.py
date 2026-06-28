import datetime
from app.state.agent_state import AgentState, AgentStepLog
from app.rag.vector_store import get_relevant_knowledge

def run_retriever_agent(state: AgentState) -> AgentState:
    signals = state.get("key_signals", [])
    knowledge = get_relevant_knowledge(signals)
    
    log: AgentStepLog = {
        "agent_name": "Knowledge Retrieval Agent",
        "status": "completed",
        "timestamp": datetime.datetime.now().isoformat(),
        "message": f"Retrieved {len(knowledge)} enterprise playbooks and compliance guidelines."
    }
    
    state["retrieved_knowledge"] = knowledge
    state["execution_logs"].append(log)
    state["current_step"] = "knowledge_retrieval_completed"
    return state
