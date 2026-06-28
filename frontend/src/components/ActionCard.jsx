import React, { useState } from 'react';

export default function ActionCard({ action, onReview, threadId }) {
  const [status, setStatus] = useState(action.status || 'pending');
  const [expandedEvidence, setExpandedEvidence] = useState({});

  const handleDecision = (decision) => {
    setStatus(decision);
    onReview(threadId, action.id, decision);
  };

  const toggleEvidence = (index) => {
    setExpandedEvidence(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const getPriorityBadge = (priority) => {
    if (priority === 'High') return 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-lg shadow-rose-950/40';
    if (priority === 'Medium') return 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-lg shadow-amber-950/40';
    return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
  };

  const getConfidenceBadge = (score) => {
    if (score >= 95) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-lg shadow-emerald-950/40';
    if (score >= 90) return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-lg shadow-cyan-950/40';
    return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
  };

  return (
    <div className={`glass-card rounded-3xl p-6 border transition-all duration-500 relative overflow-hidden group ${
      status === 'accepted' ? 'border-emerald-500/60 bg-emerald-950/20 shadow-2xl shadow-emerald-950/50' :
      status === 'rejected' ? 'border-rose-500/40 opacity-60' :
      'border-slate-800/80 hover:border-cyan-500/40'
    }`}>
      {/* Executive Card Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-5 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-2xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-xs font-mono font-bold text-cyan-300 shadow-inner">
            NBA
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
              {action.title}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-slate-400 font-medium">Target Stage:</span>
              <span className="text-xs font-bold text-cyan-300 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/40 font-mono">
                {action.stage}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono">
          {action.priority && (
            <span className={`text-xs font-bold px-3.5 py-1 rounded-full border ${getPriorityBadge(action.priority)}`}>
              Priority: {action.priority}
            </span>
          )}
          <span className={`text-xs font-bold px-3.5 py-1 rounded-full border ${getConfidenceBadge(action.confidence)}`}>
            {action.confidence}% Confidence
          </span>
          {status !== 'pending' && (
            <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
              status === 'accepted' ? 'bg-emerald-400 text-slate-950 font-extrabold shadow-lg shadow-emerald-500/30' : 'bg-rose-500 text-white'
            }`}>
              {status}
            </span>
          )}
        </div>
      </div>

      {/* Executive Strategy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-5 text-xs">
        <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800">
          <span className="text-slate-400 block font-semibold mb-1 uppercase tracking-wider text-[10px]">
            Expected Business Impact
          </span>
          <span className="text-slate-200 leading-relaxed font-sans">{action.expected_impact || "Accelerate deal velocity and clear evaluation blockers."}</span>
        </div>
        <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 flex justify-between items-center font-mono">
          <div>
            <span className="text-slate-400 block font-semibold mb-1 uppercase tracking-wider text-[10px]">
              Suggested Timeline
            </span>
            <span className="text-amber-300 font-bold">{action.suggested_timeline || "Within 24 hours"}</span>
          </div>
          <div className="text-right">
            <span className="text-slate-400 block font-semibold mb-1 uppercase tracking-wider text-[10px]">
              Owner
            </span>
            <span className="text-purple-300 font-bold">{action.assigned_owner || "Account Executive"}</span>
          </div>
        </div>
      </div>

      {/* AI Reasoning & Accordion Evidence */}
      <div className="bg-slate-900/60 rounded-2xl p-4.5 mb-5 border border-slate-800/80">
        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">AI Reasoning Trace</h4>
        <p className="text-xs text-slate-200 leading-relaxed mb-4 font-sans">{action.reasoning}</p>

        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Supporting Evidence & Retrieval Citations</h4>
        <div className="space-y-2">
          {action.evidence && action.evidence.map((ev, idx) => {
            const isObj = typeof ev === 'object' && ev !== null;
            const category = isObj ? ev.category : 'Evidence Citation';
            const title = isObj ? ev.title : ev;
            const content = isObj ? ev.content : ev;
            const isOpen = !!expandedEvidence[idx];

            return (
              <div key={idx} className="border border-cyan-900/30 rounded-xl bg-cyan-950/20 overflow-hidden text-xs transition-colors">
                <button
                  onClick={() => toggleEvidence(idx)}
                  className="w-full px-4 py-3 flex items-center justify-between text-cyan-300 hover:text-white font-medium transition-colors text-left"
                >
                  <span className="flex items-center gap-2.5 font-sans">
                    <span className="text-cyan-400 font-bold text-[10px] font-mono">{isOpen ? 'COLLAPSE' : 'EXPAND'}</span>
                    <span className="font-semibold text-slate-300 font-mono">[{category}]</span>
                    <span className="font-semibold">{title}</span>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4.5 py-3.5 bg-slate-950/80 border-t border-cyan-900/30 text-slate-300 leading-relaxed font-mono text-[11px]">
                    {content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Human Review Gate */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
        <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Human-in-the-Loop Review Gate
        </span>
        
        <div className="flex items-center gap-2.5 font-sans">
          <button
            onClick={() => handleDecision('accepted')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
              status === 'accepted' ? 'bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/40' : 'bg-emerald-950/60 text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-500/40'
            }`}
          >
            Accept Recommendation
          </button>
          
          <button
            onClick={() => handleDecision('rejected')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
              status === 'rejected' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40' : 'bg-rose-950/60 text-rose-300 hover:bg-rose-600 hover:text-white border border-rose-500/40'
            }`}
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
