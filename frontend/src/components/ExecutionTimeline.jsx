import React, { useState } from 'react';

export default function ExecutionTimeline({ logs }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!logs || logs.length === 0) return null;

  return (
    <div className="saas-card rounded-2xl border border-slate-200 dark:border-slate-700 mb-8 overflow-hidden bg-white dark:bg-slate-800 transition-colors duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900/80 hover:bg-slate-100/60 dark:hover:bg-slate-900 transition-colors text-left border-b border-slate-200 dark:border-slate-700"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400"></div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              AI Thinking Timeline & Observability Console
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Auditable execution trace log for multi-agent DAG transitions</p>
          </div>
        </div>
        <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900">
          {isOpen ? 'Hide Logs' : `View ${logs.length} Log Entries`}
        </span>
      </button>

      {isOpen && (
        <div className="p-5 bg-slate-50/40 dark:bg-slate-900/40 font-mono text-xs max-h-60 overflow-y-auto space-y-2">
          {logs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-3 p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 shadow-xs">
              <span className="text-blue-600 dark:text-blue-400 font-bold shrink-0">[{log.timestamp ? log.timestamp.split('T')[1].slice(0, 8) : 'LOG'}]</span>
              <span className="text-slate-900 dark:text-slate-100 font-semibold shrink-0">{log.agent_name}</span>
              <span className="text-slate-400 dark:text-slate-500">→</span>
              <span className="text-slate-600 dark:text-slate-400">{log.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
