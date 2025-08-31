
"use client";

import { useEffect, type ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Header } from '@/components/header';
import { Skeleton } from '@/components/ui/skeleton';
import { Footer } from '@/components/footer';

export default function JobSeekerLayout({ children }: { children: ReactNode }) {
  const { user, seekerProfile } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (user === null) {
      router.replace('/');
      return;
    }
    
    // This layout should not handle recruiter or admin roles.
    // They have their own layouts.
    if (user && (user.role === 'recruiter' || user.role === 'admin')) {
       return;
    }

    // This layout handles jobSeeker and unselected roles for +91 users
    if (user && user.countryCode === '+91') {
      if (user.role === 'unselected' && pathname !== '/job-seeker/home') {
          router.replace('/job-seeker/home');
      } else if (user.role === 'jobSeeker') {
        if (!seekerProfile && !pathname.startsWith('/job-seeker/dashboard/my-profile')) {
          router.replace('/job-seeker/dashboard/my-profile');
        }
      }
    }

  }, [user, seekerProfile, router, pathname]);
  
  if (!user || user.role === 'recruiter' || user.role === 'admin') {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto p-8"><Skeleton className="h-screen w-full" /></div>
      </div>
    );
  }

  // If profile is not created yet, just show the form
  if (user.role === 'jobSeeker' && !seekerProfile) {
      return (
         <div className="min-h-screen flex flex-col bg-white">
            <Header />
            <main className="flex-1 bg-gray-50/50">
                {children}
            </main>
            <Footer />
         </div>
      )
  }

  // If on the home page, don't show the dashboard layout
  if (pathname === '/job-seeker/home') {
       return (
        <div className="min-h-screen flex flex-col bg-white">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      );
  }

  return <>{children}</>;
}

    