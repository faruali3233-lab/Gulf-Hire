
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ShieldCheck, CheckCircle, XCircle, ShieldAlert, UserX } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useRouter } from 'next/navigation';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from '@/hooks/use-toast';

type KycStatus = 'Pending' | 'Approved' | 'Rejected';

type Submission = {
    id: string;
    name: string;
    avatar: string;
    submittedAt: string;
    status: KycStatus;
};

const initialSubmissions: Submission[] = [
    { id: 'JS-283745', name: 'Aisha Begum', avatar: 'https://i.pravatar.cc/150?u=aisha', submittedAt: '2024-09-05', status: 'Pending' },
    { id: 'JS-495821', name: 'Sunita Patil', avatar: 'https://i.pravatar.cc/150?u=sunita', submittedAt: '2024-09-04', status: 'Pending' },
    { id: 'JS-183649', name: 'Ravi Kumar', avatar: 'https://i.pravatar.cc/150?u=ravi', submittedAt: '2024-09-03', status: 'Approved' },
    { id: 'JS-384912', name: 'Manoj Verma', avatar: 'https://i.pravatar.cc/150?u=manoj', submittedAt: '2024-09-02', status: 'Rejected' },
];


const kycTabs = [
    { role: 'Job Seekers', count: initialSubmissions.filter(s => s.status === 'Pending').length, enabled: true },
    { role: 'Recruiters', count: 0, enabled: false },
    { role: 'Agents', count: 0, enabled: false },
    { role: 'Sub-Agents', count: 0, enabled: false },
]

const StatusBadge = ({ status }: { status: KycStatus }) => {
    switch (status) {
        case 'Approved': return <Badge variant="default" className="bg-green-100 text-green-800 border-green-200 gap-1"><CheckCircle className="h-3 w-3"/>Approved</Badge>;
        case 'Rejected': return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3"/>Rejected</Badge>;
        default: return <Badge variant="secondary" className="gap-1"><ShieldAlert className="h-3 w-3"/>Pending</Badge>;
    }
}


export default function AdminKycPage() {
    const [submissions, setSubmissions] = useState(initialSubmissions);
    const [filter, setFilter] = useState('pending');
    const router = useRouter();
    const { toast } = useToast();

    const handleApprove = (id: string) => {
        setSubmissions(submissions.map(s => s.id === id ? { ...s, status: 'Approved' } : s));
        toast({
            title: 'KYC Approved',
            description: `The user's KYC has been approved.`,
        });
    }
    
    const handleSuspend = (id: string) => {
        toast({
            variant: "destructive",
            title: 'User Suspended',
            description: `The user has been suspended.`,
        });
    }
    
    const filteredSubmissions = submissions.filter(sub => {
        if (filter === 'all') return true;
        return sub.status.toLowerCase() === filter;
    });

    const pendingCount = submissions.filter(s => s.status === 'Pending').length;


    return (
        <div className="space-y-6">
             <div className="flex flex-wrap items-center gap-2">
                {kycTabs.map(tab => (
                    <Button 
                        key={tab.role} 
                        variant={tab.role === 'Job Seekers' ? 'default' : 'outline'} 
                        className={cn(
                            "relative",
                            tab.role === 'Job Seekers' && "bg-primary text-primary-foreground hover:bg-primary/90"
                        )}
                        disabled={!tab.enabled}
                    >
                        {tab.role}
                        {pendingCount > 0 && tab.role === 'Job Seekers' && (
                            <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center">
                                {pendingCount}
                            </Badge>
                        )}
                    </Button>
                ))}
            </div>

            <Card>
                <CardHeader>
                     <CardTitle>KYC &amp; Compliance</CardTitle>
                    <CardDescription>Review and verify user identity documents to maintain platform security.</CardDescription>
                </CardHeader>
                <CardContent>
                   <Tabs value={filter} onValueChange={setFilter}>
                        <TabsList className="grid w-full grid-cols-4 mb-4">
                            <TabsTrigger value="pending">Pending</TabsTrigger>
                            <TabsTrigger value="approved">Approved</TabsTrigger>
                             <TabsTrigger value="rejected">Rejected</TabsTrigger>
                            <TabsTrigger value="all">All</TabsTrigger>
                        </TabsList>
                   </Tabs>
                    <div className="relative mb-4">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by name or ID..." className="pl-8 w-full md:w-1/2 lg:w-1/3" />
                    </div>
                     <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User</TableHead>
                                    <TableHead>Submitted At</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredSubmissions.map(sub => (
                                    <TableRow key={sub.id}>
                                        <TableCell>
                                             <div className="flex items-center gap-3">
                                                <Avatar className="h-10 w-10">
                                                    <AvatarImage src={sub.avatar} />
                                                    <AvatarFallback>{sub.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-semibold text-sm">{sub.name}</p>
                                                    <p className="text-xs text-muted-foreground font-mono">{sub.id}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{sub.submittedAt}</TableCell>
                                        <TableCell><StatusBadge status={sub.status} /></TableCell>
                                        <TableCell className="space-x-2">
                                            <Button variant="outline" size="sm" onClick={() => router.push(`/admin/kyc/${sub.id}`)}>
                                                View
                                            </Button>
                                            {sub.status === 'Pending' && (
                                                <Button variant="default" size="sm" onClick={() => handleApprove(sub.id)}>
                                                    <CheckCircle className="mr-2 h-4 w-4" /> Approve
                                                </Button>
                                            )}
                                            {sub.status === 'Approved' && (
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button variant="destructive" size="sm">
                                                            <UserX className="mr-2 h-4 w-4" /> Suspend
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Are you sure you want to suspend this user?</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                This action will block the user from accessing the platform. This can be undone later.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                            <AlertDialogAction onClick={() => handleSuspend(sub.id)}>Confirm Suspension</AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {filteredSubmissions.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-24 text-center">
                                            No submissions in this category.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
