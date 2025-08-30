

"use client";

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, MoreVertical } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useToast } from "@/hooks/use-toast";

const allMockJobs = [
    { id: 'job-1', title: 'Heavy Duty Driver' },
    { id: 'job-2', title: 'Construction Painter' },
    { id: 'job-3', title: 'Household Cook' },
];

const initialCandidates = {
    applied: [
        { id: 4, name: "Sunita S.", job: "Delivery Driver", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d", hasAgent: true },
        { id: 5, name: "Kumar P.", job: "AC Technician", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026705d", hasAgent: false },
        { id: 6, name: "Priya K.", job: "Housekeeper", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026706d", hasAgent: true },
    ],
    shortlisted: [
        { id: 1, name: "Ravi K.", job: "Heavy Duty Driver", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026701d", hasAgent: true },
        { id: 2, name: "Aisha B.", job: "Household Cook", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026702d", hasAgent: true },
    ],
    selected: [
        { id: 3, name: "Manoj V.", job: "Construction Painter", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026703d", hasAgent: true },
        { id: 7, name: "Zoya F.", job: "Graphic Designer", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026707d", hasAgent: false },
    ]
};

type Candidate = { id: number, name: string, job: string, avatar: string, hasAgent: boolean, status?: 'in_process' };
type CandidateStatus = keyof typeof initialCandidates;
type CandidateState = {
    applied: Candidate[];
    shortlisted: Candidate[];
    selected: Candidate[];
}

const CandidateCard = ({ candidate, status, onShortlist, onRemove, onSelect, onHire, onAssignAgent }: { 
    candidate: Candidate, 
    status: CandidateStatus, 
    onShortlist: (id: number) => void,
    onRemove: (id: number) => void,
    onSelect: (id: number) => void,
    onHire: (candidate: Candidate) => void,
    onAssignAgent: (candidate: Candidate) => void,
}) => (
    <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-3 flex items-center gap-3">
            <Avatar>
                <AvatarImage src={candidate.avatar} />
                <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <p className="font-semibold text-sm">{candidate.name}</p>
                <p className="text-xs text-muted-foreground">{candidate.job}</p>
            </div>
            {status === 'applied' ? (
                <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm"><Link href={`/recruiter/candidate/${candidate.id}`}>View Profile</Link></Button>
                    <Button variant="default" size="sm" onClick={() => onShortlist(candidate.id)}>Shortlist</Button>
                </div>
            ) : status === 'shortlisted' ? (
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => onRemove(candidate.id)}>Remove</Button>
                    <Button asChild variant="outline" size="sm"><Link href={`/recruiter/candidate/${candidate.id}`}>View Profile</Link></Button>
                    <Button variant="default" size="sm" onClick={() => onSelect(candidate.id)}>Select</Button>
                </div>
            ) : status === 'selected' ? (
                 <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm"><Link href={`/recruiter/candidate/${candidate.id}`}>View Profile</Link></Button>
                    {candidate.hasAgent ? (
                        candidate.status === 'in_process' ? (
                            <Button variant="secondary" size="sm" disabled>In Process</Button>
                        ) : (
                            <Button variant="default" size="sm" onClick={() => onHire(candidate)}>Hire Candidate</Button>
                        )
                    ) : (
                        <Button variant="secondary" size="sm" onClick={() => onAssignAgent(candidate)}>Assign Agent</Button>
                    )}
                </div>
            ) : null}
        </CardContent>
    </Card>
);


export default function JobCandidatePipelinePage() {
    const router = useRouter();
    const params = useParams();
    const jobId = params.jobId as string;
    const { toast } = useToast();
    
    const job = allMockJobs.find(j => j.id === jobId);
    const jobTitle = job ? job.title : "Candidate Pipeline";

    const [mockCandidates, setMockCandidates] = useState<CandidateState>(initialCandidates);
    const [activeTab, setActiveTab] = useState<CandidateStatus>('applied');
    
    const handleShortlist = (candidateId: number) => {
        const candidateToMove = mockCandidates.applied.find(c => c.id === candidateId);
        if (candidateToMove) {
            setMockCandidates(prevState => ({
                ...prevState,
                applied: prevState.applied.filter(c => c.id !== candidateId),
                shortlisted: [candidateToMove, ...prevState.shortlisted],
            }));
        }
    };
    
    const handleRemoveFromShortlist = (candidateId: number) => {
        const candidateToMove = mockCandidates.shortlisted.find(c => c.id === candidateId);
        if (candidateToMove) {
            setMockCandidates(prevState => ({
                ...prevState,
                shortlisted: prevState.shortlisted.filter(c => c.id !== candidateId),
                applied: [candidateToMove, ...prevState.applied],
            }));
        }
    };

    const handleSelect = (candidateId: number) => {
        const candidateToMove = mockCandidates.shortlisted.find(c => c.id === candidateId);
        if (candidateToMove) {
            setMockCandidates(prevState => ({
                ...prevState,
                shortlisted: prevState.shortlisted.filter(c => c.id !== candidateId),
                selected: [candidateToMove, ...prevState.selected],
            }));
        }
    };

    const handleHire = (candidate: Candidate) => {
        setMockCandidates(prevState => {
            const newSelected = prevState.selected.map(c => 
                c.id === candidate.id ? { ...c, status: 'in_process' as const } : c
            );
            return { ...prevState, selected: newSelected };
        });

        toast({
            title: "Hiring Process Initiated",
            description: `The candidate ${candidate.name} and their agent have been notified to proceed.`,
        });
    }

    const handleAssignAgent = (candidate: Candidate) => {
        toast({
            title: "Agent Assignment Required",
            description: `${candidate.name} is self-registered. Please assign a referral agent to proceed with hiring.`,
            variant: "default",
        });
    }

    const candidatesToShow = mockCandidates[activeTab];

    return (
        <div className="flex flex-col h-screen bg-background">
            <header className="p-4 border-b sticky top-0 bg-background/95 backdrop-blur-sm z-10">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={() => router.back()}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <h1 className="text-xl font-bold">{jobTitle}</h1>
                        <p className="text-sm text-muted-foreground">Applicant Status</p>
                    </div>
                </div>
            </header>

            <main className="flex-1 p-6 overflow-y-auto">
                 <div className="mb-6">
                    <div className="flex gap-2 p-1 bg-muted rounded-md">
                        {(Object.keys(mockCandidates) as CandidateStatus[]).map(status => (
                            <Button 
                                key={status}
                                variant={activeTab === status ? 'default' : 'ghost'}
                                onClick={() => setActiveTab(status)}
                                className="capitalize flex-1 justify-center"
                            >
                                {status} ({mockCandidates[status].length})
                            </Button>
                        ))}
                    </div>
                 </div>

                 <div className="space-y-4">
                    {candidatesToShow.length > 0 ? (
                        candidatesToShow.map(candidate => (
                            <CandidateCard 
                                key={candidate.id} 
                                candidate={candidate} 
                                status={activeTab} 
                                onShortlist={handleShortlist}
                                onRemove={handleRemoveFromShortlist}
                                onSelect={handleSelect}
                                onHire={handleHire}
                                onAssignAgent={handleAssignAgent}
                            />
                        ))
                    ) : (
                        <div className="text-center py-20 text-muted-foreground">
                            <p>No candidates in this stage.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
