import { QuestionGeneratorForm } from "@/components/interview/question-generator-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interview Question Generator | Career Ascent",
  description: "Generate tailored interview questions based on your industry, job title, and experience level.",
};

export default function InterviewPrepPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const jobTitle = searchParams?.jobTitle ? String(searchParams.jobTitle) : "";
  const company = searchParams?.company ? String(searchParams.company) : "";
  const industry = searchParams?.industry ? String(searchParams.industry) : "";

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold font-headline text-primary">Interview Question Generator</h1>
          <p className="text-lg text-muted-foreground mt-2">
            Get a list of tailored interview questions. Powered by AI to help you prepare for any role.
          </p>
        </header>
        <QuestionGeneratorForm
          jobTitle={jobTitle}
          company={company}
          industry={industry}
        />
      </div>
    </div>
  );
}

