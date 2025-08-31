
"use client";
import { useParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const mockRecruiters: { [key: string]: any } = {
    'REC-927450': { id: 'REC-927450', name: 'Alia Hassan', company: 'Al-Futtaim Logistics', phone: '+971 501234567', jobsLive: 1, jobsToday: 0, created: '2024-08-15' },
    'REC-927451': { id: 'REC-927451', name: 'Fatima Al Mansoori', company: 'Emaar Properties', phone: '+966 555123456', jobsLive: 1, jobsToday: 0, created: '2024-08-14' },
    'REC-927452': { id: 'REC-927452', name: 'Abdullah Khan', company: 'Private Villa', phone: '+971 501234568', jobsLive: 1, jobsToday: 0, created: '2024-08-13' },
};

const DetailRow = ({ label, value }: { label: string, value: React.ReactNode }) => (
    <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">{label}</span><span className="font-medium text-right">{value}</span></div>
);

export default function AdminRecruiterDetailPage() {
    const params = useParams();
    const router = useRouter();
    const userId = params.id as string;
    const user = mockRecruiters[userId];

    if (!user) {
        return <p>Recruiter not found.</p>;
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
                                <Badge variant="secondary">Recruiter</Badge>
                                <span className="mx-2 text-muted-foreground">|</span>
                                {user.id} - {user.company}
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                        <div>
                            <h3 className="font-semibold mb-2">Details</h3>
                            <DetailRow label="Phone" value={user.phone} />
                            <DetailRow label="Member Since" value={user.created} />
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">Job Activity</h3>
                            <DetailRow label="Live Jobs" value={user.jobsLive} />
                            <DetailRow label="Jobs Posted Today" value={user.jobsToday} />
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
                                        This action will temporarily suspend {user.name}'s account and prevent them from posting jobs.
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
