import datetime
from app.state.agent_state import AgentState, AgentStepLog

# Simple global in-memory store for thread states during hackathon execution
THREAD_MEMORY_STORE = {}

def run_memory_agent(state: AgentState) -> AgentState:
    thread_id = state.get("thread_id", "default_thread")
    
    log: AgentStepLog = {
        "agent_name": "Memory & Persistence Agent",
        "status": "completed",
        "timestamp": datetime.datetime.now().isoformat(),
        "message": f"Persisted workflow execution state for thread '{thread_id}'."
    }
    
    state["execution_logs"].append(log)
    state["current_step"] = "memory_persisted"
    
    # Store snapshot into thread memory
    THREAD_MEMORY_STORE[thread_id] = state.copy()
    return state
