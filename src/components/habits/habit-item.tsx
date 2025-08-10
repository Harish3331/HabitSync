'use client';

import * as React from 'react';
import { Check, TrendingUp, HeartPulse, Bike, BookOpen, Briefcase } from 'lucide-react';

import type { Habit, HabitCategory } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useHabits } from '@/context/habit-provider';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface HabitItemProps {
  habit: Habit & { completedToday?: boolean };
}

const categoryIcons: Record<HabitCategory, React.ElementType> = {
  Health: HeartPulse,
  Fitness: Bike,
  Learning: BookOpen,
  Productivity: Briefcase,
};

export function HabitItem({ habit }: HabitItemProps) {
  const { toggleHabitCompletion } = useHabits();
  const { toast } = useToast();
  const [isCompleted, setIsCompleted] = React.useState(habit.completedToday || false);

  React.useEffect(() => {
    setIsCompleted(habit.completedToday || false);
  }, [habit.completedToday]);

  const handleToggle = () => {
    toggleHabitCompletion(habit.id, new Date());
    const newCompletionState = !isCompleted;
    setIsCompleted(newCompletionState);
    if(newCompletionState) {
      toast({
        title: "Habit Completed!",
        description: `You earned 10 points for completing "${habit.name}".`,
      });
    }
  };

  const Icon = categoryIcons[habit.category];

  return (
    <div
      className={cn(
        'flex items-center gap-4 p-3 rounded-lg bg-card border transition-all',
        isCompleted ? 'bg-primary/10 border-primary/20' : ''
      )}
    >
      <Button
        variant="outline"
        size="icon"
        className={cn(
          'w-12 h-12 rounded-full shrink-0 transition-all duration-300 ease-in-out',
          isCompleted ? 'bg-primary text-primary-foreground border-primary' : 'bg-background'
        )}
        onClick={handleToggle}
      >
        {isCompleted ? <Check className="h-6 w-6" /> : <Icon className="h-6 w-6 text-muted-foreground" />}
      </Button>
      <div className="flex-grow overflow-hidden">
        <p className="font-semibold truncate text-foreground">{habit.name}</p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <TrendingUp className="h-4 w-4 text-accent" />
          <span>{habit.streak} day streak</span>
        </div>
      </div>
    </div>
  );
}
