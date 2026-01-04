import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  X, 
  Send, 
  Paperclip, 
  Smile,
  MessageCircle,
  Clock,
  CheckCheck
} from 'lucide-react';

interface Message {
  id: number;
  sender: 'user' | 'support';
  text: string;
  time: string;
  read?: boolean;
}

interface SupportChatProps {
  onClose: () => void;
  userType: 'user' | 'agent';
}

export function SupportChat({ onClose, userType }: SupportChatProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'support',
      text: 'Hello! Welcome to Sapphire Live Support. How can I help you today?',
      time: '10:30 AM',
      read: true
    },
    {
      id: 2,
      sender: 'user',
      text: 'Hi, I have a question about my subscription.',
      time: '10:31 AM',
      read: true
    },
    {
      id: 3,
      sender: 'support',
      text: "I'd be happy to help! What would you like to know about your subscription?",
      time: '10:32 AM',
      read: true
    }
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        sender: 'user',
        text: message,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        read: false
      };
      setMessages([...messages, newMessage]);
      setMessage('');

      // Simulate support response
      setTimeout(() => {
        const supportResponse: Message = {
          id: messages.length + 2,
          sender: 'support',
          text: "Thank you for your message. I'm looking into that for you now.",
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          read: false
        };
        setMessages((prev) => [...prev, supportResponse]);
      }, 2000);
    }
  };

  const quickResponses = [
    'How do I add credits?',
    'I need help with payments',
    'Technical issue',
    'Account settings'
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl h-[600px] flex flex-col shadow-2xl">
        {/* Header */}
        <CardHeader className="border-b flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg">Support Chat</CardTitle>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Support team is online</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-end space-x-2 max-w-[70%] ${
                  msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}>
                  <Avatar className="w-8 h-8">
                    {msg.sender === 'support' ? (
                      <>
                        <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=support" />
                        <AvatarFallback>S</AvatarFallback>
                      </>
                    ) : (
                      <>
                        <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
                        <AvatarFallback>U</AvatarFallback>
                      </>
                    )}
                  </Avatar>
                  <div>
                    <div className={`px-4 py-2 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm">{msg.text}</p>
                    </div>
                    <div className={`flex items-center space-x-1 mt-1 px-2 text-xs text-gray-500 ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}>
                      <Clock className="w-3 h-3" />
                      <span>{msg.time}</span>
                      {msg.sender === 'user' && (
                        <CheckCheck className={`w-3 h-3 ${msg.read ? 'text-blue-600' : ''}`} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Quick Responses */}
        <div className="px-4 py-2 border-t bg-gray-50 flex-shrink-0">
          <div className="flex flex-wrap gap-2">
            {quickResponses.map((response, i) => (
              <Button
                key={i}
                variant="outline"
                size="sm"
                onClick={() => setMessage(response)}
                className="text-xs"
              >
                {response}
              </Button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <CardContent className="border-t p-4 flex-shrink-0">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Paperclip className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <Smile className="w-5 h-5" />
            </Button>
            <Input
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            <Button onClick={handleSendMessage} disabled={!message.trim()}>
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Average response time: 2 minutes
          </p>
        </CardContent>
      </Card>
    </div>
  );
}