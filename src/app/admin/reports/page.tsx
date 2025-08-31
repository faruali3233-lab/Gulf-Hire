
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { DonutChart, BarChart } from "@tremor/react";
import { Wallet, Users, FileText, BadgeIndianRupee, ChevronDown, Download } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const moneyFlow = [
  { name: "Transferred to Agents", value: 9000 },
  { name: "Admin Profit", value: 3000 },
];

const mockPayments = [
    { name: "Aisha Begum", id: "JS-283745", amount: "₹200", lockDate: "2024-09-05", expiryDate: "2024-09-12", status: "Paid" },
    // more mock data...
];

const mockMedicals = [
    { name: "Ravi Kumar", id: "JS-183649", uploadDate: "2024-09-03", verifiedStatus: "Verified", linkedJob: "Heavy Duty Driver" },
    // more mock data...
];


const KpiCard = ({ title, value, icon }: { title: string, value: string | number, icon: React.ReactNode }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
        </CardContent>
    </Card>
);

export default function AdminReportsPage() {
    const [range, setRange] = useState("30d");

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Reports & Analytics</h1>
                    <p className="text-muted-foreground">Dashboards for key metrics and data export functionality.</p>
                </div>
                <div className="flex items-center gap-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                {range === '30d' ? 'Last 30 Days' : range === '90d' ? 'Last Quarter' : 'This Month'}
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent>
                            <DropdownMenuRadioGroup value={range} onValueChange={setRange}>
                                <DropdownMenuRadioItem value="month">This Month</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="30d">Last 30 Days</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="90d">Last Quarter</DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                         </DropdownMenuContent>
                    </DropdownMenu>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <KpiCard title="Job Seekers Hired" value="25" icon={<Users className="h-4 w-4 text-muted-foreground" />} />
                <KpiCard title="Job Lock Payments (₹200)" value="60" icon={<BadgeIndianRupee className="h-4 w-4 text-muted-foreground" />} />
                <KpiCard title="Medical Certs Uploaded" value="40" icon={<FileText className="h-4 w-4 text-muted-foreground" />} />
                <KpiCard title="Total Revenue" value="₹12,000" icon={<Wallet className="h-4 w-4 text-muted-foreground" />} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                 <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Financial Breakdown</CardTitle>
                        <CardDescription>From ₹12,000 collected from Job Seekers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DonutChart
                            className="mt-6"
                            data={moneyFlow}
                            category="value"
                            index="name"
                            valueFormatter={(number: number) => `₹${new Intl.NumberFormat('en-IN').format(number).toString()}`}
                            colors={["cyan", "green"]}
                        />
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle>Candidate Funnel</CardTitle>
                        <CardDescription>Progression from application to hired.</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] flex items-center justify-center text-muted-foreground">
                        <p>Funnel Chart Placeholder</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Job Seeker Payments</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>ID</TableHead>
                                    <TableHead>Amount Paid</TableHead>
                                    <TableHead>Lock Date</TableHead>
                                    <TableHead>Expiry Date</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                             <TableBody>
                                {mockPayments.map(p => (
                                    <TableRow key={p.id}>
                                        <TableCell>{p.name}</TableCell>
                                        <TableCell>{p.id}</TableCell>
                                        <TableCell>{p.amount}</TableCell>
                                        <TableCell>{p.lockDate}</TableCell>
                                        <TableCell>{p.expiryDate}</TableCell>
                                        <TableCell><Badge>{p.status}</Badge></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
