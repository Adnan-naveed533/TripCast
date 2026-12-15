import { Mountain, Compass, Briefcase, CheckSquare, Sun, Moon } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'destinations', label: 'Destinations', icon: Compass },
  { id: 'trips', label: 'My Trips', icon: Briefcase },
  { id: 'packing', label: 'Packing', icon: CheckSquare },
];

export default function Header({ activeTab, onSelectTab, darkMode, onToggleDarkMode, tripCount }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('destinations')}
          className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <Mountain className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-none">
              TripCast
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Northern Areas Planner
            </span>
          </div>
        </button>

        {/* Navigation + Theme Toggle */}
        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
          <nav aria-label="Main Navigation" className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectTab(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition sm:px-3.5 sm:text-sm ${
                    isActive
                      ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                  {id === 'trips' && tripCount > 0 && (
                    <span className="ml-0.5 rounded-full bg-emerald-100 px-1.5 py-0.2 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {tripCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}