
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

// List View Component
const ConversationList = ({ onSelectThread, activeThreadId }: { onSelectThread: (thread: Thread) => void, activeThreadId: string | null }) => {
    const { subAgentProfile } = useAuth();
    // @ts-ignore
    initialMockThreads['parent-agent'].name = `${subAgentProfile?.referringAgentId || 'Sanjay Patel'} (Your Agent)`;

    return (
        <div className="flex flex-col h-full">
            <CardHeader>
                <CardTitle>Messages</CardTitle>
                <CardDescription>Chat with Admin or your Parent Agent.</CardDescription>
            </CardHeader>
             <div className="p-4 border-b border-t">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search conversations..." className="pl-8" />
                </div>
            </div>
            <CardContent className="p-2 flex-1 overflow-y-auto space-y-1">
                {Object.values(initialMockThreads).map(thread => (
                    <div key={thread.id} 
                         onClick={() => onSelectThread(thread)} 
                         className={cn("p-3 rounded-md cursor-pointer flex items-center gap-3 hover:bg-muted/50", activeThreadId === thread.id && "bg-muted")}>
                        <Avatar className="h-10 w-10">
                           <AvatarFallback>{thread.type === 'admin' ? <Settings /> : <UserCircle />}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="font-semibold text-sm">{thread.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{thread.lastMessage}</p>
                        </div>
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
                    <Button variant="ghost" size="icon" onClick={onBack} className="md:hidden"><ArrowLeft className="h-4 w-4" /></Button>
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
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 h-[calc(100vh-10rem)] gap-0">
             <Card className={cn(
                "md:col-span-1 lg:col-span-1 flex flex-col",
                activeChat && "hidden md:flex"
             )}>
                <ConversationList onSelectThread={setActiveChat} activeThreadId={activeChat?.id || null} />
             </Card>
             <Card className={cn(
                "md:col-span-2 lg:col-span-3 flex flex-col",
                !activeChat && "hidden md:flex"
             )}>
                {activeChat ? (
                    <ChatView thread={activeChat} onBack={() => setActiveChat(null)} messages={messages} setMessages={setMessages} />
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        <p>Select a conversation to view messages.</p>
                    </div>
                )}
            </Card>
        </div>
    );
}
