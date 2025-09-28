"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { PhoneFrame } from "@/components/app/phone-frame";
import { PageHeader } from "@/components/app/page-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { mockChatMessages, getGroupById } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/lib/types";

export default function GroupChatPage({ params }: { params: { id: string } }) {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [newMessage, setNewMessage] = useState("");

  const group = getGroupById(params.id);
  
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === "") return;

    const newMsg: ChatMessage = {
      id: `msg${messages.length + 1}`,
      userName: "You",
      isYou: true,
      message: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMsg]);
    setNewMessage("");
  };

  return (
    <PhoneFrame showStatusBar={false}>
      <PageHeader title="Group Chat" backLink={`/groups/${params.id}`} />
      <div className="flex flex-1 flex-col bg-card">
        <div className="border-b p-2.5 text-center text-sm font-semibold">
           {group?.property?.title} Group Chat
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={cn("flex flex-col", msg.isYou ? "items-end" : "items-start")}>
                <div className={cn("max-w-[80%] rounded-xl px-3 py-2", msg.isYou ? "bg-primary text-primary-foreground" : "bg-secondary")}>
                  <p className="text-sm">{msg.message}</p>
                </div>
                <p className="text-xs text-muted-foreground mt-1 px-1">{msg.userName} • {msg.timestamp}</p>
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="p-4 border-t bg-card space-y-3">
          <Alert className="bg-orange-100 border-orange-300 text-orange-800 text-xs">
            <AlertDescription>
                <strong>Reminder:</strong> Group voting and decision-making features will be available once the group is complete.
            </AlertDescription>
          </Alert>
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              type="text"
              placeholder="Type a message..."
              className="flex-1 rounded-full"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <Button type="submit" size="icon" className="rounded-full shrink-0">
              <Send size={18} />
            </Button>
          </form>
        </div>
      </div>
    </PhoneFrame>
  );
}
