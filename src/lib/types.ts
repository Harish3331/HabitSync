import { Timestamp } from 'firebase/firestore';

export type HabitCategory = 'Health' | 'Fitness' | 'Learning' | 'Productivity';

export const habitCategories: HabitCategory[] = ['Health', 'Fitness', 'Learning', 'Productivity'];

export type HabitCompletion = {
  completed: boolean;
  proofUrl?: string;
  completedAt: Timestamp;
};

export type Habit = {
  userId: string;
  name: string;
  category: HabitCategory;
  streak: number;
  completions: Record<string, HabitCompletion>; // date string 'YYYY-MM-DD' -> HabitCompletion
  reminderTime?: string; // e.g., "HH:mm"
  createdAt: Timestamp;
};

export interface HabitWithId extends Habit {
  id: string;
}

export type User = {
  id: string;
  username: string;
  name: string;
  avatarUrl: string;
  bio: string;
  followers: number;
  following: number;
  isVerified?: boolean;
};

export type Post = {
  id: string;
  user: User;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  timestamp: string;
  isLiked: boolean;
  'data-ai-hint'?: string;
};
