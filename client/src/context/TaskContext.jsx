import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { taskApi } from '../services/api';
import { DEFAULT_FILTERS, FILTER_STORAGE_KEY } from '../utils/constants';

const TaskContext = createContext(null);

const loadFiltersFromStorage = () => {
  try {
    const stored = localStorage.getItem(FILTER_STORAGE_KEY);
    if (stored) {
      return { ...DEFAULT_FILTERS, ...JSON.parse(stored) };
    }
  } catch {
    // ignore parse errors
  }
  return DEFAULT_FILTERS;
};

const DEFAULT_STATISTICS = {
  total: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
};

const DEFAULT_PAGINATION = {
  page: 1,
  limit: 9,
  total: 0,
  totalPages: 0,
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [statistics, setStatistics] = useState(DEFAULT_STATISTICS);
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFiltersState] = useState(loadFiltersFromStorage);

  const setFilters = useCallback((updates) => {
    setFiltersState((prev) => {
      const next = typeof updates === 'function' ? updates(prev) : { ...prev, ...updates };
      localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const refreshTasks = useCallback(async (overrideFilters) => {
    const activeFilters = overrideFilters || filters;
    setLoading(true);
    setError(null);

    try {
      const params = Object.fromEntries(
        Object.entries(activeFilters).filter(([, value]) => value !== '' && value != null)
      );

      const { data } = await taskApi.getAll(params);
      setTasks(Array.isArray(data.data) ? data.data : []);
      setStatistics({ ...DEFAULT_STATISTICS, ...data.statistics });
      setPagination({ ...DEFAULT_PAGINATION, ...data.pagination });
    } catch (err) {
      setError(err.message);
      setTasks([]);
      setStatistics(DEFAULT_STATISTICS);
      setPagination(DEFAULT_PAGINATION);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const createTask = useCallback(async (taskData) => {
    const { data } = await taskApi.create(taskData);
    await refreshTasks();
    return data.data;
  }, [refreshTasks]);

  const updateTask = useCallback(async (id, taskData) => {
    const { data } = await taskApi.update(id, taskData);
    await refreshTasks();
    return data.data;
  }, [refreshTasks]);

  const deleteTask = useCallback(async (id) => {
    await taskApi.delete(id);
    await refreshTasks();
  }, [refreshTasks]);

  useEffect(() => {
    refreshTasks();
  }, [filters, refreshTasks]);

  const value = {
    tasks,
    statistics,
    pagination,
    loading,
    error,
    filters,
    setFilters,
    refreshTasks,
    createTask,
    updateTask,
    deleteTask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};

export default TaskContext;
