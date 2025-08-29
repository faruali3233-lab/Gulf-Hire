
"use client";

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ChevronDown,
  Search,
  User,
  Star,
  Clock,
  MapPin,
  Briefcase,
  DollarSign,
  Calendar,
  Eye,
  CheckCircle,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const mockCandidates = {
  applied: [
    { id: 1, name: 'Ali Khan', experience: 'Fresher', match: 88, skills: ['Defensive Driving', 'Route Planning'], updated: '2h ago', nationality: 'PK', city: 'Lahore', status: 'Applied' },
    { id: 2, name: 'Bader Al-Mutawa', experience: '3 years', match: 82, skills: ['Heavy-duty trucks', 'Logistics'], updated: '5h ago', nationality: 'KW', city: 'Kuwait City', status: 'Applied' },
  ],
  shortlisted: [
    { id: 3, name: 'Ravi Kumar', experience: '5+ years', match: 92, skills: ['GCC License', 'Logistics', 'Safety'], updated: '1d ago', nationality: 'IN', city: 'Mumbai', status: 'Shortlisted' },
  ],
  selected: [
    { id: 4, name: 'Manoj Verma', experience: '8 years', match: 95, skills: ['Team Management', 'Defensive Driving'], updated: '3d ago', nationality: 'IN', city: 'Delhi', status: 'Selected' }
  ],
};

const CandidateRow = ({ candidate, onSelect, isSelected }: { candidate: any, onSelect: () => void, isSelected: boolean }) => (
    <div 
        className={`flex items-center gap-4 p-3 border-b cursor-pointer hover:bg-muted/50 ${isSelected ? 'bg-muted' : ''}`}
        onClick={onSelect}
    >
        <Checkbox checked={isSelected} className="hidden md:flex" />
        <Avatar className="h-10 w-10">
            <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
            <p className="font-semibold">{candidate.name} <span className="text-xs text-muted-foreground">({candidate.nationality})</span></p>
            <p className="text-xs text-muted-foreground">{candidate.experience} • {candidate.match}% Match • {candidate.city}</p>
        </div>
        <Badge variant="outline" className="hidden md:inline-flex">{candidate.status}</Badge>
    </div>
);




export default function JobCandidatePipelinePage({ params }: { params: { jobId: string } }) {
    const jobId = params.jobId;
    const [selectedCandidate, setSelectedCandidate] = useState<any>(mockCandidates.shortlisted[0]);
    const jobTitle = "Heavy Duty Driver"; // Mock data

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)]">
            <header className="p-6 border-b flex-shrink-0">
                <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <Link href="/recruiter/jobs">
                            <Button variant="outline" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
                        </Link>
                        <h1 className="text-2xl font-bold">{jobTitle} - Candidates</h1>
                     </div>
                     <div>
                         <Button>Share Job</Button>
                     </div>
                </div>
                <Tabs defaultValue="applied" className="mt-4">
                    <TabsList>
                        <TabsTrigger value="applied">Applied ({mockCandidates.applied.length})</TabsTrigger>
                        <TabsTrigger value="shortlisted">Shortlisted ({mockCandidates.shortlisted.length})</TabsTrigger>
                        <TabsTrigger value="selected">Selected ({mockCandidates.selected.length})</TabsTrigger>
                    </TabsList>
                </Tabs>
            </header>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
                {/* Left Panel */}
                <div className="md:col-span-5 lg:col-span-4 xl:col-span-3 border-r flex flex-col">
                    <div className="p-4 border-b">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by name..." className="pl-8" />
                        </div>
                        <div className="flex gap-2 mt-2">
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="flex-1">Experience <ChevronDown className="ml-auto h-4 w-4" /></Button>
                                </DropdownMenuTrigger>
                             </DropdownMenu>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="flex-1">Sort By <ChevronDown className="ml-auto h-4 w-4" /></Button>
                                </DropdownMenuTrigger>
                             </DropdownMenu>
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {mockCandidates.applied.map(c => <CandidateRow key={c.id} candidate={c} isSelected={selectedCandidate?.id === c.id} onSelect={() => setSelectedCandidate(c)} />)}
                         {mockCandidates.shortlisted.map(c => <CandidateRow key={c.id} candidate={c} isSelected={selectedCandidate?.id === c.id} onSelect={() => setSelectedCandidate(c)} />)}
                         {mockCandidates.selected.map(c => <CandidateRow key={c.id} candidate={c} isSelected={selectedCandidate?.id === c.id} onSelect={() => setSelectedCandidate(c)} />)}
                    </div>
                    <div className="p-2 border-t text-center text-xs text-muted-foreground">
                        Showing {Object.values(mockCandidates).flat().length} of {Object.values(mockCandidates).flat().length} candidates.
                    </div>
                </div>

                {/* Right Panel */}
                <div className="md:col-span-7 lg:col-span-8 xl:col-span-9 overflow-y-auto p-4">
                </div>
            </div>
        </div>
    );
}
