'use server';
/**
 * @fileOverview An AI agent that suggests personalized habits to users.
 *
 * - suggestHabits - A function that suggests habits based on user data.
 * - SuggestHabitsInput - The input type for the suggestHabits function.
 * - SuggestHabitsOutput - The return type for the suggestHabits function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestHabitsInputSchema = z.object({
  userActivity: z
    .string()
    .describe('The recent activity of the user within the app.'),
  interests: z.string().describe('The interests of the user.'),
  existingHabits: z.string().describe('The existing habits of the user.'),
});
export type SuggestHabitsInput = z.infer<typeof SuggestHabitsInputSchema>;

const SuggestHabitsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of suggested habits for the user.'),
});
export type SuggestHabitsOutput = z.infer<typeof SuggestHabitsOutputSchema>;

export async function suggestHabits(input: SuggestHabitsInput): Promise<SuggestHabitsOutput> {
  return suggestHabitsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestHabitsPrompt',
  input: {schema: SuggestHabitsInputSchema},
  output: {schema: SuggestHabitsOutputSchema},
  prompt: `You are an AI habit suggestion assistant. You will generate an array of habits a user might be interested in, based on their current habits, interests and recent activity. Please return an array of suggestions.

Here is some information about the user:

Existing Habits: {{{existingHabits}}}
Interests: {{{interests}}}
Recent Activity: {{{userActivity}}}`,
});

const suggestHabitsFlow = ai.defineFlow(
  {
    name: 'suggestHabitsFlow',
    inputSchema: SuggestHabitsInputSchema,
    outputSchema: SuggestHabitsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
