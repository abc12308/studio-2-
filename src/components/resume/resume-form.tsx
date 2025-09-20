
"use client";

import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { PlusCircle, Trash2, Wand2, Loader2 } from "lucide-react";
import { generateResumeSummaryAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { ResumeData } from '@/lib/types';

interface ResumeFormProps {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
}

export function ResumeForm({ resumeData, setResumeData }: ResumeFormProps) {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const handlePersonalInfoChange = (field: string, value: string) => {
    setResumeData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));
  };

  const handleSummaryChange = (value: string) => {
    setResumeData(prev => ({ ...prev, summary: value }));
  };
  
  const handleExperienceChange = (id: number, field: string, value: string) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => exp.id === id ? { ...exp, [field]: value } : exp),
    }));
  };
  
  const handleEducationChange = (id: number, field: string, value: string) => {
    setResumeData(prev => ({
      ...prev,
      educations: prev.educations.map(edu => edu.id === id ? { ...edu, [field]: value } : edu),
    }));
  };

  const handleSkillChange = (id: number, value: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(skill => skill.id === id ? { ...skill, name: value } : skill),
    }));
  };
  
  const handleToolChange = (id: number, value: string) => {
    setResumeData(prev => ({
      ...prev,
      tools: prev.tools.map(tool => tool.id === id ? { ...tool, name: value } : tool),
    }));
  };

  const handleLanguageChange = (id: number, value: string) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.map(lang => lang.id === id ? { ...lang, name: value } : lang),
    }));
  };

  const addExperience = () => setResumeData(prev => ({ ...prev, experiences: [...prev.experiences, { id: Date.now(), jobTitle: '', company: '', startDate: '', endDate: '', description: '' }] }));
  const removeExperience = (id: number) => setResumeData(prev => ({ ...prev, experiences: prev.experiences.filter(exp => exp.id !== id) }));
  
  const addEducation = () => setResumeData(prev => ({ ...prev, educations: [...prev.educations, { id: Date.now(), school: '', degree: '', fieldOfStudy: '', gradDate: '' }] }));
  const removeEducation = (id: number) => setResumeData(prev => ({ ...prev, educations: prev.educations.filter(edu => edu.id !== id) }));
  
  const addSkill = () => setResumeData(prev => ({ ...prev, skills: [...prev.skills, { id: Date.now(), name: '' }] }));
  const removeSkill = (id: number) => setResumeData(prev => ({ ...prev, skills: prev.skills.filter(skill => skill.id !== id) }));
  
  const addTool = () => setResumeData(prev => ({ ...prev, tools: [...prev.tools, { id: Date.now(), name: '' }] }));
  const removeTool = (id: number) => setResumeData(prev => ({ ...prev, tools: prev.tools.filter(tool => tool.id !== id) }));
  
  const addLanguage = () => setResumeData(prev => ({ ...prev, languages: [...prev.languages, { id: Date.now(), name: '' }] }));
  const removeLanguage = (id: number) => setResumeData(prev => ({ ...prev, languages: prev.languages.filter(lang => lang.id !== id) }));

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    const result = await generateResumeSummaryAction({
      summary: resumeData.summary,
    });
    setIsGenerating(false);

    if (result && "summary" in result) {
      handleSummaryChange(result.summary || '');
       toast({
        title: "Summary Generated!",
        description: "Your AI-powered resume summary has been created.",
      });
    } else if (result && "error" in result) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: result.error,
      });
    } else {
        toast({
            variant: "destructive",
            title: "An unexpected error occurred",
            description: "Could not generate resume summary.",
        });
    }
  };

  return (
    <div className="w-full">
        <Accordion type="multiple" defaultValue={['item-1', 'item-2', 'item-3', 'item-4', 'item-5', 'item-6', 'item-7']} className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className='font-headline text-lg'>Personal Information</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" placeholder="e.g., Priya Kumar" value={resumeData.personalInfo.fullName} onChange={e => handlePersonalInfoChange('fullName', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="e.g., priya.kumar@example.com" value={resumeData.personalInfo.email} onChange={e => handlePersonalInfoChange('email', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" placeholder="e.g., +91 98765 43210" value={resumeData.personalInfo.phone} onChange={e => handlePersonalInfoChange('phone', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn Profile</Label>
                <Input id="linkedin" placeholder="e.g., linkedin.com/in/priyakumar" value={resumeData.personalInfo.linkedin} onChange={e => handlePersonalInfoChange('linkedin', e.target.value)} />
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className='font-headline text-lg'>Professional Summary</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <Label htmlFor="summary" className="sr-only">Summary</Label>
              <Textarea
                id="summary"
                placeholder="A brief summary of your professional background, or let AI generate one for you..."
                value={resumeData.summary}
                onChange={(e) => handleSummaryChange(e.target.value)}
                rows={8}
                className="text-base"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={handleGenerateSummary}
                disabled={isGenerating}
              >
                {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                {resumeData.summary ? 'Improve with AI' : 'Generate with AI'}
              </Button>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className='font-headline text-lg'>Work Experience</AccordionTrigger>
            <AccordionContent className="space-y-6 pt-4">
              {resumeData.experiences.map((exp) => (
                <div key={exp.id} className="p-4 border rounded-lg space-y-4 relative bg-card">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Job Title</Label>
                      <Input placeholder="Software Engineer" value={exp.jobTitle} onChange={e => handleExperienceChange(exp.id, 'jobTitle', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Company</Label>
                      <Input placeholder="Tech Corp" value={exp.company} onChange={e => handleExperienceChange(exp.id, 'company', e.target.value)} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Input type="text" placeholder="Jan 2022" value={exp.startDate} onChange={e => handleExperienceChange(exp.id, 'startDate', e.target.value)}/>
                    </div>
                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Input type="text" placeholder="Present" value={exp.endDate} onChange={e => handleExperienceChange(exp.id, 'endDate', e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea placeholder="Describe your responsibilities and achievements. Use bullet points for clarity." value={exp.description} onChange={e => handleExperienceChange(exp.id, 'description', e.target.value)} rows={4} />
                  </div>
                  {resumeData.experiences.length > 1 && (
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive hover:bg-destructive/10" onClick={() => removeExperience(exp.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button variant="outline" onClick={addExperience}><PlusCircle className="mr-2 h-4 w-4" /> Add Experience</Button>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-4">
            <AccordionTrigger className='font-headline text-lg'>Education</AccordionTrigger>
            <AccordionContent className="space-y-6 pt-4">
              {resumeData.educations.map((edu) => (
                <div key={edu.id} className="p-4 border rounded-lg space-y-4 relative bg-card">
                  <div className="space-y-2">
                      <Label>School/University</Label>
                      <Input placeholder="University of Technology" value={edu.school} onChange={e => handleEducationChange(edu.id, 'school', e.target.value)} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Degree</Label>
                      <Input placeholder="Bachelor of Science" value={edu.degree} onChange={e => handleEducationChange(edu.id, 'degree', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Field of Study</Label>
                      <Input placeholder="Computer Science" value={edu.fieldOfStudy} onChange={e => handleEducationChange(edu.id, 'fieldOfStudy', e.target.value)} />
                    </div>
                  </div>
                   <div className="space-y-2">
                      <Label>Graduation Date</Label>
                      <Input type="text" placeholder="May 2021" value={edu.gradDate} onChange={e => handleEducationChange(edu.id, 'gradDate', e.target.value)} />
                    </div>
                  {resumeData.educations.length > 1 && (
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive hover:bg-destructive/10" onClick={() => removeEducation(edu.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button variant="outline" onClick={addEducation}><PlusCircle className="mr-2 h-4 w-4" /> Add Education</Button>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-5">
            <AccordionTrigger className='font-headline text-lg'>Skills</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {resumeData.skills.map((skill) => (
                  <div key={skill.id} className="flex items-center">
                    <Input placeholder="JavaScript" value={skill.name} onChange={e => handleSkillChange(skill.id, e.target.value)} />
                     {resumeData.skills.length > 1 && (
                      <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => removeSkill(skill.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <Button variant="outline" onClick={addSkill}><PlusCircle className="mr-2 h-4 w-4" /> Add Skill</Button>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6">
            <AccordionTrigger className='font-headline text-lg'>Tools</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {resumeData.tools.map((tool) => (
                  <div key={tool.id} className="flex items-center">
                    <Input placeholder="Figma" value={tool.name} onChange={e => handleToolChange(tool.id, e.target.value)} />
                     {resumeData.tools.length > 1 && (
                      <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => removeTool(tool.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <Button variant="outline" onClick={addTool}><PlusCircle className="mr-2 h-4 w-4" /> Add Tool</Button>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7">
            <AccordionTrigger className='font-headline text-lg'>Languages</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {resumeData.languages.map((language) => (
                  <div key={language.id} className="flex items-center">
                    <Input placeholder="English" value={language.name} onChange={e => handleLanguageChange(language.id, e.target.value)} />
                     {resumeData.languages.length > 1 && (
                      <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => removeLanguage(language.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <Button variant="outline" onClick={addLanguage}><PlusCircle className="mr-2 h-4 w-4" /> Add Language</Button>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
    </div>
  );
}
