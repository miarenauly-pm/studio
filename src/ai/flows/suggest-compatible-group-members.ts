'use server';

/**
 * @fileOverview An AI agent that suggests compatible group members based on user preferences.
 *
 * - suggestCompatibleGroupMembers - A function that suggests compatible group members.
 * - SuggestCompatibleGroupMembersInput - The input type for the suggestCompatibleGroupMembers function.
 * - SuggestCompatibleGroupMembersOutput - The return type for the suggestCompatibleGroupMembers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCompatibleGroupMembersInputSchema = z.object({
  budget: z
    .string()
    .describe('The user budget for the property in IDR (e.g., 500,000,000).'),
  preferredLocation: z
    .string()
    .describe('The users preferred location (e.g., Jakarta Selatan).'),
  moveInTimeline: z
    .string()
    .describe(
      'The users preferred move-in timeline (e.g., 6 months, 6-12 months, 1-2 years, 2+ years).'
    ),
});
export type SuggestCompatibleGroupMembersInput = z.infer<
  typeof SuggestCompatibleGroupMembersInputSchema
>;

const SuggestCompatibleGroupMembersOutputSchema = z.object({
  suggestedMembers: z
    .array(
      z.object({
        name: z.string().describe('The name of the suggested member.'),
        compatibilityScore: z
          .number()
          .describe('A score indicating how compatible the member is.'),
        reason: z
          .string()
          .describe('The reason why the member is a good match.'),
      })
    )
    .describe('A list of suggested compatible group members.'),
});
export type SuggestCompatibleGroupMembersOutput = z.infer<
  typeof SuggestCompatibleGroupMembersOutputSchema
>;

export async function suggestCompatibleGroupMembers(
  input: SuggestCompatibleGroupMembersInput
): Promise<SuggestCompatibleGroupMembersOutput> {
  return suggestCompatibleGroupMembersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCompatibleGroupMembersPrompt',
  input: {schema: SuggestCompatibleGroupMembersInputSchema},
  output: {schema: SuggestCompatibleGroupMembersOutputSchema},
  prompt: `You are an AI assistant designed to suggest compatible group members for property purchases.

  Given a user's preferences for budget, preferred location, and move-in timeline, analyze a database of potential group members and suggest the most compatible ones.

  Consider the following factors when determining compatibility:
  - Budget alignment: Members should have similar budget ranges to ensure they can afford the property together.
  - Location preference: Members should prefer the same or nearby locations to facilitate property visits and decision-making.
  - Move-in timeline: Members should have similar move-in timelines to align their needs and expectations.

  Suggest up to 5 compatible members, providing their names, a compatibility score (out of 100), and a brief reason for the suggestion.

  User Preferences:
  Budget: {{{budget}}}
  Preferred Location: {{{preferredLocation}}}
  Move-in Timeline: {{{moveInTimeline}}}
  
  Output the suggestions as a valid JSON array.

  Example Output:
  {
    "suggestedMembers": [
      {
        "name": "Budi Pratama",
        "compatibilityScore": 95,
        "reason": "Shares similar budget and preferred location.",
      },
      {
        "name": "Citra Wijaya",
        "compatibilityScore": 80,
        "reason": "Interested in the same location and has a flexible move-in timeline.",
      },
    ],
  }
  `,
});

const suggestCompatibleGroupMembersFlow = ai.defineFlow(
  {
    name: 'suggestCompatibleGroupMembersFlow',
    inputSchema: SuggestCompatibleGroupMembersInputSchema,
    outputSchema: SuggestCompatibleGroupMembersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
