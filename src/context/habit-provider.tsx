'use client';

import * as React from 'react';
import { Timestamp } from 'firebase/firestore';
import type { Habit, HabitCategory, HabitCompletion, HabitWithId } from '@/lib/types';
import { format } from 'date-fns';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { initialHabits } from '@/lib/mock-data';

interface HabitContextType {
  habits: HabitWithId[];
  loading: boolean;
  addHabit: (name: string, category: HabitCategory, reminderTime?: string) => Promise<void>;
  toggleHabitCompletion: (habitId: string, date: Date, proofUrl?: string) => Promise<boolean>;
  getHabitsForDate: (date: Date) => Array<HabitWithId & { completionStatus: HabitCompletion | undefined }>;
  getCompletedCountForDate: (date: Date) => number;
}

const HabitContext = React.createContext<HabitContextType | undefined>(undefined);

// Since we removed Firebase Auth, we'll use local storage for now.
export function HabitProvider({ children }: { children: React.ReactNode }) {
  const [habits, setHabits] = useLocalStorage<HabitWithId[]>('habits', initialHabits as HabitWithId[]);
  const [loading, setLoading] = React.useState(false);

  const addHabit = async (name: string, category: HabitCategory, reminderTime?: string) => {
    const newHabit: HabitWithId = {
      id: new Date().toISOString(), // Simple unique ID
      userId: 'local-user',
      name,
      category,
      streak: 0,
      completions: {},
      reminderTime,
      createdAt: Timestamp.now(), // Still using Timestamp for type consistency
    };
    setHabits(prevHabits => [...prevHabits, newHabit]);
  };

  const getHabitsForDate = (date: Date): Array<HabitWithId & { completionStatus: HabitCompletion | undefined }> => {
    const dateKey = format(date, 'yyyy-MM-dd');
    return habits.map(habit => {
      const completionStatus = habit.completions[dateKey];
      return { ...habit, completionStatus };
    });
  };

  const getCompletedCountForDate = (date: Date): number => {
    const dateKey = format(date, 'yyyy-MM-dd');
    return habits.filter(habit => habit.completions[dateKey]?.completed).length;
  };

  const toggleHabitCompletion = async (habitId: string, date: Date, proofUrl?: string): Promise<boolean> => {
    const dateKey = format(date, 'yyyy-MM-dd');
    
    let wasNewlyCompleted = false;

    setHabits(prevHabits => {
      return prevHabits.map(habit => {
        if (habit.id === habitId) {
          if (habit.completions[dateKey]?.completed) {
            wasNewlyCompleted = false;
            return habit; // Already completed, do not update
          }

          const newCompletionData = { completed: true, proofUrl, completedAt: Timestamp.now() };
          const newCompletions = {
            ...habit.completions,
            [dateKey]: newCompletionData,
          };
          const newStreak = (habit.streak || 0) + 1;
          wasNewlyCompleted = true;
          
          return {
            ...habit,
            completions: newCompletions,
            streak: newStreak
          };
        }
        return habit;
      });
    });

    return wasNewlyCompleted;
  };

  const value = { habits, loading, addHabit, toggleHabitCompletion, getHabitsForDate, getCompletedCountForDate };

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const context = React.useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
}
