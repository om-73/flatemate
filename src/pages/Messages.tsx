import { useState, useRef, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { MessageCircle, Search, Send, MoreVertical, Smile } from 'lucide-react';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

interface ChatUser {
    id: string;
    name: string;
    avatar: string;
    lastMessage: string;
    timestamp: string;
    unread: number;
    online: boolean;
}

interface Message {
    id: string;
    senderId: string;
    text: string;
    timestamp: string;
    isOwn: boolean;
}

const mockChats: ChatUser[] = [
    {
        id: '1',
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
        lastMessage: 'Hey! Are you still looking for a flatmate?',
        timestamp: '2 min ago',
        unread: 2,
        online: true,
    },
    {
        id: '2',
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
        lastMessage: 'The apartment looks great! When can we schedule a viewing?',
        timestamp: '1 hour ago',
        unread: 1,
        online: true,
    },
    {
        id: '3',
        name: 'Emma Wilson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
        lastMessage: 'Thanks for the information!',
        timestamp: '3 hours ago',
        unread: 0,
        online: false,
    },
    {
        id: '4',
        name: 'David Martinez',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
        lastMessage: 'I\'m interested in the flat in downtown',
        timestamp: 'Yesterday',
        unread: 0,
        online: false,
    },
    {
        id: '5',
        name: 'Lisa Anderson',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
        lastMessage: 'Perfect! Let\'s connect tomorrow',
        timestamp: '2 days ago',
        unread: 0,
        online: true,
    },
];

const mockMessages: Record<string, Message[]> = {
    '1': [
        { id: '1', senderId: '1', text: 'Hi! I saw your listing for a 2BHK in Koramangala', timestamp: '10:30 AM', isOwn: false },
        { id: '2', senderId: 'me', text: 'Hello! Yes, it\'s still available. Would you like to know more?', timestamp: '10:32 AM', isOwn: true },
        { id: '3', senderId: '1', text: 'Yes please! What\'s the rent and when can I move in?', timestamp: '10:35 AM', isOwn: false },
        { id: '4', senderId: 'me', text: 'The rent is ₹25,000/month. You can move in from next week.', timestamp: '10:37 AM', isOwn: true },
        { id: '5', senderId: '1', text: 'Hey! Are you still looking for a flatmate?', timestamp: '2 min ago', isOwn: false },
    ],
    '2': [
        { id: '1', senderId: '2', text: 'The apartment looks great! When can we schedule a viewing?', timestamp: '1 hour ago', isOwn: false },
    ],
    '3': [
        { id: '1', senderId: '3', text: 'Thanks for the information!', timestamp: '3 hours ago', isOwn: false },
    ],
};

const EMOJIS = [
    '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂',
    '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩',
    '😘', '😗', '😚', '😙', '🥲', '😋', '😛', '😜',
    '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐',
    '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬',
    '🤥', '😌', '😔', '😪', '🤤', '😴', '😷', '🤒',
    '🤕', '🤢', '🤮', '🤧', '🥵', '🥶', '😶‍🌫️', '😵',
    '🤯', '🤠', '🥳', '🥸', '😎', '🤓', '🧐', '😕',
    '😟', '🙁', '☹️', '😮', '😯', '😲', '😳', '🥺',
    '😦', '😧', '😨', '😰', '😥', '😢', '😭', '😱',
    '😖', '😣', '😞', '😓', '😩', '😫', '🥱', '😤',
    '👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙',
    '👏', '🙌', '👐', '🤲', '🤝', '🙏', '✍️', '💪',
    '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍',
    '💔', '❤️‍🔥', '❤️‍🩹', '💕', '💞', '💓', '💗', '💖',
    '🎉', '🎊', '🎈', '🎁', '🏆', '🥇', '🥈', '🥉',
];

export default function Messages() {
    const [selectedUser, setSelectedUser] = useState<ChatUser | null>(mockChats[0]);
    const [searchQuery, setSearchQuery] = useState('');
    const [messageInput, setMessageInput] = useState('');

    const filteredChats = mockChats.filter((chat) =>
        chat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const currentMessages = selectedUser ? mockMessages[selectedUser.id] || [] : [];

    const handleSendMessage = () => {
        if (messageInput.trim()) {
            // In real app, send message to backend
            console.log('Sending message:', messageInput);
            setMessageInput('');
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />

            <main className="flex-1 pt-20">
                <div className="h-[calc(100vh-5rem)] flex">
                    {/* Left Sidebar - Conversations List */}
                    <div className="w-full md:w-96 border-r border-border flex flex-col bg-card">
                        {/* Header */}
                        <div className="p-4 border-b border-border">
                            <div className="flex items-center gap-3 mb-4">
                                <MessageCircle className="h-6 w-6 text-primary" />
                                <h1 className="text-2xl font-bold">Messages</h1>
                            </div>

                            {/* Search */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="text"
                                    placeholder="Search conversations..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 rounded-xl"
                                />
                            </div>
                        </div>

                        {/* Conversations List */}
                        <div className="flex-1 overflow-y-auto">
                            {filteredChats.length === 0 ? (
                                <div className="text-center py-12 px-4">
                                    <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                                    <p className="text-muted-foreground text-sm">No conversations found</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-border">
                                    {filteredChats.map((chat) => (
                                        <div
                                            key={chat.id}
                                            onClick={() => setSelectedUser(chat)}
                                            className={`p-4 cursor-pointer hover:bg-accent transition-colors ${selectedUser?.id === chat.id ? 'bg-accent' : ''
                                                }`}
                                        >
                                            <div className="flex items-start gap-3">
                                                {/* Avatar */}
                                                <div className="relative flex-shrink-0">
                                                    <Avatar className="h-12 w-12">
                                                        <AvatarImage src={chat.avatar} alt={chat.name} />
                                                        <AvatarFallback className="gradient-primary text-primary-foreground">
                                                            {chat.name.charAt(0)}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    {chat.online && (
                                                        <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background" />
                                                    )}
                                                </div>

                                                {/* Content */}
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-start justify-between mb-1">
                                                        <h3 className="font-semibold text-sm truncate">
                                                            {chat.name}
                                                        </h3>
                                                        <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                                                            {chat.timestamp}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground truncate">
                                                        {chat.lastMessage}
                                                    </p>
                                                </div>

                                                {/* Unread Badge */}
                                                {chat.unread > 0 && (
                                                    <Badge className="gradient-primary text-primary-foreground min-w-[20px] h-5 flex items-center justify-center text-xs">
                                                        {chat.unread}
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Side - Chat Area */}
                    <div className="flex-1 flex flex-col bg-background">
                        {selectedUser ? (
                            <>
                                {/* Chat Header */}
                                <div className="p-4 border-b border-border bg-card">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-10 w-10">
                                                <AvatarImage src={selectedUser.avatar} alt={selectedUser.name} />
                                                <AvatarFallback className="gradient-primary text-primary-foreground">
                                                    {selectedUser.name.charAt(0)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <h2 className="font-semibold">{selectedUser.name}</h2>
                                                <p className="text-xs text-muted-foreground">
                                                    {selectedUser.online ? 'Online' : 'Offline'}
                                                </p>
                                            </div>
                                        </div>

                                        <Button variant="ghost" size="icon" className="rounded-xl">
                                            <MoreVertical className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </div>

                                {/* Messages Area */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                    {currentMessages.map((message) => (
                                        <div
                                            key={message.id}
                                            className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div
                                                className={`max-w-[70%] rounded-2xl px-4 py-2 ${message.isOwn
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-muted'
                                                    }`}
                                            >
                                                <p className="text-sm">{message.text}</p>
                                                <p
                                                    className={`text-xs mt-1 ${message.isOwn ? 'text-primary-foreground/70' : 'text-muted-foreground'
                                                        }`}
                                                >
                                                    {message.timestamp}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Message Input */}
                                <div className="p-4 border-t border-border bg-card">
                                    <div className="flex items-center gap-2">
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button variant="ghost" size="icon" className="rounded-xl flex-shrink-0">
                                                    <Smile className="h-5 w-5" />
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-80 p-2" align="start">
                                                <div className="grid grid-cols-8 gap-1 max-h-64 overflow-y-auto">
                                                    {EMOJIS.map((emoji, index) => (
                                                        <button
                                                            key={index}
                                                            onClick={() => setMessageInput(messageInput + emoji)}
                                                            className="text-2xl hover:bg-accent rounded p-1 transition-colors"
                                                        >
                                                            {emoji}
                                                        </button>
                                                    ))}
                                                </div>
                                            </PopoverContent>
                                        </Popover>
                                        <Input
                                            type="text"
                                            placeholder="Type a message..."
                                            value={messageInput}
                                            onChange={(e) => setMessageInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                            className="rounded-xl flex-1"
                                        />
                                        <Button
                                            onClick={handleSendMessage}
                                            className="rounded-xl gradient-primary flex-shrink-0"
                                        >
                                            <Send className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex-1 flex items-center justify-center">
                                <div className="text-center">
                                    <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                                    <h3 className="text-xl font-semibold mb-2">Select a conversation</h3>
                                    <p className="text-muted-foreground">
                                        Choose a conversation from the left to start messaging
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
