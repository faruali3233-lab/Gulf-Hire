
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Search, Send, Paperclip, Briefcase, Users, UserCheck, Smile } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Message = {
    from: 'admin' | 'user';
    text: string;
    time: string;
};

type Conversation = {
    id: string;
    name: string;
    subtext: string;
    lastMessage: string;
    timestamp: string;
    unread: number;
    avatar: string;
};

type ConversationsByRole = {
    recruiters: Conversation[];
    agents: Conversation[];
    subAgents: Conversation[];
    jobSeekers: Conversation[];
}

const mockConversations: ConversationsByRole = {
    recruiters: [
        { id: 'rec1', name: 'Alia Hassan', subtext: 'Al-Futtaim Logistics', lastMessage: 'Request: Please provide an alternative candidate for the painter role.', timestamp: '5h ago', unread: 0, avatar: '/recruiter1.png' },
    ],
    agents: [
        { id: 'agent1', name: 'Sanjay Patel', subtext: 'AG-482913', lastMessage: 'Okay, I will check on the status of Ravi Kumar and get back to you.', timestamp: '2h ago', unread: 2, avatar: '/agent1.png' },
    ],
    subAgents: [
        { id: 'sa1', name: 'Manoj Verma', subtext: 'via Sanjay Patel', lastMessage: 'Hi Admin, please review the uploaded receipt for Sunil Sharma medicals.', timestamp: '1d ago', unread: 1, avatar: '/subagent1.png' },
    ],
    jobSeekers: [
         { id: 'js1', name: 'Aisha Begum', subtext: 'JS-283745', lastMessage: 'Question: What is the next step after medicals?', timestamp: '1d ago', unread: 0, avatar: '/seeker1.png' },
    ]
};

const mockMessages: { [key: string]: Message[] } = {
    rec1: [
        { from: 'user', text: 'Request: Please provide an alternative candidate for the painter role.', time: '5h ago' },
        { from: 'admin', text: 'Understood. We have notified the assigned agent to source more profiles.', time: '4h ago' },
    ],
    agent1: [
        { from: 'user', text: 'Hi Admin, I have a question about the hiring pipeline for Ravi Kumar.', time: '3h ago' },
        { from: 'admin', text: 'Hi Sanjay, what can I help you with?', time: '3h ago' },
        { from: 'user', text: 'The recruiter selected him but the status hasn\'t updated on the job seeker\'s end.', time: '2h ago' },
        { from: 'admin', text: 'Let me check on that for you. One moment.', time: '2h ago' },
    ],
    sa1: [
        { from: 'user', text: 'Hi Admin, please review the uploaded receipt for Sunil Sharma medicals.', time: '1d ago' },
    ],
    js1: [
         { from: 'user', text: 'Question: What is the next step after medicals?', time: '1d ago' },
         { from: 'admin', text: 'The next step is for the recruiter to issue the Wakala. You will be notified.', time: '23h ago' },
    ],
}

type Role = keyof ConversationsByRole;


export default function AdminMessagingPage() {
    const [selectedRole, setSelectedRole] = useState<Role>('agents');
    const [conversations, setConversations] = useState(mockConversations);
    const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations.agents[0]);

    const handleSelectConversation = (convo: Conversation) => {
        setSelectedConversation(convo);
        // Mark as read
        const updatedConversations = { ...conversations };
        // @ts-ignore
        const conversationInState = updatedConversations[selectedRole].find(c => c.id === convo.id);
        if (conversationInState) {
            conversationInState.unread = 0;
        }
        setConversations(updatedConversations);
    };

    const roleFilters: { role: Role, label: string, icon: React.ReactNode }[] = [
        { role: 'recruiters', label: 'Recruiters', icon: <Briefcase /> },
        { role: 'agents', label: 'Agents', icon: <Users /> },
        { role: 'subAgents', label: 'Sub-Agents', icon: <UserCheck /> },
        { role: 'jobSeekers', label: 'Job Seekers', icon: <Users /> },
    ];
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
            {/* Inbox Column */}
            <Card className="md:col-span-1 lg:col-span-1 flex flex-col">
                <CardHeader className="p-4 border-b space-y-4">
                     <div className="flex gap-1 bg-muted p-1 rounded-lg">
                        {roleFilters.map(({ role, label, icon }) => {
                            const unreadCount = conversations[role].reduce((acc, c) => acc + c.unread, 0);
                            return (
                                <Button 
                                    key={role} 
                                    variant={selectedRole === role ? "default" : "ghost"}
                                    className="flex-1 justify-center text-xs h-9"
                                    onClick={() => {
                                        setSelectedRole(role);
                                        setSelectedConversation(null);
                                    }}
                                >
                                    {icon}
                                    <span className="capitalize">{label}</span>
                                    {unreadCount > 0 && <Badge className="ml-2 bg-white text-primary hover:bg-white">{unreadCount}</Badge>}
                                </Button>
                            )
                        })}
                    </div>
                     <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search conversations..." className="pl-8" />
                    </div>
                </CardHeader>
                <CardContent className="p-0 flex-1 overflow-y-auto">
                    <div className="flex flex-col">
                        {conversations[selectedRole].map(convo => (
                            <div key={convo.id} 
                                 className={`p-4 border-b cursor-pointer hover:bg-muted/50 ${selectedConversation?.id === convo.id ? 'bg-muted' : ''}`}
                                 onClick={() => handleSelectConversation(convo)}>
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <p className="font-semibold text-sm">{convo.name}</p>
                                            <span className="text-xs text-muted-foreground">{convo.timestamp}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground">{convo.subtext}</p>
                                    </div>
                                    {convo.unread > 0 && <Badge className="h-5 w-5 p-0 flex items-center justify-center">{convo.unread}</Badge>}
                                </div>
                                <p className="text-sm text-muted-foreground truncate mt-2 pl-11">{convo.lastMessage}</p>
                            </div>
                        ))}
                    </div>
                </CardContent>
                 <CardFooter className="p-4 border-t">
                    <Button className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Message
                    </Button>
                </CardFooter>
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
                                <CardDescription className="capitalize">
                                    {selectedRole.replace(/([A-Z])/g, ' $1').slice(0, -1)}
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1 p-6 overflow-y-auto space-y-6">
                            {mockMessages[selectedConversation.id] && mockMessages[selectedConversation.id].map((msg, index) => (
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
                        <CardFooter className="p-4 border-t">
                             <div className="flex items-center gap-2 w-full">
                                <Button size="icon" variant="ghost"><Paperclip /></Button>
                                <Button size="icon" variant="ghost"><Smile /></Button>
                                <Input placeholder="Type your message..." className="flex-1" />
                                <Button><Send /></Button>
                            </div>
                        </CardFooter>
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
