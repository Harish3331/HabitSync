'use client';

import * as React from 'react';
import { Plus } from 'lucide-react';

import { AppLayout } from '@/components/layout/app-layout';
import { Button } from '@/components/ui/button';
import { AddHabitSheet } from '@/components/habits/add-habit-sheet';
import { HabitList } from '@/components/habits/habit-list';
import { DailyProgress } from '@/components/habits/daily-progress';
import { HabitProvider } from '@/context/habit-provider';

export default function HomePage() {
  const [isSheetOpen, setSheetOpen] = React.useState(false);

  return (
    <HabitProvider>
      <AppLayout>
        <div className="p-4 md:p-6">
          <header className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold font-headline text-foreground">
              HabitSync
            </h1>
            <p className="text-lg text-muted-foreground">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</p>
          </header>

          <DailyProgress />
          
          <div className="mt-8">
            <h2 className="text-xl font-bold font-headline mb-4">Today's Habits</h2>
            <HabitList />
          </div>

          <AddHabitSheet open={isSheetOpen} onOpenChange={setSheetOpen} />
          
          <Button
            size="icon"
            className="fixed bottom-24 right-1/2 translate-x-[calc(100%_+_1rem)] md:translate-x-[calc(224px)] z-10 w-14 h-14 rounded-full shadow-lg bg-accent hover:bg-accent/90 text-accent-foreground"
            onClick={() => setSheetOpen(true)}
          >
            <Plus className="h-6 w-6" />
            <span className="sr-only">Add new habit</span>
          </Button>
        </div>
      </AppLayout>
    </HabitProvider>
  );
}
