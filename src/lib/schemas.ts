import { z } from "zod";

export const interviewQuestionsFormSchema = z.object({
  industry: z.string().min(2, "Industry is required."),
  jobTitle: z.string().min(2, "Job title is required."),
  experienceLevel: z.string().min(1, "Experience level is required."),
  company: z.string().optional(),
});

export const upskillingRecommendationsFormSchema = z.object({
  careerGoals: z.string().min(10, "Please describe your career goals in more detail."),
  skillsGapAnalysis: z.string().min(10, "Please provide a skills gap analysis."),
  industryTrends: z.string().optional(),
});
