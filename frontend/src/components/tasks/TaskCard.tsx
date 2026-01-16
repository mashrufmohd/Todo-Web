import { motion } from 'framer-motion';
import { Trash2, Calendar, Flag } from 'lucide-react';
import { Task, Priority } from '@/types/task';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityStyles: Record<Priority, { bg: string; text: string; dot: string }> = {
  high: { bg: 'bg-danger/10', text: 'text-danger', dot: 'bg-danger' },
  medium: { bg: 'bg-warning/10', text: 'text-warning', dot: 'bg-warning' },
  low: { bg: 'bg-success/10', text: 'text-success', dot: 'bg-success' },
};

export function TaskCard({ task, onToggleComplete, onDelete }: TaskCardProps) {
  const priorityStyle = priorityStyles[task.priority];
  const [isOpen, setIsOpen] = useState(false);
  
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleDelete = () => {
    onDelete(task.id);
    setIsOpen(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -2 }}
      className={cn(
        "group relative rounded-xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"
      )}
    >
      {/* Priority indicator */}
      <div className={cn("absolute left-0 top-0 h-full w-1 rounded-l-xl", priorityStyle.dot)} />
      
      <div className="flex items-start gap-3 pl-2">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggleComplete(task.id)}
          className="mt-0.5 rounded-full border-2"
        />
        
        <div className="flex-1 min-w-0">
          <p className={cn(
            "font-medium text-foreground truncate"
          )}>
            {task.title}
          </p>
          
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {formatDate(task.date)}
            </span>
            <span className={cn(
              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
              priorityStyle.bg, priorityStyle.text
            )}>
              <Flag className="h-3 w-3" />
              {task.priority}
            </span>
          </div>
        </div>
        
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-danger hover:bg-danger/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete task?</AlertDialogTitle>
              <AlertDialogDescription>
                Delete "{task.title}"? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex gap-3 justify-end">
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                onClick={handleDelete}
                className="bg-danger hover:bg-danger/90"
              >
                Delete
              </AlertDialogAction>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </motion.div>
  );
}