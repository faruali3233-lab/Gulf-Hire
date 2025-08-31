
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const mockCandidates = [
    { id: 'JS-582912', name: 'Sunil Sharma', role: 'Plumber', verified: true, registeredDate: '2024-08-20' },
    { id: 'JS-673821', name: 'Kavita Singh', role: 'House Maid', verified: true, registeredDate: '2024-08-18' },
    { id: 'JS-784910', name: 'Rajesh Kumar', role: 'Electrician', verified: false, registeredDate: '2024-08-15' },
];


export default function SubAgentCandidatesPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Candidates</CardTitle>
                <CardDescription>Manage all candidates you have registered with your referral link.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="border rounded-md">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Candidate ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Desired Role</TableHead>
                                <TableHead>Registered Date</TableHead>
                                <TableHead>KYC Status</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockCandidates.map((candidate) => (
                                <TableRow key={candidate.id}>
                                    <TableCell className="font-mono text-xs">{candidate.id}</TableCell>
                                    <TableCell className="font-medium">{candidate.name}</TableCell>
                                    <TableCell>{candidate.role}</TableCell>
                                    <TableCell>{candidate.registeredDate}</TableCell>
                                    <TableCell>
                                        <Badge variant={candidate.verified ? 'default' : 'destructive'}>
                                            {candidate.verified ? 'Verified' : 'Not Verified'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/job-seeker/sub-agent/my-candidates/${candidate.id}`}>
                                                View Profile
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                {mockCandidates.length === 0 && (
                    <div className="text-center text-muted-foreground py-12">
                        <p>No candidates have registered with your link yet.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
