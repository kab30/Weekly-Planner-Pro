
import React, { useState, useEffect } from 'react';
import { Task, DayOfWeek } from '../types';
import { DAYS, ASSIGNEES } from '../constants';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<Task>) => void;
  initialTask?: Task | null;
  defaultDay?: DayOfWeek;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, initialTask, defaultDay }) => {
  const [title, setTitle] = useState('');
  const [day, setDay] = useState<DayOfWeek>('Monday');
  const [assigneeId, setAssigneeId] = useState(ASSIGNEES[0].id);
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [date, setDate] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDay(initialTask.day);
      setAssigneeId(initialTask.assignee.id);
      setPriority(initialTask.priority);
      setDate(initialTask.date);
      setCompleted(initialTask.completed);
    } else if (defaultDay) {
      setDay(defaultDay);
      setTitle('');
      setAssigneeId(ASSIGNEES[0].id);
      setPriority('medium');
      setDate(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
      setCompleted(false);
    }
  }, [initialTask, defaultDay, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const assignee = ASSIGNEES.find(a => a.id === assigneeId) || ASSIGNEES[0];
    onSave({
      id: initialTask?.id,
      title,
      day,
      assignee,
      priority,
      date,
      completed
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-xl font-bold text-slate-800">
            {initialTask ? 'Edit Task' : 'Add New Task'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1">Task Title</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              placeholder="What needs to be done?"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Day</label>
              <select 
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none bg-no-repeat bg-[right:0.75rem_center] bg-[length:1.25rem_1.25rem] bg-white"
                style={{ backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>')` }}
                value={day}
                onChange={e => setDay(e.target.value as DayOfWeek)}
              >
                {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Priority</label>
              <select 
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                value={priority}
                onChange={e => setPriority(e.target.value as any)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1">Assignee</label>
            <div className="grid grid-cols-2 gap-2">
              {ASSIGNEES.map(a => (
                <div 
                  key={a.id}
                  onClick={() => setAssigneeId(a.id)}
                  className={`flex items-center space-x-2 p-2 rounded-lg border cursor-pointer transition-all ${assigneeId === a.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:bg-slate-50'}`}
                >
                  <img src={a.avatar} alt={a.name} className="w-6 h-6 rounded-full" />
                  <span className="text-xs font-medium text-slate-700">{a.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <input 
              type="checkbox" 
              id="completed" 
              checked={completed}
              onChange={e => setCompleted(e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="completed" className="text-sm font-semibold text-slate-700 cursor-pointer select-none">Mark as completed</label>
          </div>

          <div className="pt-2">
            <button 
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 active:scale-95 transition-all shadow-lg shadow-indigo-200"
            >
              {initialTask ? 'Update Task' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
