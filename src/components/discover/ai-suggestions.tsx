'use client';

import * as React from 'react';
import { Sparkles, Wand2 } from 'lucide-react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { getHabitSuggestions } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useHabits } from '@/context/habit-provider';
import { Badge } from '@/components/ui/badge';
import { HabitProvider } from '@/context/habit-provider';

const suggestionSchema = z.object({
  interests: z.string().min(3, { message: 'Please tell us a bit about your interests.' }),
});

type SuggestionFormValues = z.infer<typeof suggestionSchema>;

function AISuggestionsComponent() {
  const [suggestions, setSuggestions] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const { habits } = useHabits();

  const form = useForm<SuggestionFormValues>({
    resolver: zodResolver(suggestionSchema),
    defaultValues: { interests: '' },
  });

  const onSubmit: SubmitHandler<SuggestionFormValues> = async (data) => {
    setIsLoading(true);
    setSuggestions([]);

    const existingHabits = habits.map(h => h.name).join(', ') || 'None';
    
    try {
      const result = await getHabitSuggestions({
        interests: data.interests,
        existingHabits: existingHabits,
        userActivity: 'Looking for new habits.',
      });
      if (result && result.suggestions) {
        setSuggestions(result.suggestions);
      }
    } catch (error) {
      console.error('Failed to get suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-accent" />
          <CardTitle className="font-headline">AI Habit Suggestions</CardTitle>
        </div>
        <CardDescription>
          Get personalized recommendations based on your interests.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="interests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Interests</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., fitness, reading, mindfulness" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Wand2 className="mr-2 h-4 w-4 animate-pulse" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Get Suggestions
                </>
              )}
            </Button>
          </form>
        </Form>
        {suggestions.length > 0 && (
          <div className="mt-6">
            <h4 className="font-semibold mb-3">Here are some ideas for you:</h4>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <Badge key={index} variant="secondary" className="text-base px-3 py-1 cursor-pointer hover:bg-primary/20">
                  {suggestion}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Wrap with provider to give component access to habits context
export function AISuggestions() {
  return (
    <HabitProvider>
      <AISuggestionsComponent />
    </HabitProvider>
  )
}
