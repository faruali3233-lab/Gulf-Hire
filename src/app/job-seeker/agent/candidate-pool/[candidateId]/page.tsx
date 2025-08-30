
"use client";

import { useRouter, useParams } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle } from "lucide-react";

// In a real app, you'd fetch candidate details based on params.candidateId
const mockCandidates: { [key: string]: { name: string; job: string } } = {
    'JS-183649': { name: 'Ravi Kumar', job: 'Heavy Duty Driver' },
};

export default function AgentCandidateStatusPage() {
    const router = useRouter();
    const params = useParams();
    const candidateId = params.candidateId as keyof typeof mockCandidates;
    const candidate = mockCandidates[candidateId];

    if (!candidate) {
        return (
             <div className="flex flex-col items-center justify-center h-full text-center p-8">
                <Card className="max-w-lg">
                    <CardHeader>
                        <CardTitle>Candidate Not Found</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>The candidate you are looking for does not exist or has not been hired.</p>
                    </CardContent>
                    <CardFooter>
                         <Button variant="outline" onClick={() => router.back()} className="gap-2 mx-auto">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Candidate Pool
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <Button variant="outline" onClick={() => router.back()} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Candidate Pool
            </Button>

            <Card className="max-w-lg mx-auto text-center">
                <CardHeader className="items-center">
                    <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                    <CardTitle>Candidate Selected!</CardTitle>
                    <CardDescription>The hiring process for this candidate has moved to the next stage.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div>
                        <p className="text-lg font-semibold">{candidate.name}</p>
                        <p className="text-sm text-muted-foreground">For Job: {candidate.job}</p>
                     </div>
                     <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-left">
                        <p className="font-semibold">Update:</p>
                        <p className="text-sm">Wakala has been received for {candidate.name}. The candidate can now proceed with their Phase-1 payment.</p>
                     </div>
                </CardContent>
                <CardFooter>
                    <p className="text-xs text-muted-foreground">The candidate has been notified of the next steps.</p>
                </CardFooter>
            </Card>
        </div>
    );
}
