
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { CheckCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const mockTransactions = [
    { id: 'TXN93845', date: '2024-08-25', from: 'Sanjay Patel (Agent)', amount: '₹10,000', status: 'Paid', notes: 'Advance for medicals' },
    { id: 'TXN93846', date: '2024-08-28', from: 'You (Request)', amount: '₹5,000', status: 'Pending', notes: 'For Ravi Kumar travel docs' },
];

const StatusBadge = ({ status }: { status: string }) => {
    if (status === 'Paid') return <Badge className="bg-green-100 text-green-800 border-green-200 gap-1"><CheckCircle className="h-3 w-3" /> {status}</Badge>;
    if (status === 'Pending') return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200 gap-1"><Clock className="h-3 w-3" /> {status}</Badge>;
    return <Badge variant="destructive">{status}</Badge>;
}

export function SubAgentPaymentsDashboard() {
    const availableBalance = 15000;
    const pendingRequests = 5000;
    const { toast } = useToast();

    const handleSubmitRequest = () => {
        toast({
            title: "Request Submitted!",
            description: "Your agent has been notified of your funding request.",
        });
        // In a real app, you would clear the form here.
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Balance & Requests</CardTitle>
                    <CardDescription>Your current balance and pending requests with your agent.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="p-4 rounded-lg border">
                        <p className="text-sm text-muted-foreground">Available Balance</p>
                        <p className="text-2xl font-bold">₹{availableBalance.toLocaleString()}</p>
                     </div>
                     <div className="p-4 rounded-lg border bg-muted/30">
                        <p className="text-sm text-muted-foreground">Pending Requests</p>
                        <p className="text-2xl font-bold">₹{pendingRequests.toLocaleString()}</p>
                     </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Transactions</CardTitle>
                    <CardDescription>Manage your payment history and request funds from your agent.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="history">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="history">Payment History</TabsTrigger>
                            <TabsTrigger value="request">Request Money</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="history" className="mt-6">
                            <div className="border rounded-md">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Date</TableHead>
                                            <TableHead>From / To</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Notes</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {mockTransactions.map((tx) => (
                                            <TableRow key={tx.id}>
                                                <TableCell>{tx.date}</TableCell>
                                                <TableCell>{tx.from}</TableCell>
                                                <TableCell className="font-semibold">{tx.amount}</TableCell>
                                                <TableCell className="text-muted-foreground">{tx.notes}</TableCell>
                                                <TableCell><StatusBadge status={tx.status} /></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </TabsContent>

                        <TabsContent value="request" className="mt-6">
                            <Card className="max-w-2xl mx-auto">
                                <CardHeader>
                                    <CardTitle>Request Funds from Agent</CardTitle>
                                    <CardDescription>Submit a request for funds to cover upcoming candidate expenses. Your agent will review and approve it.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                     <div className="space-y-2">
                                         <Label htmlFor="request-amount">Amount (₹)</Label>
                                         <Input id="request-amount" type="number" placeholder="e.g., 10000" />
                                    </div>
                                     <div className="space-y-2">
                                         <Label htmlFor="request-notes">Purpose / Notes</Label>
                                         <Textarea id="request-notes" placeholder="e.g., Advance for 2 candidates for medical exams." />
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button size="lg" onClick={handleSubmitRequest}>Submit Request</Button>
                                </CardFooter>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
