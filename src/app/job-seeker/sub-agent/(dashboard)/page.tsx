
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SubAgentRoot() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/job-seeker/sub-agent/dashboard');
    }, [router]);

    return null;
}
