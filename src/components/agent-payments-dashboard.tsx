
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { ChevronDown, Download, CheckCircle, Clock, AlertTriangle, FileText } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from './ui/select';
import { Textarea } from './ui/textarea';
import Image from 'next/image';

const mockTransactions = [
    { id: 'TXN74839', date: '2024-08-20', from: 'Admin', to: 'You', amount: '₹80,000', status: 'Paid', receipt: '#' },
    { id: 'TXN74840', date: '2024-08-21', from: 'You', to: 'Priya Sharma (SA-638492)', amount: '₹25,000', status: 'Paid', receipt: '#' },
    { id: 'TXN74841', date: '2024-08-22', from: 'You', to: 'Rajesh Gupta (SA-784512)', amount: '₹15,000', status: 'Pending', receipt: '#' },
];

const mockReceipts = [
    { id: 'REC-001', subAgent: 'Priya Sharma', amount: '₹5,000', purpose: "Ravi Kumar's Medicals", date: '2024-08-22', status: 'Pending', receiptUrl: 'https://placehold.co/300x400.png' },
    { id: 'REC-002', subAgent: 'Rajesh Gupta', amount: '₹20,000', purpose: "Aisha Begum's Phase-1", date: '2024-08-21', status: 'Verified', receiptUrl: 'https://placehold.co/300x400.png' },
];


const StatusBadge = ({ status }: { status: string }) => {
    if (status === 'Paid' || status === 'Verified') return <Badge className="bg-green-100 text-green-800 border-green-200 gap-1"><CheckCircle className="h-3 w-3" /> {status}</Badge>;
    if (status === 'Pending') return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200 gap-1"><Clock className="h-3 w-3" /> {status}</Badge>;
    return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" /> {status}</Badge>;
}

export function AgentPaymentsDashboard() {
    const availableBalance = 40000;

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Balance Overview</CardTitle>
                    <CardDescription>Your current account balance and recent activity.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     <div className="p-4 rounded-lg border">
                        <p className="text-sm text-muted-foreground">Available Balance</p>
                        <p className="text-2xl font-bold">₹{availableBalance.toLocaleString()}</p>
                     </div>
                     <div className="p-4 rounded-lg border bg-muted/30">
                        <p className="text-sm text-muted-foreground">Total Received from Admin (30d)</p>
                        <p className="text-2xl font-bold">₹80,000</p>
                     </div>
                     <div className="p-4 rounded-lg border bg-muted/30">
                        <p className="text-sm text-muted-foreground">Total Sent to Sub-Agents (30d)</p>
                        <p className="text-2xl font-bold">₹40,000</p>
                     </div>
                </CardContent>
            </Card>
            <Card>
            <CardHeader>
                <CardTitle>Payments & Compliance</CardTitle>
                <CardDescription>Send funds, track all transactions, and verify payment receipts from your sub-agents.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="history">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="history">Payment History</TabsTrigger>
                        <TabsTrigger value="send">Send Money</TabsTrigger>
                        <TabsTrigger value="request">Request from Admin</TabsTrigger>
                        <TabsTrigger value="verify">Receipts Verification <Badge className="ml-2">1</Badge></TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="history" className="mt-6">
                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild><Button variant="outline">Status <ChevronDown className="ml-2 h-4 w-4" /></Button></DropdownMenuTrigger>
                            </DropdownMenu>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild><Button variant="outline">User <ChevronDown className="ml-2 h-4 w-4" /></Button></DropdownMenuTrigger>
                            </DropdownMenu>
                            <div className="ml-auto">
                                <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export CSV</Button>
                            </div>
                        </div>
                        <div className="border rounded-md">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Transaction ID</TableHead>
                                        <TableHead>From → To</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Receipt</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mockTransactions.map((tx) => (
                                        <TableRow key={tx.id}>
                                            <TableCell>{tx.date}</TableCell>
                                            <TableCell className="font-mono text-xs">{tx.id}</TableCell>
                                            <TableCell>
                                                <div className="font-medium">{tx.from}</div>
                                                <div className="text-muted-foreground">{tx.to}</div>
                                            </TableCell>
                                            <TableCell className="font-semibold text-primary">{tx.amount}</TableCell>
                                            <TableCell><StatusBadge status={tx.status} /></TableCell>
                                            <TableCell>
                                                <Button variant="ghost" size="icon" asChild>
                                                    <a href={tx.receipt}><FileText className="h-4 w-4" /></a>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>

                    <TabsContent value="send" className="mt-6">
                        <Card className="max-w-2xl mx-auto">
                            <CardHeader>
                                <CardTitle>Send Money to Sub-Agent</CardTitle>
                                <CardDescription>Transfer funds for candidate medicals, processing fees, etc. from your available balance.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="recipient">Recipient</Label>
                                    <Select>
                                        <SelectTrigger id="recipient">
                                            <SelectValue placeholder="Select a sub-agent..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="priya">Priya Sharma (SA-638492)</SelectItem>
                                            <SelectItem value="rajesh">Rajesh Gupta (SA-784512)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                     <Label htmlFor="amount">Amount (₹)</Label>
                                     <Input id="amount" type="number" placeholder="e.g., 5000" />
                                </div>
                                 <div className="space-y-2">
                                     <Label htmlFor="notes">Notes (Optional)</Label>
                                     <Textarea id="notes" placeholder="e.g., For Ravi Kumar's medical exam" />
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button size="lg">Send Payment</Button>
                            </CardFooter>
                        </Card>
                    </TabsContent>

                    <TabsContent value="request" className="mt-6">
                        <Card className="max-w-2xl mx-auto">
                            <CardHeader>
                                <CardTitle>Request Funds from Admin</CardTitle>
                                <CardDescription>Submit a request for funds to cover upcoming candidate expenses.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                 <div className="space-y-2">
                                     <Label htmlFor="request-amount">Amount (₹)</Label>
                                     <Input id="request-amount" type="number" placeholder="e.g., 100000" />
                                </div>
                                 <div className="space-y-2">
                                     <Label htmlFor="request-notes">Notes / Justification</Label>
                                     <Textarea id="request-notes" placeholder="e.g., Advance for 10 new candidates for Emaar project." />
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button size="lg">Submit Request</Button>
                            </CardFooter>
                        </Card>
                    </TabsContent>
                    
                    <TabsContent value="verify" className="mt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {mockReceipts.map(receipt => (
                                <Card key={receipt.id}>
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <CardTitle className="text-base">{receipt.purpose}</CardTitle>
                                            <StatusBadge status={receipt.status} />
                                        </div>
                                        <CardDescription>From: {receipt.subAgent}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-2xl font-bold text-primary">{receipt.amount}</p>
                                        <Image src={receipt.receiptUrl} alt="Receipt" width={300} height={400} className="rounded-md border" data-ai-hint="receipt document" />
                                    </CardContent>
                                    {receipt.status === 'Pending' && (
                                        <CardFooter className="gap-2">
                                            <Button variant="destructive" className="w-full">Flag</Button>
                                            <Button className="w-full">Verify</Button>
                                        </CardFooter>
                                    )}
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                </Tabs>
            </CardContent>
        </Card>
        </div>
    );
}
