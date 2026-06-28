from langgraph.graph import StateGraph, END
from app.state.agent_state import AgentState
from app.agents.interaction import run_interaction_agent
from app.agents.retriever import run_retriever_agent
from app.agents.context import run_context_agent
from app.agents.reasoning import run_reasoning_agent
from app.agents.risk_opp import run_risk_opp_agent
from app.agents.nba_generator import run_nba_generator_agent
from app.agents.explainer import run_explanation_agent
from app.agents.memory_agent import run_memory_agent

def create_nba_workflow():
    workflow = StateGraph(AgentState)
    
    # Add Nodes
    workflow.add_node("interaction_analysis", run_interaction_agent)
    workflow.add_node("knowledge_retrieval", run_retriever_agent)
    workflow.add_node("customer_context", run_context_agent)
    workflow.add_node("business_reasoning", run_reasoning_agent)
    workflow.add_node("risk_opportunity", run_risk_opp_agent)
    workflow.add_node("nba_generator", run_nba_generator_agent)
    workflow.add_node("explanation", run_explanation_agent)
    workflow.add_node("memory", run_memory_agent)
    
    # Define DAG Edges
    workflow.set_entry_point("interaction_analysis")
    workflow.add_edge("interaction_analysis", "knowledge_retrieval")
    workflow.add_edge("knowledge_retrieval", "customer_context")
    workflow.add_edge("customer_context", "business_reasoning")
    workflow.add_edge("business_reasoning", "risk_opportunity")
    workflow.add_edge("risk_opportunity", "nba_generator")
    workflow.add_edge("nba_generator", "explanation")
    workflow.add_edge("explanation", "memory")
    workflow.add_edge("memory", END)
    
    return workflow.compile()

nba_graph = create_nba_workflow()
