
import React from 'react';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onToggleComplete: (id: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete, onEdit, onToggleComplete }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-amber-500';
      case 'low': return 'bg-emerald-500';
      default: return 'bg-gray-400';
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('taskId', task.id);
    e.dataTransfer.effectAllowed = 'move';
    // Add a slight delay to the class change so the drag image looks like the original card
    setTimeout(() => {
      (e.target as HTMLElement).classList.add('opacity-40');
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).classList.remove('opacity-40');
  };

  return (
    <div 
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`group bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-100 mb-3 cursor-grab active:cursor-grabbing relative ${task.completed ? 'opacity-60 bg-slate-50' : ''}`}
      onClick={() => onEdit(task)}
    >
      <div className="flex items-start gap-3 mb-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete(task.id);
          }}
          className={`flex-shrink-0 mt-1 w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${task.completed ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 hover:border-indigo-400'}`}
        >
          {task.completed && (
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
        <div className="flex-1 pr-6">
          <h4 className={`text-slate-800 font-semibold text-sm leading-tight transition-all ${task.completed ? 'line-through text-slate-400' : ''}`}>
            {task.title}
          </h4>
        </div>
        <div className={`w-2 h-2 rounded-full mt-1.5 ${getPriorityColor(task.priority)}`} title={`${task.priority} priority`} />
      </div>
      
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center text-slate-400 text-[10px] font-medium uppercase tracking-wider">
          <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {task.date}
        </div>
        
        <div className="flex items-center space-x-2">
          <img 
            src={task.assignee.avatar} 
            alt={task.assignee.name} 
            className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
          />
        </div>
      </div>

      <button 
        onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-opacity p-1"
        aria-label="Delete task"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default TaskCard;
