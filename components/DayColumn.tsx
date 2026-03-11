
import React, { useState } from 'react';
import { Task, DayOfWeek } from '../types';
import TaskCard from './TaskCard';
import { DAY_ICONS, DAY_COLORS } from '../constants';

interface DayColumnProps {
  day: DayOfWeek;
  tasks: Task[];
  onAddTask: (day: DayOfWeek) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (task: Task) => void;
  onToggleComplete: (id: string) => void;
  onMoveTask: (taskId: string, targetDay: DayOfWeek) => void;
}

const DayColumn: React.FC<DayColumnProps> = ({ 
  day, 
  tasks, 
  onAddTask, 
  onDeleteTask, 
  onEditTask, 
  onToggleComplete,
  onMoveTask
}) => {
  const [isOver, setIsOver] = useState(false);
  const completedCount = tasks.filter(t => t.completed).length;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(false);
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onMoveTask(taskId, day);
    }
  };

  return (
    <div 
      className={`flex flex-col h-full min-w-[280px] w-1/5 border-r border-slate-200 last:border-r-0 transition-colors duration-200 ${isOver ? 'bg-indigo-50/50' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className={`${DAY_COLORS[day]} p-4 flex items-center justify-between text-white shadow-sm transition-transform duration-200 ${isOver ? 'scale-[1.02] rounded-b-lg' : ''}`}>
        <div className="flex items-center space-x-2">
          <span className="text-xl">{DAY_ICONS[day]}</span>
          <h2 className="font-bold tracking-wide">{day}</h2>
        </div>
        <div className="flex items-center space-x-1 bg-white/20 px-2 py-0.5 rounded-full">
          <span className="text-xs font-bold">{completedCount}</span>
          <span className="text-[10px] opacity-60">/</span>
          <span className="text-xs font-bold">{tasks.length}</span>
        </div>
      </div>
      
      <div className={`flex-1 overflow-y-auto p-3 custom-scrollbar transition-all duration-200 ${isOver ? 'ring-2 ring-inset ring-indigo-200' : 'bg-slate-50/50'}`}>
        {tasks.map(task => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onDelete={onDeleteTask} 
            onEdit={onEditTask} 
            onToggleComplete={onToggleComplete}
          />
        ))}
        
        <button 
          onClick={() => onAddTask(day)}
          className="w-full py-3 flex items-center justify-center text-slate-400 hover:text-indigo-600 border-2 border-dashed border-slate-200 hover:border-indigo-300 rounded-xl transition-all hover:bg-white"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default DayColumn;
