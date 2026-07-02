import { motion } from 'framer-motion';
import { Calendar, Plus, TrendingUp, Activity } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import DonutChart from '../tasks/DonutChart';

const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

const RightSidebar = ({ statistics, tasks, onNewTask }) => {
  const completionRate =
    statistics.total > 0 ? Math.round((statistics.completed / statistics.total) * 100) : 0;

  const upcoming = [...tasks]
    .filter((t) => t.status !== 'Completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 4);

  const recent = [...tasks]
    .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
    .slice(0, 4);

  return (
    <aside className="hidden w-[300px] shrink-0 space-y-6 xl:block">
      <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
        <Card className="shadow-lg">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Task Overview</h3>
          <div className="mt-4 flex items-center justify-center">
            <DonutChart statistics={statistics} />
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            <span className="text-2xl font-bold text-slate-900 dark:text-white">{completionRate}%</span>
            <span className="text-sm text-slate-500">completed</span>
          </div>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <div className="mb-4 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-indigo-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Upcoming Deadlines</h3>
          </div>
          {upcoming.length === 0 ? (
            <p className="text-sm text-slate-500">No upcoming deadlines</p>
          ) : (
            <ul className="space-y-3">
              {upcoming.map((task) => (
                <li key={task._id} className="flex items-start justify-between gap-2">
                  <p className="line-clamp-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {task.title}
                  </p>
                  <span className="shrink-0 text-xs font-semibold text-slate-400">
                    {formatDate(task.dueDate)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <div className="mb-4 flex items-center gap-2">
            <Activity className="h-4 w-4 text-violet-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Activity</h3>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm text-slate-500">No recent activity</p>
          ) : (
            <ul className="space-y-3">
              {recent.map((task) => (
                <li key={task._id} className="flex items-center gap-3">
                  <div className="h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {task.title}
                    </p>
                    <p className="text-xs text-slate-400">{task.status}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
        <Card className="bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/30">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Quick Actions</h3>
          <div className="mt-4 space-y-2">
            <Button className="w-full" onClick={onNewTask}>
              <Plus className="h-4 w-4" />
              New Task
            </Button>
          </div>
        </Card>
      </motion.div>
    </aside>
  );
};

export default RightSidebar;
