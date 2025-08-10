'use client';

import * as React from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Habit, HabitCategory, HabitCompletion } from '@/lib/types';
import { initialHabits } from '@/lib/mock-data';
import { format } from 'date-fns';

interface HabitContextType {
  habits: Habit[];
  addHabit: (name: string, category: HabitCategory, reminderTime?: string) => void;
  toggleHabitCompletion: (habitId: string, date: Date, proofUrl?: string) => boolean;
  getHabitsForDate: (date: Date) => Array<Habit & { completionStatus: HabitCompletion | undefined }>;
  getCompletedCountForDate: (date: Date) => number;
}

const HabitContext = React.createContext<HabitContextType | undefined>(undefined);

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const [habits, setHabits] = useLocalStorage<Habit[]>('habits', initialHabits);

  const addHabit = (name: string, category: HabitCategory, reminderTime?: string) => {
    const newHabit: Habit = {
      id: `habit-${Date.now()}`,
      name,
      category,
      streak: 0,
      completions: {},
      reminderTime,
    };
    setHabits(prev => [...prev, newHabit]);
  };
  
  const getHabitsForDate = (date: Date): Array<Habit & { completionStatus: HabitCompletion | undefined }> => {
    const dateKey = format(date, 'yyyy-MM-dd');
    return habits.map(habit => {
      return { ...habit, completionStatus: habit.completions[dateKey] };
    });
  };

  const getCompletedCountForDate = (date: Date) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    return habits.filter(habit => habit.completions[dateKey]?.completed).length;
  }

  const toggleHabitCompletion = (habitId: string, date: Date, proofUrl?: string): boolean => {
    const dateKey = format(date, 'yyyy-MM-dd');
    let wasCompleted = false;

    setHabits(prev =>
      prev.map(habit => {
        if (habit.id === habitId) {
          const newCompletions = { ...habit.completions };
          let newStreak = habit.streak;

          wasCompleted = !!newCompletions[dateKey]?.completed;

          if (wasCompleted) {
            return habit;
          }

          newCompletions[dateKey] = { completed: true, proofUrl };
          newStreak += 1;
          
          return { ...habit, completions: newCompletions, streak: newStreak };
        }
        return habit;
      })
    );
    return !wasCompleted;
  };

  const value = { habits, addHabit, toggleHabitCompletion, getHabitsForDate, getCompletedCountForDate };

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
