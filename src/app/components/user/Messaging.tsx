import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { ScrollArea } from '../ui/scroll-area';
import { Search, MessageCircle, Send, Smile, Paperclip, MoreVertical, Phone, Video, Users, Check, CheckCheck } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline';
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isTyping?: boolean;
}

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
  type: 'text' | 'image';
}

export function Messaging() {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const contacts: Contact[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      status: 'online',
      lastMessage: 'Thanks for the great call! 😊',
      lastMessageTime: '5m ago',
      unreadCount: 2,
      isTyping: false
    },
    {
      id: '2',
      name: 'Mike Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
      status: 'online',
      lastMessage: 'See you next time!',
      lastMessageTime: '1h ago',
      unreadCount: 0,
      isTyping: true
    },
    {
      id: '3',
      name: 'Emma Wilson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      status: 'offline',
      lastMessage: 'Let me know when you\'re free',
      lastMessageTime: '3h ago',
      unreadCount: 0
    },
    {
      id: '4',
      name: 'Alex Rodriguez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      status: 'online',
      lastMessage: 'That was amazing! 🎉',
      lastMessageTime: '1d ago',
      unreadCount: 1
    },
    {
      id: '5',
      name: 'Lily Zhang',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lily',
      status: 'offline',
      lastMessage: 'Looking forward to our next chat',
      lastMessageTime: '2d ago',
      unreadCount: 0
    }
  ];

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: '1',
      text: 'Hey! Thanks for the wonderful call earlier today!',
      timestamp: '10:30 AM',
      read: true,
      type: 'text'
    },
    {
      id: '2',
      senderId: 'me',
      text: 'You\'re welcome! I really enjoyed it too.',
      timestamp: '10:32 AM',
      read: true,
      type: 'text'
    },
    {
      id: '3',
      senderId: '1',
      text: 'Would love to chat again soon! 😊',
      timestamp: '10:33 AM',
      read: true,
      type: 'text'
    },
    {
      id: '4',
      senderId: 'me',
      text: 'Absolutely! Let me know when you\'re available.',
      timestamp: '10:35 AM',
      read: true,
      type: 'text'
    },
    {
      id: '5',
      senderId: '1',
      text: 'Thanks for the great call! 😊',
      timestamp: '2m ago',
      read: false,
      type: 'text'
    }
  ]);

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedContact) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text: messageInput,
      timestamp: 'Just now',
      read: false,
      type: 'text'
    };

    setMessages([...messages, newMessage]);
    setMessageInput('');

    // Simulate agent response
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        senderId: selectedContact.id,
        text: 'Thanks for your message! I\'ll get back to you soon.',
        timestamp: 'Just now',
        read: false,
        type: 'text'
      };
      setMessages(prev => [...prev, response]);
    }, 2000);
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Messages</h2>
        <p className="text-gray-600 text-sm">Stay connected with your favorite influencers</p>
      </div>

      {/* Mobile: Top Profile Icons Row */}
      <div className="md:hidden">
        <div className="flex gap-3 overflow-x-auto pb-2 px-1 custom-scrollbar-slim">
          {filteredContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => setSelectedContact(contact)}
              className={`flex-shrink-0 relative ${
                selectedContact?.id === contact.id ? 'opacity-100' : 'opacity-70'
              }`}
            >
              <div className="relative">
                <Avatar className="w-14 h-14 border-2 border-purple-500">
                  <AvatarImage src={contact.avatar} alt={contact.name} />
                  <AvatarFallback>{contact.name[0]}</AvatarFallback>
                </Avatar>
                <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
                  contact.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                }`} />
                {contact.unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-red-600 text-[10px]">
                    {contact.unreadCount}
                  </Badge>
                )}
              </div>
              <p className="text-[10px] font-medium mt-1 text-center truncate w-14">{contact.name.split(' ')[0]}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-3 h-[calc(100vh-280px)] md:h-[calc(100vh-220px)]">
        {/* Contacts List - Hidden on Mobile */}
        <Card className="hidden md:flex col-span-4 flex-col">
          <CardHeader className="pb-2 px-3 pt-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="w-4 h-4" />
              Contacts
            </CardTitle>
            <div className="relative mt-2">
              <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <Input
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 h-8 text-sm"
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full">
              <div className="space-y-0.5 p-2">
                {filteredContacts.map((contact) => (
                  <button
                    key={contact.id}
                    onClick={() => setSelectedContact(contact)}
                    className={`w-full p-2 rounded-lg text-left transition-colors ${
                      selectedContact?.id === contact.id
                        ? 'bg-blue-50 border border-blue-200'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Avatar className="w-9 h-9">
                          <AvatarImage src={contact.avatar} alt={contact.name} />
                          <AvatarFallback>{contact.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
                          contact.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <p className="font-semibold truncate text-sm">{contact.name}</p>
                          <span className="text-[10px] text-gray-500">{contact.lastMessageTime}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-gray-600 truncate">
                            {contact.isTyping ? (
                              <span className="text-blue-600 italic">typing...</span>
                            ) : (
                              contact.lastMessage
                            )}
                          </p>
                          {contact.unreadCount > 0 && (
                            <Badge className="ml-1.5 bg-blue-600 h-4 px-1.5 text-[10px]">
                              {contact.unreadCount}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="col-span-12 md:col-span-8 flex flex-col">
          {selectedContact ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b px-3 py-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Avatar className="w-9 h-9">
                        <AvatarImage src={selectedContact.avatar} alt={selectedContact.name} />
                        <AvatarFallback>{selectedContact.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
                        selectedContact.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{selectedContact.name}</h3>
                      <div className="flex items-center gap-1">
                        <Badge variant="outline" className="text-[9px] h-4 px-1">
                          Influencer
                        </Badge>
                        <p className="text-[10px] text-gray-600">
                          {selectedContact.isTyping ? 'typing...' : selectedContact.status}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                      <Phone className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                      <Video className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                      <MoreVertical className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages Area */}
              <CardContent className="flex-1 p-3 overflow-hidden">
                <ScrollArea className="h-full pr-3">
                  <div className="space-y-3">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] ${message.senderId === 'me' ? 'order-2' : 'order-1'}`}>
                          <div
                            className={`rounded-2xl px-3 py-1.5 ${
                              message.senderId === 'me'
                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-none'
                                : 'bg-gray-100 text-gray-900 rounded-bl-none border border-purple-200'
                            }`}
                          >
                            <p className="text-xs">{message.text}</p>
                          </div>
                          <div className={`flex items-center gap-1 mt-0.5 ${
                            message.senderId === 'me' ? 'justify-end' : 'justify-start'
                          }`}>
                            <span className="text-[10px] text-gray-500">{message.timestamp}</span>
                            {message.senderId === 'me' && (
                              message.read ? (
                                <CheckCheck className="w-2.5 h-2.5 text-purple-600" />
                              ) : (
                                <Check className="w-2.5 h-2.5 text-gray-400" />
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Message Input */}
              <div className="border-t p-3 bg-gradient-to-r from-purple-50 to-pink-50">
                <div className="flex items-center gap-1.5">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-purple-600">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 h-8 text-sm border-purple-200 focus:border-purple-400"
                  />
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-purple-600">
                    <Smile className="w-4 h-4" />
                  </Button>
                  <Button 
                    onClick={handleSendMessage} 
                    disabled={!messageInput.trim()} 
                    size="sm" 
                    className="h-8 px-3 bg-gradient-to-r from-purple-600 to-pink-600"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
                  <MessageCircle className="w-7 h-7 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">No Conversation Selected</h3>
                  <p className="text-xs text-gray-600">Choose an influencer to start messaging</p>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}