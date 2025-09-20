'use server';
/**
 * @fileOverview Recommends personalized upskilling resources based on skills gap analysis and career goals.
 *
 * - recommendPersonalizedUpskillingResources - A function that recommends personalized upskilling resources.
 * - RecommendPersonalizedUpskillingResourcesInput - The input type for the recommendPersonalizedUpskillingResources function.
 * - RecommendPersonalizedUpskillingResourcesOutput - The return type for the recommendPersonalizedUpskillingResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendPersonalizedUpskillingResourcesInputSchema = z.object({
  careerGoals: z
    .string()
    .describe('The user\'s career goals, such as desired job titles or industries.'),
  skillsGapAnalysis: z
    .string()
    .describe(
      'An analysis of the user\'s current skills compared to the skills required for their career goals.'
    ),
  industryTrends: z
    .string()
    .optional()
    .describe('Optional: Current industry trends relevant to the user\'s career goals in India.'),
});
export type RecommendPersonalizedUpskillingResourcesInput = z.infer<
  typeof RecommendPersonalizedUpskillingResourcesInputSchema
>;

const RecommendedResourceSchema = z.object({
  type: z.enum(['Online Course', 'Article', 'Video Tutorial', 'Book', 'Workshop']).describe('The type of the resource.'),
  title: z.string().describe('The title of the resource, e.g., "Advanced React and Next.js".'),
  source: z.string().describe('The provider of the resource, e.g., "Coursera", "Udemy", "edX".'),
});

const RecommendPersonalizedUpskillingResourcesOutputSchema = z.object({
  recommendedResources: z
    .array(RecommendedResourceSchema)
    .describe(
      'A list of recommended upskilling resources, including courses, articles, tutorials, etc.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the recommendations, explaining how each resource helps address the skills gap and align with the career goals.'
    ),
});

export type RecommendPersonalizedUpskillingResourcesOutput = z.infer<
  typeof RecommendPersonalizedUpskillingResourcesOutputSchema
>;

export async function recommendPersonalizedUpskillingResources(
  input: RecommendPersonalizedUpskillingResourcesInput
): Promise<RecommendPersonalizedUpskillingResourcesOutput> {
  return recommendPersonalizedUpskillingResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendPersonalizedUpskillingResourcesPrompt',
  input: {
    schema: RecommendPersonalizedUpskillingResourcesInputSchema,
  },
  output: {
    schema: RecommendPersonalizedUpskillingResourcesOutputSchema,
  },
  prompt: `You are an expert career advisor. Recommend personalized upskilling resources to the user based on their career goals and skills gap analysis.

  Career Goals: {{{careerGoals}}}
  Skills Gap Analysis: {{{skillsGapAnalysis}}}
  {{#if industryTrends}}Industry Trends: {{{industryTrends}}}{{/if}}

  Provide a list of specific, structured resources. Each resource should have a "type" (e.g., 'Online Course', 'Article', 'Video Tutorial', 'Book'), a "title", and a "source" (e.g., 'Coursera', 'Udemy', 'edX'). 
  
  Also provide a detailed "reasoning" for your recommendations, explaining how these resources will help the user achieve their career goals and bridge their skills gap.`,
});

const recommendPersonalizedUpskillingResourcesFlow = ai.defineFlow(
  {
    name: 'recommendPersonalizedUpskillingResourcesFlow',
    inputSchema: RecommendPersonalizedUpskillingResourcesInputSchema,
    outputSchema: RecommendPersonalizedUpskillingResourcesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
