import React, { useState } from 'react';

export default function ExecutionTimeline({ logs }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!logs || logs.length === 0) return null;

  return (
    <div className="saas-card rounded-2xl border border-slate-200 mb-8 overflow-hidden bg-white">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-slate-50/80 hover:bg-slate-100/60 transition-colors text-left border-b border-slate-200"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-600"></div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              AI Thinking Timeline & Observability Console
            </h3>
            <p className="text-[11px] text-slate-500">Auditable execution trace log for multi-agent DAG transitions</p>
          </div>
        </div>
        <span className="text-xs font-mono text-blue-600 font-semibold px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
          {isOpen ? 'Hide Logs' : `View ${logs.length} Log Entries`}
        </span>
      </button>

      {isOpen && (
        <div className="p-5 bg-slate-50/40 font-mono text-xs max-h-60 overflow-y-auto space-y-2">
          {logs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-3 p-2.5 rounded-lg bg-white border border-slate-200/80 text-slate-700 shadow-xs">
              <span className="text-blue-600 font-bold shrink-0">[{log.timestamp ? log.timestamp.split('T')[1].slice(0, 8) : 'LOG'}]</span>
              <span className="text-slate-900 font-semibold shrink-0">{log.agent_name}</span>
              <span className="text-slate-400">→</span>
              <span className="text-slate-600">{log.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
