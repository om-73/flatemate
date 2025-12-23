import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Send, X, ArrowLeft } from 'lucide-react';

interface ChatUser {
  id: string;
  name: string;
  avatar: string;
}

interface ChatPopoverProps {
  user: ChatUser | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ChatPopover({ user, isOpen, onClose }: ChatPopoverProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<{ text: string; sent: boolean }[]>([]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { text: message, sent: true }]);
      setMessage('');
      // Simulate reply
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { text: "Thanks for reaching out! I'll get back to you soon.", sent: false },
        ]);
      }, 1000);
    }
  };

  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full h-screen w-screen p-0 flex flex-col gap-0 bg-gradient-to-br from-background via-background to-primary/5">
        {/* Header */}
        <div className="glass border-b border-primary/20 p-4 flex items-center gap-3 sticky top-0 z-10">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-xl hover:bg-primary/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Avatar className="h-12 w-12 border-2 border-primary/20">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="gradient-primary text-primary-foreground">
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-lg font-semibold">{user.name}</h2>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="h-2 w-2 bg-green-500 rounded-full"></span>
              Online
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground py-20">
              <div className="glass rounded-3xl p-8 max-w-md mx-auto">
                <Avatar className="h-20 w-20 mx-auto mb-4 border-4 border-primary/20">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="gradient-primary text-primary-foreground text-2xl">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <p className="text-lg font-medium mb-2">Start a conversation with {user.name}</p>
                <p className="text-sm text-muted-foreground">Send a message to get started</p>
              </div>
            </div>
          )}
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sent ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div
                className={`max-w-[70%] md:max-w-[50%] rounded-2xl px-5 py-3 shadow-soft ${msg.sent
                    ? 'gradient-primary text-primary-foreground rounded-br-md'
                    : 'glass rounded-bl-md'
                  }`}
              >
                <p className="text-base">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="glass border-t border-primary/20 p-4 sticky bottom-0 z-10">
          <div className="max-w-4xl mx-auto flex gap-3">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="rounded-full glass border-primary/20 px-6 py-6 text-base"
            />
            <Button
              onClick={handleSend}
              className="rounded-full gradient-primary shadow-soft hover:shadow-neon transition-all h-12 w-12 p-0"
              disabled={!message.trim()}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
