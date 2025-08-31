"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, XCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type ServiceStatus = "operational" | "degraded" | "outage";
type StatusIndicatorProps = { status: ServiceStatus };

const StatusIndicator = ({ status }: StatusIndicatorProps) => {
    switch (status) {
        case "operational":
            return <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" /> <span className="text-green-600">Operational</span></div>;
        case "degraded":
            return <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-yellow-500 animate-pulse" /> <span className="text-yellow-600">Degraded Performance</span></div>;
        case "outage":
            return <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" /> <span className="text-red-600">Outage</span></div>;
        default:
            return <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-gray-400" /> <span>Unknown</span></div>;
    }
};

const services = [
    { name: "Frontend Servers", status: "operational" as ServiceStatus, responseTime: "120ms" },
    { name: "Database (PostgreSQL)", status: "operational" as ServiceStatus, querySpeed: "50ms" },
    { name: "Job Seeker Queue", status: "operational" as ServiceStatus, items: 0 },
    { name: "Payment Queue", status: "degraded" as ServiceStatus, items: 15 },
    { name: "Messaging Queue", status: "operational" as ServiceStatus, items: 2 },
];

const apiIntegrations = [
    { name: "Payment Gateway", status: "operational" as ServiceStatus, successRate: "99.8%" },
    { name: "SMS Service", status: "operational" as ServiceStatus, successRate: "99.9%" },
    { name: "Email Service", status: "operational" as ServiceStatus, successRate: "100%" },
];

const resourceUsage = [
    { name: "CPU Usage", value: "35%", status: "operational" as ServiceStatus },
    { name: "Memory Usage", value: "60%", status: "operational" as ServiceStatus },
    { name: "Storage Usage", value: "85%", status: "degraded" as ServiceStatus },
];

export default function AdminSystemHealthPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">System Health</h1>
                <p className="text-muted-foreground">Real-time status of services, error rates, and resource usage.</p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Core Services</CardTitle>
                </CardHeader>
                <CardContent className="divide-y">
                    {services.map(service => (
                         <div key={service.name} className="flex flex-wrap items-center justify-between py-4">
                            <p className="font-medium">{service.name}</p>
                            <div className="flex items-center gap-6">
                                <Badge variant="outline">
                                    { 'responseTime' in service && `Response Time: ${service.responseTime}` }
                                    { 'querySpeed' in service && `Query Speed: ${service.querySpeed}` }
                                    { 'items' in service && `Queue: ${service.items} items` }
                                </Badge>
                                <StatusIndicator status={service.status} />
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <Card>
                    <CardHeader>
                        <CardTitle>API Integrations</CardTitle>
                    </CardHeader>
                     <CardContent className="divide-y">
                        {apiIntegrations.map(api => (
                            <div key={api.name} className="flex items-center justify-between py-3">
                                <p className="font-medium">{api.name}</p>
                                <div className="flex items-center gap-4">
                                     <Badge variant="secondary">Success: {api.successRate}</Badge>
                                     <StatusIndicator status={api.status} />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Resource Usage</CardTitle>
                    </CardHeader>
                     <CardContent className="divide-y">
                        {resourceUsage.map(res => (
                            <div key={res.name} className="flex items-center justify-between py-3">
                                <p className="font-medium">{res.name}</p>
                                <div className="flex items-center gap-4">
                                     <Badge variant="outline">{res.value}</Badge>
                                     <StatusIndicator status={res.status} />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
