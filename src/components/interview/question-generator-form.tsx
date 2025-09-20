"use client";

import { useState } from "react";
import { useForm, useFieldArray, FormProvider } from "react-hook-form";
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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Wand2, Lightbulb, ClipboardCheck, ArrowLeft, FileText, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Legend } from 'recharts';
import { ChartContainer } from "@/components/ui/chart";

// ------------------ MOCK ACTIONS --------------------
// Replace these with your actual server actions later
async function generateInterviewQuestionsAction(values: any) {
  // Fake API delay
  await new Promise((res) => setTimeout(res, 1000));
  return {
    questions: [
      { question: "Why should we hire you?", answer: "Show your unique strengths." },
      { question: "Tell me about yourself.", answer: "Highlight background + key achievements." },
      { question: "Describe a challenge you solved.", answer: "Focus on problem-solving & impact." },
    ],
  };
}

async function analyzeInterviewAnswersAction(input: any) {
  await new Promise((res) => setTimeout(res, 1000));
  return {
    overallScores: [
      { name: "Communication", score: 8 },
      { name: "Technical Knowledge", score: 7 },
      { name: "Confidence", score: 6 },
    ],
    overallFeedback: "Strong communication skills. Improve confidence when discussing technical details.",
    questionAnalyses: input.questionsAndAnswers.map((q: any, i: number) => ({
      question: q.question,
      analysis: `Good answer for question ${i + 1}, but could include more examples.`,
    })),
  };
}
// ----------------------------------------------------

// ------------------ SCHEMAS -------------------------
const interviewQuestionsFormSchema = z.object({
  industry: z.string().min(1, "Industry is required."),
  jobTitle: z.string().min(1, "Job title is required."),
  experienceLevel: z.string().min(1, "Experience level is required."),
  company: z.string().optional(),
});

const quizFormSchema = z.object({
  answers: z.array(z.object({
    question: z.string(),
    answer: z.string().min(1, "Please provide an answer."),
  }))
});
// ----------------------------------------------------

type QuizState = "form" | "quiz" | "analysis" | "answers";

interface QuestionGeneratorFormProps {
  jobTitle?: string;
  company?: string;
  industry?: string;
}

export function QuestionGeneratorForm({ jobTitle = "", company = "", industry = "" }: QuestionGeneratorFormProps) {
  const [generatedData, setGeneratedData] = useState<any | null>(null);
  const [analysisData, setAnalysisData] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [quizState, setQuizState] = useState<QuizState>("form");
  const { toast } = useToast();

  const form = useForm<z.infer<typeof interviewQuestionsFormSchema>>({
    resolver: zodResolver(interviewQuestionsFormSchema),
    defaultValues: { 
      industry: industry || "", 
      jobTitle: jobTitle || "", 
      experienceLevel: "", 
      company: company || "" 
    },
  });

  const quizMethods = useForm<z.infer<typeof quizFormSchema>>({
    resolver: zodResolver(quizFormSchema),
    defaultValues: { answers: [] }
  });
  const { fields } = useFieldArray({ control: quizMethods.control, name: "answers" });

  async function onGenerateSubmit(values: z.infer<typeof interviewQuestionsFormSchema>) {
    try {
      setIsLoading(true);
      setGeneratedData(null);

      const result = await generateInterviewQuestionsAction(values);

      setGeneratedData(result);
      quizMethods.reset({
        answers: result.questions.map((q: any) => ({ question: q.question, answer: "" }))
      });
      setQuizState("quiz");
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Could not generate questions." });
    } finally {
      setIsLoading(false);
    }
  }
  
  async function onQuizSubmit(values: z.infer<typeof quizFormSchema>) {
    try {
      setIsLoading(true);
      setAnalysisData(null);

      const analysisInput = {
        industry: form.getValues("industry"),
        jobTitle: form.getValues("jobTitle"),
        questionsAndAnswers: values.answers.map(a => ({ question: a.question, userAnswer: a.answer })),
      };
      
      const result = await analyzeInterviewAnswersAction(analysisInput);

      setAnalysisData(result);
      setQuizState("analysis");
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Could not analyze answers." });
    } finally {
      setIsLoading(false);
    }
  }
  
  const resetFlow = () => {
    form.reset({ industry: "", jobTitle: "", experienceLevel: "", company: "" });
    quizMethods.reset();
    setGeneratedData(null);
    setAnalysisData(null);
    setQuizState("form");
  };

  // ---------------- QUIZ STATE -------------------
  if (quizState === "quiz" && generatedData) {
    return (
      <FormProvider {...quizMethods}>
        <form onSubmit={quizMethods.handleSubmit(onQuizSubmit)} className="space-y-8">
          <header className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Your Interview Quiz</h2>
              <p className="text-muted-foreground">Answer the following questions to the best of your ability.</p>
            </div>
            <Button type="button" variant="outline" onClick={resetFlow}>
              <ArrowLeft className="mr-2 h-4 w-4"/> Start Over
            </Button>
          </header>
          {fields.map((field, index) => (
            <FormField
              key={field.id}
              control={quizMethods.control}
              name={`answers.${index}.answer`}
              render={({ field: f }) => (
                <FormItem>
                  <FormLabel className="text-lg">{`Question ${index + 1}: ${generatedData.questions[index].question}`}</FormLabel>
                  <FormControl>
                    <Textarea {...f} rows={5} placeholder="Type your answer here..." />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <Button type="submit" disabled={isLoading} className="w-full !mt-8">
            {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing...</> : <><ClipboardCheck className="mr-2 h-4 w-4" />Submit for Analysis</>}
          </Button>
        </form>
      </FormProvider>
    );
  }

  // ---------------- ANALYSIS STATE -------------------
  if (quizState === "analysis" && analysisData) {
    const chartData = analysisData.overallScores.map((score: any) => ({
      ...score,
      fullMark: 10,
    }));
    
    return (
      <div className="space-y-8">
        <header className="text-center">
          <h2 className="text-3xl font-bold text-primary">Your Performance Report</h2>
          <p className="text-muted-foreground mt-2">Here's a breakdown of your answers.</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <Card>
            <CardHeader>
              <CardTitle>Performance Scores</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={{}} className="mx-auto aspect-square h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={chartData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 10]} />
                    <Radar name="Your Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card className="bg-primary/5 h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary"/>Overall Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{analysisData.overallFeedback}</p>
            </CardContent>
          </Card>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 text-center">Question-by-Question Analysis</h3>
          <Accordion type="single" collapsible className="w-full">
            {analysisData.questionAnalyses.map((item: any, index: number) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-left">{`Question ${index + 1}: ${item.question}`}</AccordionTrigger>
                <AccordionContent>
                  <div className="p-4 bg-secondary/50 rounded-md mt-2 space-y-3">
                    <h4 className="font-semibold">Analysis</h4>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{item.analysis}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => setQuizState('answers')}><FileText className="mr-2 h-4 w-4"/>View Expert Answers</Button>
          <Button type="button" variant="outline" onClick={resetFlow}><ArrowLeft className="mr-2 h-4 w-4"/>Practice Again</Button>
        </div>
      </div>
    )
  }

  // ---------------- EXPERT ANSWERS STATE -------------------
  if (quizState === "answers" && generatedData) {
    return (
      <div className="space-y-8">
        <header className="text-center">
          <h2 className="text-2xl font-bold">Expert Answers</h2>
          <p className="text-muted-foreground mt-2">Compare your responses with these expert-level answers.</p>
        </header>
        <Accordion type="single" collapsible className="w-full">
          {generatedData.questions.map((qa: any, index: number) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-left">{`Question ${index + 1}: ${qa.question}`}</AccordionTrigger>
              <AccordionContent>
                <div className="p-4 bg-primary/5 rounded-md mt-2 space-y-3">
                  <h4 className="font-semibold flex items-center gap-2"><Lightbulb className="text-primary h-5 w-5" /> Sample Answer</h4>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{qa.answer}</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="text-center">
          <Button type="button" variant="outline" onClick={resetFlow}><ArrowLeft className="mr-2 h-4 w-4"/>Start Over</Button>
        </div>
      </div>
    )
  }

  // ---------------- FORM STATE -------------------
  return (
    <Card>
      <CardHeader>
        <CardTitle>Enter Your Details</CardTitle>
        <CardDescription>Get interview questions tailored for roles in India.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onGenerateSubmit)} className="space-y-6">
            <FormField
              control={form.control} name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Industry</FormLabel>
                  <FormControl><Input placeholder="e.g., E-commerce, FinTech" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control} name="jobTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Title</FormLabel>
                    <FormControl><Input placeholder="e.g., SDE-2, Product Manager" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control} name="experienceLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experience Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select your experience level" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="Entry-level">Fresher / Entry-level</SelectItem>
                        <SelectItem value="Mid-level">2-5 years</SelectItem>
                        <SelectItem value="Senior-level">5+ years</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control} name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company (Optional)</FormLabel>
                  <FormControl><Input placeholder="e.g., Flipkart, Zomato, TCS" {...field} /></FormControl>
                  <FormDescription>Get questions tailored to a specific company.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full !mt-8">
              {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating...</> : <><Wand2 className="mr-2 h-4 w-4" />Generate Questions</>}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
