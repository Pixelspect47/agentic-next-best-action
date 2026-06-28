import React, { useState } from 'react';

export default function TopNav() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-20 px-6 py-3 flex items-center justify-end shadow-sm transition-colors duration-300">
      <button
        onClick={toggleTheme}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-xs transition-colors border border-slate-200 dark:border-slate-700 shadow-sm cursor-pointer"
        aria-label="Toggle Theme"
      >
        {isDark ? (
          <>
            <span className="text-amber-400">☀️</span>
            <span>Light Mode</span>
          </>
        ) : (
          <>
            <span className="text-slate-600">🌙</span>
            <span>Dark Mode</span>
          </>
        )}
      </button>
    </header>
  );
}
