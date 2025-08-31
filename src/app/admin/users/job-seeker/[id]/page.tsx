
"use client";
import { useParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const mockUsers: { [key: string]: any } = {
    'JS-183649': { id: 'JS-183649', name: 'Ravi Kumar', phone: '+91 9876543210', kyc: 'Verified', profilePct: '100%', created: '2024-08-15', desiredJob: 'Heavy Duty Driver', experience: '5 years' },
    'JS-283745': { id: 'JS-283745', name: 'Aisha Begum', phone: '+91 9876543212', kyc: 'Pending', profilePct: '75%', created: '2024-08-14', desiredJob: 'Household Cook', experience: '2 years' },
    'JS-384912': { id: 'JS-384912', name: 'Manoj Verma', phone: '+91 9876543213', kyc: 'Verified', profilePct: '90%', created: '2024-08-13', desiredJob: 'Construction Painter', experience: '8 years' },
};

const DetailRow = ({ label, value }: { label: string, value: React.ReactNode }) => (
    <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">{label}</span><span className="font-medium text-right">{value}</span></div>
);

export default function AdminJobSeekerDetailPage() {
    const params = useParams();
    const router = useRouter();
    const userId = params.id as string;
    const user = mockUsers[userId];

    if (!user) {
        return <p>User not found.</p>;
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
                                <Badge variant="secondary">Job Seeker</Badge>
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
                            <DetailRow label="Profile Completion" value={`${user.profilePct}`} />
                            <DetailRow label="Member Since" value={user.created} />
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">Professional</h3>
                            <DetailRow label="Desired Job" value={user.desiredJob} />
                            <DetailRow label="Experience" value={user.experience} />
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
                                        This action will temporarily suspend {user.name}'s account and prevent them from applying to jobs.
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
