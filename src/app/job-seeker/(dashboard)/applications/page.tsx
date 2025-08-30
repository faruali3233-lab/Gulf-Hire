
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, ThumbsUp, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const mockApplications = [
    { id: 1, jobTitle: "Heavy Duty Driver", company: "Al-Futtaim Logistics", location: "Dubai, UAE", status: "Recruiter Interested", message: "We are impressed with your profile. Please complete your medical verification to proceed." },
    { id: 2, jobTitle: "Construction Painter", company: "Emaar Properties", location: "Abu Dhabi, UAE", status: "Applied" },
    { id: 3, jobTitle: "Household Cook", company: "Private Villa", location: "Riyadh, KSA", status: "Applied" },
    { id: 4, jobTitle: "Delivery Driver", company: "Aramark", location: "Doha, Qatar", status: "Applied" },
];

export default function JobSeekerApplicationsPage() {
  const router = useRouter();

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
        <CardContent className="space-y-4">
            {mockApplications.map((app) => (
              <Card key={app.id} className="p-4 flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold">{app.jobTitle}</h3>
                  <p className="text-sm text-muted-foreground">{app.company} - {app.location}</p>
                  {app.status === 'Recruiter Interested' && app.message && (
                    <div className="mt-3 p-3 rounded-md bg-green-50/50 border border-green-100 flex items-start gap-3">
                        <Mail className="h-5 w-5 text-green-700 flex-shrink-0 mt-1" />
                        <div>
                            <p className="text-sm font-semibold text-green-800">Message from Recruiter</p>
                            <p className="text-xs text-green-700">{app.message}</p>
                        </div>
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2">
                    {app.status === 'Recruiter Interested' ? (
                       <Badge variant="default" className="bg-green-100 text-green-800 border-green-200 gap-2 mb-2">
                           <ThumbsUp className="h-4 w-4" />
                           Recruiter is Interested
                       </Badge>
                    ) : (
                        <Badge variant="secondary">{app.status}</Badge>
                    )}
                    {app.status === 'Recruiter Interested' && (
                        <Button onClick={() => router.push('/job-seeker/dashboard')}>View Next Steps</Button>
                    )}
                </div>
              </Card>
            ))}
             {mockApplications.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                    <p>You haven't applied for any jobs yet.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
