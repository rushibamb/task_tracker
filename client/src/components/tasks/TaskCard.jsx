import { motion } from 'framer-motion';
import {
  Calendar,
  Pencil,
  Trash2,
  MoreHorizontal,
  Clock,
} from 'lucide-react';
import Badge, { statusToVariant, priorityToVariant } from '../ui/Badge';
import Button from '../ui/Button';
import Dropdown, { DropdownItem } from '../ui/Dropdown';

const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const isOverdue = (dueDate, status) => {
  if (status === 'Completed') return false;
  return new Date(dueDate) < new Date(new Date().setHours(0, 0, 0, 0));
};

const TaskCard = ({ task, index, onEdit, onDelete, onToggleComplete }) => {
  const overdue = isOverdue(task.dueDate, task.status);
  const isCompleted = task.status === 'Completed';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.01, y: -2 }}
      className="group rounded-xl bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg dark:bg-slate-800"
    >
      <div className="flex items-start gap-4">
        <button
          type="button"
          onClick={() => onToggleComplete(task)}
          aria-label={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200 ${
            isCompleted
              ? 'border-emerald-500 bg-emerald-500 text-white'
              : 'border-slate-300 hover:border-indigo-500 dark:border-slate-600'
          }`}
        >
          {isCompleted && (
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`text-base font-bold text-slate-900 dark:text-white ${
                isCompleted ? 'line-through opacity-60' : ''
              }`}
            >
              {task.title}
            </h3>

            <div className="flex shrink-0 items-center gap-1">
              <Button
                variant="icon"
                className="!h-8 !w-8 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                onClick={() => onEdit(task)}
                aria-label="Edit task"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="icon"
                className="!h-8 !w-8 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                onClick={() => onDelete(task)}
                aria-label="Delete task"
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
              <Dropdown
                align="right"
                trigger={
                  <button
                    type="button"
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                    aria-label="More options"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                }
              >
                {(close) => (
                  <>
                    <DropdownItem onClick={() => { onEdit(task); close(); }}>Edit</DropdownItem>
                    <DropdownItem onClick={() => { onDelete(task); close(); }} danger>Delete</DropdownItem>
                  </>
                )}
              </Dropdown>
            </div>
          </div>

          {task.description && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {task.description}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant={priorityToVariant(task.priority)}>{task.priority}</Badge>
            <Badge variant={statusToVariant(task.status)}>{task.status}</Badge>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
            <span className={`flex items-center gap-1.5 ${overdue ? 'text-red-500' : ''}`}>
              {overdue ? <Clock className="h-3.5 w-3.5" /> : <Calendar className="h-3.5 w-3.5" />}
              Due {formatDate(task.dueDate)}
            </span>
            <span>Created {formatDate(task.createdAt)}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default TaskCard;
