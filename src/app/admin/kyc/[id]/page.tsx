
"use client";

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle, XCircle, FileText, Download, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from '@/hooks/use-toast';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import Image from 'next/image';

type KycStatus = 'Pending' | 'Approved' | 'Rejected';

const mockKycSubmissions: { [id: string]: any } = {
    'JS-283745': { id: 'JS-283745', name: 'Aisha Begum', avatar: 'https://i.pravatar.cc/150?u=aisha', submittedAt: '2024-09-05', status: 'Pending' as KycStatus, age: 28, dob: '1996-05-15', phone: '+91 9876543212', aadhaar: 'xxxx-xxxx-4321', docs: [{ name: 'Aadhaar Card', url: 'https://placehold.co/600x400.png?text=Aadhaar' }, { name: 'Passport', url: 'https://placehold.co/600x400.png?text=Passport' }] },
    'JS-495821': { id: 'JS-495821', name: 'Sunita Patil', avatar: 'https://i.pravatar.cc/150?u=sunita', submittedAt: '2024-09-04', status: 'Pending' as KycStatus, age: 35, dob: '1989-11-20', phone: '+91 9876543213', aadhaar: 'xxxx-xxxx-5678', docs: [{ name: 'Aadhaar Card', url: 'https://placehold.co/600x400.png?text=Aadhaar' }] },
    'JS-183649': { id: 'JS-183649', name: 'Ravi Kumar', avatar: 'https://i.pravatar.cc/150?u=ravi', submittedAt: '2024-09-03', status: 'Approved' as KycStatus, age: 35, dob: '1989-11-20', phone: '+91 9876543210', aadhaar: 'xxxx-xxxx-1234', docs: [{ name: 'Aadhaar Card', url: 'https://placehold.co/600x400.png?text=Aadhaar' }, { name: 'Passport', url: 'https://placehold.co/600x400.png?text=Passport' }] },
    'JS-384912': { id: 'JS-384912', name: 'Manoj Verma', avatar: 'https://i.pravatar.cc/150?u=manoj', submittedAt: '2024-09-02', status: 'Rejected' as KycStatus, age: 42, dob: '1982-02-10', phone: '+91 9876543214', aadhaar: 'xxxx-xxxx-9876', docs: [{ name: 'Aadhaar Card', url: 'https://placehold.co/600x400.png?text=Aadhaar' }] },
};


export default function AdminKycDetailPage() {
    const router = useRouter();
    const params = useParams();
    const submissionId = params.id as string;
    const [submission, setSubmission] = useState(mockKycSubmissions[submissionId]);
    const { toast } = useToast();
    
    const handleStatusChange = (newStatus: KycStatus) => {
        setSubmission({ ...submission, status: newStatus });
        toast({
            title: `KYC ${newStatus}`,
            description: `The KYC for ${submission?.name} has been marked as ${newStatus.toLowerCase()}.`
        });
        router.push('/admin/kyc');
    };

    if (!submission) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Submission Not Found</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The KYC submission with ID "{submissionId}" could not be found.</p>
                    <Button variant="outline" onClick={() => router.push('/admin/kyc')} className="mt-4">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to KYC List
                    </Button>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-6">
            <Button variant="outline" onClick={() => router.push('/admin/kyc')}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to KYC List
            </Button>
            
            <Card className="max-w-4xl mx-auto">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={submission.avatar} />
                            <AvatarFallback>{submission.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-xl">{submission.name}</CardTitle>
                            <CardDescription>Submitted: {submission.submittedAt}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <Separator />
                     <div>
                        <h3 className="font-semibold mb-2">Personal Details</h3>
                        <div className="text-sm space-y-2">
                            <p><strong>Age:</strong> {submission.age}</p>
                            <p><strong>DOB:</strong> {submission.dob}</p>
                            <p><strong>Phone:</strong> {submission.phone}</p>
                            <p><strong>Aadhaar (last 4):</strong> {submission.aadhaar}</p>
                        </div>
                    </div>
                    <Separator />
                    <div>
                        <h3 className="font-semibold mb-2">Submitted Documents</h3>
                        <div className="space-y-2">
                             {submission.docs.map((doc: {name: string, url: string}) => (
                                <Collapsible key={doc.name} className="border rounded-md">
                                    <CollapsibleTrigger className="p-3 flex justify-between items-center w-full">
                                        <div className="flex items-center gap-2">
                                            <FileText className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-sm font-medium">{doc.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-muted-foreground">View Document</span>
                                            <ChevronDown className="h-4 w-4 transition-transform [&[data-state=open]]:rotate-180" />
                                        </div>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <div className="p-4 border-t">
                                            <Image 
                                                src={doc.url} 
                                                alt={`Preview of ${doc.name}`} 
                                                width={600} 
                                                height={400} 
                                                className="rounded-md"
                                                data-ai-hint="document preview"
                                            />
                                        </div>
                                    </CollapsibleContent>
                                </Collapsible>
                            ))}
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="bg-muted/50 p-4 border-t flex justify-end gap-2">
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" disabled={submission.status === 'Rejected'}>
                               <XCircle className="mr-2 h-4 w-4" /> Reject
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Reject KYC Submission?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Please provide a reason for rejecting {submission.name}'s submission. This will be shared with them.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <div className="space-y-2">
                                <Label htmlFor="rejection-reason">Rejection Reason</Label>
                                <Textarea id="rejection-reason" placeholder="e.g., Uploaded document is not clear." />
                            </div>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleStatusChange('Rejected')}>Confirm Rejection</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                    <Button onClick={() => handleStatusChange('Approved')} disabled={submission.status === 'Approved'}>
                        <CheckCircle className="mr-2 h-4 w-4" /> Approve
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}


    