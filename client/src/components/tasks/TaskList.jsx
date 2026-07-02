import TaskCard from './TaskCard';
import EmptyState from '../EmptyState';
import SkeletonLoader from '../SkeletonLoader';
import Button from '../ui/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TaskList = ({
  tasks,
  loading,
  pagination,
  onPageChange,
  onEdit,
  onDelete,
  onToggleComplete,
}) => {
  if (loading) return <SkeletonLoader />;

  if (tasks.length === 0) {
    return (
      <EmptyState
        message="No tasks found"
        description="Try adjusting your filters or create a new task to get started."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          {pagination.total} {pagination.total === 1 ? 'task' : 'tasks'}
        </p>
        {pagination.totalPages > 1 && (
          <p className="text-xs font-medium text-slate-400">
            Page {pagination.page} of {pagination.totalPages}
          </p>
        )}
      </div>

      <div className="space-y-4">
        {tasks.map((task, index) => (
          <TaskCard
            key={task._id}
            task={task}
            index={index}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </div>

      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <Button
            variant="secondary"
            size="sm"
            disabled={pagination.page <= 1}
            onClick={() => onPageChange(pagination.page - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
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
