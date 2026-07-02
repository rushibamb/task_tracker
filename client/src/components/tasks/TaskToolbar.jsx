import { Search, ArrowUpDown, RotateCcw } from 'lucide-react';
import { STATUS_OPTIONS, PRIORITY_OPTIONS, SORT_OPTIONS } from '../../utils/constants';
import Button from '../ui/Button';

const selectClass =
  'h-11 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';

const TaskToolbar = ({ filters, onFilterChange, searchValue, onSearchChange }) => {
  const handleChange = (key, value) => {
    onFilterChange({ [key]: value, page: 1 });
  };

  const resetFilters = () => {
    onSearchChange('');
    onFilterChange({
      search: '',
      status: '',
      priority: '',
      sortBy: 'createdAt',
      order: 'desc',
      page: 1,
    });
  };

  const hasFilters = filters.status || filters.priority || filters.search || filters.sortBy !== 'createdAt';

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800 md:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            aria-label="Search tasks"
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white lg:hidden"
          />
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1 lg:overflow-visible lg:pb-0">
          <select
            value={filters.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className={`${selectClass} min-w-[130px]`}
            aria-label="Filter by status"
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            value={filters.priority}
            onChange={(e) => handleChange('priority', e.target.value)}
            className={`${selectClass} min-w-[130px]`}
            aria-label="Filter by priority"
          >
            <option value="">All Priorities</option>
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>

          <select
            value={filters.sortBy}
            onChange={(e) => handleChange('sortBy', e.target.value)}
            className={`${selectClass} min-w-[150px]`}
            aria-label="Sort by"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>Sort: {o.label}</option>
            ))}
          </select>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleChange('order', filters.order === 'asc' ? 'desc' : 'asc')}
            aria-label="Toggle sort order"
            className="shrink-0"
          >
            <ArrowUpDown className="h-4 w-4" />
            {filters.order === 'asc' ? 'Asc' : 'Desc'}
          </Button>

          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={resetFilters} className="shrink-0">
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskToolbar;
