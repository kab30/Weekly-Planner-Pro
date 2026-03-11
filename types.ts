
export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';

export interface Assignee {
  id: string;
  name: string;
  avatar: string;
}

export interface Task {
  id: string;
  title: string;
  date: string;
  day: DayOfWeek;
  assignee: Assignee;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
}

export interface WeeklyPlan {
  [key: string]: Task[];
}
