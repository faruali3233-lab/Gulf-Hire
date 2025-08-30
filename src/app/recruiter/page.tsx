
"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Users, FileCheck, FileClock, Inbox, User, Star, Search, UserCheck } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { useTranslation } from '@/components/i18n-provider';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

const KpiCard = ({ title, value, icon, href, router }: { title: string, value: string | number, icon: React.ReactNode, href: string, router: any }) => (
  <div
    onClick={() => router.push(href)}
    className="transition-all cursor-pointer bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-2 flex items-center justify-start gap-2"
  >
    <div className="text-primary bg-primary/10 p-1 rounded-md">
      {React.cloneElement(icon as React.ReactElement, { className: 'h-4 w-4' })}
    </div>
    <div>
      <div className="text-lg font-bold text-gray-800">{value}</div>
      <div className="text-xs text-gray-600 -mt-1">{title}</div>
    </div>
  </div>
);

const mockSuggestions = [
    { id: 1, seekerId: 'JS-183649', name: 'Ravi Kumar', profession: 'Heavy Duty Driver', skills: '10+ years experience, GCC License', match: 92, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026701d' },
    { id: 2, seekerId: 'JS-283745', name: 'Aisha Begum', profession: 'Household Cook', skills: 'Indian & Arabic cuisine', match: 88, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026702d' },
    { id: 3, seekerId: 'JS-384912', name: 'Manoj Verma', profession: 'Construction Painter', skills: 'Spray painting, finishing', match: 85, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026703d' },
];

const SuggestedWorkerCard = ({ worker }: { worker: typeof mockSuggestions[0] }) => (
    <Card>
        <CardHeader className="p-4 flex flex-row items-center justify-between text-xs text-muted-foreground">
             <span>ID: <span className="font-mono">{worker.seekerId}</span></span>
             <div className="flex items-center gap-1"><Star className="h-3 w-3 text-yellow-400 fill-yellow-400" /> {worker.match}%</div>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex flex-col items-center text-center">
            <Avatar className="h-16 w-16 mb-2">
                <AvatarImage src={worker.avatar} />
                <AvatarFallback>{worker.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <h4 className="font-semibold">{worker.name}</h4>
            <p className="text-sm text-muted-foreground">{worker.profession}</p>
            <Badge variant="secondary" className="mt-2">{worker.skills}</Badge>
        </CardContent>
        <CardFooter className="flex gap-2 pt-0 p-4">
            <Button asChild size="sm" variant="outline" className="w-full">
                <Link href={`/recruiter/candidate/${worker.id}`}>View Profile</Link>
            </Button>
            <Button size="sm" className="w-full"><UserCheck className="mr-2 h-4 w-4" /> Hire</Button>
        </CardFooter>
    </Card>
)

export default function RecruiterDashboard() {
  const { user, recruiterProfile, isProfileComplete } = useAuth();
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    // This check is now handled in the layout, but kept for safety.
  }, [isProfileComplete, router, user]);

  if (!isProfileComplete || !user) {
    return (
        <div className="space-y-6">
            <Skeleton className="h-24 w-full" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
            </div>
             <Skeleton className="h-64 w-full" />
        </div>
    );
  }

  const kpiData = [
    { title: t('recruiter_dashboard_kpi_live_jobs' as any), value: 3, icon: <Briefcase />, href: "/recruiter/jobs?status=live" },
    { title: "New Apps (24h)", value: 5, icon: <Users />, href: "/recruiter/applications?stage=applied&when=today" },
    { title: t('recruiter_dashboard_kpi_pending_wakalas' as any), value: 2, icon: <FileCheck />, href: "/recruiter/applications?stage=wakala&needs=upload" },
    { title: "Pending Actions", value: 4, icon: <FileClock />, href: "/recruiter/applications?needs=action" },
  ];

  return (
    <div className="space-y-6">
       <Card>
        <CardHeader className="pb-4">
          <div>
            <CardTitle>Welcome, {recruiterProfile?.yourName}!</CardTitle>
            <CardDescription>Here's a snapshot of your recruitment activity.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {kpiData.map((kpi, i) => <KpiCard key={i} {...kpi} router={router} />)}
            </div>
        </CardContent>
      </Card>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>Suggested Workers</CardTitle>
                    <CardDescription>AI-powered recommendations based on your active jobs. You can also search for specific roles.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="relative mb-6">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by job title, skill..." className="pl-8" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {mockSuggestions.map((worker) => (
                            <SuggestedWorkerCard key={worker.id} worker={worker} />
                        ))}
                    </div>
                </CardContent>
             </Card>
        </div>
    </div>
  );
}
