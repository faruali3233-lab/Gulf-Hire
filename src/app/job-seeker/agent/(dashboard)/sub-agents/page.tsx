
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const mockSubAgents = [
    { id: 'SA-638492', name: 'Priya Sharma', candidates: 15, status: 'Active', avatar: 'https://i.pravatar.cc/150?u=priya' },
    { id: 'SA-784512', name: 'Rajesh Gupta', candidates: 5, status: 'Active', avatar: 'https://i.pravatar.cc/150?u=rajesh' },
    { id: 'SA-985214', name: 'Amit Singh', candidates: 22, status: 'Active', avatar: 'https://i.pravatar.cc/150?u=amit' },
    { id: 'SA-321458', name: 'Sunil Kumar', candidates: 0, status: 'Suspended', avatar: 'https://i.pravatar.cc/150?u=sunil' },
];

export default function AgentSubAgentsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>My Sub-Agents</CardTitle>
                        <CardDescription>Invite, monitor, and manage your team of sub-agents.</CardDescription>
                    </div>
                    <Button><PlusCircle className="mr-2 h-4 w-4" /> Invite Sub-Agent</Button>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Sub-Agent</TableHead>
                                    <TableHead>Candidates</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mockSubAgents.map((sa) => (
                                    <TableRow key={sa.id}>
                                        <TableCell className="font-medium">
                                            <div className="flex items-center gap-3">
                                                <Avatar>
                                                    <AvatarImage src={sa.avatar} />
                                                    <AvatarFallback>{sa.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div>{sa.name}</div>
                                                    <div className="text-xs text-muted-foreground font-mono">{sa.id}</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{sa.candidates}</TableCell>
                                        <TableCell>
                                            <Badge variant={sa.status === 'Active' ? 'default' : 'destructive'}>{sa.status}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    <DropdownMenuItem>View Details</DropdownMenuItem>
                                                    <DropdownMenuItem>Message</DropdownMenuItem>
                                                    <DropdownMenuItem>{sa.status === 'Active' ? 'Suspend' : 'Unsuspend'}</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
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

