'use client';

import * as React from 'react';
import { Check, TrendingUp, HeartPulse, Bike, BookOpen, Briefcase, Bell, Camera } from 'lucide-react';

import type { HabitWithId, HabitCompletion } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { AddProofDialog } from './add-proof-dialog';
import { useHabits } from '@/context/habit-provider';
import { useToast } from '@/hooks/use-toast';


interface HabitItemProps {
  habit: HabitWithId & { completionStatus: HabitCompletion | undefined };
}

const categoryIcons = {
  Health: HeartPulse,
  Fitness: Bike,
  Learning: BookOpen,
  Productivity: Briefcase,
};

export function HabitItem({ habit }: HabitItemProps) {
  const [isProofDialogOpen, setProofDialogOpen] = React.useState(false);
  const { toggleHabitCompletion } = useHabits();
  const { toast } = useToast();
  const isCompleted = habit.completionStatus?.completed || false;
  const Icon = categoryIcons[habit.category];

  const handleToggle = async () => {
    if (isCompleted) {
      toast({
        variant: "default",
        title: "Already Completed!",
        description: `You have already completed this habit today.`,
      });
      return;
    }
    setProofDialogOpen(true);
  };


  return (
    <>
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
          aria-label={isCompleted ? 'Habit completed' : 'Complete habit'}
        >
          <Icon className={cn("h-6 w-6 text-muted-foreground transition-opacity", isCompleted ? 'opacity-0' : 'opacity-100')} />
          {isCompleted && (
            <Check className="h-6 w-6 absolute inset-0 m-auto animate-pop" />
          )}
        </Button>
        <div className="flex-grow overflow-hidden">
          <p className="font-semibold truncate text-foreground">{habit.name}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-accent" />
              <span>{habit.streak} day streak</span>
            </div>
            {habit.reminderTime && (
              <div className="flex items-center gap-1.5">
                <Bell className="h-4 w-4" />
                <span>{habit.reminderTime}</span>
              </div>
            )}
          </div>
        </div>
        {habit.completionStatus?.proofUrl && (
          <a href={habit.completionStatus.proofUrl} target="_blank" rel="noopener noreferrer">
             <Camera className="h-5 w-5 text-accent hover:text-accent/80" />
          </a>
        )}
      </div>
      <AddProofDialog 
        habit={habit} 
        open={isProofDialogOpen} 
        onOpenChange={setProofDialogOpen} 
      />
    </>
  );
}
