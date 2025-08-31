
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Mail, UserPlus, Users, Wallet, FileUp, MessageSquare } from "lucide-react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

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

const mockActivity = [
    { type: 'payment_received', details: 'Received ₹10,000 from Agent Sanjay Patel', time: '2h ago' },
    { type: 'candidate_registered', details: 'New candidate "Sunil" registered', time: '5h ago' },
    { type: 'request_approved', details: 'Your request for ₹5,000 was approved', time: '1d ago' },
    { type: 'message_received', details: 'New message from Admin', time: '2d ago' },
];


export default function SubAgentDashboardPage() {
    const router = useRouter();

    const kpiData = [
        { title: "Available Balance", value: "₹15,000", icon: <Wallet />, href: "/job-seeker/sub-agent/payments" },
        { title: "Candidates Registered", value: 5, icon: <Users />, href: "/job-seeker/sub-agent/my-candidates" },
        { title: "Pending Requests", value: "₹5,000", icon: <Mail />, href: "/job-seeker/sub-agent/payments" },
        { title: "Unread Messages", value: 1, icon: <MessageSquare />, href: "/job-seeker/sub-agent/messages" },
    ];

    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {kpiData.map((kpi, i) => <KpiCard key={i} {...kpi} router={router} />)}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                         <CardDescription>Common tasks to manage your daily activities.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Button size="lg" className="h-auto py-4 flex flex-col gap-2" onClick={() => router.push('/job-seeker/sub-agent/payments')}>
                            <Wallet className="h-6 w-6" />
                            <span>Request Money</span>
                        </Button>
                        <Button size="lg" className="h-auto py-4 flex flex-col gap-2" variant="secondary">
                            <FileUp className="h-6 w-6" />
                            <span>Upload Receipt</span>
                        </Button>
                         <Button size="lg" className="h-auto py-4 flex flex-col gap-2" variant="secondary">
                            <UserPlus className="h-6 w-6" />
                            <span>Register Candidate</span>
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                     <CardContent>
                        <ul className="space-y-4">
                            {mockActivity.map((item, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <div className="p-2 bg-muted rounded-full">
                                        <Activity className="h-4 w-4 text-muted-foreground"/>
                                    </div>
                                    <div className="text-sm">
                                        <p>{item.details}</p>
                                        <p className="text-xs text-muted-foreground">{item.time}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
