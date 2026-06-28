import React, { useState } from 'react';

export default function ActionCard({ action, onReview, threadId }) {
  const [status, setStatus] = useState(action.status || 'pending');
  const [isModifying, setIsModifying] = useState(false);
  const [notes, setNotes] = useState('');

  const handleDecision = (decision) => {
    setStatus(decision);
    setIsModifying(false);
    onReview(threadId, action.id, decision, notes);
  };

  const getConfidenceBadge = (score) => {
    if (score >= 95) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
    if (score >= 90) return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
    return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
  };

  return (
    <div className={`glass-card rounded-2xl p-6 border transition-all ${
      status === 'accepted' ? 'border-emerald-500/50 bg-emerald-950/10' :
      status === 'rejected' ? 'border-rose-500/30 opacity-60' :
      'border-slate-800'
    }`}>
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">⚡</span>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">{action.title}</h3>
            <span className="text-xs text-slate-400 font-medium">Pipeline Target: {action.stage}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getConfidenceBadge(action.confidence)}`}>
            {action.confidence}% Confidence
          </span>
          {status !== 'pending' && (
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-md uppercase ${
              status === 'accepted' ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white'
            }`}>
              {status}
            </span>
          )}
        </div>
      </div>

      <div className="bg-slate-900/60 rounded-xl p-4 mb-4 border border-slate-800/80">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">AI Agent Reasoning</h4>
        <p className="text-sm text-slate-200 leading-relaxed mb-3">{action.reasoning}</p>

        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Supporting Evidence</h4>
        <div className="flex flex-wrap gap-2">
          {action.evidence && action.evidence.map((ev, idx) => (
            <span key={idx} className="text-[11px] bg-indigo-950/60 text-indigo-300 px-2.5 py-1 rounded-md border border-indigo-800/40">
              📌 {ev}
            </span>
          ))}
        </div>
      </div>

      {/* Human-in-the-Loop Review Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
        <span className="text-xs text-slate-400 font-medium">Human Review Gate</span>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleDecision('accepted')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              status === 'accepted' ? 'bg-emerald-500 text-slate-950' : 'bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600 hover:text-white border border-emerald-500/30'
            }`}
          >
            ✓ Accept Recommendation
          </button>
          
          <button
            onClick={() => handleDecision('rejected')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              status === 'rejected' ? 'bg-rose-500 text-white' : 'bg-rose-600/20 text-rose-300 hover:bg-rose-600 hover:text-white border border-rose-500/30'
            }`}
          >
            ✕ Reject
          </button>
        </div>
      </div>
    </div>
  );
}
