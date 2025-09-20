import { JobListings } from "@/components/jobs/job-listings";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Search | Career Ascent",
  description: "Find relevant job openings based on your profile and resume content.",
};

export default function JobsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary">Find Your Next Role</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Browse job openings that match your skills and career goals.
        </p>
      </header>
      <JobListings />
    </div>
  );
}
