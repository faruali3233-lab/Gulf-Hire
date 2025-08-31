
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Briefcase, Users, ArrowRight, ShieldCheck, ShieldAlert, FileUp, ListChecks } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const KpiCard = ({ title, value, icon, href, router }: { title: string, value: string | number, icon: React.ReactNode, href: string, router: any }) => (
  <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push(href)}>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <div className="text-muted-foreground">{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

export default function SubAgentDashboardPage() {
  const router = useRouter();
  const { subAgentProfile } = useAuth();
  const kycVerified = true; // Mock value

  const kpiData = [
    { title: "Total Candidates Registered", value: 5, icon: <Users />, href: "/job-seeker/sub-agent/candidates" },
    { title: "Verified Candidates", value: 3, icon: <ShieldCheck />, href: "/job-seeker/sub-agent/candidates?status=verified" },
    { title: "Pending Verification", value: 2, icon: <ShieldAlert />, href: "/job-seeker/sub-agent/candidates?status=pending" },
    { title: "Documents to Upload", value: 1, icon: <FileUp />, href: "/job-seeker/sub-agent/documents" },
  ];

  return (
    <div className="space-y-6">
       {!kycVerified && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardHeader className="flex flex-row items-center gap-4">
            <ShieldAlert className="h-6 w-6 text-yellow-700" />
            <div>
                <CardTitle className="text-yellow-800">Verification Required</CardTitle>
                <CardDescription className="text-yellow-700">
                    Finish your profile verification to register candidates.
                    <Button variant="link" className="p-0 pl-2 text-yellow-800" onClick={() => router.push('/job-seeker/sub-agent/profile')}>Complete Verification</Button>
                </CardDescription>
            </div>
          </CardHeader>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi, i) => <KpiCard key={i} {...kpi} router={router} />)}
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Action Items</CardTitle>
          <CardDescription>Tasks that require your immediate attention.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-4 rounded-lg border bg-amber-50 border-amber-200">
              <div>
                  <p className="font-semibold">Upload medical report for Ravi Kumar</p>
                  <p className="text-sm text-muted-foreground">The agent has requested the medical report to proceed.</p>
              </div>
              <Button onClick={() => router.push('/job-seeker/sub-agent/documents')}>Upload Now</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
