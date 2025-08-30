
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useTranslation } from '@/components/i18n-provider';

const mockJobs = [
    { id: 'job-1', title: 'Heavy Duty Driver', title_ar: 'سائق شاحنة ثقيلة', applied: 12, shortlisted: 4, selected: 1 },
    { id: 'job-2', title: 'Construction Painter', title_ar: 'دهان بناء', applied: 8, shortlisted: 2, selected: 0 },
    { id: 'job-3', title: 'Household Cook', title_ar: 'طباخ منزلي', applied: 23, shortlisted: 8, selected: 2 },
];

export default function RecruiterApplicationsPage() {
    const { language } = useAuth();
    const { t } = useTranslation();

    return (
        <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('recruiter_dashboard_my_jobs_title' as any)}</CardTitle>
                <CardDescription>{t('recruiter_dashboard_my_jobs_desc' as any)}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockJobs.map((job, i) => (
                    <Card key={i} className="p-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <h4 className="font-semibold">{language === 'ar' ? job.title_ar : job.title}</h4>
                                <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                                    <span>{t('recruiter_dashboard_job_applied' as any)}: <span className="font-bold text-foreground">{job.applied}</span></span>
                                    <span>{t('recruiter_dashboard_job_shortlisted' as any)}: <span className="font-bold text-foreground">{job.shortlisted}</span></span>
                                    <span>{t('recruiter_dashboard_job_selected' as any)}: <span className="font-bold text-foreground">{job.selected}</span></span>
                                </div>
                            </div>
                            <Button asChild variant="outline">
                                <Link href={`/recruiter/jobs/${job.id}`}>View</Link>
                            </Button>
                        </div>
                    </Card>
                ))}
              </CardContent>
            </Card>
        </div>
    );
}
