import { useState, useEffect, useCallback } from 'react';
import { Task, Priority, Status, TaskStats } from '@/types/task';
import { apiClient } from '@/lib/api';

const STORAGE_KEY = 'taskflow-tasks';

const generateId = () => Math.random().toString(36).substring(2, 15);

const getToday = () => new Date().toISOString().split('T')[0];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load tasks from API on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await apiClient.getTasks();
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      // Fallback to localStorage
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          setTasks(JSON.parse(stored));
        } catch {
          setTasks([]);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Save tasks to localStorage as backup
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback(async (title: string, date: string, priority: Priority = 'medium') => {
    try {
      const newTask = await apiClient.createTask({
        title,
        date,
        priority,
        status: 'todo',
        completed: false,
      });
      setTasks(prev => [...prev, newTask]);
      return newTask;
    } catch (err) {
      console.error('Error adding task:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      // Fallback: create task locally
      const newTask: Task = {
        id: generateId(),
        title,
        date,
        priority,
        status: 'todo',
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks(prev => [...prev, newTask]);
      return newTask;
    }
  }, []);

  const updateTask = useCallback(async (id: string, updates: Partial<Task>) => {
    try {
      const updatedTask = await apiClient.updateTask(id, updates);
      setTasks(prev => prev.map(t => (t.id === id || (t as any)._id === id ? updatedTask : t)));
      return updatedTask;
    } catch (err) {
      console.error('Error updating task:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      // Fallback: update locally
      setTasks(prev => prev.map(task => 
        task.id === id ? { ...task, ...updates } : task
      ));
      return tasks.find(t => t.id === id);
    }
  }, [tasks]);

  const deleteTask = useCallback(async (id: string) => {
    try {
      await apiClient.deleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id && (task as any)._id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      // Fallback: delete locally
      setTasks(prev => prev.filter(task => task.id !== id));
    }
  }, []);

  const moveTask = useCallback(async (id: string, status: Status) => {
    try {
      const updatedTask = await apiClient.updateTask(id, {
        status,
        completed: status === 'done',
      });
      setTasks(prev => prev.map(task => 
        (task.id === id || (task as any)._id === id) ? updatedTask : task
      ));
      return updatedTask;
    } catch (err) {
      console.error('Error moving task:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      // Fallback: update locally
      setTasks(prev => prev.map(task => 
        task.id === id 
          ? { ...task, status, completed: status === 'done' }
          : task
      ));
    }
  }, []);

  const getTasksByStatus = useCallback((status: Status) => {
    return tasks.filter(task => task.status === status);
  }, [tasks]);

  const getTasksByDate = useCallback((date: string) => {
    return tasks.filter(task => task.date === date);
  }, [tasks]);

  const getStats = useCallback((): TaskStats => {
    const today = getToday();
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const todayTasks = tasks.filter(t => t.date === today).length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, todayTasks, completionRate };
  }, [tasks]);

  const clearAllTasks = useCallback(async () => {
    setTasks([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByStatus,
    getTasksByDate,
    getStats,
    clearAllTasks,
    isLoading,
    error,
    refetch: fetchTasks,
  };
}