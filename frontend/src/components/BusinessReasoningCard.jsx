import React from 'react';

export default function BusinessReasoningCard({ reasoning }) {
  if (!reasoning) return null;

  return (
    <div className="saas-card-featured p-6 rounded-2xl mb-8 relative overflow-hidden transition-colors duration-300">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-xs font-mono font-bold text-white shadow-md shadow-blue-500/20">
            AI
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Featured Business Reasoning Summary
            </h3>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Synthesized by Business Reasoning Agent Node</span>
          </div>
        </div>
        <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-blue-100/80 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
          Strategic Insight
        </span>
      </div>

      <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium pl-1 font-sans">
        "{reasoning}"
      </p>
    </div>
  );
}
