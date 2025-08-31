
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Send, Paperclip } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const mockMessages = [
    { from: 'agent', text: 'Hi, I have assigned you 3 new requirements for drivers. Please check them out.', time: '1d ago' },
    { from: 'sub-agent', text: 'Thanks, I see them. I have a few candidates ready, will submit them shortly.', time: '23h ago' },
    { from: 'agent', text: 'Excellent, keep me updated on the progress.', time: '22h ago' },
];

export default function SubAgentMessagesPage() {
    return (
        <Card className="flex flex-col h-[calc(100vh-8rem)]">
            <CardHeader className="p-4 border-b flex-row items-center gap-4">
                 <Avatar>
                    <AvatarFallback>S</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-base">Sanjay Patel (Parent Agent)</CardTitle>
                    <CardDescription>Your primary point of contact.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex-1 p-6 overflow-y-auto space-y-6 bg-gray-50/50">
                {mockMessages.map((msg, index) => (
                    <div key={index} className={`flex gap-3 ${msg.from === 'sub-agent' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <Avatar className="h-8 w-8">
                            <AvatarFallback>{msg.from === 'sub-agent' ? 'M' : 'S'}</AvatarFallback>
                        </Avatar>
                        <div className={`p-3 rounded-lg max-w-xs lg:max-w-md ${msg.from === 'sub-agent' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                            <p className="text-sm">{msg.text}</p>
                            <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
            <CardHeader className="p-4 border-t">
                 <div className="flex items-center gap-2">
                    <Button size="icon" variant="ghost"><Paperclip /></Button>
                    <Input placeholder="Type a message to your parent agent..." className="flex-1" />
                    <Button><Send /></Button>
                </div>
            </CardHeader>
        </Card>
    );
}
