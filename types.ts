export type View = 'DASHBOARD' | 'PLANNER' | 'COMPASS' | 'STUDY';
export type Major = 
  'Computer Science' | 
  'Business Administration' | 
  'Electrical Engineering' | 
  'Mechanical Engineering' |
  'Biological Sciences' |
  'Biotechnology' |
  'Chemistry' |
  'Communication' |
  'Engineering Management Systems' |
  'Global Supply Chain Management' |
  'Industrial Engineering' |
  'Strategic Communication';

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  type: 'Core' | 'Elective' | 'General Education';
  difficulty: 1 | 2 | 3 | 4 | 5;
  status: 'Taken' | 'Remaining' | 'In Progress';
  grade?: string;
  description: string;
  prerequisites: string[]; // Array of course IDs
}

export interface UserPreferences {
  gpaGoal: number;
  maxWeeklyHours: number;
  stressTolerance: 1 | 2 | 3 | 4 | 5;
}

export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: string;
}