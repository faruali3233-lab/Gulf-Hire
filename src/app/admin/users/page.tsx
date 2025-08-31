
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const mockUsers = [
    { id: 'JS-183649', name: 'Ravi Kumar', phone: '+91 9876543210', kyc: 'Verified', profilePct: '100%', created: '2024-08-15' },
    { id: 'JS-283745', name: 'Aisha Begum', phone: '+91 9876543212', kyc: 'Pending', profilePct: '75%', created: '2024-08-14' },
    { id: 'JS-384912', name: 'Manoj Verma', phone: '+91 9876543213', kyc: 'Verified', profilePct: '90%', created: '2024-08-13' },
];

const mockAgents = [
    { id: 'AG-482913', name: 'Sanjay Patel', phone: '+91 9876543211', kyc: 'Verified', verified: 'Yes', subAgents: 1, candidates: 5, created: '2024-08-14' },
];

const mockSubAgents = [
    { id: 'SA-63849275', name: 'Manoj Verma', phone: '+91 9876543212', kyc: 'Verified', parentAgent: 'Sanjay Patel', candidates: 5, receiptsPending: 1, created: '2024-08-13' },
];

const mockRecruiters = [
    { id: 'REC-927450', name: 'Alia Hassan', company: 'Al-Futtaim Logistics', phone: '+971 501234567', jobsLive: 1, jobsToday: 0, created: '2024-08-15' },
    { id: 'REC-927451', name: 'Fatima Al Mansoori', company: 'Emaar Properties', phone: '+966 555123456', jobsLive: 1, jobsToday: 0, created: '2024-08-14' },
    { id: 'REC-927452', name: 'Abdullah Khan', company: 'Private Villa', phone: '+971 501234568', jobsLive: 1, jobsToday: 0, created: '2024-08-13' },
];


export default function AdminUsersRoot() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>User Directory</CardTitle>
                <CardDescription>Search, filter, and manage all users on the platform.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="job-seekers" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="job-seekers">Job Seekers</TabsTrigger>
                        <TabsTrigger value="agents">Agents</TabsTrigger>
                        <TabsTrigger value="sub-agents">Sub-Agents</TabsTrigger>
                        <TabsTrigger value="recruiters">Recruiters</TabsTrigger>
                    </TabsList>
                    <TabsContent value="job-seekers" className="mt-6">
                        <div className="relative mb-4">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search job seekers by name, phone, or ID..." className="pl-8 w-full" />
                        </div>
                        <div className="border rounded-md">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Phone</TableHead>
                                        <TableHead>KYC</TableHead>
                                        <TableHead>Profile %</TableHead>
                                        <TableHead>Created</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mockUsers.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="font-medium">
                                                <div>{user.name}</div>
                                                <div className="text-xs text-muted-foreground font-mono">{user.id}</div>
                                            </TableCell>
                                            <TableCell>{user.phone}</TableCell>
                                            <TableCell>
                                                <Badge variant={user.kyc === 'Verified' ? 'default' : user.kyc === 'Pending' ? 'secondary' : 'outline'}>
                                                    {user.kyc}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{user.profilePct}</TableCell>
                                            <TableCell>{user.created}</TableCell>
                                            <TableCell>
                                                <Button variant="ghost" size="sm" asChild>
                                                    <Link href={`/admin/users/job-seeker/${user.id}`}>View</Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                    <TabsContent value="agents" className="mt-6">
                        <div className="relative mb-4">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search agents by name, agency, or ID..." className="pl-8 w-full" />
                        </div>
                        <div className="border rounded-md">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name/Agency</TableHead>
                                        <TableHead>Phone</TableHead>
                                        <TableHead>KYC</TableHead>
                                        <TableHead>Verified</TableHead>
                                        <TableHead>Sub-Agents</TableHead>
                                        <TableHead>Candidates</TableHead>
                                        <TableHead>Created</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mockAgents.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="font-medium">
                                                <div>{user.name}</div>
                                                <div className="text-xs text-muted-foreground font-mono">{user.id}</div>
                                            </TableCell>
                                            <TableCell>{user.phone}</TableCell>
                                             <TableCell>
                                                <Badge variant={user.kyc === 'Verified' ? 'default' : user.kyc === 'Pending' ? 'secondary' : 'outline'}>
                                                    {user.kyc}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{user.verified}</TableCell>
                                            <TableCell>{user.subAgents}</TableCell>
                                            <TableCell>{user.candidates}</TableCell>
                                            <TableCell>{user.created}</TableCell>
                                            <TableCell>
                                                 <Button variant="ghost" size="sm" asChild>
                                                    <Link href={`/admin/users/agent/${user.id}`}>View</Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                     <TabsContent value="sub-agents" className="mt-6">
                        <div className="relative mb-4">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search sub-agents by name, phone, or ID..." className="pl-8 w-full" />
                        </div>
                        <div className="border rounded-md">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Phone</TableHead>
                                        <TableHead>Parent Agent</TableHead>
                                        <TableHead>KYC</TableHead>
                                        <TableHead>Candidates</TableHead>
                                        <TableHead>Receipts Pending</TableHead>
                                        <TableHead>Created</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mockSubAgents.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="font-medium">
                                                <div>{user.name}</div>
                                                <div className="text-xs text-muted-foreground font-mono">{user.id}</div>
                                            </TableCell>
                                            <TableCell>{user.phone}</TableCell>
                                            <TableCell>{user.parentAgent}</TableCell>
                                            <TableCell>
                                                <Badge variant={user.kyc === 'Verified' ? 'default' : 'secondary'}>
                                                    {user.kyc}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{user.candidates}</TableCell>
                                            <TableCell>{user.receiptsPending}</TableCell>
                                            <TableCell>{user.created}</TableCell>
                                            <TableCell>
                                                <Button variant="ghost" size="sm" asChild>
                                                    <Link href={`/admin/users/sub-agent/${user.id}`}>View</Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                     <TabsContent value="recruiters" className="mt-6">
                        <div className="relative mb-4">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search recruiters by name, company, or ID..." className="pl-8 w-full" />
                        </div>
                        <div className="border rounded-md">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Company/Contact</TableHead>
                                        <TableHead>Phone</TableHead>
                                        <TableHead>Jobs Live</TableHead>
                                        <TableHead>Jobs Today</TableHead>
                                        <TableHead>Created</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mockRecruiters.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="font-medium">
                                                <div>{user.company}</div>
                                                <div className="text-xs text-muted-foreground">{user.name}</div>
                                                <div className="text-xs text-muted-foreground font-mono">{user.id}</div>
                                            </TableCell>
                                            <TableCell>{user.phone}</TableCell>
                                            <TableCell>{user.jobsLive}</TableCell>
                                            <TableCell>{user.jobsToday}</TableCell>
                                            <TableCell>{user.created}</TableCell>
                                            <TableCell>
                                                <Button variant="ghost" size="sm" asChild>
                                                    <Link href={`/admin/users/recruiter/${user.id}`}>View</Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
