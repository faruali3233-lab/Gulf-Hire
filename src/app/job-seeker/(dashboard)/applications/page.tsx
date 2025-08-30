
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, ThumbsUp, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const mockApplications = [
    { id: 1, jobTitle: "Heavy Duty Driver", company: "Al-Futtaim Logistics", location: "Dubai, UAE", status: "Recruiter Interested", message: "We are impressed with your profile. Please complete your medical verification to proceed.", avatar: "https://placehold.co/40x40.png?text=AL" },
    { id: 2, jobTitle: "Construction Painter", company: "Emaar Properties", location: "Abu Dhabi, UAE", status: "Applied", avatar: "https://placehold.co/40x40.png?text=EP" },
    { id: 3, jobTitle: "Household Cook", company: "Private Villa", location: "Riyadh, KSA", status: "Applied", avatar: "https://placehold.co/40x40.png?text=PV" },
    { id: 4, jobTitle: "Delivery Driver", company: "Aramark", location: "Doha, Qatar", status: "Applied", avatar: "https://placehold.co/40x40.png?text=A" },
    { id: 5, jobTitle: "AC Technician", company: "Carrier", location: "Jeddah, KSA", status: "Recruiter Interested", message: "Your skills are a great match. Please upload your resume to proceed.", avatar: "https://placehold.co/40x40.png?text=C" },
];

export default function JobSeekerApplicationsPage() {
  const router = useRouter();

  const interestedApps = mockApplications.filter(app => app.status === 'Recruiter Interested');
  const appliedApps = mockApplications.filter(app => app.status === 'Applied');

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
                <FileText /> My Applications
            </CardTitle>
            <CardDescription>
                Track the jobs you've applied for and see which recruiters are interested in your profile.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="applied">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="applied" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                        Jobs Applied ({appliedApps.length})
                    </TabsTrigger>
                    <TabsTrigger value="interested" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                        <ThumbsUp className="mr-2 h-4 w-4" />
                        Interested Recruiters ({interestedApps.length})
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="applied" className="mt-6">
                     <div className="space-y-4">
                        {appliedApps.map((app) => (
                        <Card key={app.id} className="p-4 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={app.avatar} />
                                    <AvatarFallback>{app.company.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h3 className="font-semibold">{app.jobTitle}</h3>
                                    <p className="text-sm text-muted-foreground">{app.company} - {app.location}</p>
                                </div>
                            </div>
                            <Badge variant="secondary">{app.status}</Badge>
                        </Card>
                        ))}
                        {appliedApps.length === 0 && (
                            <div className="text-center py-12 text-muted-foreground">
                                <p>You haven't applied for any jobs yet.</p>
                            </div>
                        )}
                    </div>
                </TabsContent>
                 <TabsContent value="interested" className="mt-6">
                    <div className="space-y-4">
                        {interestedApps.map((app) => (
                        <Card key={app.id} className="p-4 flex flex-col sm:flex-row items-start justify-between gap-4 border-l-4 border-green-500">
                             <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={app.avatar} />
                                    <AvatarFallback>{app.company.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                <h3 className="font-semibold">{app.jobTitle}</h3>
                                <p className="text-sm text-muted-foreground">{app.company} - {app.location}</p>
                                {app.message && (
                                    <div className="mt-3 p-3 rounded-md bg-green-50/50 border border-green-100 flex items-start gap-3">
                                        <Mail className="h-5 w-5 text-green-700 flex-shrink-0 mt-1" />
                                        <div>
                                            <p className="text-sm font-semibold text-green-800">Message from Recruiter</p>
                                            <p className="text-xs text-green-700">{app.message}</p>
                                        </div>
                                    </div>
                                )}
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2 self-center">
                               <Badge variant="default" className="bg-green-100 text-green-800 border-green-200 gap-2 mb-2">
                                   <ThumbsUp className="h-4 w-4" />
                                   Recruiter is Interested
                               </Badge>
                               <Button onClick={() => router.push('/job-seeker/dashboard')}>View Next Steps</Button>
                            </div>
                        </Card>
                        ))}
                        {interestedApps.length === 0 && (
                            <div className="text-center py-12 text-muted-foreground">
                                <p>No recruiters have shown interest yet. Keep applying!</p>
                            </div>
                        )}
                    </div>
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
