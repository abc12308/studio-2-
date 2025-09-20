"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, BookOpen, FileText, Video, Award, Printer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Certificate } from "./certificate";

// ✅ Schema
const upskillingRecommendationsFormSchema = z.object({
  careerGoals: z.string().min(10, "Please enter at least 10 characters."),
  skillsGapAnalysis: z.string().min(10, "Please enter at least 10 characters."),
  industryTrends: z.string().optional(),
});

// ✅ Fake AI function (replace with your backend or OpenAI call)
async function generateUpskillingRecommendations(values: {
  careerGoals: string;
  skillsGapAnalysis: string;
  industryTrends?: string;
}) {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // simulate API delay
  return {
    reasoning: `Based on your career goal "${values.careerGoals}", and your skills gap "${values.skillsGapAnalysis}", here are tailored resources.`,
    recommendedResources: [
      { title: "Deep Learning with PyTorch", type: "Online Course", source: "Coursera" },
      { title: "AWS for Beginners", type: "Workshop", source: "AWS Training" },
      { title: "System Design Basics", type: "Article", source: "Medium" },
    ],
  };
}

const iconMap = {
  "Online Course": <BookOpen className="h-6 w-6 text-secondary-foreground" />,
  Article: <FileText className="h-6 w-6 text-secondary-foreground" />,
  "Video Tutorial": <Video className="h-6 w-6 text-secondary-foreground" />,
  Book: <BookOpen className="h-6 w-6 text-secondary-foreground" />,
  Workshop: <Award className="h-6 w-6 text-secondary-foreground" />,
};

type RecommendedResource = {
  title: string;
  type: string;
  source: string;
};

export function RecommendationGeneratorForm() {
  const [recommendations, setRecommendations] = useState<{
    reasoning: string;
    recommendedResources: RecommendedResource[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedResource, setSelectedResource] = useState<RecommendedResource | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof upskillingRecommendationsFormSchema>>({
    resolver: zodResolver(upskillingRecommendationsFormSchema),
    defaultValues: {
      careerGoals: "",
      skillsGapAnalysis: "",
      industryTrends: "",
    },
  });

  async function onSubmit(values: z.infer<typeof upskillingRecommendationsFormSchema>) {
    try {
      setIsLoading(true);
      setRecommendations(null);
      const result = await generateUpskillingRecommendations(values);
      setRecommendations(result);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Something went wrong.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handlePrintCertificate = () => {
    window.print();
  };

  if (showCertificate && selectedResource) {
    return (
      <div className="flex flex-col items-center gap-4">
        <div className="w-full max-w-4xl print-container">
          <Certificate resource={selectedResource} />
        </div>
        <div className="flex gap-4 print:hidden">
          <Button onClick={() => setShowCertificate(false)}>Back to Course</Button>
          <Button variant="outline" onClick={handlePrintCertificate}>
            <Printer className="mr-2 h-4 w-4" />
            Print Certificate
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Card className={recommendations ? "hidden" : ""}>
        <CardHeader>
          <CardTitle className="font-headline">Your Career Path</CardTitle>
          <CardDescription>Fill in the details below to get a personalized learning plan.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="careerGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Career Goals</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Become a Data Scientist within 3 years" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skillsGapAnalysis"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skills Gap Analysis</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Need AWS + ML frameworks" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="industryTrends"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Industry Trends (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Growth of AI + Cloud in India" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full !mt-8">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Recommendations
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {recommendations && (
        <div className="mt-8 space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold font-headline">Your Personalized Learning Plan</h2>
            <Button variant="link" onClick={() => { setRecommendations(null); form.reset(); }}>
              Start Over
            </Button>
          </div>
          <Card className="bg-primary/5">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Sparkles className="text-primary" />
                Reasoning
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{recommendations.reasoning}</p>
            </CardContent>
          </Card>
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-headline text-center">Recommended Resources</h3>
            <Dialog>
              {recommendations.recommendedResources.map((resource, index) => (
                <DialogTrigger asChild key={index} onClick={() => setSelectedResource(resource)}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                      <div className="p-3 bg-secondary rounded-lg">
                        {iconMap[resource.type as keyof typeof iconMap] || (
                          <BookOpen className="h-6 w-6 text-secondary-foreground" />
                        )}
                      </div>
                      <div>
                        <CardTitle className="font-headline text-lg">{resource.title}</CardTitle>
                        <CardDescription>
                          {resource.type} from {resource.source}
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>
                </DialogTrigger>
              ))}
              <DialogContent className="max-w-3xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-headline">{selectedResource?.title}</DialogTitle>
                  <DialogDescription>
                    {selectedResource?.type} from {selectedResource?.source}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 mt-4">
                  <div>
                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                      <Video className="h-5 w-5" />
                      Video Session
                    </h3>
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Mock video player</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Notes
                    </h3>
                    <div className="prose prose-sm max-w-none text-muted-foreground bg-secondary/50 p-4 rounded-md h-40 overflow-y-auto">
                      <p>Key insights and notes related to this resource.</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Certification
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Complete the course to receive your certificate.
                    </p>
                    <Button onClick={() => setShowCertificate(true)}>
                      <Award className="mr-2 h-4 w-4" /> Get Certificate
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      )}
    </>
  );
}

