import { motion } from 'framer-motion';
import { Task } from '@/types/task';

interface ActivityChartProps {
  tasks: Task[];
}

export function ActivityChart({ tasks }: ActivityChartProps) {
  // Generate last 7 days data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const chartData = last7Days.map(date => {
    const dayTasks = tasks.filter(t => t.date === date);
    const completed = dayTasks.filter(t => t.completed).length;
    const total = dayTasks.length;
    return {
      date,
      day: dayNames[new Date(date).getDay()],
      completed,
      total,
    };
  });

  const maxValue = Math.max(...chartData.map(d => d.total), 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="rounded-2xl bg-card border border-border p-6 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-foreground mb-6">Weekly Activity</h3>
      
      <div className="flex items-end justify-between gap-2 h-40">
        {chartData.map((data, index) => (
          <div key={data.date} className="flex-1 flex flex-col items-center gap-2">
            <div className="relative w-full flex justify-center">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(data.total / maxValue) * 100}%` }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                className="w-8 rounded-t-lg bg-muted relative overflow-hidden"
                style={{ minHeight: data.total > 0 ? '8px' : '0' }}
              >
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: data.total > 0 ? `${(data.completed / data.total) * 100}%` : '0%' }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="absolute bottom-0 left-0 right-0 gradient-primary rounded-t-lg"
                />
              </motion.div>
            </div>
            <span className="text-xs text-muted-foreground font-medium">{data.day}</span>
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm gradient-primary" />
          <span className="text-xs text-muted-foreground">Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-muted" />
          <span className="text-xs text-muted-foreground">Total</span>
        </div>
      </div>
    </motion.div>
  );
}