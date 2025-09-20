"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { MapPin, Search, Briefcase } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { mockJobs, jobTypes, locations } from '@/lib/data';
import type { Job } from '@/lib/types';

export function JobListings() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [jobTypeFilter, setJobTypeFilter] = useState('all');

  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = locationFilter === 'all' || job.location === locationFilter;
      const matchesJobType = jobTypeFilter === 'all' || job.type === jobTypeFilter;
      return matchesSearch && matchesLocation && matchesJobType;
    });
  }, [searchTerm, locationFilter, jobTypeFilter]);

  return (
    <div className="space-y-8">
      <div className="p-6 bg-card border rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by title or company..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <Select onValueChange={setLocationFilter} defaultValue="all">
              <SelectTrigger>
                <MapPin className="mr-2 h-5 w-5 text-muted-foreground" />
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map(loc => <SelectItem key={loc} value={loc}>{loc}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Select onValueChange={setJobTypeFilter} defaultValue="all">
              <SelectTrigger>
                <Briefcase className="mr-2 h-5 w-5 text-muted-foreground" />
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {jobTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map((job: Job) => (
          <Card key={job.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline">{job.title}</CardTitle>
              <CardDescription>{job.company}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-2 h-4 w-4" />
                <span>{job.location}</span>
              </div>
              <p className="text-sm">{job.description}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <Badge variant={job.type === 'Full-time' ? 'default' : 'secondary'}>
                {job.type}
              </Badge>
               <Button asChild>
                <Link href={`/interview-prep?jobTitle=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}&industry=${encodeURIComponent(job.industry || '')}`}>
                  Prepare
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
        {filteredJobs.length === 0 && (
          <div className="col-span-full text-center py-12">
            <p className="text-muted-foreground">No jobs found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
