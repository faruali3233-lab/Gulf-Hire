
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ShieldCheck, ShieldAlert, CheckCircle, XCircle, FileText, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

type KycStatus = 'Pending' | 'Approved' | 'Rejected';

const mockKycSubmissions = [
    { id: 'JS-283745', name: 'Aisha Begum', avatar: 'https://i.pravatar.cc/150?u=aisha', submittedAt: '2024-09-05', status: 'Pending' as KycStatus, age: 28, dob: '1996-05-15', phone: '+91 9876543212', aadhaar: 'xxxx-xxxx-4321', docs: [{ name: 'Aadhaar Card', url: '#' }, { name: 'Passport', url: '#' }] },
    { id: 'JS-495821', name: 'Sunita Patil', avatar: 'https://i.pravatar.cc/150?u=sunita', submittedAt: '2024-09-04', status: 'Pending' as KycStatus, age: 35, dob: '1989-11-20', phone: '+91 9876543213', aadhaar: 'xxxx-xxxx-5678', docs: [{ name: 'Aadhaar Card', url: '#' }] },
];

type KycSubmission = typeof mockKycSubmissions[0];

const kycTabs = [
    { role: 'Job Seekers', count: mockKycSubmissions.length, enabled: true },
    { role: 'Recruiters', count: 0, enabled: false },
    { role: 'Agents', count: 0, enabled: false },
    { role: 'Sub-Agents', count: 0, enabled: false },
]

const StatusBadge = ({ status }: { status: KycStatus }) => {
    switch (status) {
        case 'Approved': return <Badge variant="default" className="bg-green-100 text-green-800 border-green-200"><CheckCircle className="h-3 w-3 mr-1"/>Approved</Badge>;
        case 'Rejected': return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1"/>Rejected</Badge>;
        default: return <Badge variant="secondary"><ShieldAlert className="h-3 w-3 mr-1"/>Pending</Badge>;
    }
}


export default function AdminKycPage() {
    const [submissions, setSubmissions] = useState(mockKycSubmissions);
    const [selectedSubmission, setSelectedSubmission] = useState<KycSubmission | null>(submissions[0]);
    const { toast } = useToast();
    
    const handleStatusChange = (id: string, newStatus: KycStatus) => {
        const updatedSubmissions = submissions.map(s => s.id === id ? { ...s, status: newStatus } : s);
        setSubmissions(updatedSubmissions);
        if (selectedSubmission?.id === id) {
            setSelectedSubmission({ ...selectedSubmission, status: newStatus });
        }
        
        toast({
            title: `KYC ${newStatus}`,
            description: `The KYC for ${selectedSubmission?.name} has been marked as ${newStatus.toLowerCase()}.`
        });
    };

    return (
        <Card className="h-[calc(100vh-8rem)]">
             <CardHeader>
                <CardTitle>KYC &amp; Compliance</CardTitle>
                <CardDescription>Review and verify user identity documents to maintain platform security.</CardDescription>
            </CardHeader>
            <CardContent className="h-[calc(100%-6rem)]">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-full">
                    {/* Left Panel: List View */}
                    <div className="md:col-span-1 lg:col-span-1 border-r pr-6 flex flex-col h-full">
                        <div className="flex flex-wrap gap-2 mb-4">
                            {kycTabs.map(tab => (
                                <Button 
                                    key={tab.role} 
                                    variant={tab.role === 'Job Seekers' ? 'secondary' : 'outline'} 
                                    className="relative"
                                    disabled={!tab.enabled}
                                >
                                    {tab.role}
                                    {tab.count > 0 && (
                                        <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center">
                                            {tab.count}
                                        </Badge>
                                    )}
                                </Button>
                            ))}
                        </div>
                        <div className="relative mb-4">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by name or ID..." className="pl-8" />
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-2">
                             {submissions.map(sub => (
                                <Card key={sub.id} className={`p-3 cursor-pointer ${selectedSubmission?.id === sub.id ? 'bg-muted ring-2 ring-primary' : 'hover:bg-muted/50'}`} onClick={() => setSelectedSubmission(sub)}>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-10 w-10">
                                            <AvatarImage src={sub.avatar} />
                                            <AvatarFallback>{sub.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <p className="font-semibold text-sm">{sub.name}</p>
                                            <p className="text-xs text-muted-foreground font-mono">{sub.id}</p>
                                        </div>
                                        <StatusBadge status={sub.status} />
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Right Panel: Profile Review */}
                    <div className="md:col-span-2 lg:col-span-3 h-full overflow-y-auto">
                        {selectedSubmission ? (
                            <Card className="h-full flex flex-col">
                                <CardHeader>
                                    <div className="flex items-center gap-4">
                                        <Avatar className="h-16 w-16">
                                            <AvatarImage src={selectedSubmission.avatar} />
                                            <AvatarFallback>{selectedSubmission.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <CardTitle className="text-xl">{selectedSubmission.name}</CardTitle>
                                            <CardDescription>Submitted: {selectedSubmission.submittedAt}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-1 space-y-6">
                                    <Separator />
                                     <div>
                                        <h3 className="font-semibold mb-2">Personal Details</h3>
                                        <div className="text-sm space-y-2">
                                            <p><strong>Age:</strong> {selectedSubmission.age}</p>
                                            <p><strong>DOB:</strong> {selectedSubmission.dob}</p>
                                            <p><strong>Phone:</strong> {selectedSubmission.phone}</p>
                                            <p><strong>Aadhaar (last 4):</strong> {selectedSubmission.aadhaar}</p>
                                        </div>
                                    </div>
                                    <Separator />
                                    <div>
                                        <h3 className="font-semibold mb-2">Submitted Documents</h3>
                                        <div className="space-y-2">
                                             {selectedSubmission.docs.map(doc => (
                                                <div key={doc.name} className="flex items-center justify-between p-2 border rounded-md">
                                                    <div className="flex items-center gap-2">
                                                        <FileText className="h-4 w-4 text-muted-foreground" />
                                                        <span className="text-sm font-medium">{doc.name}</span>
                                                    </div>
                                                    <Button variant="outline" size="sm" asChild>
                                                        <a href={doc.url} target="_blank" rel="noopener noreferrer">
                                                            <Download className="h-3 w-3 mr-2" /> View
                                                        </a>
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="bg-muted/50 p-4 border-t flex justify-end gap-2">
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="destructive">Reject</Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Reject KYC Submission?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Please provide a reason for rejecting {selectedSubmission.name}'s submission. This will be shared with them.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <div className="space-y-2">
                                                <Label htmlFor="rejection-reason">Rejection Reason</Label>
                                                <Textarea id="rejection-reason" placeholder="e.g., Uploaded document is not clear." />
                                            </div>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleStatusChange(selectedSubmission.id, 'Rejected')}>Confirm Rejection</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                    <Button onClick={() => handleStatusChange(selectedSubmission.id, 'Approved')}>Approve</Button>
                                </CardFooter>
                            </Card>
                        ) : (
                             <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                                <div>
                                    <ShieldCheck className="h-16 w-16 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold">Select a submission to review</h3>
                                    <p>Choose a user from the list on the left to view their KYC details.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
