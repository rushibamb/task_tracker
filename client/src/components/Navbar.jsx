import { CheckSquare, Moon, Sun } from 'lucide-react';

const Navbar = ({ darkMode, onToggleDarkMode }) => {
  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-900/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
            <CheckSquare className="h-5 w-5" strokeWidth={2.5} />
            <div className="absolute -inset-0.5 -z-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 opacity-30 blur-sm" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Task Tracker
            </h1>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Your productivity dashboard
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-sm transition hover:border-slate-300 hover:bg-white dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
          aria-label="Toggle dark mode"
        >
          {darkMode ? (
            <>
              <Sun className="h-4 w-4 text-amber-500" />
              <span className="hidden sm:inline">Light</span>
            </>
          ) : (
            <>
              <Moon className="h-4 w-4 text-indigo-500" />
              <span className="hidden sm:inline">Dark</span>
            </>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
