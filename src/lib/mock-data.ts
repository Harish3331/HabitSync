import type { User, Post, Habit } from './types';
import { format } from 'date-fns';

export const mockUsers: Record<string, User> = {
  'user1': {
    id: 'user1',
    username: 'alexg',
    name: 'Alex Green',
    avatarUrl: 'https://placehold.co/100x100.png',
    bio: 'Building better habits, one day at a time. 🌱',
    followers: 1250,
    following: 300,
    isVerified: true,
  },
  'user2': {
    id: 'user2',
    username: 'sarah.codes',
    name: 'Sarah Bell',
    avatarUrl: 'https://placehold.co/100x100.png',
    bio: 'Fitness enthusiast & lifelong learner.',
    followers: 780,
    following: 500,
  },
   'user3': {
    id: 'user3',
    username: 'mike.zen',
    name: 'Mike Chen',
    avatarUrl: 'https://placehold.co/100x100.png',
    bio: 'Mindfulness and productivity.',
    followers: 2300,
    following: 150,
     isVerified: true,
  },
};

export const mockPosts: Post[] = [
  {
    id: 'post1',
    user: mockUsers['user2'],
    content: "Just hit a 30-day streak on my morning run! Feeling unstoppable. 🏃‍♀️ #fitness #running",
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'running shoes',
    likes: 152,
    comments: 12,
    timestamp: '2h ago',
    isLiked: false,
  },
  {
    id: 'post2',
    user: mockUsers['user3'],
    content: "Finished another book for my 'read 52 books a year' challenge. 'Atomic Habits' was a game-changer.",
    likes: 230,
    comments: 25,
    timestamp: '1d ago',
    isLiked: true,
  },
  {
    id: 'post3',
    user: mockUsers['user1'],
    content: "My meditation corner is finally complete! Ready to find my zen. 🙏",
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'meditation space',
    likes: 98,
    comments: 8,
    timestamp: '3d ago',
    isLiked: false,
  },
];

const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);
const twoDaysAgo = new Date();
twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

export const initialHabits: Habit[] = [
  {
    id: 'habit1',
    name: 'Morning Run (5km)',
    category: 'Fitness',
    streak: 12,
    reminderTime: '07:00',
    completions: {
      [format(yesterday, 'yyyy-MM-dd')]: { completed: true, proofUrl: 'https://placehold.co/600x400.png' },
      [format(twoDaysAgo, 'yyyy-MM-dd')]: { completed: true, proofUrl: 'https://placehold.co/600x400.png' },
    }
  },
  {
    id: 'habit2',
    name: 'Read 20 pages',
    category: 'Learning',
    streak: 5,
    completions: {
      [format(yesterday, 'yyyy-MM-dd')]: { completed: true },
    }
  },
  {
    id: 'habit3',
    name: 'Meditate for 10 minutes',
    category: 'Health',
    streak: 33,
    reminderTime: '21:00',
    completions: {
      [format(yesterday, 'yyyy-MM-dd')]: { completed: true },
      [format(twoDaysAgo, 'yyyy-MM-dd')]: { completed: true },
    }
  },
  {
    id: 'habit4',
    name: 'Plan the day',
    category: 'Productivity',
    streak: 2,
    completions: {}
  },
];
