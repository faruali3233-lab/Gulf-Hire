
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronDown, Kanban, List, Users, Briefcase } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const mockSubmissions = [
    { id: 'SUB-004', candidate: { name: 'Sunita Patil', id: 'JS-495821' }, job: 'Nanny', recruiter: { name: 'Private Villa', id: 'REC-927452' }, agent: { name: 'Sanjay Patel', id: 'AG-482913' }, stage: 'Hired', updated: '5d ago' },
];

const stages = ["Hired"];

const KpiCard = ({ title, value, icon }: { title: string, value: string | number, icon: React.ReactNode }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
        </CardContent>
    </Card>
);

export default function AdminPipelinesPage() {
    const [view, setView] = useState<'table' | 'board'>('table');
    const router = useRouter();

    const hiredSubmissions = mockSubmissions.filter(s => s.stage === 'Hired');

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Global Hiring Pipelines</CardTitle>
                    <CardDescription>A comprehensive view of all candidates who have been hired through the platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                        <KpiCard title="Hired Candidates" value={hiredSubmissions.length} icon={<Users className="h-4 w-4 text-muted-foreground" />} />
                        <KpiCard title="Recruiters with Hires" value={[...new Set(hiredSubmissions.map(s => s.recruiter.name))].length} icon={<Briefcase className="h-4 w-4 text-muted-foreground" />} />
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mb-6">
                        <div className="flex items-center gap-2">
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline">Recruiter <ChevronDown className="ml-2 h-4 w-4" /></Button>
                                </DropdownMenuTrigger>
                            </DropdownMenu>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline">Agent <ChevronDown className="ml-2 h-4 w-4" /></Button>
                                </DropdownMenuTrigger>
                            </DropdownMenu>
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                             <Button variant={view === 'table' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('table')}>
                                <List className="h-4 w-4" />
                            </Button>
                             <Button variant={view === 'board' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('board')}>
                                <Kanban className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {view === 'table' ? (
                        <div className="border rounded-md">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Candidate</TableHead>
                                        <TableHead>Job</TableHead>
                                        <TableHead>Recruiter</TableHead>
                                        <TableHead>Agent</TableHead>
                                        <TableHead>Stage</TableHead>
                                        <TableHead>Last Update</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {hiredSubmissions.map((sub) => (
                                        <TableRow key={sub.id}>
                                            <TableCell className="font-medium">
                                                <div>{sub.candidate.name}</div>
                                                <div className="text-xs text-muted-foreground font-mono">{sub.candidate.id}</div>
                                            </TableCell>
                                            <TableCell>{sub.job}</TableCell>
                                            <TableCell>
                                                <div>{sub.recruiter.name}</div>
                                                <div className="text-xs text-muted-foreground font-mono">{sub.recruiter.id}</div>
                                            </TableCell>
                                            <TableCell>
                                                <div>{sub.agent.name}</div>
                                                <div className="text-xs text-muted-foreground font-mono">{sub.agent.id}</div>
                                            </TableCell>
                                            <TableCell>{sub.stage}</TableCell>
                                            <TableCell>{sub.updated}</TableCell>
                                            <TableCell>
                                                <Button variant="ghost" size="sm" asChild>
                                                    <Link href={`/admin/pipelines/${sub.id}`}>View</Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    {hiredSubmissions.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={7} className="h-24 text-center">
                                                No candidates have been hired yet.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                         <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {stages.map(stage => (
                                <div key={stage} className="bg-muted/50 rounded-lg p-3">
                                    <h3 className="font-semibold mb-4">{stage}</h3>
                                    <div className="space-y-3">
                                        {hiredSubmissions.filter(s => s.stage === stage).map(sub => (
                                            <Card key={sub.id}>
                                                <CardContent className="p-3 space-y-2">
                                                    <p className="font-medium text-sm">{sub.candidate.name}</p>
                                                    <p className="text-xs text-muted-foreground">{sub.job}</p>
                                                </CardContent>
                                                {sub.stage === 'Hired' && (
                                                    <CardFooter className="p-3 pt-0">
                                                        <Button variant="outline" size="sm" className="w-full" asChild>
                                                            <Link href={`/admin/pipelines/${sub.id}`}>View Workflow</Link>
                                                        </Button>
                                                    </CardFooter>
                                                )}
                                            </Card>
                                        ))}
                                         {hiredSubmissions.length === 0 && (
                                            <div className="text-center text-muted-foreground text-xs py-10">
                                                No hired candidates.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
