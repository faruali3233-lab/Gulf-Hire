
"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Users, FileCheck, FileClock, Inbox } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { useTranslation } from '@/components/i18n-provider';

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
            
        </div>
    </div>
  );
}
