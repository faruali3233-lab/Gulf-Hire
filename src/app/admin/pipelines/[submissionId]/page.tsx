
"use client";

import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, CheckCircle, Circle, FileText, HandCoins, Plane, UserCheck, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockSubmissionDetails = {
    'SUB-001': { candidate: 'Ravi Kumar', job: 'Heavy Duty Driver', recruiter: 'Al-Futtaim', agent: 'Sanjay Patel', stage: 'Shortlisted' },
    'SUB-002': { candidate: 'Aisha Begum', job: 'Household Cook', recruiter: 'Private Villa', agent: 'Sanjay Patel', stage: 'Applied' },
    'SUB-003': { candidate: 'Manoj Verma', job: 'Construction Painter', recruiter: 'Emaar', agent: 'Sanjay Patel', stage: 'Selected' },
    'SUB-004': { candidate: 'Sunita Patil', job: 'Nanny', recruiter: 'Private Villa', agent: 'Sanjay Patel', stage: 'Hired' },
};

const timelineEvents = [
  { status: 'completed', title: 'Job Posted by Recruiter', date: '2024-08-01', icon: <Briefcase /> },
  { status: 'completed', title: 'Candidate Selected by Recruiter', date: '2024-08-10', icon: <UserCheck /> },
  { status: 'completed', title: 'Candidate Locked Job (Interest Fee Paid)', date: '2024-08-11', icon: <HandCoins /> },
  { status: 'completed', title: 'Candidate Medicals Uploaded', date: '2024-08-15', icon: <FileText /> },
  { status: 'completed', title: 'Recruiter Uploaded Wakala', date: '2024-08-20', icon: <FileText /> },
  { status: 'completed', title: 'Job Seeker Phase-1 Payment Done', date: '2024-08-22', icon: <HandCoins /> },
  { status: 'completed', title: 'Agent Received Payment', date: '2024-08-23', icon: <HandCoins /> },
  { status: 'inprogress', title: 'Visa Stamping & Ticket Booking', date: 'In Progress', icon: <FileText /> },
  { status: 'pending', title: 'Candidate Arrived at Destination', date: null, icon: <Plane /> },
];

const TimelineItem = ({ event, isLast }: { event: (typeof timelineEvents)[0], isLast: boolean }) => {
    const isCompleted = event.status === 'completed';
    const isInProgress = event.status === 'inprogress';

    return (
        <div className="flex items-start">
            <div className="flex flex-col items-center mr-4">
                <div className={cn("flex items-center justify-center h-10 w-10 rounded-full",
                    isCompleted ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'
                )}>
                    {isCompleted ? <CheckCircle className="h-5 w-5" /> : event.icon}
                </div>
                {!isLast && <div className={cn("w-px h-16 mt-2", isCompleted ? "bg-green-500" : "bg-border")}></div>}
            </div>
            <div className="pt-1.5">
                <h4 className={cn("font-semibold", !isCompleted && !isInProgress && "text-muted-foreground")}>{event.title}</h4>
                <p className="text-sm text-muted-foreground">{event.date}</p>
            </div>
        </div>
    );
};


export default function SubmissionDetailPage() {
    const router = useRouter();
    const params = useParams();
    const submissionId = params.submissionId as string;
    const submission = mockSubmissionDetails[submissionId as keyof typeof mockSubmissionDetails];

    if (!submission) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Submission Not Found</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The submission with ID "{submissionId}" could not be found.</p>
                    <Button variant="outline" onClick={() => router.back()} className="mt-4">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Pipelines
                    </Button>
                </CardContent>
            </Card>
        );
    }
    
    return (
        <div className="space-y-6 p-4 md:p-8">
            <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Pipelines
            </Button>

            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-12 w-12"><AvatarFallback>{submission.candidate.charAt(0)}</AvatarFallback></Avatar>
                    <div>
                        <CardTitle>{submission.candidate}</CardTitle>
                        <CardDescription>
                            {submission.job} for {submission.recruiter} (via {submission.agent})
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <h3 className="text-lg font-semibold mb-4">Hiring Workflow Timeline</h3>
                    <div>
                        {timelineEvents.map((event, index) => (
                            <TimelineItem 
                                key={index} 
                                event={event} 
                                isLast={index === timelineEvents.length - 1} 
                            />
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

