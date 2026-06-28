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
    <div className="glass-card rounded-3xl p-6 mb-8 border border-cyan-500/20 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
            <h3 className="text-sm font-bold text-white tracking-wider uppercase flex items-center gap-2">
              LangGraph Multi-Agent Orchestration Graph
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">Real-time DAG execution state & data flow monitoring</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-cyan-300 font-bold bg-cyan-950/80 px-3.5 py-1.5 rounded-full border border-cyan-500/30 shadow-lg shadow-cyan-950/50 font-mono">
            {completedCount} / {AGENT_NODES.length} Active Nodes Synchronized
          </span>
        </div>
      </div>

      {/* Interactive Node Graph */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
        {AGENT_NODES.map((node, idx) => {
          const isDone = completedAgents.has(node.name);
          const isRunning = isAnalyzing && !isDone && (idx === 0 || completedAgents.has(AGENT_NODES[idx - 1].name));
          const logItem = logs ? logs.find(l => l.agent_name === node.name) : null;
          const isHub = node.id === "business_reasoning";

          return (
            <div
              key={node.id}
              className={`p-4 rounded-2xl border transition-all duration-500 relative group ${
                isHub && isRunning
                  ? 'bg-purple-950/40 border-purple-500/80 shadow-2xl shadow-purple-500/30 animate-pulse-glow scale-[1.02]'
                  : isDone
                  ? 'bg-slate-900/60 border-cyan-500/40 text-white shadow-lg shadow-cyan-950/20'
                  : isRunning
                  ? 'bg-cyan-950/40 border-cyan-400/80 text-white shadow-xl shadow-cyan-500/30 animate-pulse-glow scale-[1.02]'
                  : 'bg-slate-900/30 border-slate-800/80 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-[11px] font-mono font-bold text-cyan-400">
                    {node.num}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors">
                      {node.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 block font-mono">{node.role}</span>
                  </div>
                </div>

                {isDone ? (
                  <span className="text-emerald-400 text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-950/60 border border-emerald-500/30">
                    Done
                  </span>
                ) : isRunning ? (
                  <span className="text-cyan-300 text-[11px] font-bold px-2 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-400/50 flex items-center gap-1.5 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                    Active
                  </span>
                ) : (
                  <span className="text-slate-600 text-[11px] font-mono">Standby</span>
                )}
              </div>

              <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px]">
                <p className="text-slate-400 truncate pr-2 font-sans">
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
