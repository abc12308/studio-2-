'use server';
/**
 * @fileOverview Analyzes user's interview answers and provides feedback.
 *
 * - analyzeInterviewAnswers - A function that analyzes interview answers.
 * - AnalyzeInterviewAnswersInput - The input type for the analyzeInterviewAnswers function.
 * - AnalyzeInterviewAnswersOutput - The return type for the analyzeInterviewAnswers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionAndUserAnswerSchema = z.object({
  question: z.string().describe('The interview question that was asked.'),
  userAnswer: z.string().describe("The user's answer to the question."),
});

const AnalyzeInterviewAnswersInputSchema = z.object({
  jobTitle: z.string().describe('The job title the user is interviewing for.'),
  industry: z.string().describe('The industry for the job.'),
  questionsAndAnswers: z
    .array(QuestionAndUserAnswerSchema)
    .describe("The user's answers to the interview questions."),
});
export type AnalyzeInterviewAnswersInput = z.infer<typeof AnalyzeInterviewAnswersInputSchema>;

const PerformanceScoreSchema = z.object({
  name: z.string().describe('The name of the metric being scored, e.g., "Clarity".'),
  score: z
    .number()
    .min(0)
    .max(10)
    .describe('The score from 0-10 for that metric.'),
});

const AnalyzeInterviewAnswersOutputSchema = z.object({
  overallFeedback: z
    .string()
    .describe(
      'A summary of the overall performance, including strengths and areas for improvement.'
    ),
  overallScores: z
    .array(PerformanceScoreSchema)
    .describe('An array of overall scores for key performance metrics.'),
  questionAnalyses: z
    .array(
      z.object({
        question: z.string().describe('The original question.'),
        analysis: z
          .string()
          .describe(
            'Specific feedback on the answer to this question, including what was good and what could be improved.'
          ),
      })
    )
    .describe('An array of analyses for each individual question and answer.'),
});
export type AnalyzeInterviewAnswersOutput = z.infer<typeof AnalyzeInterviewAnswersOutputSchema>;

export async function analyzeInterviewAnswers(
  input: AnalyzeInterviewAnswersInput
): Promise<AnalyzeInterviewAnswersOutput> {
  return analyzeInterviewAnswersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeInterviewAnswersPrompt',
  input: {schema: AnalyzeInterviewAnswersInputSchema},
  output: {schema: AnalyzeInterviewAnswersOutputSchema},
  prompt: `You are an expert interview coach providing feedback on a candidate's practice interview answers for a job in India. The candidate is applying for a {{{jobTitle}}} position in the {{{industry}}} industry.

  Analyze the following questions and the user's answers, keeping the context of the Indian work culture and communication style in mind.

  For each question, provide specific, constructive feedback. Identify strengths, such as using the STAR method, providing specific metrics, or aligning with the role. Also, identify areas for improvement, such as being too generic, not answering the question directly, or missing an opportunity to showcase skills relevant to the Indian market.

  After analyzing all questions, provide a final "overallFeedback" summary that encapsulates their performance and gives them 2-3 key takeaways to focus on for interviews with Indian companies or MNCs in India.

  Finally, provide an "overallScores" array. This should contain objects rating the candidate's overall performance on a scale of 0 to 10 for the following metrics: "Clarity", "Relevance", "STAR Method", and "Impact".

  {{#each questionsAndAnswers}}
  Question: {{{this.question}}}
  User's Answer: {{{this.userAnswer}}}
  ---
  {{/each}}
  `,
});

const analyzeInterviewAnswersFlow = ai.defineFlow(
  {
    name: 'analyzeInterviewAnswersFlow',
    inputSchema: AnalyzeInterviewAnswersInputSchema,
    outputSchema: AnalyzeInterviewAnswersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

