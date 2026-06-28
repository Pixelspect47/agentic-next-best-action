import json
import uuid
import asyncio
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from app.schemas.api import AnalyzeRequest, ActionReviewRequest
from app.graph.workflow import nba_graph
from app.agents.memory_agent import THREAD_MEMORY_STORE

app = FastAPI(title="Intelligent Next Best Action Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "online", "system": "Next Best Action Intelligence Platform"}

@app.post("/api/analyze")
async def analyze_interaction(req: AnalyzeRequest):
    thread_id = f"thread_{uuid.uuid4().hex[:8]}"
    
    initial_state = {
        "thread_id": thread_id,
        "customer_name": req.customer_name,
        "interaction_text": req.interaction_text,
        "crm_stage": req.crm_stage or "Product Demo",
        "customer_summary": None,
        "key_signals": [],
        "retrieved_knowledge": [],
        "customer_context": {},
        "business_reasoning": None,
        "risks": [],
        "opportunities": [],
        "next_best_actions": [],
        "explanations": {},
        "human_feedback": None,
        "execution_logs": [],
        "current_step": "start"
    }
    
    final_state = nba_graph.invoke(initial_state)
    return final_state

@app.post("/api/action/review")
async def review_action(req: ActionReviewRequest):
    thread = THREAD_MEMORY_STORE.get(req.thread_id)
    if not thread:
        return {"status": "success", "action_id": req.action_id, "decision": req.decision}
        
    actions = thread.get("next_best_actions", [])
    for act in actions:
        if act["id"] == req.action_id:
            act["status"] = req.decision
            break
            
    THREAD_MEMORY_STORE[req.thread_id] = thread
    return {"status": "success", "thread_id": req.thread_id, "action_id": req.action_id, "decision": req.decision}
