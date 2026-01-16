import { motion } from 'framer-motion';
import { TaskStats } from '@/types/task';

interface CompletionChartProps {
  stats: TaskStats;
}

export function CompletionChart({ stats }: CompletionChartProps) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (stats.completionRate / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-2xl bg-card border border-border p-6 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-foreground mb-6">Completion Rate</h3>
      
      <div className="flex items-center justify-center">
        <div className="relative">
          <svg width="140" height="140" className="transform -rotate-90">
            <circle
              cx="70"
              cy="70"
              r="45"
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              className="text-muted"
            />
            <motion.circle
              cx="70"
              cy="70"
              r="45"
              stroke="url(#gradient)"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(262 83% 58%)" />
                <stop offset="100%" stopColor="hsl(330 81% 60%)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.3 }}
              className="text-3xl font-bold text-foreground"
            >
              {stats.completionRate}%
            </motion.span>
            <span className="text-xs text-muted-foreground">Complete</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-border">
        <div className="text-center">
          <p className="text-2xl font-bold text-success">{stats.completed}</p>
          <p className="text-xs text-muted-foreground">Completed</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-warning">{stats.pending}</p>
          <p className="text-xs text-muted-foreground">Pending</p>
        </div>
      </div>
    </motion.div>
  );
}