const SkeletonLoader = () => (
  <div className="space-y-4">
    {Array.from({ length: 4 }).map((_, i) => (
      <div
        key={i}
        className="animate-pulse rounded-xl bg-white p-6 shadow-sm dark:bg-slate-800"
      >
        <div className="flex gap-4">
          <div className="h-5 w-5 rounded-md bg-slate-200 dark:bg-slate-700" />
          <div className="flex-1 space-y-3">
            <div className="h-5 w-1/3 rounded-lg bg-slate-200 dark:bg-slate-700" />
            <div className="h-4 w-full rounded-lg bg-slate-200 dark:bg-slate-700" />
            <div className="flex gap-2">
              <div className="h-7 w-16 rounded-lg bg-slate-200 dark:bg-slate-700" />
              <div className="h-7 w-20 rounded-lg bg-slate-200 dark:bg-slate-700" />
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default SkeletonLoader;
