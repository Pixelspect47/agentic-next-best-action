import React from 'react';

export default function CompletionSummary({ analysisResult }) {
  if (!analysisResult) return null;

  const signalsCount = (analysisResult.key_signals || []).length;
  const risksCount = (analysisResult.risks || []).length;
  const oppsCount = (analysisResult.opportunities || []).length;
  const actionsCount = (analysisResult.next_best_actions || []).length;

  let avgConfidence = 0;
  if (analysisResult.next_best_actions && analysisResult.next_best_actions.length > 0) {
    const total = analysisResult.next_best_actions.reduce((acc, curr) => acc + (curr.confidence || 0), 0);
    avgConfidence = Math.round(total / analysisResult.next_best_actions.length);
  }

  return (
    <div className="saas-card rounded-2xl p-6 mb-8 bg-emerald-50/60 border border-emerald-200 shadow-xs">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 pb-3 border-b border-emerald-200/60">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center font-bold text-white text-xs shadow-xs">
            ✓
          </div>
          <div>
            <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wider">
              Workflow Completed Successfully
            </h3>
            <p className="text-xs text-emerald-800">All 8 LangGraph agents executed and state checkpoints persisted</p>
          </div>
        </div>
        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-600 text-white shadow-xs">
          Thread Checkpoint Saved
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-xs font-mono">
        <div className="bg-white p-2.5 rounded-xl border border-emerald-200/80 text-emerald-900">
          <span className="block text-[10px] text-emerald-700 uppercase">Agents Executed</span>
          <strong className="text-sm">✓ 8 / 8 Nodes</strong>
        </div>
        <div className="bg-white p-2.5 rounded-xl border border-emerald-200/80 text-emerald-900">
          <span className="block text-[10px] text-emerald-700 uppercase">Intent Signals</span>
          <strong className="text-sm">✓ {signalsCount} Extracted</strong>
        </div>
        <div className="bg-white p-2.5 rounded-xl border border-emerald-200/80 text-emerald-900">
          <span className="block text-[10px] text-emerald-700 uppercase">Risks & Opps</span>
          <strong className="text-sm">✓ {risksCount} R / {oppsCount} O</strong>
        </div>
        <div className="bg-white p-2.5 rounded-xl border border-emerald-200/80 text-emerald-900">
          <span className="block text-[10px] text-emerald-700 uppercase">Recommendations</span>
          <strong className="text-sm">✓ {actionsCount} Generated</strong>
        </div>
        <div className="bg-white p-2.5 rounded-xl border border-emerald-200/80 text-emerald-900">
          <span className="block text-[10px] text-emerald-700 uppercase">Avg Confidence</span>
          <strong className="text-sm">✓ {avgConfidence}% Scored</strong>
        </div>
      </div>
    </div>
  );
}
