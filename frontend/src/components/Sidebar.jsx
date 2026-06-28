import React from 'react';

const NAV_ITEMS = [
  { name: "AI Decision Engine", active: true, badge: "Live Demo" }
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 hidden lg:flex flex-col justify-between h-screen sticky top-0 shrink-0 z-30 transition-colors duration-300">
      <div>
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white text-sm shadow-md shadow-blue-500/20">
            NB
          </div>
          <div>
            <h1 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">NextBest<span className="text-blue-600">AI</span></h1>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block">Enterprise Decision Hub</span>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          <div className="px-3 py-2 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider font-mono">
            Platform Modules
          </div>
          {NAV_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-bold border border-blue-100 dark:border-blue-900/50 cursor-pointer"
            >
              <span>{item.name}</span>
              <span className="text-[9px] px-2 py-0.5 rounded font-mono font-bold bg-blue-600 text-white">
                {item.badge}
              </span>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
