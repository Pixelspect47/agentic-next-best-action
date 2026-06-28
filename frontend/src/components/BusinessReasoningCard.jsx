import React from 'react';

export default function BusinessReasoningCard({ reasoning }) {
  if (!reasoning) return null;

  return (
    <div className="glass-card-glow p-6 rounded-3xl border border-purple-500/40 bg-gradient-to-r from-purple-950/30 via-slate-900/80 to-indigo-950/30 mb-8 relative overflow-hidden shadow-2xl shadow-purple-950/40">
      <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl pointer-events-none"></div>
      
      <div className="flex items-center justify-between mb-3 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-xs font-bold text-purple-300 shadow-lg shadow-purple-500/20">
            STRATEGY
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider gradient-text-violet">
              Featured Business Reasoning Summary
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">Synthesized by Business Reasoning Agent Node</span>
          </div>
        </div>
        <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
          Strategic Insight
        </span>
      </div>

      <p className="text-sm text-slate-100 leading-relaxed font-medium relative z-10 pl-1">
        "{reasoning}"
      </p>
    </div>
  );
}
