
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { PlusCircle, MoreVertical, Edit, Trash2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const initialJobs = [
    { id: 'JOB-001', title: 'Heavy Duty Driver', location: 'Dubai, UAE', salary: 'AED 4,500', status: 'Live' as 'Live' | 'Paused' },
    { id: 'JOB-002', title: 'Household Cook', location: 'Riyadh, KSA', salary: 'SAR 3,000', status: 'Live' as 'Live' | 'Paused' },
    { id: 'JOB-003', title: 'Construction Painter', location: 'Abu Dhabi, UAE', salary: 'Negotiable', status: 'Paused' as 'Live' | 'Paused' },
];

export default function RecruiterJobsPage() {
    const router = useRouter();
    const [jobs, setJobs] = useState(initialJobs);

    const handleStatusChange = (jobId: string, newStatus: boolean) => {
        setJobs(jobs.map(job => job.id === jobId ? { ...job, status: newStatus ? 'Live' : 'Paused' } : job));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-row items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Manage Jobs</h1>
                    <p className="text-muted-foreground">Post new jobs and manage your existing listings.</p>
                </div>
                 <Button onClick={() => router.push('/recruiter/jobs/new')}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Post New Job
                </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map((job) => (
                    <Card key={job.id} className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="text-lg">{job.title}</CardTitle>
                            <CardDescription>{job.location}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                             <div className="text-lg font-bold text-primary mb-4">{job.salary}</div>
                             <div className="flex items-center space-x-2">
                                <Switch 
                                    id={`status-${job.id}`} 
                                    checked={job.status === 'Live'}
                                    onCheckedChange={(checked) => handleStatusChange(job.id, checked)}
                                />
                                <Label htmlFor={`status-${job.id}`}>
                                     <Badge variant={job.status === 'Live' ? 'default' : 'secondary'}>
                                        {job.status}
                                    </Badge>
                                </Label>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                            <Button variant="outline" size="sm" onClick={() => router.push(`/recruiter/jobs/${job.id}/edit`)}>
                                <Edit className="mr-2 h-4 w-4" /> Edit
                            </Button>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem className="text-red-600">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}

    