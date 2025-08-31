
"use client";

import { useRouter, useParams } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Briefcase, ShieldCheck, Mail, Phone, Calendar, Landmark } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const mockCandidates: { [key: string]: any } = {
    'JS-582912': { id: 'JS-582912', name: 'Sunil Sharma', role: 'Plumber', verified: true, registeredDate: '2024-08-20', age: 32, religion: 'Hindu', phone: '+91 9876543210' },
    'JS-673821': { id: 'JS-673821', name: 'Kavita Singh', role: 'House Maid', verified: true, registeredDate: '2024-08-18', age: 28, religion: 'Hindu', phone: '+91 9876543211' },
    'JS-784910': { id: 'JS-784910', name: 'Rajesh Kumar', role: 'Electrician', verified: false, registeredDate: '2024-08-15', age: 35, religion: 'Hindu', phone: '+91 9876543212' },
};

const DetailRow = ({ label, value, icon }: { label: string, value: string | number, icon: React.ReactNode }) => (
    <div className="flex items-start gap-4 py-2">
        <div className="text-muted-foreground">{icon}</div>
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="font-medium">{value}</p>
        </div>
    </div>
);


export default function SubAgentCandidateProfilePage() {
    const router = useRouter();
    const params = useParams();
    const candidateId = params.candidateId as string;
    const candidate = mockCandidates[candidateId];

    if (!candidate) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Candidate Not Found</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The candidate you are looking for does not exist in your referrals.</p>
                     <Button variant="outline" onClick={() => router.back()} className="mt-4 gap-2">
                        <ArrowLeft className="h-4 w-4" />
                        Back to My Candidates
                    </Button>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-6">
             <Button variant="outline" onClick={() => router.back()} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to My Candidates
            </Button>
            <Card>
                <CardHeader className="border-b">
                     <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={`https://i.pravatar.cc/150?u=${candidate.id}`} />
                            <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-2xl">{candidate.name}</CardTitle>
                            <CardDescription>{candidate.role}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-4">
                        <h3 className="font-semibold flex items-center gap-2 text-primary"><User /> Personal Information</h3>
                        <DetailRow label="Candidate ID" value={candidate.id} icon={<Landmark className="h-4 w-4" />} />
                        <DetailRow label="Phone Number" value={candidate.phone} icon={<Phone className="h-4 w-4" />} />
                        <DetailRow label="Age" value={candidate.age} icon={<Calendar className="h-4 w-4" />} />
                     </div>
                     <div className="space-y-4">
                        <h3 className="font-semibold flex items-center gap-2 text-primary"><ShieldCheck /> Verification Status</h3>
                         <div className="flex items-center gap-2">
                           <p className="text-sm">KYC Status:</p>
                           <Badge variant={candidate.verified ? 'default' : 'destructive'}>
                                {candidate.verified ? 'Verified' : 'Not Verified'}
                            </Badge>
                         </div>
                         <p className="text-xs text-muted-foreground">The candidate's documents have {candidate.verified ? '' : 'not yet'} been verified by our compliance team.</p>
                     </div>
                </CardContent>
            </Card>
        </div>
    );
}
