import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home as HomeIcon } from 'lucide-react';
import Button from '../components/ui/Button';

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <p className="bg-gradient-to-br from-indigo-600 to-violet-600 bg-clip-text text-8xl font-black tracking-tighter text-transparent">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-500 dark:text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>
      <Link to="/" className="mt-8 inline-block">
        <Button size="lg">
          <HomeIcon className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </Link>
    </motion.div>
  </div>
);

export default NotFound;
