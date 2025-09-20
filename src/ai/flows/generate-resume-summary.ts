
'use server';
/**
 * @fileOverview Generates a professional resume summary.
 *
 * - generateResumeSummary - A function that generates a resume summary.
 */

import {ai} from '@/ai/genkit';
import { GenerateResumeSummaryInput, GenerateResumeSummaryInputSchema, GenerateResumeSummaryOutput, GenerateResumeSummaryOutputSchema } from '@/lib/types';


export async function generateResumeSummary(
  input: GenerateResumeSummaryInput
): Promise<GenerateResumeSummaryOutput> {
  return generateResumeSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateResumeSummaryPrompt',
  input: {schema: GenerateResumeSummaryInputSchema},
  output: {schema: GenerateResumeSummaryOutputSchema},
  prompt: `You are an expert resume writer. Based on the user's input, generate a professional and compelling resume summary. If the input is empty, create a general, strong summary for a job seeker.

  User input: {{{summary}}}

  Generated summary:
  `,
});

const generateResumeSummaryFlow = ai.defineFlow(
  {
    name: 'generateResumeSummaryFlow',
    inputSchema: GenerateResumeSummaryInputSchema,
    outputSchema: GenerateResumeSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
