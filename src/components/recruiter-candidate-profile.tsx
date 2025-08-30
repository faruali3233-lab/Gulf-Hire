
"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle, Download, FileText, Briefcase, User, Star, ThumbsDown, ThumbsUp, UserCheck, UserX, MessageSquare, ShieldCheck, Languages, Building, Cake, UserRound, MapPin, BadgePercent, Calendar, Wallet, ChevronDown, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "./ui/card";
import { formatDistanceToNow } from "date-fns";
import { Separator } from "./ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const mockCandidate = {
  id: 3,
  name: 'Ravi Kumar',
  profession: 'Heavy Duty Driver',
  status: 'Shortlisted',
  lastUpdated: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
  match: 92,
  bio: "Highly skilled and safety-conscious Heavy Duty Driver with over 10 years of experience, including 5 years in the Gulf region. Proven ability to operate various heavy vehicles and maintain excellent driving records.",
  
  // Personal Details
  age: 32,
  religion: "Hinduism",
  maritalStatus: "Married",
  nationality: 'IN',
  currentCity: 'Mumbai',

  // Professional Details
  gulfExperience: 'experienced',
  yearsInGulf: 5,
  countriesWorked: ["UAE", "Saudi Arabia"],
  educationExperience: "High School Diploma | 10+ years total experience in driving.",
  skills: ['GCC License', 'Logistics', 'Safety First', 'Route Planning', 'Vehicle Maintenance'],
  languages: [{ lang: "English", level: "Fluent" }, { lang: "Hindi", level: "Native" }, { lang: "Arabic", level: "Basic" }],

  // Documents
  profilePhotoUrl: "https://placehold.co/100x100.png",
  passportStatus: "Verified",
  passportExpiry: "2028-10-15",
  aadhaarStatus: "Verified",
  fullPhotoUrl: "https://placehold.co/400x600.png",
  workVideoUrl: null, // No video available
  resumeUrl: "https://example.com/resume.pdf",
  
  // Recruiter specific
  expectedSalary: "AED 3,500/mo",
  availability: "1 month notice",
};


const DetailRow = ({ label, value, children }: { label: string, value?: React.ReactNode, children?: React.ReactNode }) => (
    <div className="flex justify-between py-2 border-b last:border-0">
        <span className="text-sm text-muted-foreground">{label}</span>
        {value && <span className="text-sm font-medium text-foreground text-right">{value}</span>}
        {children && <div className="text-right">{children}</div>}
    </div>
);


export function RecruiterCandidateProfileContent({ candidateId }: { candidateId: string }) {
    const router = useRouter();
    const { toast } = useToast();
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const [isShortlisted, setIsShortlisted] = useState(false);

    const hasExtraDocs = mockCandidate.resumeUrl || mockCandidate.fullPhotoUrl || mockCandidate.workVideoUrl;

    const handleShortlist = () => {
        setIsShortlisted(!isShortlisted);
        toast({
            title: isShortlisted ? "Removed from Shortlist" : "Added to Shortlist",
            description: `${mockCandidate.name} has been ${isShortlisted ? 'removed from' : 'added to'} your shortlist.`,
        });
    };

    const handleHire = () => {
         toast({
            title: "Hiring Process Initiated",
            description: `The agent for ${mockCandidate.name} has been notified to proceed.`,
        });
    }

    return (
        <div className="min-h-screen bg-muted/40">
            {/* Sticky Header */}
            <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b">
                <div className="container mx-auto px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="icon" onClick={() => router.back()}>
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h1 className="text-xl font-bold">Candidate Profile</h1>
                    </div>
                </div>
            </div>

            <main className="container mx-auto px-6 py-8">
                 <Card>
                    <CardContent className="p-6">
                        {/* Profile Header */}
                        <div className="flex flex-col md:flex-row items-start gap-6">
                             <Avatar className="h-24 w-24">
                                <AvatarImage src={mockCandidate.profilePhotoUrl} />
                                <AvatarFallback>{mockCandidate.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h2 className="text-2xl font-bold">{mockCandidate.name}</h2>
                                    <Badge variant={mockCandidate.status === 'Shortlisted' ? "default" : "secondary"}>{mockCandidate.status}</Badge>
                                </div>
                                <p className="text-muted-foreground">{mockCandidate.profession}</p>
                                <p className="mt-2 text-sm max-w-prose">{mockCandidate.bio}</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <Button variant="outline" size="icon" onClick={handleShortlist} aria-label="Shortlist">
                                    <Heart className={cn("h-4 w-4", isShortlisted && "fill-destructive text-destructive")} />
                                </Button>
                                <Button variant="outline"><UserX className="mr-2 h-4 w-4" /> Reject</Button>
                                <Button onClick={handleHire}><UserCheck className="mr-2 h-4 w-4" /> Hire Candidate</Button>
                            </div>
                        </div>

                        <Separator className="my-6" />

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6">
                             {/* Left Column */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold flex items-center gap-2"><User className="h-5 w-5 text-primary" /> Personal Details</h3>
                                <div className="space-y-1">
                                    <DetailRow label="Age" value={mockCandidate.age} />
                                    <DetailRow label="Religion" value={mockCandidate.religion} />
                                    <DetailRow label="Marital Status" value={mockCandidate.maritalStatus} />
                                    <DetailRow label="Nationality" value="Indian" />
                                    <DetailRow label="Current City" value={mockCandidate.currentCity} />
                                </div>
                            </div>
                             {/* Right Column */}
                            <div className="space-y-4">
                                 <h3 className="text-lg font-semibold flex items-center gap-2 mb-4"><Briefcase className="h-5 w-5 text-primary" /> Professional Details</h3>
                                 <div className="space-y-1">
                                    <DetailRow label="Profession" value={mockCandidate.profession} />
                                    <DetailRow label="Gulf Experience">
                                        <Badge variant={mockCandidate.gulfExperience === 'experienced' ? 'secondary' : 'outline'}>
                                            {mockCandidate.gulfExperience === 'experienced' ? `Experienced (${mockCandidate.yearsInGulf} years)` : 'Fresher'}
                                        </Badge>
                                    </DetailRow>
                                    <DetailRow label="Education & Experience" value={mockCandidate.educationExperience} />
                                </div>
                            </div>
                        </div>
                        
                        <Separator className="my-6" />

                        {/* Languages */}
                        <div>
                             <h3 className="text-lg font-semibold flex items-center gap-2 mb-4"><Languages className="h-5 w-5 text-primary" /> Languages</h3>
                              <div className="space-y-1">
                                {mockCandidate.languages.map(lang => (
                                    <DetailRow key={lang.lang} label={lang.lang} value={lang.level} />
                                ))}
                            </div>
                        </div>
                    </CardContent>
                    
                    {hasExtraDocs && (
                         <Collapsible open={isMoreOpen} onOpenChange={setIsMoreOpen}>
                            <CollapsibleContent className="p-6 pt-0 space-y-4">
                                <Separator className="mb-6" />
                                <h3 className="text-lg font-semibold flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Additional Documents</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {mockCandidate.resumeUrl && <Button variant="outline" asChild><a href={mockCandidate.resumeUrl} target="_blank" rel="noopener noreferrer"><Download className="mr-2"/> View CV</a></Button>}
                                    {mockCandidate.fullPhotoUrl && <Button variant="outline" asChild><a href={mockCandidate.fullPhotoUrl} target="_blank" rel="noopener noreferrer"><Download className="mr-2"/> View Full Photo</a></Button>}
                                    {mockCandidate.workVideoUrl && <Button variant="outline" asChild><a href={mockCandidate.workVideoUrl} target="_blank" rel="noopener noreferrer"><Download className="mr-2"/> View Work Video</a></Button>}
                                </div>
                            </CollapsibleContent>
                            <CardFooter className="p-6 pt-0 border-t">
                                <CollapsibleTrigger asChild>
                                    <Button variant="link" className="mx-auto p-0 h-auto">
                                        Show {isMoreOpen ? 'Less' : 'More'}
                                        <ChevronDown className={cn("ml-2 h-4 w-4 transition-transform", isMoreOpen && "rotate-180")} />
                                    </Button>
                                </CollapsibleTrigger>
                            </CardFooter>
                        </Collapsible>
                    )}
                 </Card>
            </main>
        </div>
    )
}
