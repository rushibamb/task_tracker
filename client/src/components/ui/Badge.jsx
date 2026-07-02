const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
    pending: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
    progress: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
    completed: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
    low: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
    medium: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300',
    high: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300',
  };

  return (
    <span
      className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export const statusToVariant = (status) => {
  const map = { Pending: 'pending', 'In Progress': 'progress', Completed: 'completed' };
  return map[status] || 'default';
};

export const priorityToVariant = (priority) => {
  const map = { Low: 'low', Medium: 'medium', High: 'high' };
  return map[priority] || 'default';
};

export default Badge;
