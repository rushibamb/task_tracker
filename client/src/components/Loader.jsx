const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <div className="absolute inset-0 scale-150 rounded-full bg-indigo-500/20 blur-xl" />
        <div className="relative h-12 w-12 animate-spin rounded-full border-[3px] border-indigo-200 border-t-indigo-600 dark:border-indigo-800 dark:border-t-indigo-400" />
      </div>
      <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">
        Loading tasks...
      </p>
    </div>
  );
};

export default Loader;
