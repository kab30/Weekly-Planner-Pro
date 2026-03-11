
import { DayOfWeek, Assignee, Task } from './types';

export const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const ASSIGNEES: Assignee[] = [
  { id: '1', name: 'Alex Chen', avatar: 'https://picsum.photos/seed/alex/100/100' },
  { id: '2', name: 'Sarah Miller', avatar: 'https://picsum.photos/seed/sarah/100/100' },
  { id: '3', name: 'James Wilson', avatar: 'https://picsum.photos/seed/james/100/100' },
  { id: '4', name: 'Elena Rodriguez', avatar: 'https://picsum.photos/seed/elena/100/100' },
];

export const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Design review meeting', date: 'Jul 22, 2024', day: 'Monday', assignee: ASSIGNEES[0], priority: 'high', completed: false },
  { id: 't2', title: 'Client follow-up meetings', date: 'Jul 22, 2024', day: 'Monday', assignee: ASSIGNEES[1], priority: 'medium', completed: true },
  { id: 't3', title: 'Server maintenance', date: 'Jul 22, 2024', day: 'Monday', assignee: ASSIGNEES[2], priority: 'low', completed: false },
  { id: 't4', title: 'Marketing campaign planning', date: 'Jul 23, 2024', day: 'Tuesday', assignee: ASSIGNEES[0], priority: 'medium', completed: false },
  { id: 't5', title: 'Code review', date: 'Jul 23, 2024', day: 'Tuesday', assignee: ASSIGNEES[1], priority: 'high', completed: false },
  { id: 't6', title: 'User testing', date: 'Jul 24, 2024', day: 'Wednesday', assignee: ASSIGNEES[0], priority: 'high', completed: false },
  { id: 't7', title: 'Financial report', date: 'Jul 24, 2024', day: 'Wednesday', assignee: ASSIGNEES[3], priority: 'medium', completed: false },
  { id: 't8', title: 'Brainstorming session', date: 'Jul 25, 2024', day: 'Thursday', assignee: ASSIGNEES[0], priority: 'low', completed: false },
  { id: 't9', title: 'Bug fixing', date: 'Jul 25, 2024', day: 'Thursday', assignee: ASSIGNEES[1], priority: 'high', completed: false },
  { id: 't10', title: 'Weekly project update', date: 'Jul 26, 2024', day: 'Friday', assignee: ASSIGNEES[0], priority: 'medium', completed: false },
];

export const DAY_ICONS: Record<DayOfWeek, string> = {
  Monday: '📊',
  Tuesday: '🔗',
  Wednesday: '📈',
  Thursday: '🚀',
  Friday: '😊',
};

export const DAY_COLORS: Record<DayOfWeek, string> = {
  Monday: 'bg-indigo-600',
  Tuesday: 'bg-blue-500',
  Wednesday: 'bg-blue-600',
  Thursday: 'bg-cyan-500',
  Friday: 'bg-indigo-500',
};
