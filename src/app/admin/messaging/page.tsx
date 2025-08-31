
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Search, Send, Paperclip } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const mockConversations = [
    { id: 1, type: 'agent', name: 'Sanjay Patel', lastMessage: 'Okay, I will check on the status of Ravi Kumar and get back to you.', timestamp: '2h ago', unread: 2 },
    { id: 2, type: 'recruiter', name: 'Alia Hassan (Al-Futtaim)', lastMessage: 'Request: Please provide an alternative candidate for the painter role.', timestamp: '5h ago', unread: 0 },
    { id: 3, type: 'seeker', name: 'Aisha Begum (via Admin)', lastMessage: 'Question: What is the next step after medicals?', timestamp: '1d ago', unread: 0 },
    { id: 4, type: 'sub-agent', name: 'Manoj Verma (via Sanjay Patel)', lastMessage: 'Hi Admin, please review the uploaded receipt for Sunil Sharma medicals.', timestamp: '1d ago', unread: 1 },
];

const mockMessages = {
    1: [
        { from: 'agent', text: 'Hi Admin, I have a question about the hiring pipeline for Ravi Kumar.', time: '3h ago' },
        { from: 'admin', text: 'Hi Sanjay, what can I help you with?', time: '3h ago' },
        { from: 'agent', text: 'The recruiter selected him but the status hasn\'t updated on the job seeker\'s end.', time: '2h ago' },
        { from: 'admin', text: 'Let me check on that for you. One moment.', time: '2h ago' },
    ],
    2: [
        { from: 'recruiter', text: 'Request: Please provide an alternative candidate for the painter role.', time: '5h ago' },
        { from: 'admin', text: 'Understood. We have notified the assigned agent to source more profiles.', time: '4h ago' },
    ],
    3: [
         { from: 'seeker', text: 'Question: What is the next step after medicals?', time: '1d ago' },
         { from: 'admin', text: 'The next step is for the recruiter to issue the Wakala. You will be notified.', time: '23h ago' },
    ],
    4: [
        { from: 'sub-agent', text: 'Hi Admin, please review the uploaded receipt for Sunil Sharma medicals.', time: '1d ago' },
    ]
}

export default function AdminMessagingPage() {
    const [selectedConversation, setSelectedConversation] = useState<any | null>(mockConversations[0]);
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
            {/* Inbox Column */}
            <Card className="md:col-span-1 lg:col-span-1 flex flex-col">
                <CardHeader className="p-4 border-b">
                     <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search messages..." className="pl-8" />
                    </div>
                </CardHeader>
                <CardContent className="p-0 flex-1 overflow-y-auto">
                    <div className="flex flex-col">
                        {mockConversations.map(convo => (
                            <div key={convo.id} 
                                 className={`p-4 border-b cursor-pointer hover:bg-muted/50 ${selectedConversation?.id === convo.id ? 'bg-muted' : ''}`}
                                 onClick={() => setSelectedConversation(convo)}>
                                <p className="font-semibold">{convo.name}</p>
                                <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                                <div className="text-xs text-muted-foreground mt-1 flex justify-between">
                                    <span>{convo.timestamp}</span>
                                    {convo.unread > 0 && <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs">{convo.unread}</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
                 <CardHeader>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Message
                    </Button>
                </CardHeader>
            </Card>

            {/* Chat Column */}
            <Card className="md:col-span-2 lg:col-span-3 flex flex-col">
                {selectedConversation ? (
                     <>
                        <CardHeader className="p-4 border-b flex-row items-center gap-4">
                             <Avatar>
                                <AvatarFallback>{selectedConversation.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-base">{selectedConversation.name}</CardTitle>
                                <CardDescription className="capitalize">{selectedConversation.type}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1 p-6 overflow-y-auto space-y-6">
                            {/* @ts-ignore */}
                            {mockMessages[selectedConversation.id].map((msg, index) => (
                                <div key={index} className={`flex gap-3 ${msg.from === 'admin' ? 'flex-row-reverse' : 'flex-row'}`}>
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback>{msg.from === 'admin' ? 'A' : selectedConversation.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className={`p-3 rounded-lg max-w-xs lg:max-w-md ${msg.from === 'admin' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                        <p className="text-sm">{msg.text}</p>
                                        <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                        <CardHeader className="p-4 border-t">
                             <div className="flex items-center gap-2">
                                <Button size="icon" variant="ghost"><Paperclip /></Button>
                                <Input placeholder="Type your message..." className="flex-1" />
                                <Button><Send /></Button>
                            </div>
                        </CardHeader>
                     </>
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        <p>Select a conversation to view messages.</p>
                    </div>
                )}
            </Card>
        </div>
    );
}
