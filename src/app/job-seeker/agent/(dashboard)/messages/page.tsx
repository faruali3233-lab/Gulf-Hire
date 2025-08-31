
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Send, Paperclip, Users, User, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";


const mockThreads = [
    { id: 1, type: 'admin', name: 'Admin Support', lastMessage: 'Let me check on that for you. One moment.', unread: 0, avatar: '/path/to/admin-avatar.png' },
    { id: 2, type: 'sub-agent', name: 'Priya Sharma', lastMessage: 'I have submitted 3 new candidates for the driver role.', unread: 1, avatar: '/path/to/priya-avatar.png' },
    { id: 3, type: 'sub-agent', name: 'Rajesh Gupta', lastMessage: 'Please review the receipt for medicals.', unread: 0, avatar: '/path/to/rajesh-avatar.png' },
];

const mockMessages = {
    1: [
        { from: 'agent', text: 'Hi Admin, I have a question about the hiring pipeline for Ravi Kumar.', time: '3h ago' },
        { from: 'admin', text: 'Hi Sanjay, what can I help you with?', time: '3h ago' },
        { from: 'agent', text: 'The recruiter selected him but the status hasn\'t updated on the job seeker\'s end.', time: '2h ago' },
        { from: 'admin', text: 'Let me check on that for you. One moment.', time: '2h ago' },
    ],
    2: [
        { from: 'sub-agent', text: 'Hi, I have submitted 3 new candidates for the driver role.', time: '5h ago' },
        { from: 'agent', text: 'Great, thanks Priya. I will review them shortly.', time: '4h ago' },
    ],
    3: [
        { from: 'sub-agent', text: 'Please review the receipt for medicals.', time: '1d ago' },
    ]
};


export default function AgentMessagesPage() {
    const [selectedThread, setSelectedThread] = useState(mockThreads[0]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
            <Card className="md:col-span-1 lg:col-span-1 flex flex-col">
                <CardHeader className="p-4 border-b">
                     <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search or start a new chat" className="pl-8" />
                    </div>
                </CardHeader>
                 <CardContent className="p-0 flex-1 overflow-y-auto">
                    <div className="flex flex-col">
                        {mockThreads.map(thread => (
                             <div key={thread.id} 
                                 className={cn(
                                     "p-4 border-b cursor-pointer flex items-center gap-3",
                                     selectedThread.id === thread.id ? 'bg-muted' : 'hover:bg-muted/50'
                                 )}
                                 onClick={() => setSelectedThread(thread)}>
                                <Avatar className="h-10 w-10">
                                    <AvatarFallback>
                                        {thread.type === 'admin' ? <Settings /> : <User />}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <p className="font-semibold">{thread.name}</p>
                                    <p className="text-sm text-muted-foreground truncate">{thread.lastMessage}</p>
                                </div>
                                {thread.unread > 0 && <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs">{thread.unread}</span>}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
            
            <Card className="md:col-span-2 lg:col-span-3 flex flex-col">
                 <CardHeader className="p-4 border-b flex-row items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Avatar>
                            <AvatarFallback>
                                {selectedThread.type === 'admin' ? <Settings /> : <User />}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-base">{selectedThread.name}</CardTitle>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 p-6 overflow-y-auto space-y-6 bg-gray-50/50">
                    {/* @ts-ignore */}
                    {mockMessages[selectedThread.id].map((msg, index) => (
                        <div key={index} className={`flex gap-3 ${msg.from === 'agent' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <Avatar className="h-8 w-8">
                                <AvatarFallback>{msg.from === 'agent' ? 'A' : selectedThread.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className={`p-3 rounded-lg max-w-xs lg:max-w-md ${msg.from === 'agent' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                <p className="text-sm">{msg.text}</p>
                                <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
                <CardHeader className="p-4 border-t">
                     <div className="flex items-center gap-2">
                        <Button size="icon" variant="ghost"><Paperclip /></Button>
                        <Input placeholder="Type a message..." className="flex-1" />
                        <Button><Send /></Button>
                    </div>
                </CardHeader>
            </Card>
        </div>
    );
}
