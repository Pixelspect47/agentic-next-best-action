import React from 'react';

export default function MetricCards({ analysisResult, isAnalyzing }) {
  const logs = analysisResult ? analysisResult.execution_logs || [] : [];
  const completedAgentsCount = logs.length;
  
  const signalsCount = analysisResult ? (analysisResult.key_signals || []).length : 0;
  const chunksCount = analysisResult ? (analysisResult.retrieved_knowledge || []).length : 0;
  const risksCount = analysisResult ? (analysisResult.risks || []).length : 0;
  const oppsCount = analysisResult ? (analysisResult.opportunities || []).length : 0;
  const actionsCount = analysisResult ? (analysisResult.next_best_actions || []).length : 0;

  let avgConfidence = 0;
  if (analysisResult && analysisResult.next_best_actions && analysisResult.next_best_actions.length > 0) {
    const total = analysisResult.next_best_actions.reduce((acc, curr) => acc + (curr.confidence || 0), 0);
    avgConfidence = Math.round(total / analysisResult.next_best_actions.length);
  }

  const metrics = [
    { title: "Agents Executed", value: isAnalyzing ? `${completedAgentsCount} / 8` : (analysisResult ? "8 / 8" : "0 / 8"), label: isAnalyzing ? "Running" : "Complete" },
    { title: "Intent Signals", value: signalsCount, label: "Extracted" },
    { title: "Knowledge Chunks", value: chunksCount, label: "Retrieved (RAG)" },
    { title: "Risks Identified", value: risksCount, label: "Evaluated" },
    { title: "Growth Opportunities", value: oppsCount, label: "Discovered" },
    { title: "Recommendations", value: actionsCount, label: "Generated" },
    { title: "Avg Confidence", value: avgConfidence > 0 ? `${avgConfidence}%` : "--", label: "Scored" }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
      {metrics.map((m, idx) => (
        <div key={idx} className="saas-card p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center transition-colors duration-300">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block truncate mb-1">{m.title}</span>
          <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100 tracking-tight block font-mono">{m.value}</span>
          <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold block font-mono mt-0.5">{m.label}</span>
        </div>
      ))}
    </div>
  );
}
