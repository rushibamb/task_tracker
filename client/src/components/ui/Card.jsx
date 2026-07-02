import { forwardRef } from 'react';

const Card = forwardRef(({ children, className = '', hover = false, padding = true, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={[
        'rounded-xl bg-white shadow-sm dark:bg-slate-800',
        padding ? 'p-6' : '',
        hover ? 'transition-all duration-200 hover:shadow-md hover:scale-[1.01]' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export default Card;
