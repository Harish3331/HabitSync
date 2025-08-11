'use client';

import * as React from 'react';
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth.tsx';
import type { Habit, HabitCategory, HabitCompletion, HabitWithId } from '@/lib/types';
import { format } from 'date-fns';

interface HabitContextType {
  habits: HabitWithId[];
  loading: boolean;
  addHabit: (name: string, category: HabitCategory, reminderTime?: string) => Promise<void>;
  toggleHabitCompletion: (habitId: string, date: Date, proofUrl?: string) => Promise<boolean>;
  getHabitsForDate: (date: Date) => Array<HabitWithId & { completionStatus: HabitCompletion | undefined }>;
  getCompletedCountForDate: (date: Date) => number;
}

const HabitContext = React.createContext<HabitContextType | undefined>(undefined);

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [habits, setHabits] = React.useState<HabitWithId[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!user) {
      setHabits([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const habitsCollection = collection(db, 'habits');
    const q = query(habitsCollection, where('userId', '==', user.uid));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userHabits = snapshot.docs.map(doc => {
        const data = doc.data();
        // Convert Firestore Timestamps in completions to Dates
        const newCompletions: Record<string, HabitCompletion> = {};
        if (data.completions) {
            for (const key in data.completions) {
                const completion = data.completions[key];
                newCompletions[key] = {
                    ...completion,
                    completedAt: (completion.completedAt as Timestamp)?.toDate(),
                };
            }
        }

        return {
            id: doc.id,
            ...data,
            completions: newCompletions,
            createdAt: (data.createdAt as Timestamp)?.toDate(),
        } as HabitWithId;
      });
      setHabits(userHabits);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching habits:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const addHabit = async (name: string, category: HabitCategory, reminderTime?: string) => {
    if (!user) throw new Error('User not authenticated');
    const newHabit: Omit<Habit, 'id'> = {
      userId: user.uid,
      name,
      category,
      streak: 0,
      completions: {},
      reminderTime,
      createdAt: Timestamp.now(),
    };
    await addDoc(collection(db, 'habits'), newHabit);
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
    const habitRef = doc(db, 'habits', habitId);
    
    const habit = habits.find(h => h.id === habitId);
    if (!habit || !user) return false;

    // This check is now client-side optimistic and backed by Firestore rules.
    if (habit.completions[dateKey]?.completed) {
      console.log("Habit already completed for this date.");
      return false; // Already completed
    }
    
    const newCompletionData = { completed: true, proofUrl, completedAt: Timestamp.now() };

    const newCompletions = {
      ...habit.completions,
      [dateKey]: newCompletionData,
    };
    
    // Streak logic needs to be more robust, potentially a Cloud Function
    const newStreak = (habit.streak || 0) + 1;

    try {
        await updateDoc(habitRef, {
            [`completions.${dateKey}`]: newCompletionData,
            streak: newStreak
        });
        return true; // Was newly completed
    } catch(e) {
        console.error("Error completing habit: ", e);
        return false;
    }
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
