import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../../utils/constants';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';

const TaskForm = ({ onSubmit, editingTask, onCancel }) => {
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
    if (!editingTask) reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <Input
        id="title"
        label="Title *"
        placeholder="What needs to be done?"
        error={errors.title?.message}
        {...register('title', {
          required: 'Title is required',
          maxLength: { value: 100, message: 'Max 100 characters' },
        })}
      />

      <Textarea
        id="description"
        label="Description"
        rows={4}
        placeholder="Add details about this task..."
        error={errors.description?.message}
        {...register('description', {
          maxLength: { value: 500, message: 'Max 500 characters' },
        })}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Select id="status" label="Status" {...register('status')}>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </Select>

        <Select id="priority" label="Priority" {...register('priority')}>
          {PRIORITY_OPTIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </Select>
      </div>

      <Input
        id="dueDate"
        label="Due Date *"
        type="date"
        error={errors.dueDate?.message}
        {...register('dueDate', { required: 'Due date is required' })}
      />

      <div className="flex gap-3 pt-2">
        <Button type="submit" loading={isSubmitting} className="flex-1">
          {editingTask ? 'Save Changes' : 'Create Task'}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
