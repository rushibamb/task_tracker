import { Search, Bell, Menu, Moon, Sun } from 'lucide-react';
import Button from '../ui/Button';
import Dropdown, { DropdownItem } from '../ui/Dropdown';
import { USER } from '../../utils/constants';

const TopNavbar = ({
  searchValue,
  onSearchChange,
  darkMode,
  onToggleDarkMode,
  onMenuClick,
  pendingCount = 0,
}) => {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center gap-4 border-b border-slate-200/80 bg-white/80 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 md:px-8">
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative hidden max-w-md flex-1 sm:block">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks, projects..."
          aria-label="Search tasks"
          className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          className="relative rounded-lg p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label={`Notifications${pendingCount ? `, ${pendingCount} pending` : ''}`}
        >
          <Bell className="h-5 w-5" />
          {pendingCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {pendingCount > 9 ? '9+' : pendingCount}
            </span>
          )}
        </button>

        <Button
          variant="icon"
          onClick={onToggleDarkMode}
          aria-label="Toggle dark mode"
          className="!h-10 !w-10"
        >
          {darkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-indigo-500" />}
        </Button>

        <Dropdown
          align="right"
          trigger={
            <button
              type="button"
              className="flex items-center gap-3 rounded-xl py-1.5 pl-1.5 pr-3 transition hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="User menu"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                {USER.initials}
              </div>
              <span className="hidden text-sm font-semibold text-slate-700 md:block dark:text-slate-200">
                {USER.name}
              </span>
            </button>
          }
        >
          {(close) => (
            <>
              <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-700">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{USER.name}</p>
                <p className="text-xs text-slate-500">{USER.email}</p>
              </div>
              <DropdownItem onClick={close}>Profile</DropdownItem>
              <DropdownItem onClick={close}>Settings</DropdownItem>
              <DropdownItem onClick={close}>Sign out</DropdownItem>
            </>
          )}
        </Dropdown>
      </div>
    </header>
  );
};

export default TopNavbar;
