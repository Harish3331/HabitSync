'use client';

import * as React from 'react';
import { useHabits } from '@/context/habit-provider';
import { HabitItem } from './habit-item';
import { Skeleton } from '@/components/ui/skeleton';

export function HabitList() {
  const { getHabitsForDate, habits, loading } = useHabits();
  const [todayHabits, setTodayHabits] = React.useState(() => getHabitsForDate(new Date()));

  React.useEffect(() => {
    setTodayHabits(getHabitsForDate(new Date()));
  }, [habits, getHabitsForDate]);

  if (loading) {
     return (
      <div className="space-y-3">
        <Skeleton className="h-20 w-full rounded-lg" />
        <Skeleton className="h-20 w-full rounded-lg" />
        <Skeleton className="h-20 w-full rounded-lg" />
      </div>
    );
  }

  if (todayHabits.length === 0) {
    return (
      <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
        <p className="text-muted-foreground">No habits yet.</p>
        <p className="text-sm text-muted-foreground/80">Tap the '+' button to add your first habit!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todayHabits.map((habit) => (
        <HabitItem key={habit.id} habit={habit} />
      ))}
    </div>
  );
}
