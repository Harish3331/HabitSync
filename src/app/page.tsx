'use client';

import * as React from 'react';
import { Plus } from 'lucide-react';

import { AppLayout } from '@/components/layout/app-layout';
import { Button } from '@/components/ui/button';
import { AddHabitSheet } from '@/components/habits/add-habit-sheet';
import { HabitList } from '@/components/habits/habit-list';
import { DailyProgress } from '@/components/habits/daily-progress';
import { HabitProvider } from '@/context/habit-provider';
import withAuth from '@/components/auth/with-auth';

function HomePage() {
  const [isSheetOpen, setSheetOpen] = React.useState(false);
  const [currentDate, setCurrentDate] = React.useState('');

  React.useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' }));
  }, []);

  return (
    <HabitProvider>
      <AppLayout>
        <div className="p-4 md:p-6 space-y-8">
          <header className="flex items-center justify-between">
            <h1 className="text-3xl font-bold font-headline text-foreground">
              HabitSync
            </h1>
            <p className="text-lg text-muted-foreground">{currentDate}</p>
          </header>

          <DailyProgress />
          
          <div>
            <h2 className="text-xl font-bold font-headline mb-4">Today's Habits</h2>
            <HabitList />
          </div>

          <AddHabitSheet open={isSheetOpen} onOpenChange={setSheetOpen} />
          
          <Button
            size="icon"
            className="floating-action-button"
            onClick={() => setSheetOpen(true)}
            aria-label="Add new habit"
          >
            <Plus className="h-6 w-6" />
          </Button>
        </div>
      </AppLayout>
    </HabitProvider>
  );
}

export default withAuth(HomePage);
