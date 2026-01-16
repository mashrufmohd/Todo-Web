import { motion } from 'framer-motion';
import { CalendarDays, CheckCircle2, ListTodo, Flame } from 'lucide-react';
import { Task } from '@/types/task';
import { KPICard } from '@/components/dashboard/KPICard';
import { ActivityChart } from '@/components/dashboard/ActivityChart';
import { CompletionChart } from '@/components/dashboard/CompletionChart';

interface DashboardPageProps {
  tasks: Task[];
}

export function DashboardPage({ tasks }: DashboardPageProps) {
  const today = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(t => t.date === today);
  const completed = tasks.filter(t => t.completed);
  const completionRate = tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0;

  // Calculate streak (simplified - consecutive days with completed tasks)
  const calculateStreak = () => {
    let streak = 0;
    const date = new Date();
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(date);
      checkDate.setDate(date.getDate() - i);
      const dateStr = checkDate.toISOString().split('T')[0];
      const dayCompleted = tasks.some(t => t.date === dateStr && t.completed);
      if (dayCompleted) streak++;
      else if (i > 0) break;
    }
    return streak;
  };

  const stats = {
    total: tasks.length,
    completed: completed.length,
    pending: tasks.length - completed.length,
    todayTasks: todayTasks.length,
    completionRate,
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl gradient-primary p-6 text-white shadow-lg shadow-primary/20"
      >
        <h2 className="text-2xl font-bold">Welcome back! 👋</h2>
        <p className="mt-1 text-white/80">
          You have {todayTasks.length} task{todayTasks.length !== 1 ? 's' : ''} scheduled for today. Let's make it productive!
        </p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Today's Tasks"
          value={todayTasks.length}
          subtitle="Tasks due today"
          icon={CalendarDays}
          variant="primary"
          delay={0.1}
        />
        <KPICard
          title="Total Tasks"
          value={tasks.length}
          subtitle="All time"
          icon={ListTodo}
          variant="secondary"
          delay={0.2}
        />
        <KPICard
          title="Completed"
          value={completed.length}
          progress={completionRate}
          icon={CheckCircle2}
          variant="success"
          delay={0.3}
        />
        <KPICard
          title="Current Streak"
          value={`${calculateStreak()} days`}
          subtitle="Keep it going!"
          icon={Flame}
          variant="accent"
          delay={0.4}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityChart tasks={tasks} />
        <CompletionChart stats={stats} />
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl bg-card border border-border p-6 shadow-sm"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
        
        {tasks.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No tasks yet. Create your first task to get started!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.slice(-5).reverse().map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
              >
                <div className={`w-2 h-2 rounded-full ${
                  task.priority === 'high' ? 'bg-danger' :
                  task.priority === 'medium' ? 'bg-warning' : 'bg-success'
                }`} />
                <span className={`flex-1 text-sm ${task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                  {task.title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(task.createdAt).toLocaleDateString()}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}