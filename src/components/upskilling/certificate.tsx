'use client';

import { Rocket } from 'lucide-react';

interface CertificateProps {
    resource: {
        title: string;
        source: string;
    }
}

export function Certificate({ resource }: CertificateProps) {
    const currentDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="bg-white text-gray-800 border-4 border-primary/80 rounded-lg shadow-2xl p-10 font-serif relative">
            <div className="absolute top-8 left-8 right-8 bottom-8 border-2 border-secondary/80 rounded-md"></div>
            
            <div className="relative z-10 text-center space-y-6">
                <div className="flex justify-center items-center gap-3">
                    <Rocket className="h-12 w-12 text-primary" />
                    <h1 className="text-3xl font-bold text-primary font-headline tracking-wider">Career Ascent</h1>
                </div>

                <p className="text-lg uppercase tracking-widest text-muted-foreground">Certificate of Completion</p>

                <p className="text-xl">This certificate is proudly presented to</p>

                <p className="text-4xl font-bold font-headline text-primary border-b-2 border-secondary pb-2 inline">
                    Valued Learner
                </p>

                <p className="text-xl">for successfully completing the course</p>

                <h2 className="text-3xl font-semibold font-headline">
                    &ldquo;{resource.title}&rdquo;
                </h2>
                <p className="text-lg">from {resource.source}</p>

                <div className="flex justify-between items-end pt-8">
                    <div className="text-left">
                        <p className="border-t-2 border-gray-400 pt-2 text-sm text-gray-600 w-48">Date Issued</p>
                        <p className="font-semibold">{currentDate}</p>
                    </div>
                    <div className="text-right">
                        <p className="border-t-2 border-gray-400 pt-2 text-sm text-gray-600 w-48">Issuing Authority</p>
                        <p className="font-semibold font-headline">Career Ascent Learning</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
