"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Briefcase,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Rocket,
  X,
  GraduationCap
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/resume-builder', label: 'Resume Builder', icon: FileText },
  { href: '/interview-prep', label: 'Interview Prep', icon: MessageSquare },
  { href: '/upskilling', label: 'Upskilling', icon: GraduationCap },
  { href: '/skills', label: 'Skills Assessment', icon: ClipboardCheck },
  { href: '/jobs', label: 'Job Search', icon: Briefcase },
];

function NavContent({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname();
  
  return (
    <nav className="flex flex-col gap-2 p-4">
      {navItems.map((item) => {
        const isActive = (item.href === '/' && pathname === '/') || (item.href !== '/' && pathname.startsWith(item.href));
        return (
          <Button
            key={item.href}
            variant={isActive ? 'secondary' : 'ghost'}
            className="justify-start gap-3"
            asChild
          >
            <Link href={item.href} onClick={onLinkClick}>
              <item.icon className={cn('h-5 w-5', isActive ? "text-primary" : "text-muted-foreground")} />
              <span>{item.label}</span>
            </Link>
          </Button>
        );
      })}
    </nav>
  );
}

function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 border-r bg-card">
      <div className="h-16 flex items-center px-6 border-b">
        <Link href="/" className="flex items-center gap-2">
          <Rocket className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold font-headline">Career Ascent</span>
        </Link>
      </div>
      <NavContent />
    </aside>
  );
}

function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <header className="flex lg:hidden items-center justify-between h-16 px-4 border-b bg-card">
        <Link href="/" className="flex items-center gap-2">
           <Rocket className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold font-headline">Career Ascent</span>
        </Link>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation</span>
          </Button>
        </SheetTrigger>
      </header>
      <SheetContent side="left" className="p-0 w-64 bg-card">
         <div className="h-16 flex items-center px-6 border-b">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <Rocket className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold font-headline">Career Ascent</span>
          </Link>
        </div>
        <NavContent onLinkClick={() => setIsOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}


export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <MobileNav />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
