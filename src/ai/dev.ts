'use server';

import {config} from 'dotenv';
config();

import '@/ai/flows/recommend-personalized-upskilling-resources.ts';
import '@/ai/flows/generate-tailored-interview-questions.ts';
import '@/ai/flows/generate-resume-summary.ts';
import '@/ai/flows/analyze-interview-answers.ts';
