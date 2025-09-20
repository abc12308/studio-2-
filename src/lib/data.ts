import type { Job } from './types';

export const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
export const locations = ['Remote', 'Bengaluru, KA', 'Mumbai, MH', 'Hyderabad, TS', 'Pune, MH', 'Gurugram, HR'];

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'SDE II (Full-Stack)',
    company: 'Flipkart',
    location: 'Bengaluru, KA',
    type: 'Full-time',
    description: 'Join India\'s leading e-commerce platform to build scalable solutions for millions of users.',
    industry: 'E-commerce'
  },
  {
    id: '2',
    title: 'Associate Product Manager',
    company: 'Tata Digital',
    location: 'Mumbai, MH',
    type: 'Full-time',
    description: 'Drive the product strategy for one of our new ventures in the digital ecosystem.',
    industry: 'Technology'
  },
  {
    id: '3',
    title: 'Senior UX Designer',
    company: 'Swiggy',
    location: 'Remote',
    type: 'Contract',
    description: 'Design delightful and intuitive experiences for our food delivery and quick commerce apps.',
    industry: 'Food Delivery'
  },
  {
    id: '4',
    title: 'Data Scientist - Machine Learning',
    company: 'Reliance Jio',
    location: 'Hyderabad, TS',
    type: 'Full-time',
    description: 'Work on cutting-edge ML models to personalize services for our vast user base.',
    industry: 'Telecommunications'
  },
  {
    id: '5',
    title: 'Digital Marketing Intern',
    company: 'Zomato',
    location: 'Gurugram, HR',
    type: 'Internship',
    description: 'Join a dynamic team to work on national marketing campaigns and content strategy.',
    industry: 'Food Delivery'
  },
   {
    id: '6',
    title: 'Backend Engineer (Java)',
    company: 'Infosys',
    location: 'Pune, MH',
    type: 'Full-time',
    description: 'Develop and maintain robust backend services for global financial clients.',
    industry: 'IT Services'
  },
];
