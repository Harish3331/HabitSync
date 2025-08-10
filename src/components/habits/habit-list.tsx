'use client';

import * as React from 'react';
import { useHabits } from '@/context/habit-provider';
import { HabitItem } from './habit-item';

export function HabitList() {
  const { getHabitsForDate } = useHabits();
  const [todayHabits, setTodayHabits] = React.useState(() => getHabitsForDate(new Date()));

  const { habits } = useHabits(); // Re-subscribe to habit changes

  React.useEffect(() => {
    setTodayHabits(getHabitsForDate(new Date()));
  }, [habits, getHabitsForDate]);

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
