const DonutChart = ({ statistics, size = 140 }) => {
  const { pending = 0, inProgress = 0, completed = 0, total = 0 } = statistics;

  if (total === 0) {
    return (
      <svg width={size} height={size} viewBox="0 0 140 140" aria-label="No tasks">
        <circle cx="70" cy="70" r="54" fill="none" stroke="#e2e8f0" strokeWidth="16" />
        <text x="70" y="75" textAnchor="middle" className="fill-slate-400 text-sm font-semibold">
          0
        </text>
      </svg>
    );
  }

  const segments = [
    { value: completed, color: '#10B981' },
    { value: inProgress, color: '#3B82F6' },
    { value: pending, color: '#F59E0B' },
  ];

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" aria-label="Task distribution chart">
      {segments.map((seg, i) => {
        const pct = seg.value / total;
        const dash = pct * circumference;
        const el = (
          <circle
            key={i}
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth="16"
            strokeDasharray={`${dash} ${circumference - dash}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 70 70)"
            className="transition-all duration-500"
          />
        );
        offset += dash;
        return el;
      })}
      <text x="70" y="68" textAnchor="middle" className="fill-slate-900 text-2xl font-bold dark:fill-white">
        {total}
      </text>
      <text x="70" y="86" textAnchor="middle" className="fill-slate-400 text-xs font-medium">
        tasks
      </text>
    </svg>
  );
};

export default DonutChart;
