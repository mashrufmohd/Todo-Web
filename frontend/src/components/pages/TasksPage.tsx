import { Task, Priority, Status } from '@/types/task';
import { AddTaskForm } from '@/components/tasks/AddTaskForm';
import { KanbanColumn } from '@/components/tasks/KanbanColumn';

interface TasksPageProps {
  tasks: Task[];
  onAdd: (title: string, date: string, priority: Priority) => void;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, status: Status) => void;
}

export function TasksPage({ tasks, onAdd, onToggleComplete, onDelete, onMove }: TasksPageProps) {
  const todoTasks = tasks.filter(t => t.status === 'todo');
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress');
  const doneTasks = tasks.filter(t => t.status === 'done');

  return (
    <div className="space-y-6">
      <AddTaskForm onAdd={onAdd} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <KanbanColumn
          title="To Do"
          status="todo"
          tasks={todoTasks}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onDrop={onMove}
        />
        <KanbanColumn
          title="In Progress"
          status="in-progress"
          tasks={inProgressTasks}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onDrop={onMove}
        />
        <KanbanColumn
          title="Done"
          status="done"
          tasks={doneTasks}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onDrop={onMove}
        />
      </div>
    </div>
  );
}