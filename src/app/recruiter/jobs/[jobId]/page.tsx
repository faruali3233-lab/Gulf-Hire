
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, MoreVertical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const mockCandidates = {
    applied: [
        { id: 4, name: "Sunita S.", job: "Delivery Driver", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
        { id: 5, name: "Kumar P.", job: "AC Technician", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026705d" },
        { id: 6, name: "Priya K.", job: "Housekeeper", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026706d" },
    ],
    shortlisted: [
        { id: 1, name: "Ravi K.", job: "Heavy Duty Driver", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026701d" },
        { id: 2, name: "Aisha B.", job: "Household Cook", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026702d" },
    ],
    selected: [
        { id: 3, name: "Manoj V.", job: "Construction Painter", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026703d" },
    ]
};

const CandidateCard = ({ candidate }: { candidate: { id: number, name: string, job: string, avatar: string } }) => (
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
            <Button variant="ghost" size="icon" className="shrink-0">
                <MoreVertical className="h-4 w-4" />
            </Button>
        </CardContent>
    </Card>
);

const PipelineColumn = ({ title, candidates }: { title: string, candidates: any[] }) => (
    <div className="bg-muted/50 rounded-lg flex-1">
        <h3 className="font-semibold p-3 border-b text-sm">{title} ({candidates.length})</h3>
        <div className="p-3 space-y-3 overflow-y-auto">
            {candidates.length > 0 ? (
                candidates.map(candidate => <CandidateCard key={candidate.id} candidate={candidate} />)
            ) : (
                <div className="text-center py-10 text-xs text-muted-foreground">
                    <p>No candidates in this stage.</p>
                </div>
            )}
        </div>
    </div>
);

export default function JobCandidatePipelinePage({ params }: { params: { jobId: string } }) {
    const router = useRouter();
    const jobTitle = "Heavy Duty Driver"; // Mock data, replace with actual job title based on jobId

    return (
        <div className="flex flex-col h-screen bg-background">
            <header className="p-4 border-b sticky top-0 bg-background/95 backdrop-blur-sm z-10">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={() => router.back()}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <h1 className="text-xl font-bold">Candidate Pipeline</h1>
                        <p className="text-sm text-muted-foreground">For job: {jobTitle}</p>
                    </div>
                </div>
            </header>

            <main className="flex-1 p-6 overflow-y-auto">
                <div className="flex gap-6 h-full">
                    <PipelineColumn title="Applied" candidates={mockCandidates.applied} />
                    <PipelineColumn title="Shortlisted" candidates={mockCandidates.shortlisted} />
                    <PipelineColumn title="Selected" candidates={mockCandidates.selected} />
                </div>
            </main>
        </div>
    );
}
