

'use client';

import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Linkedin, Briefcase, GraduationCap, Sparkles, Languages, Wrench, Cog } from 'lucide-react';
import type { TemplateType } from '@/app/resume-builder/page';
import Image from 'next/image';

interface ResumePreviewProps {
  resumeData: ResumeData;
  template: TemplateType;
}

const Section = ({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) => (
  <section>
    <h2 className="text-xl font-bold font-headline mb-3 pb-1 flex items-center gap-2 text-primary border-b-2 border-secondary">
      {icon} {title}
    </h2>
    {children}
  </section>
);

const ModernTemplate = ({ resumeData }: { resumeData: ResumeData }) => {
  const { personalInfo, summary, experiences, educations, skills, tools, languages } = resumeData;
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-[210mm] min-h-[297mm] mx-auto text-gray-800 print:shadow-none print:rounded-none font-body">
        <header className="flex items-center gap-6 border-b-2 border-primary pb-4 mb-6">
            {personalInfo.profileImage && (
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-primary shadow-md">
                    <Image src={personalInfo.profileImage} alt="Profile" layout="fill" objectFit="cover" />
                </div>
            )}
            <div>
                <h1 className="text-4xl font-bold font-headline text-primary tracking-wide">{personalInfo.fullName || 'Your Name'}</h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-gray-600">
                    {personalInfo.email && <div className="flex items-center gap-1.5"><Mail className="h-4 w-4 text-primary/80" /><span>{personalInfo.email}</span></div>}
                    {personalInfo.phone && <div className="flex items-center gap-1.5"><Phone className="h-4 w-4 text-primary/80" /><span>{personalInfo.phone}</span></div>}
                    {personalInfo.linkedin && <div className="flex items-center gap-1.5"><Linkedin className="h-4 w-4 text-primary/80" /><span>{personalInfo.linkedin}</span></div>}
                </div>
            </div>
      </header>
      <main className="space-y-6">
        {summary && (
          <Section title="Professional Summary" icon={<Sparkles />}>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{summary}</p>
          </Section>
        )}
        {experiences.some(exp => exp.jobTitle) && (
          <Section title="Work Experience" icon={<Briefcase />}>
            <div className="space-y-4">
              {experiences.map(exp => exp.jobTitle && (
                <div key={exp.id} className="text-sm">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-base">{exp.jobTitle || "Job Title"}</h3>
                    <p className="font-mono text-xs text-gray-500">{exp.startDate || "Start"} - {exp.endDate || "End"}</p>
                  </div>
                  <p className="italic text-gray-700">{exp.company || "Company Name"}</p>
                  <div className="mt-1 text-gray-600 leading-snug whitespace-pre-wrap prose prose-sm max-w-none">{exp.description || "Your responsibilities and achievements."}</div>
                </div>
              ))}
            </div>
          </Section>
        )}
        {educations.some(edu => edu.school) && (
          <Section title="Education" icon={<GraduationCap />}>
            <div className="space-y-2">
              {educations.map(edu => edu.school && (
                <div key={edu.id} className="text-sm">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-base">{edu.degree || "Degree"}</h3>
                    <p className="font-mono text-xs text-gray-500">{edu.gradDate || "Graduation Date"}</p>
                  </div>
                  <p className="italic text-gray-700">{edu.school || "School Name"}</p>
                  <p className="text-gray-600">{edu.fieldOfStudy || "Field of Study"}</p>
                </div>
              ))}
            </div>
          </Section>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.some(skill => skill.name) && (
              <Section title="Skills" icon={<Cog />}>
                  <div className="flex flex-wrap gap-2">
                      {skills.map(skill => skill.name && (
                          <span key={skill.id} className="bg-secondary text-secondary-foreground text-xs font-medium px-3 py-1 rounded-full">
                              {skill.name}
                          </span>
                      ))}
                  </div>
              </Section>
          )}
          {tools.some(tool => tool.name) && (
              <Section title="Tools" icon={<Wrench />}>
                  <div className="flex flex-wrap gap-2">
                      {tools.map(tool => tool.name && (
                          <span key={tool.id} className="bg-secondary text-secondary-foreground text-xs font-medium px-3 py-1 rounded-full">
                              {tool.name}
                          </span>
                      ))}
                  </div>
              </Section>
          )}
        </div>
        {languages.some(lang => lang.name) && (
            <Section title="Languages" icon={<Languages />}>
                <div className="flex flex-wrap gap-2">
                    {languages.map(lang => lang.name && (
                        <span key={lang.id} className="bg-secondary text-secondary-foreground text-xs font-medium px-3 py-1 rounded-full">
                            {lang.name}
                        </span>
                    ))}
                </div>
            </Section>
        )}
      </main>
    </div>
  );
};

const ClassicTemplate = ({ resumeData }: { resumeData: ResumeData }) => {
    const { personalInfo, summary, experiences, educations, skills, tools, languages } = resumeData;
    return (
      <div className="bg-white rounded-lg shadow-lg p-10 w-full max-w-[210mm] min-h-[297mm] mx-auto text-gray-900 print:shadow-none print:rounded-none font-serif">
        <header className="text-center mb-8">
          {personalInfo.profileImage && (
              <div className="mx-auto mb-4 relative w-32 h-32 rounded-full overflow-hidden border-2 border-gray-300 shadow-sm">
                  <Image src={personalInfo.profileImage} alt="Profile" layout="fill" objectFit="cover" />
              </div>
          )}
          <h1 className="text-3xl font-bold tracking-widest uppercase">{personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-sm mt-2">
            {personalInfo.email}{personalInfo.phone && ` | ${personalInfo.phone}`}{personalInfo.linkedin && ` | ${personalInfo.linkedin}`}
          </p>
        </header>
        <main className="space-y-6">
          {summary && (
            <section>
              <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-2">Summary</h2>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{summary}</p>
            </section>
          )}
          {experiences.some(exp => exp.jobTitle) && (
            <section>
              <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-3">Experience</h2>
              <div className="space-y-4">
                {experiences.map(exp => exp.jobTitle && (
                  <div key={exp.id} className="text-sm">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-semibold text-base">{exp.jobTitle || "Job Title"}</h3>
                      <p className="text-xs text-gray-600">{exp.startDate || "Start"} - {exp.endDate || "End"}</p>
                    </div>
                    <p className="italic text-gray-800">{exp.company || "Company Name"}</p>
                    <ul className="mt-1 list-disc list-inside text-gray-700 leading-snug space-y-1 whitespace-pre-wrap">
                      {exp.description?.split('\n').map((line, i) => line && <li key={i}>{line}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
          {educations.some(edu => edu.school) && (
            <section>
              <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-3">Education</h2>
              <div className="space-y-2">
                {educations.map(edu => edu.school && (
                  <div key={edu.id} className="text-sm">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-semibold text-base">{edu.degree || "Degree"}, <span className="font-normal">{edu.fieldOfStudy || "Field of Study"}</span></h3>
                      <p className="text-xs text-gray-600">{edu.gradDate || "Date"}</p>
                    </div>
                    <p className="italic text-gray-800">{edu.school || "School Name"}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {skills.some(skill => skill.name) && (
            <section>
              <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-3">Skills</h2>
              <p className="text-sm">
                {skills.map(skill => skill.name).filter(Boolean).join(' • ')}
              </p>
            </section>
          )}
          {tools.some(tool => tool.name) && (
            <section>
              <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-3">Tools</h2>
              <p className="text-sm">
                {tools.map(tool => tool.name).filter(Boolean).join(' • ')}
              </p>
            </section>
          )}
          {languages.some(lang => lang.name) && (
            <section>
              <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-3">Languages</h2>
              <p className="text-sm">
                {languages.map(lang => lang.name).filter(Boolean).join(' • ')}
              </p>
            </section>
          )}
        </main>
      </div>
    );
};

const CreativeTemplate = ({ resumeData }: { resumeData: ResumeData }) => {
    const { personalInfo, summary, experiences, educations, skills, tools, languages } = resumeData;
    return (
      <div className="bg-white rounded-lg shadow-lg w-full max-w-[210mm] min-h-[297mm] mx-auto text-gray-800 print:shadow-none print:rounded-none font-sans flex">
        <aside className="w-1/3 bg-accent/10 p-6 flex flex-col gap-8">
          <header className="text-left">
            {personalInfo.profileImage && (
                <div className="relative w-32 h-32 rounded-full overflow-hidden mx-auto border-4 border-white shadow-lg mb-4">
                    <Image src={personalInfo.profileImage} alt="Profile" layout="fill" objectFit="cover" />
                </div>
            )}
            <h1 className="text-3xl font-bold font-headline text-primary text-center tracking-tight">{personalInfo.fullName || 'Your Name'}</h1>
          </header>
          <div className="space-y-4 text-sm text-center">
              {personalInfo.email && <div className="flex items-center justify-center gap-2"><Mail className="h-4 w-4 text-primary" /><span>{personalInfo.email}</span></div>}
              {personalInfo.phone && <div className="flex items-center justify-center gap-2"><Phone className="h-4 w-4 text-primary" /><span>{personalInfo.phone}</span></div>}
              {personalInfo.linkedin && <div className="flex items-center justify-center gap-2"><Linkedin className="h-4 w-4 text-primary" /><span>{personalInfo.linkedin}</span></div>}
          </div>
          {skills.some(skill => skill.name) && (
            <section>
              <h2 className="text-lg font-bold font-headline text-primary mb-2 flex items-center gap-2"><Cog />Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => skill.name && (
                  <span key={skill.id} className="bg-primary/10 text-primary-foreground/90 text-xs font-medium px-2 py-1 rounded-md">{skill.name}</span>
                ))}
              </div>
            </section>
          )}
          {tools.some(tool => tool.name) && (
            <section>
              <h2 className="text-lg font-bold font-headline text-primary mb-2 flex items-center gap-2"><Wrench />Tools</h2>
              <div className="flex flex-wrap gap-2">
                {tools.map(tool => tool.name && (
                  <span key={tool.id} className="bg-primary/10 text-primary-foreground/90 text-xs font-medium px-2 py-1 rounded-md">{tool.name}</span>
                ))}
              </div>
            </section>
          )}
          {educations.some(edu => edu.school) && (
            <section>
              <h2 className="text-lg font-bold font-headline text-primary mb-2 flex items-center gap-2"><GraduationCap />Education</h2>
              <div className="space-y-3">
                {educations.map(edu => edu.school && (
                  <div key={edu.id} className="text-sm">
                    <h3 className="font-semibold">{edu.degree || "Degree"}</h3>
                    <p className="text-gray-700">{edu.school || "School"}</p>
                    <p className="text-xs text-gray-600">{edu.gradDate || "Date"}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {languages.some(lang => lang.name) && (
            <section>
              <h2 className="text-lg font-bold font-headline text-primary mb-2 flex items-center gap-2"><Languages />Languages</h2>
              <div className="flex flex-col gap-1">
                {languages.map(lang => lang.name && (
                  <span key={lang.id} className="text-sm">{lang.name}</span>
                ))}
              </div>
            </section>
          )}
        </aside>
        <main className="w-2/3 p-8 space-y-6 bg-white">
          {summary && (
            <section>
              <h2 className="text-2xl font-bold font-headline text-primary/90 mb-2 flex items-center gap-2"><Sparkles className="h-5 w-5"/>Summary</h2>
              <p className="text-sm leading-relaxed border-l-4 border-accent/30 pl-4 whitespace-pre-wrap">{summary}</p>
            </section>
          )}
          {experiences.some(exp => exp.jobTitle) && (
            <section>
              <h2 className="text-2xl font-bold font-headline text-primary/90 mb-3 flex items-center gap-2"><Briefcase className="h-5 w-5"/>Experience</h2>
              <div className="space-y-4 border-l-2 border-primary/20 pl-6">
                {experiences.map(exp => exp.jobTitle && (
                  <div key={exp.id} className="text-sm relative">
                     <div className="absolute -left-[1.9rem] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-white"></div>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-base">{exp.jobTitle || "Job Title"}</h3>
                      <p className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</p>
                    </div>
                    <p className="italic text-gray-700">{exp.company || "Company"}</p>
                    <div className="mt-1 text-gray-600 leading-snug whitespace-pre-wrap prose prose-sm max-w-none">{exp.description || "Description"}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    );
};


export function ResumePreview({ resumeData, template }: ResumePreviewProps) {
  switch (template) {
    case 'classic':
      return <ClassicTemplate resumeData={resumeData} />;
    case 'creative':
      return <CreativeTemplate resumeData={resumeData} />;
    case 'modern':
    default:
      return <ModernTemplate resumeData={resumeData} />;
  }
}