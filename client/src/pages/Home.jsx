import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, AlertTriangle, ListTodo, Clock, Loader, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/layout/Sidebar';
import TopNavbar from '../components/layout/TopNavbar';
import RightSidebar from '../components/layout/RightSidebar';
import StatCard from '../components/ui/StatCard';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import TaskForm from '../components/tasks/TaskForm';
import TaskToolbar from '../components/tasks/TaskToolbar';
import TaskList from '../components/tasks/TaskList';
import useTasks from '../hooks/useTasks';
import { STAT_ACCENTS, USER } from '../utils/constants';

const STAT_CONFIG = [
  { key: 'total', label: 'Total Tasks', subtitle: 'All tasks in workspace', icon: ListTodo, accent: STAT_ACCENTS.total, iconColor: 'text-indigo-500' },
  { key: 'pending', label: 'Pending', subtitle: 'Awaiting action', icon: Clock, accent: STAT_ACCENTS.pending, iconColor: 'text-amber-500' },
  { key: 'inProgress', label: 'In Progress', subtitle: 'Currently active', icon: Loader, accent: STAT_ACCENTS.inProgress, iconColor: 'text-blue-500' },
  { key: 'completed', label: 'Completed', subtitle: 'Successfully done', icon: CheckCircle2, accent: STAT_ACCENTS.completed, iconColor: 'text-emerald-500' },
];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};

const Home = ({ darkMode, onToggleDarkMode }) => {
  const {
    tasks,
    statistics,
    pagination,
    loading,
    error,
    filters,
    setFilters,
    createTask,
    updateTask,
    deleteTask,
    refreshTasks,
  } = useTasks();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [searchInput, setSearchInput] = useState(filters.search);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => {
        if (prev.search === searchInput) return prev;
        return { ...prev, search: searchInput, page: 1 };
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput, setFilters]);

  const handleNavigate = (link) => {
    if (link.status === null) {
      toast('Coming soon!', { icon: '🚀' });
      setActiveView(link.id);
      return;
    }
    setActiveView(link.id);
    setFilters({ status: link.status, page: 1 });
  };

  const openNewTask = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEditTask = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleCreateOrUpdate = async (data) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, data);
        toast.success('Task updated successfully');
      } else {
        await createTask(data);
        toast.success('Task created successfully');
      }
      setFormOpen(false);
      setEditingTask(null);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteTask(deleteTarget._id);
      toast.success('Task deleted successfully');
      setDeleteTarget(null);
      if (editingTask?._id === deleteTarget._id) {
        setEditingTask(null);
        setFormOpen(false);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
      await updateTask(task._id, {
        title: task.title,
        description: task.description,
        status: newStatus,
        priority: task.priority,
        dueDate: task.dueDate,
      });
      toast.success(newStatus === 'Completed' ? 'Task completed!' : 'Task reopened');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handlePageChange = (page) => {
    setFilters({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterChange = (updates) => {
    setFilters(updates);
    if (updates.status === 'Pending') setActiveView('pending');
    else if (updates.status === 'In Progress') setActiveView('in-progress');
    else if (updates.status === 'Completed') setActiveView('completed');
    else if (updates.status === '') setActiveView('all');
  };

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      <Sidebar
        activeView={activeView}
        onNavigate={handleNavigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
  
      <div className="flex min-h-screen min-w-0 flex-1 flex-col overflow-hidden">
        <TopNavbar
          searchValue={searchInput}
          onSearchChange={setSearchInput}
          darkMode={darkMode}
          onToggleDarkMode={onToggleDarkMode}
          onMenuClick={() => setSidebarOpen(true)}
          pendingCount={statistics.pending}
        />
  
        <div className="flex-1 overflow-y-auto px-2 lg:px-4">
          <div className="mx-auto flex w-full justify-center">
            <div
              className="
                flex
                w-full
                max-w-[1500px]
                gap-10
                px-6
                py-8
                sm:px-8
                md:px-10
                lg:px-12
                xl:px-14
                2xl:px-16
              "
            >
              {/* Main Content */}
              <main className="min-w-0 flex-1 space-y-10 pb-12">
  
                {/* Welcome Section */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="
                    flex
                    flex-col
                    gap-6
                    pb-2
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                  "
                >
                  <div>
                    <h1
                      className="
                        text-3xl
                        font-extrabold
                        tracking-tight
                        text-slate-900
                        md:text-4xl
                        dark:text-white
                      "
                    >
                      {getGreeting()}, {USER.name} 👋
                    </h1>
  
                    <p
                      className="
                        mt-3
                        max-w-2xl
                        text-base
                        leading-7
                        text-slate-500
                        dark:text-slate-400
                      "
                    >
                      Manage your tasks efficiently and stay organized throughout
                      your day.
                    </p>
                  </div>
  
                  <Button
                    size="lg"
                    onClick={openNewTask}
                    className="
                      h-12
                      rounded-xl
                      px-6
                      shadow-md
                      transition-all
                      duration-200
                      hover:shadow-xl
                    "
                  >
                    <Plus className="h-5 w-5" />
                    New Task
                  </Button>
                </motion.div>
  
                {/* Statistics */}
                <section
                  className="
                    grid
                    grid-cols-1
                    gap-7
                    sm:grid-cols-2
                    xl:grid-cols-4
                  "
                  aria-label="Statistics"
                >
                  {STAT_CONFIG.map((stat, i) => (
                    <StatCard
                      key={stat.key}
                      icon={stat.icon}
                      label={stat.label}
                      value={statistics[stat.key]}
                      subtitle={stat.subtitle}
                      accent={stat.accent}
                      iconColor={stat.iconColor}
                      delay={i * 0.08}
                    />
                  ))}
                </section>
  
                {/* Error */}
                {error && (
                  <div
                    className="
                      flex
                      items-center
                      gap-5
                      rounded-2xl
                      border
                      border-red-200
                      bg-red-50
                      px-6
                      py-5
                      shadow-sm
                      dark:border-red-900/50
                      dark:bg-red-950/30
                    "
                  >
                    <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" />
  
                    <div className="flex-1">
                      <p className="text-sm font-bold text-red-800 dark:text-red-300">
                        Failed to load tasks
                      </p>
  
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {error}
                      </p>
                    </div>
  
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => refreshTasks()}
                    >
                      Retry
                    </Button>
                  </div>
                )}
  
                {/* Toolbar */}
                <div className="pt-2">
                  <TaskToolbar
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    searchValue={searchInput}
                    onSearchChange={setSearchInput}
                  />
                </div>
  
                {/* Task List */}
                <div className="pt-2 pb-8">
                  <TaskList
                    tasks={tasks}
                    loading={loading}
                    pagination={pagination}
                    onPageChange={handlePageChange}
                    onEdit={openEditTask}
                    onDelete={setDeleteTarget}
                    onToggleComplete={handleToggleComplete}
                  />
                </div>
              </main>
  
              {/* Right Sidebar */}
              <div className="hidden xl:block w-[340px] shrink-0">
                <RightSidebar
                  statistics={statistics}
                  tasks={tasks}
                  onNewTask={openNewTask}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
  
      {/* Task Form Modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingTask(null);
        }}
        title={editingTask ? "Edit Task" : "Create New Task"}
        size="lg"
      >
        <TaskForm
          editingTask={editingTask}
          onSubmit={handleCreateOrUpdate}
          onCancel={() => {
            setFormOpen(false);
            setEditingTask(null);
          }}
        />
      </Modal>
  
      {/* Delete Modal */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Task"
        size="sm"
      >
        <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Are you sure you want to delete{" "}
          <span className="font-bold text-slate-900 dark:text-white">
            "{deleteTarget?.title}"
          </span>
          ? This action cannot be undone.
        </p>
  
        <div className="flex justify-end gap-3">
          <Button
            variant="secondary"
            onClick={() => setDeleteTarget(null)}
          >
            Cancel
          </Button>
  
          <Button
            variant="danger"
            loading={deleting}
            onClick={handleDeleteConfirm}
          >
            Delete Task
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default Home;
