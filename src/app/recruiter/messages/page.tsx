
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Send, Paperclip, Mic, Settings } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";

const initialMockMessages: { from: 'recruiter' | 'admin', text: string, time: string }[] = [
    { from: 'recruiter', text: 'Hi Admin, I need to request an alternative candidate for the painter role.', time: '3h ago' },
    { from: 'admin', text: 'Hi Alia, thank you for reaching out. We will notify the assigned agent to source more profiles for you.', time: '2h ago' },
];

export default function RecruiterMessagesPage() {
    const [messages, setMessages] = useState(initialMockMessages);
    const [newMessage, setNewMessage] = useState("");

    const handleSendMessage = () => {
        if (!newMessage.trim()) return;
        const newMsg = { from: 'recruiter' as const, text: newMessage, time: 'Just now' };
        setMessages(prev => [...prev, newMsg]);
        setNewMessage("");
    };

    return (
        <Card className="flex flex-col h-[calc(100vh-10rem)]">
             <CardHeader className="p-4 border-b flex-row items-center gap-4">
                 <Avatar>
                    <AvatarFallback><Settings /></AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-base">Admin Support</CardTitle>
                    <CardDescription>Your primary point of contact for support.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex-1 p-6 overflow-y-auto space-y-6 bg-gray-50/50">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex gap-3 ${msg.from === 'recruiter' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <Avatar className="h-8 w-8">
                            <AvatarFallback>{msg.from === 'recruiter' ? 'R' : 'A'}</AvatarFallback>
                        </Avatar>
                        <div className={cn('p-3 rounded-lg max-w-xs lg:max-w-md', msg.from === 'recruiter' ? 'bg-primary text-primary-foreground' : 'bg-background border')}>
                            <p className="text-sm">{msg.text}</p>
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
                    <Button size="icon" variant="ghost"><Mic /></Button>
                    <Input 
                        placeholder="Type a message to admin..." 
                        className="flex-1" 
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <Button onClick={handleSendMessage}><Send /></Button>
                </div>
            </CardFooter>
        </Card>
    );
}
