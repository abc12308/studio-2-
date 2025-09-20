import { Metadata } from "next";
import { RecommendationGeneratorForm } from "@/components/upskilling/recommendation-generator-form";

export const metadata: Metadata = {
  title: "Personalized Upskilling | Career Ascent",
  description:
    "Get AI-powered recommendations for courses and learning resources.",
};

export default function UpskillingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold font-headline text-primary">
            Personalized Upskilling
          </h1>
          <p className="text-lg text-muted-foreground mt-2">
            Get AI-driven recommendations for courses and resources to bridge
            your skills gap and achieve your career goals.
          </p>
        </header>

        {/* ✅ Updated form (now working with mock AI or real AI later) */}
        <RecommendationGeneratorForm />
      </div>
    </div>
  );
}
