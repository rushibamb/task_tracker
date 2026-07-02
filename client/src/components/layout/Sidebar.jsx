import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ListTodo,
  Clock,
  Loader,
  CheckCircle2,
  Calendar,
  Settings,
  CheckSquare,
  X,
} from 'lucide-react';
import { SIDEBAR_LINKS } from '../../utils/constants';

const ICONS = {
  LayoutDashboard,
  ListTodo,
  Clock,
  Loader,
  CheckCircle2,
  Calendar,
  Settings,
};

const Sidebar = ({ activeView, onNavigate, isOpen, onClose }) => {
  const content = (
    <aside className="flex h-full w-[260px] flex-col">
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-500/25">
          <CheckSquare className="h-5 w-5" strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-base font-bold text-slate-900 dark:text-white">TaskFlow</p>
          <p className="text-xs font-medium text-slate-500">Productivity Suite</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4" aria-label="Main navigation">
        {SIDEBAR_LINKS.map((link) => {
          const Icon = ICONS[link.icon];
          const isActive = activeView === link.id;

          return (
            <button
              key={link.id}
              type="button"
              onClick={() => {
                onNavigate(link);
                onClose?.();
              }}
              className={`group relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-indigo-50 dark:bg-indigo-950/50"
                  style={{ zIndex: 0 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <Icon className="relative z-10 h-5 w-5 shrink-0" strokeWidth={2} />
              <span className="relative z-10">{link.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mx-4 mb-6 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 p-5 text-white">
        <p className="text-sm font-bold">Upgrade to Pro</p>
        <p className="mt-1 text-xs text-indigo-100">Unlock advanced analytics & teams</p>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden h-screen w-[260px] shrink-0 border-r border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900 lg:block">
        {content}
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
              onClick={onClose}
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 w-[260px] bg-white shadow-2xl dark:bg-slate-900 lg:hidden"
            >
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-5 rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </button>
              {content}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
