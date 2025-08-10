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
  
  // Directly use the completion status passed in props, which comes from the context
  const isCompleted = habit.completedToday || false;

  const handleToggle = () => {
    const wasCompleted = isCompleted;
    toggleHabitCompletion(habit.id, new Date());
    // Only show toast if the habit is newly completed
    if (!wasCompleted) {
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
        'flex items-center gap-4 p-3 rounded-lg bg-card border transition-all shadow-sm',
        isCompleted ? 'bg-primary/10 border-primary/20' : 'hover:bg-card/95 hover:shadow-md'
      )}
    >
      <Button
        variant="outline"
        size="icon"
        className={cn(
          'w-12 h-12 rounded-full shrink-0 transition-all duration-300 ease-in-out shadow-inner relative',
          isCompleted 
            ? 'bg-primary text-primary-foreground border-primary hover:bg-primary/90' 
            : 'bg-background hover:bg-muted'
        )}
        onClick={handleToggle}
      >
        <Icon className={cn("h-6 w-6 text-muted-foreground transition-opacity", isCompleted ? 'opacity-0' : 'opacity-100')} />
        {isCompleted && (
           <Check className="h-6 w-6 absolute inset-0 m-auto animate-pop" />
        )}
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
