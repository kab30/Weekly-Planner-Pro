
import React, { useState, useCallback, useMemo } from 'react';
import { Task, DayOfWeek } from './types';
import { DAYS, INITIAL_TASKS, ASSIGNEES } from './constants';
import DayColumn from './components/DayColumn';
import TaskModal from './components/TaskModal';
import { suggestTasks } from './services/geminiService';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | undefined>();
  const [isAISuggesting, setIsAISuggesting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = useMemo(() => {
    if (!searchQuery) return tasks;
    return tasks.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [tasks, searchQuery]);

  const tasksByDay = useMemo(() => {
    return DAYS.reduce((acc, day) => {
      acc[day] = filteredTasks.filter(task => task.day === day);
      return acc;
    }, {} as Record<DayOfWeek, Task[]>);
  }, [filteredTasks]);

  const completedCount = useMemo(() => {
    return tasks.filter(t => t.completed).length;
  }, [tasks]);

  const handleAddTask = (day: DayOfWeek) => {
    setEditingTask(null);
    setSelectedDay(day);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleToggleComplete = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleMoveTask = useCallback((taskId: string, targetDay: DayOfWeek) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, day: targetDay } : task
    ));
  }, []);

  const handleSaveTask = (taskData: Partial<Task>) => {
    if (taskData.id) {
      // Edit
      setTasks(prev => prev.map(t => t.id === taskData.id ? { ...t, ...taskData } as Task : t));
    } else {
      // Add
      const newTask: Task = {
        ...taskData,
        id: Math.random().toString(36).substr(2, 9),
        completed: taskData.completed ?? false,
      } as Task;
      setTasks(prev => [...prev, newTask]);
    }
  };

  const handleAISuggestions = async () => {
    const focus = prompt("What's the main focus for this week? (e.g., Marketing, Development, Sales)");
    if (!focus) return;

    setIsAISuggesting(true);
    const suggestions = await suggestTasks(tasks, focus);
    
    if (suggestions.length > 0) {
      const newTasks: Task[] = suggestions.map(s => ({
        id: Math.random().toString(36).substr(2, 9),
        title: s.title!,
        day: s.day as DayOfWeek,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        priority: s.priority as any,
        assignee: ASSIGNEES[Math.floor(Math.random() * ASSIGNEES.length)],
        completed: false,
      }));
      setTasks(prev => [...prev, ...newTasks]);
    }
    setIsAISuggesting(false);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden">
      {/* Navbar */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 z-10 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Weekly Planner Pro</h1>
        </div>

        <div className="flex items-center space-x-6">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input 
              type="text" 
              placeholder="Filter tasks..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-100 border-none rounded-full py-2 pl-9 pr-4 text-sm w-64 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all outline-none"
            />
          </div>

          <button 
            disabled={isAISuggesting}
            onClick={handleAISuggestions}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full font-bold text-sm transition-all shadow-md active:scale-95 ${isAISuggesting ? 'bg-indigo-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-100'}`}
          >
            {isAISuggesting ? (
              <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
            <span>AI Suggest</span>
          </button>
        </div>
      </header>

      {/* Main Board Container */}
      <main className="flex-1 flex overflow-x-auto overflow-y-hidden custom-scrollbar bg-slate-100">
        <div className="flex h-full min-w-full">
          {DAYS.map(day => (
            <DayColumn 
              key={day} 
              day={day} 
              tasks={tasksByDay[day]} 
              onAddTask={handleAddTask}
              onDeleteTask={handleDeleteTask}
              onEditTask={handleEditTask}
              onToggleComplete={handleToggleComplete}
              onMoveTask={handleMoveTask}
            />
          ))}
        </div>
      </main>

      {/* Stats/Footer */}
      <footer className="h-10 bg-white border-t border-slate-200 px-6 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest flex-shrink-0">
        <div className="flex space-x-6">
          <span>Total Tasks: {tasks.length}</span>
          <span className="flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></span>
            Completed: {completedCount}
          </span>
          <span className="flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-2"></span>
            Progress: {tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0}%
          </span>
        </div>
        <div>
          Current Period: Jul 22 - Jul 26, 2024
        </div>
      </footer>

      {/* Modal */}
      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveTask}
        initialTask={editingTask}
        defaultDay={selectedDay}
      />
    </div>
  );
};

export default App;
