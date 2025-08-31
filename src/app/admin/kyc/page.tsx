
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ShieldCheck, CheckCircle, XCircle, ShieldAlert } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useRouter } from 'next/navigation';

type KycStatus = 'Pending' | 'Approved' | 'Rejected';

const mockKycSubmissions = [
    { id: 'JS-283745', name: 'Aisha Begum', avatar: 'https://i.pravatar.cc/150?u=aisha', submittedAt: '2024-09-05', status: 'Pending' as KycStatus },
    { id: 'JS-495821', name: 'Sunita Patil', avatar: 'https://i.pravatar.cc/150?u=sunita', submittedAt: '2024-09-04', status: 'Pending' as KycStatus },
    { id: 'JS-183649', name: 'Ravi Kumar', avatar: 'https://i.pravatar.cc/150?u=ravi', submittedAt: '2024-09-03', status: 'Approved' as KycStatus },
    { id: 'JS-384912', name: 'Manoj Verma', avatar: 'https://i.pravatar.cc/150?u=manoj', submittedAt: '2024-09-02', status: 'Rejected' as KycStatus },
];

const kycTabs = [
    { role: 'Job Seekers', count: mockKycSubmissions.filter(s => s.status === 'Pending').length, enabled: true },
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
    const [submissions, setSubmissions] = useState(mockKycSubmissions);
    const router = useRouter();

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
                        {tab.count > 0 && (
                            <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center">
                                {tab.count}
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
                                {submissions.map(sub => (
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
                                        <TableCell>
                                            <Button variant="outline" size="sm" onClick={() => router.push(`/admin/kyc/${sub.id}`)}>
                                                View
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
