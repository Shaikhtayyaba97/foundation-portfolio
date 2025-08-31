// The 'use server' directive is critical for marking server-side code in Next.js.
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating suggestions on how to communicate impact statistics to potential donors.
 *
 * - generateImpactSuggestions - An async function that takes impact statistics as input and returns suggestions for communicating them effectively.
 * - GenerateImpactSuggestionsInput - The input type for the generateImpactSuggestions function, defining the structure of the impact statistics.
 * - GenerateImpactSuggestionsOutput - The output type for the generateImpactSuggestions function, defining the structure of the suggestions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the impact statistics.
const GenerateImpactSuggestionsInputSchema = z.object({
  raisedFunds: z.number().describe('The total amount of funds raised.'),
  peopleHelped: z.number().describe('The total number of people helped.'),
  projectsCompleted: z.number().describe('The total number of projects completed.'),
  averageDonation: z
    .number()
    .optional()
    .describe('The average donation amount (optional).'),
});

// Define the TypeScript type for the input schema.
export type GenerateImpactSuggestionsInput = z.infer<
  typeof GenerateImpactSuggestionsInputSchema
>;

// Define the output schema for the suggestions.
const GenerateImpactSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A list of suggestions on how to communicate the impact statistics to potential donors.'
    ),
});

// Define the TypeScript type for the output schema.
export type GenerateImpactSuggestionsOutput = z.infer<
  typeof GenerateImpactSuggestionsOutputSchema
>;

// Define the prompt for generating the suggestions.
const impactSuggestionsPrompt = ai.definePrompt({
  name: 'impactSuggestionsPrompt',
  input: {schema: GenerateImpactSuggestionsInputSchema},
  output: {schema: GenerateImpactSuggestionsOutputSchema},
  prompt: `You are an expert marketing consultant for non-profit organizations. 
Your task is to provide suggestions on how to effectively communicate the following impact statistics to potential donors, so as to maximize the effectiveness of fundraising efforts.

Here are the impact statistics:
- Raised Funds: {{{raisedFunds}}}
- People Helped: {{{peopleHelped}}}
- Projects Completed: {{{projectsCompleted}}}
{{#if averageDonation}}
- Average Donation: {{{averageDonation}}}
{{/if}}

Provide a numbered list of suggestions on how to best communicate these statistics in a compelling and persuasive manner. Focus on how the statistics demonstrate the organization's impact and effectiveness.
`,
});

// Define the Genkit flow for generating the suggestions.
const generateImpactSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateImpactSuggestionsFlow',
    inputSchema: GenerateImpactSuggestionsInputSchema,
    outputSchema: GenerateImpactSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await impactSuggestionsPrompt(input);
    return output!;
  }
);

/**
 * Generates suggestions for communicating impact statistics to potential donors.
 *
 * @param input - The input containing the impact statistics.
 * @returns A promise that resolves to the generated suggestions.
 */
export async function generateImpactSuggestions(
  input: GenerateImpactSuggestionsInput
): Promise<GenerateImpactSuggestionsOutput> {
  return generateImpactSuggestionsFlow(input);
}
