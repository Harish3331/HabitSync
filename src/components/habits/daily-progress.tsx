'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useHabits } from '@/context/habit-provider';

export function DailyProgress() {
  const { getHabitsForDate, getCompletedCountForDate } = useHabits();
  const [todayHabits, setTodayHabits] = React.useState(() => getHabitsForDate(new Date()));
  const [completedCount, setCompletedCount] = React.useState(() => getCompletedCountForDate(new Date()));

  const { habits } = useHabits();

  React.useEffect(() => {
    setTodayHabits(getHabitsForDate(new Date()));
    setCompletedCount(getCompletedCountForDate(new Date()));
  }, [habits, getHabitsForDate, getCompletedCountForDate]);

  const totalHabits = todayHabits.length;
  const progressPercentage = totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0;
  
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline">Today's Progress</CardTitle>
        <CardDescription>You're doing great, keep it up!</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-sm font-bold">{completedCount} / {totalHabits}</p>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </CardContent>
    </Card>
  );
}
