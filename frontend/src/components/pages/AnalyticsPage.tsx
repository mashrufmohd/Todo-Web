import { motion } from 'framer-motion';
import { Task } from '@/types/task';
import { cn } from '@/lib/utils';

interface AnalyticsPageProps {
  tasks: Task[];
}

export function AnalyticsPage({ tasks }: AnalyticsPageProps) {
  // Calculate stats
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const successRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Get last 28 days for heatmap (starting from today going back)
  const last28Days = Array.from({ length: 28 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (27 - i));
    return date.toISOString().split('T')[0];
  });

  const getActivityLevel = (date: string) => {
    // Count all tasks for that date (shows user activity), not just completed
    const count = tasks.filter(t => t.date === date).length;
    if (count === 0) return 0;
    if (count === 1) return 1;
    if (count <= 3) return 2;
    return 3;
  };

  const activityColors = [
    'bg-muted',
    'bg-primary/30',
    'bg-primary/60',
    'bg-primary',
  ];

  // Weekly trend data
  const last4Weeks = Array.from({ length: 4 }, (_, weekIndex) => {
    let weekCount = 0;
    for (let day = 0; day < 7; day++) {
      const date = new Date();
      date.setDate(date.getDate() - (27 - (weekIndex * 7) - day));
      const dateStr = date.toISOString().split('T')[0];
      weekCount += tasks.filter(t => t.date === dateStr).length;
    }
    return weekCount;
  });

  const maxWeekly = Math.max(...last4Weeks, 1);

  // Priority breakdown
  const highPriority = tasks.filter(t => t.priority === 'high').length;
  const mediumPriority = tasks.filter(t => t.priority === 'medium').length;
  const lowPriority = tasks.filter(t => t.priority === 'low').length;

  // Average tasks per day
  const avgPerDay = total > 0 ? (total / 28).toFixed(1) : '0';

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Tasks', value: total, color: 'text-foreground' },
          { label: 'Completed', value: completed, color: 'text-success' },
          { label: 'Success Rate', value: `${successRate}%`, color: 'text-primary' },
          { label: 'Avg/Day', value: avgPerDay, color: 'text-accent' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-2xl bg-card border border-border p-6 shadow-sm text-center"
          >
            <p className={cn("text-3xl font-bold", stat.color)}>{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-card border border-border p-6 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Activity Heatmap</h3>
          <p className="text-sm text-muted-foreground mb-4">Last 28 days of activity</p>
          
          <div className="grid grid-cols-7 gap-2">
            {last28Days.map((date, index) => {
              const level = getActivityLevel(date);
              return (
                <motion.div
                  key={date}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.02 }}
                  className={cn(
                    "aspect-square rounded-md",
                    activityColors[level]
                  )}
                  title={`${date}: ${tasks.filter(t => t.date === date).length} tasks`}
                />
              );
            })}
          </div>
          
          <div className="flex items-center justify-end gap-2 mt-4">
            <span className="text-xs text-muted-foreground">Less</span>
            {activityColors.map((color, i) => (
              <div key={i} className={cn("w-3 h-3 rounded-sm", color)} />
            ))}
            <span className="text-xs text-muted-foreground">More</span>
          </div>
        </motion.div>

        {/* Weekly Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl bg-card border border-border p-6 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Productivity Trend</h3>
          <p className="text-sm text-muted-foreground mb-4">Last 4 weeks comparison</p>
          
          <div className="flex items-end justify-between gap-4 h-40">
            {last4Weeks.map((count, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(count / maxWeekly) * 100}%` }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                  className="w-full gradient-primary rounded-t-lg min-h-[4px]"
                />
                <span className="text-xs text-muted-foreground">W{index + 1}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Priority Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl bg-card border border-border p-6 shadow-sm lg:col-span-2"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Priority Distribution</h3>
          
          <div className="space-y-4">
            {[
              { label: 'High Priority', count: highPriority, color: 'bg-danger' },
              { label: 'Medium Priority', count: mediumPriority, color: 'bg-warning' },
              { label: 'Low Priority', count: lowPriority, color: 'bg-success' },
            ].map((priority, index) => (
              <div key={priority.label} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">{priority.label}</span>
                  <span className="text-muted-foreground">{priority.count} tasks</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: total > 0 ? `${(priority.count / total) * 100}%` : '0%' }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                    className={cn("h-full rounded-full", priority.color)}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}