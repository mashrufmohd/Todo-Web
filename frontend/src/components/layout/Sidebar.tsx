import { motion } from 'framer-motion';
import { LayoutDashboard, CheckSquare, Calendar, BarChart3, Settings, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 gradient-primary flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-sidebar-border/30">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sidebar-foreground/20 backdrop-blur-sm">
          <Check className="h-6 w-6 text-sidebar-foreground" strokeWidth={3} />
        </div>
        <span className="text-xl font-bold text-sidebar-foreground">TaskFlow</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          const Icon = item.icon;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                isActive 
                  ? "bg-sidebar-foreground/20 text-sidebar-foreground shadow-lg backdrop-blur-sm" 
                  : "text-sidebar-foreground/70 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 bg-sidebar-foreground/20 rounded-xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon className="h-5 w-5 relative z-10" />
              <span className="relative z-10">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      {/* User Card */}
      <div className="p-4 border-t border-sidebar-border/30">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-sidebar-foreground/10 backdrop-blur-sm">
          <div className="h-10 w-10 rounded-full bg-sidebar-foreground/30 flex items-center justify-center text-sidebar-foreground font-semibold">
            U
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">User</p>
            <p className="text-xs text-sidebar-foreground/60">Active</p>
          </div>
          <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
        </div>
      </div>
    </aside>
  );
}