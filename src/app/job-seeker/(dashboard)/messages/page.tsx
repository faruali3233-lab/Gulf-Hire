
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Send, Paperclip, Mic, StopCircle, ArrowLeft, UserCircle, Briefcase } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

type Message = {
    from: 'user' | 'recruiter' | 'admin' | 'agent';
    text?: string;
    audioUrl?: string;
    time: string;
};

type Conversation = {
    id: string;
    name: string;
    role: 'Recruiter' | 'Admin' | 'Agent';
    lastMessage: string;
    timestamp: string;
    unread: number;
    avatar: string;
};

const initialConversations: Conversation[] = [
    { id: 'rec1', name: 'Al-Futtaim Logistics', role: 'Recruiter', lastMessage: "Request: Please provide a copy of your previous visa...", timestamp: '1d ago', unread: 1, avatar: 'https://placehold.co/40x40.png?text=AL' },
    { id: 'admin1', name: 'Admin Support', role: 'Admin', lastMessage: "Platform update: new document upload features...", timestamp: '2d ago', unread: 0, avatar: 'https://placehold.co/40x40.png?text=A' },
    { id: 'agent1', name: 'Sanjay Patel', role: 'Agent', lastMessage: "Hi Ravi, I've received your documents, looks good.", timestamp: '3d ago', unread: 0, avatar: 'https://placehold.co/40x40.png?text=SP' },
];

const initialMessages: { [key: string]: Message[] } = {
    'rec1': [{ from: 'recruiter', text: "For 'Heavy Duty Driver': Please provide a copy of your previous visa...", time: '1d ago' }],
    'admin1': [{ from: 'admin', text: 'Platform update: new document upload features are now live for easier uploads.', time: '2d ago' }],
    'agent1': [{ from: 'agent', text: "Hi Ravi, I've received your documents, looks good.", time: '3d ago' }],
};

export default function JobSeekerMessagesPage() {
    const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
    const [messages, setMessages] = useState(initialMessages);
    const [conversations, setConversations] = useState(initialConversations);
    const [newMessage, setNewMessage] = useState("");
    const [isRecording, setIsRecording] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const { toast } = useToast();

    const handleSendMessage = (text: string, audioUrl?: string) => {
        if (!text && !audioUrl || !selectedConversation) return;
        
        const newMsg: Message = { from: 'user', time: 'Just now' };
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

    if (selectedConversation) {
        return (
            <Card className="flex flex-col h-full">
                <CardHeader className="p-4 border-b flex-row items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" onClick={() => setSelectedConversation(null)}><ArrowLeft className="h-4 w-4" /></Button>
                        <Avatar><AvatarImage src={selectedConversation.avatar} /><AvatarFallback>{selectedConversation.name.charAt(0)}</AvatarFallback></Avatar>
                        <div>
                            <CardTitle className="text-base">{selectedConversation.name}</CardTitle>
                            <CardDescription>{selectedConversation.role}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 p-6 overflow-y-auto space-y-6 bg-gray-50/50">
                    {messages[selectedConversation.id]?.map((msg, index) => (
                        <div key={index} className={`flex gap-3 ${msg.from === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <Avatar className="h-8 w-8"><AvatarFallback>{msg.from.charAt(0).toUpperCase()}</AvatarFallback></Avatar>
                            <div className={cn('p-3 rounded-lg max-w-xs lg:max-w-md', msg.from === 'user' ? 'bg-primary text-primary-foreground' : 'bg-background border')}>
                                {msg.text && <p className="text-sm">{msg.text}</p>}
                                {msg.audioUrl && <audio src={msg.audioUrl} controls className="max-w-full" />}
                                <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
                <CardFooter className="p-4 border-t">
                    <div className="flex items-center gap-2 w-full">
                        <Button size="icon" variant="ghost" asChild><label htmlFor="file-upload" className="cursor-pointer"><Paperclip /><input id="file-upload" type="file" className="hidden" /></label></Button>
                        <Button size="icon" variant="ghost" onClick={handleMicClick} className={cn(isRecording && "text-destructive")}>{isRecording ? <StopCircle /> : <Mic />}</Button>
                        <Input placeholder="Type a message..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(newMessage)} />
                        <Button onClick={() => handleSendMessage(newMessage)}><Send /></Button>
                    </div>
                </CardFooter>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Messages</CardTitle>
                <CardDescription>Conversations with recruiters, agents, and admins.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="border rounded-lg overflow-hidden">
                     {conversations.map(convo => (
                         <div key={convo.id} onClick={() => setSelectedConversation(convo)} className="p-4 border-b cursor-pointer hover:bg-muted/50 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Avatar><AvatarImage src={convo.avatar} /><AvatarFallback>{convo.name.charAt(0)}</AvatarFallback></Avatar>
                                <div>
                                    <p className="font-semibold">{convo.name}</p>
                                    <p className="text-sm text-muted-foreground truncate max-w-xs">{convo.lastMessage}</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-1 text-xs text-muted-foreground">
                                <span>{convo.timestamp}</span>
                                {convo.unread > 0 && <Badge>{convo.unread}</Badge>}
                            </div>
                         </div>
                     ))}
                 </div>
            </CardContent>
        </Card>
    );
}
