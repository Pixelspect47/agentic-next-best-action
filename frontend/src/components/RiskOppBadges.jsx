import React from 'react';

export default function RiskOppBadges({ risks, opportunities, summary, crmContext }) {
  if (!risks && !opportunities && !summary) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Account Overview */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xs transition-colors duration-300">
        <h4 className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          Account Synthesis
        </h4>
        <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed mb-3 font-sans font-medium">
          {summary || "Customer interaction processed."}
        </p>
        {crmContext && (
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <span className="bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-md text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-bold">
              Tier: <strong className="text-slate-950 dark:text-white">{crmContext.account_tier}</strong>
            </span>
            <span className="bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-md text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-bold">
              ARR: <strong className="text-emerald-700 dark:text-emerald-400">{crmContext.arr_potential}</strong>
            </span>
          </div>
        )}
      </div>

      {/* Deal Risks */}
      <div className="glass-panel p-5 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 transition-colors duration-300">
        <h4 className="text-xs font-bold text-rose-800 dark:text-rose-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          Identified Deal Risks
        </h4>
        <ul className="space-y-2">
          {risks && risks.length > 0 ? (
            risks.map((risk, i) => (
              <li key={i} className="text-xs text-rose-950 dark:text-rose-100 flex items-start gap-2 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-rose-200 dark:border-rose-900/50 font-sans font-semibold shadow-xs">
                <span className="text-rose-600 dark:text-rose-400 font-bold">•</span>
                <span>{risk}</span>
              </li>
            ))
          ) : (
            <li className="text-xs text-slate-500 dark:text-slate-400 font-sans">No critical deal blockers detected.</li>
          )}
        </ul>
      </div>

      {/* Growth Opportunities */}
      <div className="glass-panel p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 transition-colors duration-300">
        <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          Growth Opportunities
        </h4>
        <ul className="space-y-2">
          {opportunities && opportunities.length > 0 ? (
            opportunities.map((opp, i) => (
              <li key={i} className="text-xs text-emerald-950 dark:text-emerald-100 flex items-start gap-2 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 font-sans font-semibold shadow-xs">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">•</span>
                <span>{opp}</span>
              </li>
            ))
          ) : (
            <li className="text-xs text-slate-500 dark:text-slate-400 font-sans">Standard deal velocity.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
