'use client';

import * as React from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Habit, HabitCategory } from '@/lib/types';
import { initialHabits } from '@/lib/mock-data';
import { format } from 'date-fns';

interface HabitContextType {
  habits: Habit[];
  addHabit: (name: string, category: HabitCategory, reminderTime?: string) => void;
  toggleHabitCompletion: (habitId: string, date: Date) => boolean;
  getHabitsForDate: (date: Date) => Array<Habit & { completedToday: boolean }>;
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
  
  const getHabitsForDate = (date: Date): Array<Habit & { completedToday: boolean }> => {
    return habits.map(habit => {
      const dateKey = format(date, 'yyyy-MM-dd');
      return { ...habit, completedToday: !!habit.completions[dateKey] };
    });
  };

  const getCompletedCountForDate = (date: Date) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    return habits.filter(habit => habit.completions[dateKey]).length;
  }

  const toggleHabitCompletion = (habitId: string, date: Date): boolean => {
    const dateKey = format(date, 'yyyy-MM-dd');
    let wasCompleted = false;

    setHabits(prev =>
      prev.map(habit => {
        if (habit.id === habitId) {
          const newCompletions = { ...habit.completions };
          let newStreak = habit.streak;

          wasCompleted = !!newCompletions[dateKey];

          if (wasCompleted) {
             // It's already completed, so we don't change anything, but we signal it.
            return habit;
          }

          // If it wasn't completed, mark it as done.
          newCompletions[dateKey] = true;
          // Naive streak update.
          newStreak += 1;
          
          return { ...habit, completions: newCompletions, streak: newStreak };
        }
        return habit;
      })
    );
    // Return true if the habit was newly completed, false if it was already done.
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
