
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Search, Send, Paperclip, Briefcase, Users, UserCheck, Smile, ArrowLeft, Mic, StopCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type Message = {
    from: 'admin' | 'user';
    text?: string;
    audioUrl?: string;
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

const initialConversations: ConversationsByRole = {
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

const initialMessages: { [key: string]: Message[] } = {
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
type View = 'role_selection' | 'conversation_list' | 'chat_view';

const roleFilters: { role: Role, label: string, icon: React.ReactNode }[] = [
    { role: 'recruiters', label: 'Recruiters', icon: <Briefcase /> },
    { role: 'agents', label: 'Agents', icon: <Users /> },
    { role: 'subAgents', label: 'Sub-Agents', icon: <UserCheck /> },
    { role: 'jobSeekers', label: 'Job Seekers', icon: <Users /> },
];

export default function AdminMessagingPage() {
    const [view, setView] = useState<View>('role_selection');
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [conversations, setConversations] = useState(initialConversations);
    const [messages, setMessages] = useState(initialMessages);
    const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
    const [newMessage, setNewMessage] = useState("");
    const [isRecording, setIsRecording] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const { toast } = useToast();

    const handleSendMessage = (text: string, audioUrl?: string) => {
        if ((!text && !audioUrl) || !selectedConversation) return;

        const newMsg: Message = { from: 'admin', time: 'Just now' };
        if (text) newMsg.text = text;
        if (audioUrl) newMsg.audioUrl = audioUrl;

        setMessages(prev => ({
            ...prev,
            [selectedConversation.id]: [...(prev[selectedConversation.id] || []), newMsg]
        }));
        if (text) setNewMessage("");
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            const audioChunks: Blob[] = [];
            mediaRecorder.ondataavailable = event => audioChunks.push(event.data);
            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                const audioUrl = URL.createObjectURL(audioBlob);
                handleSendMessage("", audioUrl);
                stream.getTracks().forEach(track => track.stop());
            };
            mediaRecorder.start();
            setIsRecording(true);
            toast({ title: "Recording started..." });
        } catch (err) {
            console.error("Error accessing microphone:", err);
            toast({
                variant: "destructive",
                title: "Microphone Access Denied",
                description: "Please enable microphone permissions in your browser.",
            });
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            toast({ title: "Recording stopped", description: "Your voice note has been sent." });
        }
    };

    const handleMicClick = () => {
        isRecording ? stopRecording() : startRecording();
    };

    const handleRoleSelect = (role: Role) => {
        setSelectedRole(role);
        setView('conversation_list');
    };

    const handleConversationSelect = (convo: Conversation) => {
        setSelectedConversation(convo);
        
        if (selectedRole) {
            setConversations(prev => {
                const updatedConvosForRole = prev[selectedRole].map(c => 
                    c.id === convo.id ? { ...c, unread: 0 } : c
                );
                return { ...prev, [selectedRole]: updatedConvosForRole };
            });
        }
        setView('chat_view');
    };

    const handleBackToList = () => {
        setSelectedConversation(null);
        setView('conversation_list');
    };

    const handleBackToRoles = () => {
        setSelectedRole(null);
        setView('role_selection');
    };

    const handleSimulateNewMessage = () => {
        if (!selectedConversation || !selectedRole) return;
        
        const newMessageText = "This is a new simulated message from the user.";
        const newTimestamp = "Just now";

        // Update the messages for the chat view
        setMessages(prev => ({
            ...prev,
            [selectedConversation.id]: [
                ...(prev[selectedConversation.id] || []),
                { from: 'user', text: newMessageText, time: newTimestamp }
            ]
        }));
        
        // Update the conversation list
        setConversations(prev => {
            const roleConvos = [...prev[selectedRole]];
            const convoIndex = roleConvos.findIndex(c => c.id === selectedConversation.id);

            if (convoIndex > -1) {
                const updatedConvo = {
                    ...roleConvos[convoIndex],
                    lastMessage: newMessageText,
                    timestamp: newTimestamp,
                    unread: (roleConvos[convoIndex].unread || 0) + 1
                };

                // Remove from current position and add to the top
                roleConvos.splice(convoIndex, 1);
                roleConvos.unshift(updatedConvo);

                return { ...prev, [selectedRole as Role]: roleConvos };
            }
            return prev;
        });
    };
    
    return (
        <div className="h-[calc(100vh-8rem)]">
            {view === 'role_selection' && (
                <Card>
                    <CardHeader>
                        <CardTitle>Messaging</CardTitle>
                        <CardDescription>Select a user role to view conversations.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {roleFilters.map(({ role, label, icon }) => {
                            const unreadCount = conversations[role].reduce((acc, c) => acc + c.unread, 0);
                            return (
                                <Button 
                                    key={role} 
                                    variant="outline"
                                    className="h-20 flex-col gap-2"
                                    onClick={() => handleRoleSelect(role)}
                                >
                                    <div className="flex items-center gap-2">
                                        {icon}
                                        <span className="text-lg">{label}</span>
                                    </div>
                                    <Badge>{unreadCount} Unread</Badge>
                                </Button>
                            )
                        })}
                    </CardContent>
                </Card>
            )}

            {view === 'conversation_list' && selectedRole && (
                <Card className="flex flex-col h-full">
                    <CardHeader className="p-4 border-b">
                        <Button variant="ghost" onClick={handleBackToRoles} className="mb-2 w-min pl-0"><ArrowLeft className="mr-2" /> Back to Roles</Button>
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder={`Search ${roleFilters.find(r => r.role === selectedRole)?.label}...`} className="pl-8" />
                        </div>
                    </CardHeader>
                    <CardContent className="p-0 flex-1 overflow-y-auto">
                        <div className="flex flex-col">
                            {conversations[selectedRole].map(convo => (
                                <div key={convo.id} 
                                     className="p-4 border-b cursor-pointer hover:bg-muted/50"
                                     onClick={() => handleConversationSelect(convo)}>
                                    <div className="flex items-center gap-3">
                                        <Avatar><AvatarFallback>{convo.name.charAt(0)}</AvatarFallback></Avatar>
                                        <div className="flex-1">
                                            <div className="flex justify-between">
                                                <p className="font-semibold text-sm">{convo.name}</p>
                                                <span className="text-xs text-muted-foreground">{convo.timestamp}</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground">{convo.subtext}</p>
                                        </div>
                                        {convo.unread > 0 && <Badge className="h-5 w-5 p-0 flex items-center justify-center">{convo.unread}</Badge>}
                                    </div>
                                    <p className="text-sm text-muted-foreground truncate mt-2 pl-11 font-medium">{convo.lastMessage}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {view === 'chat_view' && selectedConversation && selectedRole && (
                <Card className="flex flex-col h-full">
                    <CardHeader className="p-4 border-b flex-row items-center justify-between">
                        <div className="flex items-center gap-2">
                             <Button variant="ghost" size="icon" onClick={handleBackToList}><ArrowLeft /></Button>
                             <Avatar>
                                <AvatarFallback>{selectedConversation.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-base">{selectedConversation.name}</CardTitle>
                                <CardDescription className="capitalize">
                                    {roleFilters.find(r => r.role === selectedRole)?.label.slice(0, -1)}
                                </CardDescription>
                            </div>
                        </div>
                         <Button onClick={handleSimulateNewMessage} variant="outline" size="sm">
                            Simulate New Message
                        </Button>
                    </CardHeader>
                    <CardContent className="flex-1 p-6 overflow-y-auto space-y-6">
                        {messages[selectedConversation.id] && messages[selectedConversation.id].map((msg, index) => (
                            <div key={index} className={`flex gap-3 ${msg.from === 'admin' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback>{msg.from === 'admin' ? 'A' : selectedConversation.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className={`p-3 rounded-lg max-w-xs lg:max-w-md ${msg.from === 'admin' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    {msg.text && <p className="text-sm">{msg.text}</p>}
                                    {msg.audioUrl && <audio src={msg.audioUrl} controls className="max-w-full" />}
                                    <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                    <CardFooter className="p-4 border-t">
                         <div className="flex items-center gap-2 w-full">
                            <Button size="icon" variant="ghost" asChild>
                                <label htmlFor="file-upload" className="cursor-pointer">
                                    <Paperclip />
                                    <input id="file-upload" type="file" className="hidden" />
                                </label>
                            </Button>
                            <Button size="icon" variant="ghost" onClick={handleMicClick} className={cn(isRecording && "text-destructive")}>
                                {isRecording ? <StopCircle /> : <Mic />}
                            </Button>
                            <Button size="icon" variant="ghost"><Smile /></Button>
                            <Input 
                                placeholder="Type your message..." 
                                className="flex-1" 
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(newMessage)}
                            />
                            <Button onClick={() => handleSendMessage(newMessage)}><Send /></Button>
                        </div>
                    </CardFooter>
                </Card>
            )}
        </div>
    );
}
