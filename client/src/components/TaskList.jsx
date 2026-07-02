import TaskCard from './TaskCard';
import EmptyState from './EmptyState';
import SkeletonLoader from './SkeletonLoader';
import Button from './Button';
import { ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';

const TaskList = ({ tasks, loading, pagination, onPageChange, onEdit, onDelete }) => {
  if (loading) {
    return <SkeletonLoader />;
  }

  if (tasks.length === 0) {
    return (
      <EmptyState
        message="No tasks found"
        description="Try adjusting your filters or create a new task to get started."
      />
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LayoutGrid className="h-4 w-4 text-indigo-500" />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            {pagination.total} {pagination.total === 1 ? 'task' : 'tasks'}
          </span>
        </div>
        {pagination.totalPages > 1 && (
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Page {pagination.page} of {pagination.totalPages}
          </span>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3">
        {tasks.map((task, index) => (
          <div
            key={task._id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <TaskCard task={task} onEdit={onEdit} onDelete={onDelete} />
          </div>
        ))}
      </div>

      {pagination.totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            disabled={pagination.page <= 1}
            onClick={() => onPageChange(pagination.page - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
              .filter(
                (p) =>
                  p === 1 ||
                  p === pagination.totalPages ||
                  Math.abs(p - pagination.page) <= 1
              )
              .map((page, idx, arr) => (
                <span key={page} className="flex items-center gap-1.5">
                  {idx > 0 && arr[idx - 1] !== page - 1 && (
                    <span className="px-1 text-slate-400">…</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onPageChange(page)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-semibold transition ${
                      page === pagination.page
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {page}
                  </button>
                </span>
              ))}
          </div>

          <Button
            variant="secondary"
            size="sm"
            disabled={pagination.page >= pagination.totalPages}
            onClick={() => onPageChange(pagination.page + 1)}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default TaskList;
