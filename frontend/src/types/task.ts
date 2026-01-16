export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  date: string;
  priority: Priority;
  status: Status;
  completed: boolean;
  createdAt: string;
}

export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  todayTasks: number;
  completionRate: number;
}