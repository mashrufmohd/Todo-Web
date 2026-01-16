import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';
import { DashboardPage } from '@/components/pages/DashboardPage';
import { TasksPage } from '@/components/pages/TasksPage';
import { CalendarPage } from '@/components/pages/CalendarPage';
import { AnalyticsPage } from '@/components/pages/AnalyticsPage';
import { SettingsPage } from '@/components/pages/SettingsPage';
import { useTasks } from '@/hooks/useTasks';

const pageTitles: Record<string, string> = {
  dashboard: 'Dashboard',
  tasks: 'Tasks',
  calendar: 'Calendar',
  analytics: 'Analytics',
  settings: 'Settings',
};

const Index = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const { 
    tasks, 
    addTask, 
    updateTask, 
    deleteTask, 
    moveTask, 
    clearAllTasks 
  } = useTasks();

  const handleToggleComplete = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      updateTask(id, { 
        completed: !task.completed,
        status: !task.completed ? 'done' : 'todo'
      });
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage tasks={tasks} />;
      case 'tasks':
        return (
          <TasksPage
            tasks={tasks}
            onAdd={addTask}
            onToggleComplete={handleToggleComplete}
            onDelete={deleteTask}
            onMove={moveTask}
          />
        );
      case 'calendar':
        return <CalendarPage tasks={tasks} />;
      case 'analytics':
        return <AnalyticsPage tasks={tasks} />;
      case 'settings':
        return <SettingsPage tasks={tasks} onClearData={clearAllTasks} />;
      default:
        return <DashboardPage tasks={tasks} />;
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-background">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <div className="flex-1 ml-64">
        <Navbar title={pageTitles[currentPage]} />
        
        <main className="p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default Index;