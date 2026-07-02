export const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];

export const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

export const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Date Created' },
  { value: 'dueDate', label: 'Due Date' },
  { value: 'title', label: 'Title' },
  { value: 'priority', label: 'Priority' },
  { value: 'status', label: 'Status' },
];

export const STATUS_BADGE = {
  Pending: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
  'In Progress': 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
  Completed: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
};

export const PRIORITY_BADGE = {
  Low: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  Medium: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300',
  High: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300',
};

export const STAT_ACCENTS = {
  total: 'border-l-indigo-500',
  pending: 'border-l-amber-400',
  inProgress: 'border-l-blue-500',
  completed: 'border-l-emerald-500',
};

export const FILTER_STORAGE_KEY = 'task-tracker-filters';

export const DEFAULT_FILTERS = {
  search: '',
  status: '',
  priority: '',
  sortBy: 'createdAt',
  order: 'desc',
  page: 1,
  limit: 9,
};

export const SIDEBAR_LINKS = [
  { id: 'dashboard', label: 'Dashboard', status: '', icon: 'LayoutDashboard' },
  { id: 'all', label: 'All Tasks', status: '', icon: 'ListTodo' },
  { id: 'pending', label: 'Pending', status: 'Pending', icon: 'Clock' },
  { id: 'in-progress', label: 'In Progress', status: 'In Progress', icon: 'Loader' },
  { id: 'completed', label: 'Completed', status: 'Completed', icon: 'CheckCircle2' },
  { id: 'calendar', label: 'Calendar', status: null, icon: 'Calendar' },
  { id: 'settings', label: 'Settings', status: null, icon: 'Settings' },
];

export const USER = {
  name: 'Rushikesh',
  email: 'rushikesh@tasktracker.app',
  initials: 'R',
};
