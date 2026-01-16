import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Priority } from '@/types/task';

interface AddTaskFormProps {
  onAdd: (title: string, date: string, priority: Priority) => void;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAdd(title.trim(), date, priority);
    setTitle('');
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-card border border-border shadow-sm"
    >
      <Input
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 min-w-[200px] bg-muted/50 border-0"
      />
      
      <Input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-40 bg-muted/50 border-0"
      />
      
      <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
        <SelectTrigger className="w-32 bg-muted/50 border-0">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="low">🟢 Low</SelectItem>
          <SelectItem value="medium">🟡 Medium</SelectItem>
          <SelectItem value="high">🔴 High</SelectItem>
        </SelectContent>
      </Select>
      
      <Button type="submit" className="gradient-primary text-white border-0 shadow-lg hover:shadow-xl transition-shadow">
        <Plus className="h-4 w-4 mr-1" />
        Add Task
      </Button>
    </motion.form>
  );
}