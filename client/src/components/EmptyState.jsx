import { motion } from 'framer-motion';
import { ClipboardList } from 'lucide-react';

const EmptyState = ({
  message = 'No tasks found',
  description = 'Create your first task to get started!',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center rounded-xl bg-white px-8 py-20 text-center shadow-sm dark:bg-slate-800"
  >
    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/40">
      <ClipboardList className="h-10 w-10 text-indigo-500" strokeWidth={1.5} />
    </div>
    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{message}</h3>
    <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
      {description}
    </p>
  </motion.div>
);

export default EmptyState;
