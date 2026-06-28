import React from 'react';

const AGENT_LIST = [
  "Interaction Analysis Agent",
  "Knowledge Retrieval Agent",
  "Customer Context Agent",
  "Business Reasoning Agent",
  "Risk & Opportunity Agent",
  "Next Best Action Generator",
  "Explanation Agent",
  "Memory & Persistence Agent"
];

export default function AgentProgress({ logs }) {
  if (!logs || logs.length === 0) return null;

  const completedAgents = new Set(logs.map(l => l.agent_name));

  return (
    <div className="glass-card rounded-2xl p-6 mb-8 border border-slate-800">
      <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
        LangGraph Multi-Agent Orchestration Pipeline
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {AGENT_LIST.map((agentName, idx) => {
          const isDone = completedAgents.has(agentName);
          const logItem = logs.find(l => l.agent_name === agentName);

          return (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border transition-all duration-300 ${
                isDone
                  ? 'bg-indigo-950/40 border-indigo-500/40 text-white shadow-md shadow-indigo-900/20'
                  : 'bg-slate-900/40 border-slate-800 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold truncate">{agentName}</span>
                {isDone ? (
                  <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                    ✓ Done
                  </span>
                ) : (
                  <span className="text-slate-600 text-xs">Waiting</span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2">
                {logItem ? logItem.message : 'Queued for state execution...'}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
