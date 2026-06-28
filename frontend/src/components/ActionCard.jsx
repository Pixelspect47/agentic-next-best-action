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
    if (priority === 'High') return 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-900';
    if (priority === 'Medium') return 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900';
    return 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900';
  };

  const getConfidenceBadge = (score) => {
    if (score >= 95) return 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900';
    if (score >= 90) return 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900';
    return 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900';
  };

  return (
    <div className={`saas-card rounded-2xl p-6 bg-white dark:bg-slate-800 border transition-all duration-300 ${
      status === 'accepted' ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/20 dark:bg-emerald-950/20' :
      status === 'rejected' ? 'border-rose-200 dark:border-rose-900/50 opacity-60' :
      'border-slate-200 dark:border-slate-700'
    }`}>
      {/* Executive Card Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-5 pb-4 border-b border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            NBA
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              {action.title}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Target Stage:</span>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900 font-mono">
                {action.stage}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono">
          {action.priority && (
            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getPriorityBadge(action.priority)}`}>
              Priority: {action.priority}
            </span>
          )}
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getConfidenceBadge(action.confidence)}`}>
            {action.confidence}% Confidence
          </span>
          {status !== 'pending' && (
            <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
              status === 'accepted' ? 'bg-emerald-600 text-white font-extrabold shadow-sm' : 'bg-rose-600 text-white'
            }`}>
              {status}
            </span>
          )}
        </div>
      </div>

      {/* Executive Strategy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-5 text-xs">
        <div className="bg-slate-50 dark:bg-slate-900/80 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
          <span className="text-slate-500 dark:text-slate-400 block font-semibold mb-1 uppercase tracking-wider text-[10px]">
            Expected Business Impact
          </span>
          <span className="text-slate-800 dark:text-slate-200 leading-relaxed font-sans">{action.expected_impact || "Accelerate deal velocity and clear evaluation blockers."}</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900/80 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700/80 flex justify-between items-center font-mono">
          <div>
            <span className="text-slate-500 dark:text-slate-400 block font-semibold mb-1 uppercase tracking-wider text-[10px]">
              Suggested Timeline
            </span>
            <span className="text-amber-700 dark:text-amber-400 font-bold">{action.suggested_timeline || "Within 24 hours"}</span>
          </div>
          <div className="text-right">
            <span className="text-slate-500 dark:text-slate-400 block font-semibold mb-1 uppercase tracking-wider text-[10px]">
              Owner
            </span>
            <span className="text-slate-900 dark:text-slate-100 font-bold">{action.assigned_owner || "Account Executive"}</span>
          </div>
        </div>
      </div>

      {/* AI Reasoning & Accordion Evidence */}
      <div className="bg-slate-50/50 dark:bg-slate-900/50 rounded-xl p-4 mb-5 border border-slate-200/80 dark:border-slate-700/80">
        <h4 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">AI Reasoning Trace</h4>
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-4 font-sans">{action.reasoning}</p>

        <h4 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Supporting Evidence & Retrieval Citations</h4>
        <div className="space-y-2">
          {action.evidence && action.evidence.map((ev, idx) => {
            const isObj = typeof ev === 'object' && ev !== null;
            const category = isObj ? ev.category : 'Evidence Citation';
            const title = isObj ? ev.title : ev;
            const content = isObj ? ev.content : ev;
            const isOpen = !!expandedEvidence[idx];

            return (
              <div key={idx} className="border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 overflow-hidden text-xs">
                <button
                  onClick={() => toggleEvidence(idx)}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors text-left"
                >
                  <span className="flex items-center gap-2.5 font-sans">
                    <span className="text-blue-600 dark:text-blue-400 font-bold text-[10px] font-mono">{isOpen ? 'COLLAPSE' : 'EXPAND'}</span>
                    <span className="font-semibold text-slate-500 dark:text-slate-400 font-mono">[{category}]</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{title}</span>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed font-mono text-[11px]">
                    {content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Human Review Gate */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-700">
        <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1.5 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Human-in-the-Loop Review Gate
        </span>
        
        <div className="flex items-center gap-2.5 font-sans">
          <button
            onClick={() => handleDecision('accepted')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              status === 'accepted' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white border border-emerald-200 dark:border-emerald-900'
            }`}
          >
            Accept Recommendation
          </button>
          
          <button
            onClick={() => handleDecision('rejected')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              status === 'rejected' ? 'bg-rose-600 text-white shadow-sm' : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white border border-rose-200 dark:border-rose-900'
            }`}
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
