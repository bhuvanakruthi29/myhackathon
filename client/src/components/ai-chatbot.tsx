import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { apiRequest } from "@/lib/queryClient";
import { useUser } from "@/hooks/use-user";
import type { ChatMessage } from "@shared/schema";

export function AIChatbot() {
  const [message, setMessage] = useState("");
  const { user } = useUser();
  const currentUserId = user?.id || "demo-user";

  const { data: chatHistory = [] } = useQuery<ChatMessage[]>({
    queryKey: ["/api/users", currentUserId, "chat-history"],
  });

  const chatMutation = useMutation({
    mutationFn: async ({ message, userId }: { message: string; userId: string }) => {
      const response = await apiRequest("POST", "/api/chat", { message, userId });
      return response.json();
    },
    onSuccess: () => {
      setMessage("");
      // Refetch chat history to show new message
      // This will be handled by React Query's cache invalidation
    },
  });

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    chatMutation.mutate({
      message: message.trim(),
      userId: currentUserId,
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <i className="fas fa-robot text-accent-foreground"></i>
          </div>
          <div>
            <CardTitle className="font-heading font-semibold text-base">AI Tutor</CardTitle>
            <p className="text-xs text-muted-foreground">Ask me anything!</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {/* Chat Messages */}
        <ScrollArea className="h-64 mb-4" data-testid="chat-messages">
          <div className="space-y-3">
            {/* Welcome Message */}
            {chatHistory.length === 0 && (
              <div className="flex">
                <div className="chat-bubble bg-accent/10 rounded-lg p-3">
                  <p className="text-sm">
                    Hi! I'm here to help with any STEM questions. What would you like to learn about today?
                  </p>
                </div>
              </div>
            )}

            {/* Chat History */}
            {chatHistory.map((chat, index) => (
              <div key={chat.id} className="space-y-2">
                {/* User Message */}
                <div className="flex justify-end">
                  <div className="chat-bubble bg-primary text-primary-foreground rounded-lg p-3" data-testid={`message-user-${index}`}>
                    <p className="text-sm">{chat.message}</p>
                  </div>
                </div>
                {/* AI Response */}
                <div className="flex">
                  <div className="chat-bubble bg-accent/10 rounded-lg p-3" data-testid={`message-ai-${index}`}>
                    <p className="text-sm">{chat.response}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {chatMutation.isPending && (
              <div className="flex">
                <div className="chat-bubble bg-accent/10 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent"></div>
                    <p className="text-sm">Thinking...</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Chat Input */}
        <div className="flex space-x-2">
          <Input
            type="text"
            placeholder="Ask a question..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={chatMutation.isPending}
            className="flex-1"
            data-testid="input-chat-message"
          />
          <Button 
            onClick={handleSendMessage}
            disabled={chatMutation.isPending || !message.trim()}
            size="icon"
            data-testid="button-send-message"
          >
            <i className="fas fa-paper-plane"></i>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
