
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle, Download, FileText, Briefcase, User, Star, ThumbsDown, ThumbsUp, UserCheck, UserX, MessageSquare, ShieldCheck, Languages, Building, Cake, UserRound, MapPin, BadgePercent, Calendar, Wallet } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { formatDistanceToNow } from "date-fns";

const mockCandidate = {
  id: 3,
  name: 'Ravi Kumar',
  profession: 'Heavy Duty Driver',
  status: 'Shortlisted',
  lastUpdated: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
  match: 92,
  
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
  fullPhotoStatus: "Available",
  workVideoStatus: "Not Available",
  
  // Recruiter specific
  expectedSalary: "AED 3,500/mo",
  availability: "1 month notice",
};

const InfoCard = ({ title, icon, children, className }: { title: string, icon?: React.ReactNode, children: React.ReactNode, className?: string }) => (
    <Card className={className}>
        <CardHeader>
            <CardTitle className="text-base flex items-center gap-2 text-muted-foreground font-semibold">{icon}{title}</CardTitle>
        </CardHeader>
        <CardContent>{children}</CardContent>
    </Card>
)

const DetailRow = ({ label, value, children }: { label: string, value?: React.ReactNode, children?: React.ReactNode }) => (
    <div className="flex justify-between py-2 border-b last:border-0">
        <span className="text-sm text-muted-foreground">{label}</span>
        {value && <span className="text-sm font-medium text-foreground text-right">{value}</span>}
        {children && <div className="text-right">{children}</div>}
    </div>
);

const DocumentRow = ({ label, status, expiry }: { label: string, status: string, expiry?: string}) => {
    const isVerified = status === 'Verified' || status === 'Available';
    return (
        <div className="flex items-center justify-between p-3 border rounded-md">
            <p className="font-medium text-sm">{label}</p>
            <div className="flex items-center gap-2">
                {expiry && <p className="text-xs text-muted-foreground">Exp: {expiry}</p>}
                <Badge variant={isVerified ? 'default' : 'secondary'} className={`gap-1 ${isVerified ? 'bg-green-100 text-green-800' : ''}`}>
                    {isVerified && <CheckCircle className="h-3 w-3" />}
                    {status}
                </Badge>
            </div>
        </div>
    );
};


export function RecruiterCandidateProfileContent() {
    const router = useRouter();

    return (
        <div className="min-h-screen">
            {/* Sticky Header */}
            <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b">
                <div className="container mx-auto px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="icon" onClick={() => router.back()}>
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={mockCandidate.profilePhotoUrl} />
                            <AvatarFallback>{mockCandidate.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-bold">{mockCandidate.name}</h1>
                                <Badge variant={mockCandidate.status === 'Shortlisted' ? "default" : "secondary"}>{mockCandidate.status}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">Applied for {mockCandidate.profession}</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                        <Button variant="outline" size="sm"><ThumbsDown className="mr-2 h-4 w-4" /> Reject</Button>
                        <Button variant="outline" size="sm"><UserX className="mr-2 h-4 w-4" /> Un-shortlist</Button>
                        <Button size="sm"><UserCheck className="mr-2 h-4 w-4" /> Select for Job</Button>
                        <Button variant="outline" size="icon"><MessageSquare className="h-4 w-4" /></Button>
                        <Button variant="outline" size="icon"><Download className="h-4 w-4" /></Button>
                    </div>
                </div>
            </div>

            <main className="container mx-auto px-6 py-8">
                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Main Column */}
                    <div className="lg:col-span-8 space-y-6">

                        <InfoCard title="Professional Details" icon={<Briefcase />}>
                            <div className="space-y-4">
                                <DetailRow label="Profession" value={mockCandidate.profession} />
                                <DetailRow label="Gulf Experience">
                                    <Badge variant={mockCandidate.gulfExperience === 'experienced' ? 'secondary' : 'outline'}>
                                        {mockCandidate.gulfExperience === 'experienced' ? `Experienced (${mockCandidate.yearsInGulf} years)` : 'Fresher'}
                                    </Badge>
                                </DetailRow>
                                {mockCandidate.gulfExperience === 'experienced' && (
                                     <DetailRow label="Countries Worked">
                                        <div className="flex flex-wrap gap-1 justify-end">
                                            {mockCandidate.countriesWorked.map(c => <Badge key={c} variant="outline">{c}</Badge>)}
                                        </div>
                                    </DetailRow>
                                )}
                                <DetailRow label="Education & Experience Summary" value={mockCandidate.educationExperience} />
                            </div>
                        </InfoCard>

                        <InfoCard title="Skills" icon={<Star />}>
                             <div className="flex flex-wrap gap-2">
                                {mockCandidate.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                            </div>
                        </InfoCard>

                        <InfoCard title="Languages" icon={<Languages />}>
                           <div className="space-y-2">
                                {mockCandidate.languages.map(lang => (
                                     <DetailRow key={lang.lang} label={lang.lang} value={lang.level} />
                                ))}
                            </div>
                        </InfoCard>

                         <InfoCard title="Identity Documents" icon={<FileText />}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <DocumentRow label="Passport" status={mockCandidate.passportStatus} expiry={mockCandidate.passportExpiry} />
                                <DocumentRow label="Aadhaar" status={mockCandidate.aadhaarStatus} />
                                <DocumentRow label="Full-length Photo" status={mockCandidate.fullPhotoStatus} />
                                <DocumentRow label="Work Video" status={mockCandidate.workVideoStatus} />
                            </div>
                        </InfoCard>

                    </div>

                    {/* Sidebar Column */}
                    <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
                        <InfoCard title="Personal Details" icon={<User />}>
                           <div className="space-y-2 text-sm">
                             <DetailRow label="Age" value={mockCandidate.age} />
                             <DetailRow label="Religion" value={mockCandidate.religion} />
                             <DetailRow label="Marital Status" value={mockCandidate.maritalStatus} />
                             <DetailRow label="Nationality" value="Indian" />
                             <DetailRow label="Current City" value={mockCandidate.currentCity} />
                           </div>
                        </InfoCard>
                        
                         <InfoCard title="Recruiter Info" icon={<Building />}>
                             <div className="space-y-2 text-sm">
                                <DetailRow label="Match Score" value={<span className="font-bold text-green-600">{mockCandidate.match}%</span>} />
                                <DetailRow label="Expected Salary" value={mockCandidate.expectedSalary} />
                                <DetailRow label="Availability" value={mockCandidate.availability} />
                                <DetailRow label="Last Updated" value={formatDistanceToNow(mockCandidate.lastUpdated, { addSuffix: true })} />
                             </div>
                         </InfoCard>
                    </div>
                 </div>
            </main>
        </div>
    )
}
