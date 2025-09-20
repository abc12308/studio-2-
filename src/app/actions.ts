"use server";

import { 
  generateTailoredInterviewQuestions,
  GenerateTailoredInterviewQuestionsInput,
  GenerateTailoredInterviewQuestionsOutput
} from "@/ai/flows/generate-tailored-interview-questions";
import { 
  recommendPersonalizedUpskillingResources,
  RecommendPersonalizedUpskillingResourcesInput,
  RecommendPersonalizedUpskillingResourcesOutput
} from "@/ai/flows/recommend-personalized-upskilling-resources";
import { 
  generateResumeSummary,
  GenerateResumeSummaryInput,
  GenerateResumeSummaryOutput
} from "@/ai/flows/generate-resume-summary";
import {
  analyzeInterviewAnswers,
  AnalyzeInterviewAnswersInput,
  AnalyzeInterviewAnswersOutput,
} from '@/ai/flows/analyze-interview-answers';
import { wait } from "@/lib/utils";

export async function generateInterviewQuestionsAction(
  input: GenerateTailoredInterviewQuestionsInput
): Promise<GenerateTailoredInterviewQuestionsOutput | { error: string }> {
  try {
    // Simulate a short delay for better UX
    await wait(1000);
    const result = await generateTailoredInterviewQuestions(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: "Failed to generate interview questions. Please try again." };
  }
}

export async function recommendUpskillingResourcesAction(
  input: RecommendPersonalizedUpskillingResourcesInput
): Promise<RecommendPersonalizedUpskillingResourcesOutput | { error: string }> {
  try {
    // Simulate a short delay for better UX
    await wait(1000);
    const result = await recommendPersonalizedUpskillingResources(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: "Failed to get recommendations. Please try again." };
  }
}

export async function generateResumeSummaryAction(
  input: GenerateResumeSummaryInput
): Promise<GenerateResumeSummaryOutput | { error: string }> {
  try {
    const result = await generateResumeSummary(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: "Failed to generate summary. Please try again." };
  }
}

export async function analyzeInterviewAnswersAction(
  input: AnalyzeInterviewAnswersInput
): Promise<AnalyzeInterviewAnswersOutput | { error: string }> {
  try {
    await wait(1000);
    const result = await analyzeInterviewAnswers(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'Failed to analyze answers. Please try again.' };
  }
}
