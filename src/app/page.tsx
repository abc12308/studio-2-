import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, GraduationCap, MessageSquare, Rocket, Briefcase, ClipboardCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "Build Your Resume",
    description: "Craft a professional resume with our AI-powered builder and templates.",
    href: "/resume-builder",
    icon: FileText,
    cta: "Start Building",
  },
  {
    title: "Ace Your Interview",
    description: "Practice with tailored questions and get instant feedback on your answers.",
    href: "/interview-prep",
    icon: MessageSquare,
    cta: "Practice Now",
  },
  {
    title: "Upskill & Grow",
    description: "Get personalized course recommendations to bridge your skills gap.",
    href: "/upskilling",
    icon: GraduationCap,
    cta: "Find Courses",
  },
  {
    title: "Assess Your Skills",
    description: "Identify your strengths and pinpoint areas for professional growth.",
    href: "/skills",
    icon: ClipboardCheck,
    cta: "Take Assessment",
  },
  {
    title: "Find Your Next Job",
    description: "Search for jobs at top Indian companies and MNCs.",
    href: "/jobs",
    icon: Briefcase,
    cta: "Search Jobs",
  }
];


export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">Welcome to Career Ascent</h1>
        <p className="text-muted-foreground text-lg">Your all-in-one platform to prepare for and land your dream job in India.</p>
      </header>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="md:col-span-2 lg:col-span-3 bg-primary/10 border-primary/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 font-headline text-2xl">
              <Rocket className="text-primary" />
              Get Started on Your Career Journey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-primary-foreground/90 text-base">
              Career Ascent provides you with the tools and resources you need to succeed. From building the perfect resume to acing interviews with top companies, we've got you covered.
            </p>
          </CardContent>
        </Card>

        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </div>
              <CardTitle className="font-headline pt-4">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <CardContent>
              <Button asChild className="w-full">
                <Link href={feature.href}>{feature.cta}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
