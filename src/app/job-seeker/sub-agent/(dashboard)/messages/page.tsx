
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Send, Paperclip, User, Settings, Users, ArrowLeft, Mic, StopCircle, UserCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

type Message = {
    from: 'sub-agent' | 'admin' | 'agent';
    text?: string;
    audioUrl?: string;
    time: string;
};

const initialMockThreads = {
    'admin': { id: 'admin', type: 'admin', name: 'Admin Support', lastMessage: 'Please submit the documents for Ravi.', unread: 1, avatar: '/path/to/admin-avatar.png' },
    'parent-agent': { id: 'parent-agent', type: 'agent', name: 'Sanjay Patel (Your Agent)', lastMessage: 'Okay, I have approved your request.', unread: 0, avatar: '/path/to/sanjay-avatar.png' },
};

const initialMockMessages: { [key: string]: Message[] } = {
    'admin': [
        { from: 'sub-agent', text: 'Hi Admin, I have a question about the KYC process for Ravi.', time: '3h ago' },
        { from: 'admin', text: 'Please submit the documents for Ravi.', time: '2h ago' },
    ],
    'parent-agent': [
        { from: 'sub-agent', text: 'Hi Sanjay, I need to request funds for two medicals.', time: '6h ago' },
        { from: 'agent', text: 'Okay, I have approved your request.', time: '5h ago' },
    ],
};

type Thread = typeof initialMockThreads[keyof typeof initialMockThreads];

// Chat View Component
const ChatView = ({ thread, messages, setMessages }: { 
    thread: Thread, 
    messages: typeof initialMockMessages,
    setMessages: React.Dispatch<React.SetStateAction<typeof initialMockMessages>>
}) => {
    const [newMessage, setNewMessage] = useState("");
    const [isRecording, setIsRecording] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const { toast } = useToast();

    const handleSendMessage = (text: string, audioUrl?: string) => {
        if (!text && !audioUrl) return;
        const newMsg: Message = { from: 'sub-agent', time: 'Just now' };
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
    
    const getAvatarFallback = (from: 'sub-agent' | 'admin' | 'agent') => {
        if (from === 'admin') return <Settings />;
        if (from === 'agent') return thread.name.charAt(0);
        return 'You';
    }

    return (
        <div className="flex flex-col h-full">
            <CardHeader className="p-4 border-b flex-row items-center justify-between">
                <div className="flex items-center gap-4">
                    <Avatar><AvatarFallback>{getAvatarFallback(thread.type as any)}</AvatarFallback></Avatar>
                    <div>
                        <CardTitle className="text-base">{thread.name}</CardTitle>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-1 p-6 overflow-y-auto space-y-6 bg-gray-50/50">
                {messages[thread.id]?.map((msg, index) => (
                    <div key={index} className={`flex gap-3 ${msg.from === 'sub-agent' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <Avatar className="h-8 w-8">
                            <AvatarFallback>{getAvatarFallback(msg.from)}</AvatarFallback>
                        </Avatar>
                        <div className={cn('p-3 rounded-lg max-w-xs lg:max-w-md', msg.from === 'sub-agent' ? 'bg-primary text-primary-foreground' : 'bg-background border')}>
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


export default function SubAgentMessagesPage() {
    const [activeChat, setActiveChat] = useState<Thread | null>(null);
    const [messages, setMessages] = useState(initialMockMessages);
    const { subAgentProfile } = useAuth();
    
    // @ts-ignore
    initialMockThreads['parent-agent'].name = `${subAgentProfile?.referringAgentId || 'Sanjay Patel'} (Your Agent)`;

    const handleSelectThread = (type: 'admin' | 'agent') => {
        const threadId = type === 'agent' ? 'parent-agent' : 'admin';
        setActiveChat(initialMockThreads[threadId]);
    };
    
    return (
        <Card className="flex flex-col h-[calc(100vh-10rem)]">
            <CardHeader>
                <CardTitle>Chat Section</CardTitle>
                <CardDescription>Communicate with Admin or your Parent Agent.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 p-4 flex flex-col gap-4">
                 <div className="flex bg-muted p-1 rounded-md">
                    <Button
                        onClick={() => handleSelectThread('admin')}
                        variant={activeChat?.type === 'admin' ? 'default' : 'ghost'}
                        className="flex-1 justify-center data-[variant=default]:bg-primary"
                    >
                        <Settings className="mr-2 h-4 w-4" />
                        Admin
                    </Button>
                    <Button
                        onClick={() => handleSelectThread('agent')}
                        variant={activeChat?.type === 'agent' ? 'default' : 'ghost'}
                        className="flex-1 justify-center data-[variant=default]:bg-primary"
                    >
                        <UserCircle className="mr-2 h-4 w-4" />
                        Agent
                    </Button>
                </div>
                
                <div className="flex-1 border rounded-lg overflow-hidden">
                    {activeChat ? (
                        <ChatView thread={activeChat} messages={messages} setMessages={setMessages} />
                    ) : (
                        <div className="flex items-center justify-center h-full text-muted-foreground">
                            <p>Select a conversation to start chatting.</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
