'use server';

import { suggestHabits, type SuggestHabitsInput, type SuggestHabitsOutput } from '@/ai/flows/habit-suggestions';

export async function getHabitSuggestions(input: SuggestHabitsInput): Promise<SuggestHabitsOutput> {
  try {
    const result = await suggestHabits(input);
    return result;
  } catch (error) {
    console.error('Error getting habit suggestions:', error);
    // Return a default error structure that matches the expected output type
    return { suggestions: ['Sorry, we could not generate suggestions at this time.'] };
  }
}
