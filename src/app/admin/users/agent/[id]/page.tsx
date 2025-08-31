
"use client";
import { useParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const mockAgents: { [key: string]: any } = {
    'AG-482913': { id: 'AG-482913', name: 'Sanjay Patel', phone: '+91 9876543211', kyc: 'Verified', verified: 'Yes', subAgents: 1, candidates: 5, created: '2024-08-14' },
};

const DetailRow = ({ label, value }: { label: string, value: React.ReactNode }) => (
    <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">{label}</span><span className="font-medium text-right">{value}</span></div>
);

export default function AdminAgentDetailPage() {
    const params = useParams();
    const router = useRouter();
    const userId = params.id as string;
    const user = mockAgents[userId];

    if (!user) {
        return <p>Agent not found.</p>;
    }

    return (
        <div className="space-y-4">
            <Button variant="outline" onClick={() => router.back()} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Users
            </Button>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={`https://i.pravatar.cc/150?u=${user.id}`} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-2xl">{user.name}</CardTitle>
                            <CardDescription>
                                <Badge variant="secondary">Agent</Badge>
                                <span className="mx-2 text-muted-foreground">|</span>
                                {user.id}
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                        <div>
                            <h3 className="font-semibold mb-2">Details</h3>
                            <DetailRow label="Phone" value={user.phone} />
                            <DetailRow label="KYC Status" value={<Badge variant={user.kyc === 'Verified' ? 'default' : 'secondary'}>{user.kyc}</Badge>} />
                            <DetailRow label="Platform Verified" value={<Badge variant={user.verified === 'Yes' ? 'default' : 'secondary'}>{user.verified}</Badge>} />
                            <DetailRow label="Member Since" value={user.created} />
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">Activity</h3>
                            <DetailRow label="Sub-Agents" value={user.subAgents} />
                            <DetailRow label="Total Candidates" value={user.candidates} />
                        </div>
                    </div>
                    <div className="mt-6 flex gap-2">
                        <Button onClick={() => router.push('/admin/messaging')}>Message</Button>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive">Suspend</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action will temporarily suspend {user.name}'s account and prevent them from accessing the platform.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction>Confirm Suspension</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
