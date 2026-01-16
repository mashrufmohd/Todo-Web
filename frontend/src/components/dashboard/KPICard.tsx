import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  progress?: number;
  variant?: 'primary' | 'secondary' | 'accent' | 'success';
  delay?: number;
}

const variants = {
  primary: 'gradient-primary',
  secondary: 'bg-secondary',
  accent: 'gradient-accent',
  success: 'gradient-success',
};

export function KPICard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  progress,
  variant = 'primary',
  delay = 0 
}: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl bg-card p-6 shadow-lg border border-border/50"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{value}</p>
          {subtitle && (
            <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div className={cn(
          "flex h-12 w-12 items-center justify-center rounded-xl text-white",
          variants[variant]
        )}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      
      {progress !== undefined && (
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ delay: delay + 0.2, duration: 0.6, ease: "easeOut" }}
              className={cn("h-full rounded-full", variants[variant])}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}