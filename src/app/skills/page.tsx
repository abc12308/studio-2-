import { SkillsAssessmentForm } from "@/components/skills/skills-assessment-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills Assessment | Career Ascent",
  description: "Assess your skills and identify areas for growth and improvement.",
};

export default function SkillsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold font-headline text-primary">Skills Assessment</h1>
          <p className="text-lg text-muted-foreground mt-2">
            Identify your strengths and areas for improvement to guide your career development.
          </p>
        </header>
        <SkillsAssessmentForm />
      </div>
    </div>
  );
}
