'use server';
/**
 * @fileOverview Generates tailored interview questions based on industry, job title, and experience level.
 *
 * - generateTailoredInterviewQuestions - A function that generates interview questions.
 * - GenerateTailoredInterviewQuestionsInput - The input type for the generateTailoredInterviewQuestions function.
 * - GenerateTailoredInterviewQuestionsOutput - The return type for the generateTailoredInterviewQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTailoredInterviewQuestionsInputSchema = z.object({
  industry: z
    .string()
    .describe('The industry the user is interviewing for, e.g. "Software Engineering".'),
  jobTitle: z.string().describe('The job title the user is interviewing for, e.g. "Senior Engineer".'),
  experienceLevel: z
    .string()
    .describe(
      'The experience level of the user, e.g. "Entry-level", "Mid-level", "Senior-level".'
    ),
  company: z
    .string()
    .optional()
    .describe('Optional: The company the user is interviewing for, e.g. "Google".'),
});
export type GenerateTailoredInterviewQuestionsInput = z.infer<
  typeof GenerateTailoredInterviewQuestionsInputSchema
>;

const QuestionAndAnswerSchema = z.object({
  question: z.string().describe('The interview question.'),
  answer: z.string().describe('A sample, detailed answer to the question.'),
});

const GenerateTailoredInterviewQuestionsOutputSchema = z.object({
  questions: z
    .array(QuestionAndAnswerSchema)
    .describe(
      'An array of tailored interview questions and sample answers for the user.'
    ),
});
export type GenerateTailoredInterviewQuestionsOutput = z.infer<
  typeof GenerateTailoredInterviewQuestionsOutputSchema
>;

export async function generateTailoredInterviewQuestions(
  input: GenerateTailoredInterviewQuestionsInput
): Promise<GenerateTailoredInterviewQuestionsOutput> {
  return generateTailoredInterviewQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTailoredInterviewQuestionsPrompt',
  input: {schema: GenerateTailoredInterviewQuestionsInputSchema},
  output: {schema: GenerateTailoredInterviewQuestionsOutputSchema},
  prompt: `You are an expert career coach helping candidates prepare for job interviews in the Indian job market.

  Based on the candidate's industry, job title, and experience level, and optionally the company, generate a list of interview questions that the candidate should practice with. The questions should be relevant to roles in India, considering the tech stacks and business landscape. For each question, also provide a sample, expert-level answer.

  If a company is provided (e.g., Flipkart, TCS, Reliance, Swiggy), tailor some questions to that company's known interview process, culture, and business in India.

  Industry: {{{industry}}}
  Job Title: {{{jobTitle}}}
  Experience Level: {{{experienceLevel}}}
  {{#if company}}Company: {{{company}}}{{/if}}

  Here are the tailored interview questions and answers:
  `,
});

const generateTailoredInterviewQuestionsFlow = ai.defineFlow(
  {
    name: 'generateTailoredInterviewQuestionsFlow',
    inputSchema: GenerateTailoredInterviewQuestionsInputSchema,
    outputSchema: GenerateTailoredInterviewQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

