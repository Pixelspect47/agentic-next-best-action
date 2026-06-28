import React from 'react';

export default function CompletionSummary({ analysisResult }) {
  if (!analysisResult) return null;

  return (
    <div className="saas-card rounded-2xl p-6 mb-8 bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/80 shadow-xs transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center font-bold text-white text-xs shadow-xs">
            ✓
          </div>
          <div>
            <h3 className="text-sm font-bold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
              Workflow Completed Successfully
            </h3>
            <p className="text-xs text-emerald-800 dark:text-emerald-400 mt-0.5">All 8 LangGraph agents executed and state checkpoints persisted</p>
          </div>
        </div>
        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-600 text-white shadow-xs">
          Thread Checkpoint Saved
        </span>
      </div>
    </div>
  );
}
