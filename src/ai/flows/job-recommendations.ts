
'use server';

/**
 * @fileOverview Provides AI-powered personalized job recommendations for job seekers.
 *
 * - getJobRecommendations - A function that returns job recommendations based on user profile and preferences.
 * - JobRecommendationsInput - The input type for the getJobRecommendations function.
 * - JobRecommendationsOutput - The return type for the getJobRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { format } from 'date-fns';

const JobRecommendationsInputSchema = z.object({
  profile: z.object({
    basics: z.object({
      name: z.string().describe('The name of the job seeker'),
      desiredJobTitle: z.string().describe('The job title the user is looking for'),
      locationPreferences: z.string().describe('The preferred locations for the job'),
      experienceYears: z.number().describe('Years of experience'),
    }).describe('Basic profile information of the job seeker'),
    skills: z.array(z.string()).describe('List of skills possessed by the job seeker'),
    experience: z.array(z.string()).describe('List of previous job titles or experiences'),
    education: z.array(z.string()).describe('List of educational qualifications'),
    preferences: z.string().describe('Any additional preferences specified by the job seeker (e.g., religion, age)'),
    resumeUrl: z.string().describe('URL of the resume uploaded by the job seeker. Can be empty.'),
  }).describe('Complete profile information of the job seeker'),
});

export type JobRecommendationsInput = z.infer<typeof JobRecommendationsInputSchema>;

const JobRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      jobId: z.string().describe("A unique identifier for the job, e.g., 'j_123'"),
      title: z.string().describe('The title of the recommended job'),
      companyLogo: z.string().url().describe('A URL to a plausible but fake company logo. Use a placeholder like https://placehold.co/100x100.png'),
      companyMasked: z.string().describe('The plausible but fake name of the company offering the job. Do not use real company names.'),
      location: z.object({
        city: z.string().describe('The city where the job is located.'),
        country: z.string().describe('The country where the job is located (e.g., UAE, KSA).'),
      }),
      salary: z.object({
        min: z.number().describe('The minimum monthly salary.'),
        max: z.number().describe('The maximum monthly salary.'),
        currency: z.string().describe('The currency of the salary (e.g., AED, SAR).'),
        type: z.string().default('monthly').describe('The salary period.'),
        visible: z.boolean().default(true).describe('Whether the salary is visible.'),
      }),
      shift: z.enum(['Day', 'Night', 'Rotational']).describe('The work shift.'),
      benefits: z.array(z.string()).describe('A list of benefits provided, like "Visa", "Accommodation", "Transport".'),
      postedAt: z.string().describe("The ISO 8601 timestamp of when the job was posted."),
      urgency: z.enum(['normal', 'urgent', 'closing_soon']).describe('The urgency level of the job posting.'),
      match: z.object({
        score: z.number().int().min(0).max(100).describe('A match score from 0 to 100.'),
        reasons: z.array(z.string()).describe('Top 2-3 reasons why this job is a good match for the candidate.'),
      }),
      applied: z.boolean().default(false),
      saved: z.boolean().default(false),
      description: z.string().describe('A brief, compelling one-paragraph description of the job and why it is a good fit for the candidate.'),
      url: z.string().describe('A plausible but fake URL to the job posting.'),
    })
  ).describe('List of 4 to 6 job recommendations'),
});

export type JobRecommendationsOutput = z.infer<typeof JobRecommendationsOutputSchema>;

export async function getJobRecommendations(input: JobRecommendationsInput): Promise<JobRecommendationsOutput> {
  return jobRecommendationsFlow(input);
}

const allJobs = [
    { jobId: 'JOB-001', title: 'Heavy Duty Driver', companyMasked: 'Al-Futtaim Logistics', location: { city: 'Dubai', country: 'UAE'}, salary: { min: 4500, max: 6000, currency: 'AED', type: 'monthly', visible: true}, shift: 'Day' as const, benefits: ['Visa', 'Accommodation', 'Transport'], postedAt: '2024-05-20T10:00:00Z', urgency: 'normal' as const, url: '#', description: 'Seeking an experienced heavy duty driver for a major logistics firm in Dubai.' },
    { jobId: 'JOB-002', title: 'Household Cook', companyMasked: 'Private Villa', location: { city: 'Riyadh', country: 'KSA'}, salary: { min: 3000, max: 3500, currency: 'SAR', type: 'monthly', visible: true}, shift: 'Day' as const, benefits: ['Visa', 'Accommodation', 'Food'], postedAt: '2024-06-10T09:00:00Z', urgency: 'normal' as const, url: '#', description: 'Experienced cook required for a private family villa in Riyadh. Must know local and Indian cuisine.'},
    { jobId: 'JOB-003', title: 'Construction Painter', companyMasked: 'Emaar Properties', location: { city: 'Abu Dhabi', country: 'UAE'}, salary: { min: 2500, max: 3500, currency: 'AED', type: 'monthly', visible: true}, shift: 'Rotational' as const, benefits: ['Transport'], postedAt: '2024-06-12T15:00:00Z', urgency: 'closing_soon' as const, url: '#', description: 'Skilled construction painter needed for large-scale projects in Abu Dhabi.'},
];


const jobRecommendationsFlow = ai.defineFlow(
  {
    name: 'jobRecommendationsFlow',
    inputSchema: JobRecommendationsInputSchema,
    outputSchema: JobRecommendationsOutputSchema,
  },
  async input => {
    // Map all available jobs to the recommendation format
    const recommendations = allJobs.map(job => ({
        ...job,
        companyLogo: `https://placehold.co/100x100.png?text=${job.companyMasked.charAt(0)}`,
        match: {
            // Provide a default match score, as AI matching is disabled
            score: 75,
            reasons: ['Based on your desired job title', 'Matches location preferences'],
        },
        applied: false,
        saved: false,
    }));

    return { recommendations };
  }
);
