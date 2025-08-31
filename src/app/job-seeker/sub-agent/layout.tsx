
"use client";

import { useEffect, type ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Skeleton } from '@/components/ui/skeleton';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function SubAgentRootLayout({ children }: { children: ReactNode }) {
  const { user, isProfileComplete } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (user === null) {
      router.replace('/');
      return;
    }
    
    if (user && user.role !== 'subAgent') {
      // Let other layouts handle non-sub-agents.
      return;
    }
    
    if (user && user.role === 'subAgent' && !isProfileComplete) {
        if (pathname !== '/job-seeker/sub-agent/profile') {
            router.replace('/job-seeker/sub-agent/profile');
        }
    }
  }, [user, isProfileComplete, router, pathname]);

  if (!user || user.role !== 'subAgent' || (pathname !== '/job-seeker/sub-agent/profile' && !isProfileComplete)) {
    return (
        <div className="flex items-center justify-center min-h-screen">
          <Skeleton className="h-screen w-screen" />
        </div>
    );
  }

  if (!isProfileComplete && pathname === '/job-seeker/sub-agent/profile') {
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
  
  return <>{children}</>;
}
