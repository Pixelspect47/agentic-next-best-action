import React, { useState } from 'react';

export default function ExecutionTimeline({ logs }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!logs || logs.length === 0) return null;

  return (
    <div className="glass-card rounded-2xl border border-slate-800/80 mb-8 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-slate-900/60 hover:bg-slate-900/90 transition-colors text-left border-b border-slate-800/80"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              AI Thinking Timeline & Observability Console
            </h3>
            <p className="text-[11px] text-slate-400">Auditable execution trace log for multi-agent DAG transitions</p>
          </div>
        </div>
        <span className="text-xs font-mono text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40">
          {isOpen ? 'Hide Logs' : `View ${logs.length} Log Entries`}
        </span>
      </button>

      {isOpen && (
        <div className="p-5 bg-slate-950/80 font-mono text-xs max-h-60 overflow-y-auto space-y-2.5">
          {logs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-900/50 border border-slate-800/60 text-slate-300">
              <span className="text-cyan-400 font-bold shrink-0">[{log.timestamp ? log.timestamp.split('T')[1].slice(0, 8) : 'LOG'}]</span>
              <span className="text-purple-400 font-semibold shrink-0">{log.agent_name}</span>
              <span className="text-slate-400">→</span>
              <span className="text-slate-200">{log.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
