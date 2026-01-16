import { motion, AnimatePresence } from 'framer-motion';
import { Task, Status } from '@/types/task';
import { TaskCard } from './TaskCard';
import { cn } from '@/lib/utils';

interface KanbanColumnProps {
  title: string;
  status: Status;
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onDrop: (taskId: string, status: Status) => void;
}

const columnStyles: Record<Status, { header: string; dot: string }> = {
  'todo': { header: 'To Do', dot: 'bg-muted-foreground' },
  'in-progress': { header: 'In Progress', dot: 'bg-warning' },
  'done': { header: 'Done', dot: 'bg-success' },
};

export function KanbanColumn({ 
  title, 
  status, 
  tasks, 
  onToggleComplete, 
  onDelete,
  onDrop 
}: KanbanColumnProps) {
  const style = columnStyles[status];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-muted/50');
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('bg-muted/50');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-muted/50');
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onDrop(taskId, status);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "flex flex-col rounded-2xl bg-muted/30 p-4 min-h-[400px] transition-colors"
      )}
    >
      <div className="flex items-center gap-2 mb-4">
        <div className={cn("h-3 w-3 rounded-full", style.dot)} />
        <h3 className="font-semibold text-foreground">{title}</h3>
        <span className="ml-auto text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>
      
      <div className="flex-1 space-y-3 overflow-y-auto">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              draggable
              onDragStart={(e) => {
                (e as unknown as React.DragEvent).dataTransfer.setData('taskId', task.id);
              }}
              className="cursor-grab active:cursor-grabbing"
            >
              <TaskCard
                task={task}
                onToggleComplete={onToggleComplete}
                onDelete={onDelete}
              />
            </motion.div>
          ))}
        </AnimatePresence>
        
        {tasks.length === 0 && (
          <div className="flex items-center justify-center h-32 border-2 border-dashed border-border rounded-xl">
            <p className="text-sm text-muted-foreground">Drop tasks here</p>
          </div>
        )}
      </div>
    </div>
  );
}