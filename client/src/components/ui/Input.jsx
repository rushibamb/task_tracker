import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, className = '', id, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={[
          'h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-900',
          'transition-all duration-200 placeholder:text-slate-400',
          'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
          'dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500',
          error ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
