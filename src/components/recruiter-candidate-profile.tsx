
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle, Download, FileText, Briefcase, Calendar, DollarSign, Flag, Home, Mail, MapPin, MessageSquare, Phone, Star, ThumbsDown, ThumbsUp, User, UserCheck, UserX, UserRound, X, ChevronRight, HardHat, ShieldCheck, Languages, Building } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "./ui/card";
import { Separator } from "./ui/separator";

const mockCandidate = {
  id: 3,
  name: 'Ravi Kumar',
  experience: '5+ years',
  match: 92,
  skills: ['GCC License', 'Logistics', 'Safety First', 'Route Planning', 'Vehicle Maintenance'],
  updated: '1d ago',
  nationality: 'IN',
  city: 'Mumbai',
  status: 'Shortlisted',
  jobTitle: "Heavy Duty Driver",
  expectedSalary: "AED 3,500/mo",
  availability: "1 month",
  employmentType: "Full-time",
  bio: "A highly motivated and experienced heavy-duty driver with over 5 years of experience in the GCC region. Possesses a clean driving record, extensive knowledge of routes across the UAE, and a strong commitment to safety and timely delivery. Fluent in English, Hindi, and basic Arabic.",
  workHistory: [
    { employer: "Al-Futtaim Logistics", country: "UAE", role: "Heavy Duty Driver", dates: "2019 - Present", duties: ["Operated 40-ton trucks for long-haul deliveries.", "Maintained 99.8% on-time delivery rate.", "Conducted daily vehicle inspections."] },
    { employer: "ABC Transport", country: "India", role: "Truck Driver", dates: "2017 - 2019", duties: ["Transported goods across western India.", "Assisted with loading and unloading."] }
  ],
  education: [{ degree: "High School Diploma", school: "Mumbai Central School" }, { degree: "Heavy Vehicle Driving License", school: "GCC Certified Training Center" }],
  documents: [{ name: "Passport", status: "Verified", expiry: "2028-10-15" }, { name: "Resume/CV", status: "Verified" }, { name: "Photo", status: "Verified" }],
  compliance: [{ name: "Medical (GAMCA)", status: "Done" }, { name: "Police Clearance", status: "Pending" }, { name: "Visa Stamping", status: "Required" }],
  languages: [{ lang: "English", level: "Fluent" }, { lang: "Hindi", level: "Native" }, { lang: "Arabic", level: "Basic" }],
  age: 32,
  maritalStatus: "Married",
};

const StickyHeader = () => {
    const router = useRouter();

    return (
        <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b">
            <div className="container mx-auto px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={() => router.back()}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarFallback>{mockCandidate.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-bold">{mockCandidate.name}</h1>
                                <Badge variant={mockCandidate.status === 'Shortlisted' ? "default" : "secondary"}>{mockCandidate.status}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">Applied for {mockCandidate.jobTitle}</p>
                        </div>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-2">
                    <Button variant="outline" size="sm"><ThumbsDown className="mr-2 h-4 w-4" /> Reject</Button>
                    <Button variant="outline" size="sm"><UserX className="mr-2 h-4 w-4" /> Remove from Shortlist</Button>
                    <Button size="sm"><UserCheck className="mr-2 h-4 w-4" /> Select for Job</Button>
                    <Button variant="outline" size="icon"><MessageSquare className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon"><Download className="h-4 w-4" /></Button>
                </div>
            </div>
        </div>
    )
}

const InfoCard = ({ title, icon, children }: { title: string, icon?: React.ReactNode, children: React.ReactNode }) => (
    <Card>
        <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">{icon}{title}</CardTitle>
        </CardHeader>
        <CardContent>{children}</CardContent>
    </Card>
)

export function RecruiterCandidateProfileContent() {
    const searchParams = useSearchParams();
    const candidateId = searchParams.get('candidateId');

    // In a real app, you would fetch candidate data based on the ID.
    // For now, we'll use the mock data.

    return (
        <div className="min-h-screen bg-muted/40">
            <StickyHeader />
            <main className="container mx-auto px-6 py-8">
                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left/Main Column */}
                    <div className="lg:col-span-8 space-y-6">
                        <Card>
                            <CardContent className="p-6">
                                <p className="text-muted-foreground">{mockCandidate.bio}</p>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    <Badge variant="secondary">GCC Experience</Badge>
                                    <Badge variant="secondary">Heavy Vehicle License</Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <InfoCard title="Skills" icon={<Star />}>
                             <div className="flex flex-wrap gap-2">
                                {mockCandidate.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                            </div>
                        </InfoCard>

                        <InfoCard title="Work History" icon={<Briefcase />}>
                            <div className="space-y-4">
                            {mockCandidate.workHistory.map((job, i) => (
                                <div key={i}>
                                    <p className="font-semibold">{job.role} at {job.employer}, {job.country}</p>
                                    <p className="text-sm text-muted-foreground">{job.dates}</p>
                                    <ul className="list-disc pl-5 mt-1 text-sm text-muted-foreground">
                                        {job.duties.map((duty, j) => <li key={j}>{duty}</li>)}
                                    </ul>
                                </div>
                            ))}
                            </div>
                        </InfoCard>

                         <InfoCard title="Documents" icon={<FileText />}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {mockCandidate.documents.map(doc => (
                                    <div key={doc.name} className="flex items-center justify-between p-3 border rounded-md">
                                        <p className="font-medium">{doc.name}</p>
                                        <Badge variant={doc.status === 'Verified' ? 'default' : 'secondary'} className="gap-1">
                                            {doc.status === 'Verified' && <CheckCircle className="h-3 w-3" />}
                                            {doc.status}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </InfoCard>

                         <InfoCard title="Compliance & Visa Readiness" icon={<ShieldCheck />}>
                             <div className="space-y-2">
                                {mockCandidate.compliance.map(item => (
                                     <div key={item.name} className="flex items-center gap-3 text-sm">
                                        <CheckCircle className={item.status === "Done" ? "text-green-500" : "text-muted-foreground"} />
                                        <span>{item.name}</span>
                                        <Badge variant="outline" className="ml-auto">{item.status}</Badge>
                                    </div>
                                ))}
                             </div>
                         </InfoCard>

                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-4 space-y-6">
                        <Card>
                            <CardHeader><CardTitle className="text-base">Contact</CardTitle></CardHeader>
                            <CardContent className="space-y-3">
                                <Button className="w-full justify-start gap-3" variant="outline"><Phone /> +XX XXXXXXX (Reveal)</Button>
                                <Button className="w-full justify-start gap-3" variant="outline"><Mail /> xxxx@xxxx.com (Reveal)</Button>
                            </CardContent>
                        </Card>

                        <InfoCard title="Candidate Details">
                           <div className="space-y-2 text-sm text-muted-foreground">
                             <div className="flex justify-between"><span>Age:</span> <span className="font-medium text-foreground">{mockCandidate.age}</span></div>
                             <div className="flex justify-between"><span>Marital Status:</span> <span className="font-medium text-foreground">{mockCandidate.maritalStatus}</span></div>
                             <div className="flex justify-between"><span>Nationality:</span> <span className="font-medium text-foreground">Indian</span></div>
                             <div className="flex justify-between"><span>Current City:</span> <span className="font-medium text-foreground">{mockCandidate.city}</span></div>
                           </div>
                        </InfoCard>
                        
                         <InfoCard title="Languages" icon={<Languages />}>
                             <div className="space-y-2 text-sm">
                                {mockCandidate.languages.map(lang => (
                                     <div key={lang.lang} className="flex justify-between">
                                        <span>{lang.lang}</span>
                                        <span className="font-medium text-foreground">{lang.level}</span>
                                    </div>
                                ))}
                             </div>
                         </InfoCard>

                          <Card>
                            <CardHeader><CardTitle className="text-base">Recruiter Checklist</CardTitle></CardHeader>
                            <CardContent className="space-y-3">
                                {["Wakala", "Medical", "Offer Letter", "Visa", "Ticket"].map(item => (
                                    <div key={item} className="flex items-center justify-between text-sm">
                                        <p>{item}</p>
                                        <Button size="sm" variant="ghost">Set Status</Button>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                 </div>
            </main>
        </div>
    )
}
