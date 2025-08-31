
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Download, ShieldCheck, UserCog, History } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


const mockAuditLogs = [
    { timestamp: '2024-09-06 10:30:15', user: 'Admin User', role: 'Super Admin', action: 'Approved KYC', target: 'JS-183649', ip: '192.168.1.1' },
    { timestamp: '2024-09-06 10:28:00', user: 'Admin User', role: 'Super Admin', action: 'Viewed KYC', target: 'JS-183649', ip: '192.168.1.1' },
    { timestamp: '2024-09-05 14:12:45', user: 'Sanjay Patel', role: 'Agent', action: 'Verified Receipt', target: 'REC-002', ip: '10.0.0.5' },
    { timestamp: '2024-09-05 11:05:21', user: 'Alia Hassan', role: 'Recruiter', action: 'Posted Job', target: 'JOB-004', ip: '203.0.113.25' },
];

const mockLoginHistory = [
    { timestamp: '2024-09-06 09:00:00', user: 'Admin User', ip: '192.168.1.1', location: 'Mumbai, IN', device: 'Chrome on macOS', status: 'Success' },
    { timestamp: '2024-09-06 08:59:58', user: 'Admin User', ip: '192.168.1.1', location: 'Mumbai, IN', device: 'Chrome on macOS', status: 'Failed (Bad Password)' },
    { timestamp: '2024-09-05 11:00:10', user: 'Alia Hassan', ip: '203.0.113.25', location: 'Dubai, AE', device: 'Safari on iPhone', status: 'Success' },
]

export default function AdminAuditSecurityPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Audit & Security</CardTitle>
                    <CardDescription>Track user activity, manage security settings, and ensure compliance.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="audit-log">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="audit-log"><History className="mr-2" /> Audit Log</TabsTrigger>
                            <TabsTrigger value="login-history"><ShieldCheck className="mr-2" /> Login History</TabsTrigger>
                            <TabsTrigger value="permissions"><UserCog className="mr-2" /> Role Permissions</TabsTrigger>
                        </TabsList>
                        <TabsContent value="audit-log" className="mt-6">
                             <div className="flex flex-col md:flex-row gap-4 mb-6">
                                <div className="relative flex-1">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input placeholder="Search logs by user, action, or target..." className="pl-8" />
                                </div>
                                <div className="flex items-center gap-2">
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline">Action Type</Button>
                                        </DropdownMenuTrigger>
                                     </DropdownMenu>
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline">Role</Button>
                                        </DropdownMenuTrigger>
                                     </DropdownMenu>
                                     <Button><Download className="mr-2 h-4 w-4"/>Export</Button>
                                </div>
                            </div>
                             <div className="border rounded-md">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Timestamp</TableHead>
                                            <TableHead>User & Role</TableHead>
                                            <TableHead>Action</TableHead>
                                            <TableHead>Target ID</TableHead>
                                            <TableHead>IP Address</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {mockAuditLogs.map((log, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="text-xs">{log.timestamp}</TableCell>
                                                <TableCell>
                                                    <div className="font-medium">{log.user}</div>
                                                    <div className="text-muted-foreground text-xs">{log.role}</div>
                                                </TableCell>
                                                <TableCell><Badge variant="secondary">{log.action}</Badge></TableCell>
                                                <TableCell className="font-mono text-xs">{log.target}</TableCell>
                                                <TableCell className="font-mono text-xs">{log.ip}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </TabsContent>
                        <TabsContent value="login-history" className="mt-6">
                              <div className="border rounded-md">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Timestamp</TableHead>
                                            <TableHead>User</TableHead>
                                            <TableHead>IP & Location</TableHead>
                                            <TableHead>Device</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {mockLoginHistory.map((log, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="text-xs">{log.timestamp}</TableCell>
                                                <TableCell className="font-medium">{log.user}</TableCell>
                                                <TableCell>
                                                    <div>{log.ip}</div>
                                                    <div className="text-muted-foreground text-xs">{log.location}</div>
                                                </TableCell>
                                                <TableCell>{log.device}</TableCell>
                                                <TableCell>
                                                    <Badge variant={log.status === 'Success' ? 'default' : 'destructive'}>
                                                        {log.status}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </TabsContent>
                         <TabsContent value="permissions" className="mt-6">
                             <div className="text-center text-muted-foreground py-12">
                                <p>Role and permissions audit interface will be here.</p>
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
