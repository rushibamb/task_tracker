import { Calendar, Pencil, Trash2, Clock } from 'lucide-react';
import { STATUS_COLORS, PRIORITY_COLORS, PRIORITY_BORDER } from '../utils/constants';

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const isOverdue = (dueDate, status) => {
  if (status === 'Completed') return false;
  return new Date(dueDate) < new Date(new Date().setHours(0, 0, 0, 0));
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  const overdue = isOverdue(task.dueDate, task.status);
  const priorityBorder = PRIORITY_BORDER[task.priority] || PRIORITY_BORDER.Medium;

  return (
    <article
      className={`group glass-card glass-card-hover flex flex-col border-l-4 ${priorityBorder} p-5`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold tracking-tight text-slate-900 dark:text-white">
            {task.title}
          </h3>
        </div>
        <div className="flex shrink-0 gap-0.5 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-400"
            aria-label="Edit task"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
            aria-label="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {task.description ? (
        <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {task.description}
        </p>
      ) : (
        <p className="mb-4 flex-1 text-sm italic text-slate-400 dark:text-slate-500">
          No description
        </p>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        <span
          className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${STATUS_COLORS[task.status]}`}
        >
          {task.status}
        </span>
        <span
          className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${PRIORITY_COLORS[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <div
        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
          overdue
            ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
            : 'bg-slate-50 text-slate-600 dark:bg-slate-800/60 dark:text-slate-400'
        }`}
      >
        {overdue ? (
          <Clock className="h-3.5 w-3.5 shrink-0" />
        ) : (
          <Calendar className="h-3.5 w-3.5 shrink-0" />
        )}
        <span>
          {overdue ? 'Overdue · ' : 'Due '}
          {formatDate(task.dueDate)}
        </span>
      </div>
    </article>
  );
};

export default TaskCard;
