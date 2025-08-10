export type HabitCategory = 'Health' | 'Fitness' | 'Learning' | 'Productivity';

export const habitCategories: HabitCategory[] = ['Health', 'Fitness', 'Learning', 'Productivity'];

export type HabitCompletion = {
  completed: boolean;
  proofUrl?: string; // data URI for now, later a Firebase Storage URL
};

export type Habit = {
  id: string;
  name: string;
  category: HabitCategory;
  streak: number;
  completions: Record<string, HabitCompletion>; // date string 'YYYY-MM-DD' -> HabitCompletion
  reminderTime?: string; // e.g., "HH:mm"
};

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
