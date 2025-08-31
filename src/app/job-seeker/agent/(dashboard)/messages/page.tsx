
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Send, Paperclip, User, Settings, Users, ArrowLeft, Mic, StopCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

type Message = {
    from: 'agent' | 'admin' | 'sub-agent';
    text?: string;
    audioUrl?: string;
    time: string;
};

const initialMockThreads = {
    'admin': { id: 'admin', type: 'admin', name: 'Admin Support', lastMessage: 'Let me check on that for you. One moment.', unread: 0, avatar: '/path/to/admin-avatar.png' },
    'sa-1': { id: 'sa-1', type: 'sub-agent', name: 'Priya Sharma', lastMessage: 'I have submitted 3 new candidates for the driver role.', unread: 1, referrals: 15, avatar: '/path/to/priya-avatar.png' },
    'sa-2': { id: 'sa-2', type: 'sub-agent', name: 'Rajesh Gupta', lastMessage: 'Please review the receipt for medicals.', unread: 0, referrals: 5, avatar: '/path/to/rajesh-avatar.png' },
    'sa-3': { id: 'sa-3', type: 'sub-agent', name: 'Manoj Verma', lastMessage: 'Hi Sanjay, I need to request funds for two medicals.', unread: 1, referrals: 5, avatar: '/path/to/manoj-avatar.png' },
};

const initialMockMessages: { [key: string]: Message[] } = {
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
    ],
    'sa-3': [
        { from: 'sub-agent', text: 'Hi Sanjay, I need to request funds for two medicals.', time: '6h ago' },
        { from: 'agent', text: 'Okay, I have approved your request.', time: '5h ago' },
    ]
};

type Thread = typeof initialMockThreads[keyof typeof initialMockThreads];

// List View Component
const ConversationList = ({ onSelectThread }: { onSelectThread: (thread: Thread) => void }) => {
    const [activeTab, setActiveTab] = useState<'sub-agents' | 'admin'>('sub-agents');
    const subAgentThreads = Object.values(initialMockThreads).filter(t => t.type === 'sub-agent');
    const adminThread = initialMockThreads.admin;

    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b">
                 <div className="flex bg-muted p-1 rounded-md">
                    <Button
                        onClick={() => setActiveTab('admin')}
                        variant={activeTab === 'admin' ? 'default' : 'ghost'}
                        className="flex-1 justify-center data-[variant=default]:bg-primary"
                    >
                        <Settings className="mr-2 h-4 w-4" />
                        Admin
                    </Button>
                    <Button
                        onClick={() => setActiveTab('sub-agents')}
                        variant={activeTab === 'sub-agents' ? 'default' : 'ghost'}
                        className="flex-1 justify-center data-[variant=default]:bg-primary"
                    >
                        <Users className="mr-2 h-4 w-4" />
                        Sub-Agents
                    </Button>
                </div>
            </div>
             <div className="p-4 border-b">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search conversations..." className="pl-8" />
                </div>
            </div>
            <CardContent className="p-2 flex-1 overflow-y-auto space-y-1">
                {activeTab === 'admin' && (
                    <div onClick={() => onSelectThread(adminThread)} className="p-3 rounded-md cursor-pointer flex items-center gap-3 hover:bg-muted/50">
                        <Avatar className="h-10 w-10"><AvatarFallback><Settings /></AvatarFallback></Avatar>
                        <div className="flex-1">
                            <p className="font-semibold text-sm">{adminThread.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{adminThread.lastMessage}</p>
                        </div>
                    </div>
                )}
                {activeTab === 'sub-agents' && subAgentThreads.map(thread => (
                    <div key={thread.id} onClick={() => onSelectThread(thread)} className="p-3 rounded-md cursor-pointer flex items-center gap-3 hover:bg-muted/50">
                        <Avatar className="h-10 w-10"><AvatarFallback><User /></AvatarFallback></Avatar>
                        <div className="flex-1">
                            <p className="font-semibold text-sm">{thread.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{thread.lastMessage}</p>
                        </div>
                         {/* @ts-ignore */}
                        <Badge variant="outline">{thread.referrals} referrals</Badge>
                        {thread.unread > 0 && <Badge className="h-5 w-5 p-0 flex items-center justify-center">{thread.unread}</Badge>}
                    </div>
                ))}
            </CardContent>
        </div>
    );
};

// Chat View Component
const ChatView = ({ thread, onBack, messages, setMessages }: { 
    thread: Thread, 
    onBack: () => void,
    messages: typeof initialMockMessages,
    setMessages: React.Dispatch<React.SetStateAction<typeof initialMockMessages>>
}) => {
    const [newMessage, setNewMessage] = useState("");
    const [isRecording, setIsRecording] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const { toast } = useToast();

    const handleSendMessage = (text: string, audioUrl?: string) => {
        if (!text && !audioUrl) return;
        const newMsg: Message = { from: 'agent', time: 'Just now' };
        if (text) newMsg.text = text;
        if (audioUrl) newMsg.audioUrl = audioUrl;

        setMessages(prev => ({
            ...prev,
            [thread.id]: [...(prev[thread.id] || []), newMsg]
        }));
        if(text) setNewMessage("");
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            
            const audioChunks: Blob[] = [];
            mediaRecorder.ondataavailable = event => {
                audioChunks.push(event.data);
            };
            
            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                const audioUrl = URL.createObjectURL(audioBlob);
                handleSendMessage("", audioUrl);
                // Clean up stream tracks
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
                description: "Please enable microphone permissions in your browser to send voice notes.",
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
        if (isRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    return (
        <div className="flex flex-col h-full">
            <CardHeader className="p-4 border-b flex-row items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={onBack}><ArrowLeft className="h-4 w-4" /></Button>
                    <Avatar><AvatarFallback>{thread.type === 'admin' ? <Settings /> : <User />}</AvatarFallback></Avatar>
                    <div>
                        <CardTitle className="text-base">{thread.name}</CardTitle>
                        {thread.type === 'sub-agent' && (
                            // @ts-ignore
                            <CardDescription>{thread.referrals} referrals</CardDescription>
                        )}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-1 p-6 overflow-y-auto space-y-6 bg-gray-50/50">
                {messages[thread.id]?.map((msg, index) => (
                    <div key={index} className={`flex gap-3 ${msg.from === 'agent' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <Avatar className="h-8 w-8">
                            <AvatarFallback>{msg.from === 'agent' ? 'A' : msg.from === 'admin' ? 'S' : thread.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className={cn('p-3 rounded-lg max-w-xs lg:max-w-md', msg.from === 'agent' ? 'bg-primary text-primary-foreground' : 'bg-background border')}>
                             {msg.text && <p className="text-sm">{msg.text}</p>}
                            {msg.audioUrl && <audio src={msg.audioUrl} controls className="max-w-full" />}
                            <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                        </div>
                    </div>
                ))}
                {(!messages[thread.id] || messages[thread.id].length === 0) && (
                     <div className="text-center text-muted-foreground py-12"><p>No messages yet. Start the conversation!</p></div>
                )}
            </CardContent>
            <CardFooter className="p-4 border-t">
                 <div className="flex items-center gap-2 w-full">
                    <Input 
                        placeholder="Type a message..." 
                        className="flex-1" 
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(newMessage)}
                    />
                     <Button size="icon" variant="ghost" asChild>
                        <label htmlFor="file-upload" className="cursor-pointer">
                            <Paperclip />
                            <input id="file-upload" type="file" className="hidden" />
                        </label>
                    </Button>
                    <Button size="icon" variant="ghost" onClick={handleMicClick} className={cn(isRecording && "text-destructive")}>
                         {isRecording ? <StopCircle /> : <Mic />}
                    </Button>
                    <Button onClick={() => handleSendMessage(newMessage)}><Send /></Button>
                </div>
            </CardFooter>
        </div>
    );
};


export default function AgentMessagesPage() {
    const [activeChat, setActiveChat] = useState<Thread | null>(null);
    const [messages, setMessages] = useState(initialMockMessages);
    
    return (
        <Card className="h-[calc(100vh-10rem)] flex flex-col">
             <CardHeader>
                <CardTitle>Chat Section</CardTitle>
                <CardDescription>Communicate with Admin and your Sub-Agents.</CardDescription>
            </CardHeader>
            <div className="flex-1 overflow-hidden">
                {!activeChat ? (
                    <ConversationList onSelectThread={setActiveChat} />
                ) : (
                    <ChatView thread={activeChat} onBack={() => setActiveChat(null)} messages={messages} setMessages={setMessages} />
                )}
            </div>
        </Card>
    );
}
