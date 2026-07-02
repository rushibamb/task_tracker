import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, label, value, subtitle, accent, iconColor = 'text-indigo-500', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, delay, ease: 'easeOut' }}
    whileHover={{ scale: 1.02, y: -2 }}
    className={`rounded-xl border-l-4 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md dark:bg-slate-800 ${accent}`}
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
        <p className="mt-2 text-4xl font-bold tracking-tight text-slate-900 dark:text-white">{value}</p>
        {subtitle && (
          <p className="mt-1 text-xs font-medium text-slate-400 dark:text-slate-500">{subtitle}</p>
        )}
      </div>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-700/50">
        <Icon className={`h-6 w-6 ${iconColor}`} strokeWidth={2} />
      </div>
    </div>
  </motion.div>
);

export default StatCard;
