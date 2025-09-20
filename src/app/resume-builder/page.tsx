
'use client';

import { useState } from 'react';
import { ResumeForm } from '@/components/resume/resume-form';
import { ResumePreview } from '@/components/resume/resume-preview';
import type { ResumeData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Printer, Palette, Upload } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type TemplateType = 'modern' | 'classic' | 'creative';

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      linkedin: '',
      profileImage: '',
    },
    summary: '',
    experiences: [
      {
        id: 1,
        jobTitle: '',
        company: '',
        startDate: '',
        endDate: '',
        description: '',
      },
    ],
    educations: [{ id: 1, school: '', degree: '', fieldOfStudy: '', gradDate: '' }],
    skills: [{ id: 1, name: '' }],
    tools: [{ id: 1, name: '' }],
    languages: [{ id: 1, name: '' }],
  });

  const [template, setTemplate] = useState<TemplateType>('modern');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setResumeData((prev) => ({
          ...prev,
          personalInfo: {
            ...prev.personalInfo,
            profileImage: reader.result as string,
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-theme(spacing.16))]">
      <header className="bg-background border-b z-10">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold font-headline text-primary">
              Resume Builder
            </h1>
            <p className="text-sm text-muted-foreground">
              Create a professional resume that stands out.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <label className="cursor-pointer">
                <Upload className="mr-2 h-4 w-4" />
                Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Palette className="mr-2 h-4 w-4" />
                  Template
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setTemplate('modern')}>
                  Modern
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTemplate('classic')}>
                  Classic
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTemplate('creative')}>
                  Creative
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button onClick={() => window.print()}>
              <Printer className="mr-2 h-4 w-4" />
              Print / Save
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 grid md:grid-cols-2 lg:grid-cols-5 gap-4 overflow-hidden">
        <div className="lg:col-span-2 overflow-y-auto p-4 bg-white w-full">
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        </div>

        <div className="lg:col-span-3 overflow-y-auto bg-muted/40 p-8 print-container flex justify-center">
            <ResumePreview resumeData={resumeData} template={template} />
        </div>
      </div>
    </div>
  );
}