import React from 'react';

const AGENT_NODES = [
  { id: "interaction_analysis", name: "Interaction Analysis Agent", role: "Input Parsing", num: "01", runningMsg: "Extracting intent signals..." },
  { id: "knowledge_retrieval", name: "Knowledge Retrieval Agent", role: "RAG Engine", num: "02", runningMsg: "Searching playbooks..." },
  { id: "customer_context", name: "Customer Context Agent", role: "CRM State", num: "03", runningMsg: "Fetching account data..." },
  { id: "business_reasoning", name: "Business Reasoning Agent", role: "Orchestrator Hub", num: "04", runningMsg: "Synthesizing strategy..." },
  { id: "risk_opportunity", name: "Risk & Opportunity Agent", role: "Deal Evaluation", num: "05", runningMsg: "Evaluating deal risks..." },
  { id: "nba_generator", name: "Next Best Action Generator", role: "Decision Engine", num: "06", runningMsg: "Scoring actions..." },
  { id: "explanation", name: "Explanation Agent", role: "Audit Trail", num: "07", runningMsg: "Building evidence..." },
  { id: "memory", name: "Memory & Persistence Agent", role: "Thread Checkpoint", num: "08", runningMsg: "Saving workflow state..." }
];

export default function AgentProgress({ logs, isAnalyzing }) {
  if (!logs && !isAnalyzing) return null;

  const completedAgents = new Set(logs ? logs.map(l => l.agent_name) : []);
  const completedCount = completedAgents.size;

  return (
    <div className="saas-card rounded-2xl p-6 mb-8 bg-white border border-slate-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Planner-Based Multi-Agent Orchestration
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Dynamic execution state & Shared AgentState coordination</p>
        </div>

        <span className="text-xs text-blue-600 font-bold bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 font-mono">
          {completedCount} / {AGENT_NODES.length} Agents Executed
        </span>
      </div>

      {/* Informational Planner / Orchestration Banner */}
      <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
            Planner / Orchestration
          </span>
          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 font-mono">
            ✓ Initialized
          </span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed font-sans">
          LangGraph initializes the workflow, creates the execution plan, manages the shared AgentState, and orchestrates the execution of specialized agents.
        </p>
      </div>

      {/* 8 Execution Agent Nodes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {AGENT_NODES.map((node, idx) => {
          const isDone = completedAgents.has(node.name);
          const isRunning = isAnalyzing && !isDone && (idx === 0 || completedAgents.has(AGENT_NODES[idx - 1].name));
          const logItem = logs ? logs.find(l => l.agent_name === node.name) : null;
          const isHub = node.id === "business_reasoning";

          return (
            <div
              key={node.id}
              className={`p-4 rounded-xl border transition-all duration-300 ${
                isHub && isRunning
                  ? 'bg-blue-50/80 border-blue-300 shadow-md scale-[1.01]'
                  : isDone
                  ? 'bg-slate-50/60 border-slate-200 text-slate-900'
                  : isRunning
                  ? 'bg-blue-50/50 border-blue-200 text-slate-900 animate-pulse'
                  : 'bg-slate-50/20 border-slate-100 text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[11px] font-mono font-bold text-blue-600 shadow-xs">
                    {node.num}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">
                      {node.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 block font-mono">{node.role}</span>
                  </div>
                </div>

                {isDone ? (
                  <span className="text-emerald-600 text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200">
                    Done
                  </span>
                ) : isRunning ? (
                  <span className="text-blue-600 text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 flex items-center gap-1.5 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping"></span>
                    Active
                  </span>
                ) : (
                  <span className="text-slate-400 text-[11px] font-mono">Standby</span>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <p className="text-slate-500 truncate pr-2 font-sans">
                  {isDone
                    ? (logItem ? logItem.message : 'State updated.')
                    : isRunning
                    ? node.runningMsg
                    : 'Awaiting execution thread...'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
