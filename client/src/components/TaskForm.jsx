import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { PlusCircle, PencilLine } from 'lucide-react';
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../utils/constants';
import Button from './Button';

const TaskForm = ({ onSubmit, editingTask, onCancelEdit }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      status: 'Pending',
      priority: 'Medium',
      dueDate: '',
    },
  });

  useEffect(() => {
    if (editingTask) {
      reset({
        title: editingTask.title,
        description: editingTask.description || '',
        status: editingTask.status,
        priority: editingTask.priority,
        dueDate: editingTask.dueDate
          ? new Date(editingTask.dueDate).toISOString().split('T')[0]
          : '',
      });
    } else {
      reset({
        title: '',
        description: '',
        status: 'Pending',
        priority: 'Medium',
        dueDate: '',
      });
    }
  }, [editingTask, reset]);

  const handleFormSubmit = async (data) => {
    await onSubmit({
      ...data,
      dueDate: new Date(data.dueDate).toISOString(),
    });
    if (!editingTask) {
      reset();
    }
  };

  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400';
  const errorClass = 'mt-1.5 text-xs font-medium text-rose-500';

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="glass-card sticky top-24 overflow-hidden"
    >
      <div className="border-b border-slate-200/80 bg-gradient-to-r from-indigo-50/80 to-violet-50/80 px-6 py-5 dark:border-slate-700/60 dark:from-indigo-950/30 dark:to-violet-950/30">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25">
            {editingTask ? (
              <PencilLine className="h-5 w-5" />
            ) : (
              <PlusCircle className="h-5 w-5" />
            )}
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {editingTask ? 'Edit Task' : 'New Task'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {editingTask ? 'Update task details below' : 'Fill in the details to create a task'}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-6">
        <div>
          <label htmlFor="title" className={labelClass}>
            Title *
          </label>
          <input
            id="title"
            type="text"
            {...register('title', {
              required: 'Title is required',
              maxLength: { value: 100, message: 'Title cannot exceed 100 characters' },
            })}
            className="input-field"
            placeholder="What needs to be done?"
          />
          {errors.title && <p className={errorClass}>{errors.title.message}</p>}
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>
            Description
          </label>
          <textarea
            id="description"
            rows={3}
            {...register('description', {
              maxLength: { value: 500, message: 'Description cannot exceed 500 characters' },
            })}
            className="input-field resize-none"
            placeholder="Add more details (optional)"
          />
          {errors.description && <p className={errorClass}>{errors.description.message}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="status" className={labelClass}>
              Status
            </label>
            <select id="status" {...register('status')} className="input-field cursor-pointer">
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="priority" className={labelClass}>
              Priority
            </label>
            <select id="priority" {...register('priority')} className="input-field cursor-pointer">
              {PRIORITY_OPTIONS.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="dueDate" className={labelClass}>
            Due Date *
          </label>
          <input
            id="dueDate"
            type="date"
            {...register('dueDate', { required: 'Due date is required' })}
            className="input-field cursor-pointer"
          />
          {errors.dueDate && <p className={errorClass}>{errors.dueDate.message}</p>}
        </div>

        <div className="flex gap-3 pt-1">
          <Button type="submit" disabled={isSubmitting} className="flex-1">
            {isSubmitting ? 'Saving...' : editingTask ? 'Save Changes' : 'Create Task'}
          </Button>
          {editingTask && (
            <Button type="button" variant="secondary" onClick={onCancelEdit}>
              Cancel
            </Button>
          )}
        </div>
      </div>
    </form>
  );
};

export default TaskForm;
