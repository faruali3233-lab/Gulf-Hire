
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Send, Paperclip, User, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const initialMockThreads = {
    'admin': { id: 'admin', type: 'admin', name: 'Admin Support', lastMessage: 'Let me check on that for you. One moment.', unread: 0, avatar: '/path/to/admin-avatar.png' },
    'sa-1': { id: 'sa-1', type: 'sub-agent', name: 'Priya Sharma', lastMessage: 'I have submitted 3 new candidates for the driver role.', unread: 1, referrals: 15, avatar: '/path/to/priya-avatar.png' },
    'sa-2': { id: 'sa-2', type: 'sub-agent', name: 'Rajesh Gupta', lastMessage: 'Please review the receipt for medicals.', unread: 0, referrals: 5, avatar: '/path/to/rajesh-avatar.png' },
};


const initialMockMessages: { [key: string]: { from: 'agent' | 'admin' | 'sub-agent', text: string, time: string }[] } = {
    'admin': [
        { from: 'agent', text: 'Hi Admin, I have a question about the hiring pipeline for Ravi Kumar.', time: '3h ago' },
        { from: 'admin', text: 'Hi Sanjay, what can I help you with?', time: '3h ago' },
        { from: 'agent', text: 'The recruiter selected him but the status hasn\'t updated on the job seeker\'s end.', time: '2h ago' },
        { from: 'admin', text: 'Let me check on that for you. One moment.', time: '2h ago' },
    ],
    'sa-1': [
        { from: 'sub-agent', text: 'Hi, I have submitted 3 new candidates for the driver role.', time: '5h ago' },
        { from: 'agent', text: 'Great, thanks Priya. I will review them shortly.', time: '4h ago' },
    ],
    'sa-2': [
        { from: 'sub-agent', text: 'Please review the receipt for medicals.', time: '1d ago' },
    ]
};


export default function AgentMessagesPage() {
    const [selectedThreadId, setSelectedThreadId] = useState('admin');
    const [messages, setMessages] = useState(initialMockMessages);
    const [newMessage, setNewMessage] = useState("");
    
    const selectedThread = initialMockThreads[selectedThreadId as keyof typeof initialMockThreads];
    
    const subAgentThreads = Object.values(initialMockThreads).filter(t => t.type === 'sub-agent');

    const handleSendMessage = () => {
        if (!newMessage.trim()) return;

        const newMsg = {
            from: 'agent' as const,
            text: newMessage,
            time: 'Just now',
        };

        setMessages(prev => ({
            ...prev,
            [selectedThreadId]: [...(prev[selectedThreadId] || []), newMsg]
        }));
        setNewMessage("");
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
            {/* Inbox Column */}
            <Card className="md:col-span-1 lg:col-span-1 flex flex-col">
                <CardHeader className="p-4 border-b">
                     <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search conversations..." className="pl-8" />
                    </div>
                </CardHeader>
                 <CardContent className="p-0 flex-1 overflow-y-auto">
                    {/* Admin Thread */}
                    <div className="p-2">
                        <p className="px-2 text-xs font-semibold text-muted-foreground uppercase">Admin</p>
                        <div 
                             className={cn(
                                 "p-3 rounded-md cursor-pointer flex items-center gap-3 mt-1",
                                 selectedThreadId === 'admin' ? 'bg-muted' : 'hover:bg-muted/50'
                             )}
                             onClick={() => setSelectedThreadId('admin')}>
                            <Avatar className="h-10 w-10">
                                <AvatarFallback><Settings /></AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <p className="font-semibold text-sm">{initialMockThreads.admin.name}</p>
                                <p className="text-xs text-muted-foreground truncate">{initialMockThreads.admin.lastMessage}</p>
                            </div>
                        </div>
                    </div>
                    
                    {/* Sub-Agents Threads */}
                    <div className="p-2">
                        <p className="px-2 text-xs font-semibold text-muted-foreground uppercase">Sub-Agents</p>
                         <div className="flex flex-col mt-1">
                            {subAgentThreads.map(thread => (
                                 <div key={thread.id} 
                                     className={cn(
                                         "p-3 rounded-md cursor-pointer flex items-center gap-3",
                                         selectedThreadId === thread.id ? 'bg-muted' : 'hover:bg-muted/50'
                                     )}
                                     onClick={() => setSelectedThreadId(thread.id)}>
                                    <Avatar className="h-10 w-10">
                                        <AvatarFallback><User /></AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <p className="font-semibold text-sm">{thread.name}</p>
                                        <p className="text-xs text-muted-foreground truncate">{thread.lastMessage}</p>
                                    </div>
                                    {thread.unread > 0 && <Badge variant="default" className="h-5 w-5 p-0 flex items-center justify-center">{thread.unread}</Badge>}
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
            
            {/* Chat Column */}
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
                            {selectedThread.type === 'sub-agent' && (
                                // @ts-ignore
                                <CardDescription>{selectedThread.referrals} referrals</CardDescription>
                            )}
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 p-6 overflow-y-auto space-y-6 bg-gray-50/50">
                    {messages[selectedThreadId]?.map((msg, index) => (
                        <div key={index} className={`flex gap-3 ${msg.from === 'agent' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                     {msg.from === 'agent' ? 'A' : msg.from === 'admin' ? 'S' : selectedThread.name.charAt(0)}
                                </AvatarFallback>
                            </Avatar>
                            <div className={cn(
                                'p-3 rounded-lg max-w-xs lg:max-w-md',
                                msg.from === 'agent' ? 'bg-primary text-primary-foreground' : 'bg-background border'
                            )}>
                                <p className="text-sm">{msg.text}</p>
                                <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                            </div>
                        </div>
                    ))}
                    {(!messages[selectedThreadId] || messages[selectedThreadId].length === 0) && (
                         <div className="text-center text-muted-foreground py-12">
                            <p>No messages yet. Start the conversation!</p>
                        </div>
                    )}
                </CardContent>
                <CardHeader className="p-4 border-t">
                     <div className="flex items-center gap-2">
                        <Button size="icon" variant="ghost"><Paperclip /></Button>
                        <Input 
                            placeholder="Type a message..." 
                            className="flex-1" 
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <Button onClick={handleSendMessage}><Send /></Button>
                    </div>
                </CardHeader>
            </Card>
        </div>
    );
}
