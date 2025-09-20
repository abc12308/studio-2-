
import { z } from "zod";

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  description: string;
  industry?: string;
};

export type PersonalInfo = {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  profileImage: string;
};

export type Experience = {
  id: number;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

export type Education = {
  id: number;
  school: string;
  degree: string;
  fieldOfStudy: string;
  gradDate: string;
};

export type Skill = {
  id: number;
  name: string;
};

export type Tool = {
  id: number;
  name: string;
}

export type Language = {
  id: number;
  name: string;
};

export type ResumeData = {
  personalInfo: PersonalInfo;
  summary: string;
  experiences: Experience[];
  educations: Education[];
  skills: Skill[];
  tools: Tool[];
  languages: Language[];
};

export const GenerateResumeSummaryInputSchema = z.object({
  summary: z.string().describe('The user\'s current professional summary or bullet points.'),
});
export type GenerateResumeSummaryInput = z.infer<typeof GenerateResumeSummaryInputSchema>;

export const GenerateResumeSummaryOutputSchema = z.object({
  summary: z.string().describe('The generated professional resume summary.'),
});
export type GenerateResumeSummaryOutput = z.infer<typeof GenerateResumeSummaryOutputSchema>;