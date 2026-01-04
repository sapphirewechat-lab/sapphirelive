import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import {
  UserX,
  Shield,
  Ban,
  AlertTriangle,
  MessageCircle,
  Send,
  Crown,
  Search,
  MoreVertical,
  Trash2,
  Flag,
  Volume2,
  VolumeX
} from 'lucide-react';
import { toast } from 'sonner';

interface ChatUser {
  id: string;
  name: string;
  avatar?: string;
  role: 'viewer' | 'moderator' | 'admin';
  isMuted: boolean;
  isBanned: boolean;
  messageCount: number;
}

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  message: string;
  timestamp: Date;
  isDeleted?: boolean;
}

interface LiveChatManagementProps {
  isHost?: boolean;
  streamId?: string;
  streamTitle?: string;
  viewers?: number;
  onClose?: () => void;
}

export function LiveChatManagement({ isHost = true, streamId, streamTitle, viewers = 0, onClose }: LiveChatManagementProps) {
  const [message, setMessage] = useState('');
  const [chatUsers, setChatUsers] = useState<ChatUser[]>([
    {
      id: '1',
      name: 'JohnDoe123',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
      role: 'viewer',
      isMuted: false,
      isBanned: false,
      messageCount: 15
    },
    {
      id: '2',
      name: 'SarahMod',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      role: 'moderator',
      isMuted: false,
      isBanned: false,
      messageCount: 8
    },
    {
      id: '3',
      name: 'User456',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user456',
      role: 'viewer',
      isMuted: false,
      isBanned: false,
      messageCount: 23
    },
    {
      id: '4',
      name: 'ChatMaster',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chatmaster',
      role: 'moderator',
      isMuted: false,
      isBanned: false,
      messageCount: 12
    },
  ]);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', userId: '1', userName: 'JohnDoe123', message: 'Great stream! 🎉', timestamp: new Date(Date.now() - 60000) },
    { id: '2', userId: '2', userName: 'SarahMod', message: 'Welcome everyone!', timestamp: new Date(Date.now() - 45000) },
    { id: '3', userId: '3', userName: 'User456', message: 'Love this content', timestamp: new Date(Date.now() - 30000) },
  ]);

  const [selectedUser, setSelectedUser] = useState<ChatUser | null>(null);
  const [showUserList, setShowUserList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Kickout user from stream
  const handleKickoutUser = (userId: string) => {
    const user = chatUsers.find(u => u.id === userId);
    if (user) {
      setChatUsers(chatUsers.filter(u => u.id !== userId));
      setMessages(messages.map(m => 
        m.userId === userId ? { ...m, isDeleted: true } : m
      ));
      toast.success(`${user.name} has been removed from the stream`, {
        icon: <UserX className="w-4 h-4" />
      });
      setSelectedUser(null);
    }
  };

  // Ban user permanently
  const handleBanUser = (userId: string) => {
    const user = chatUsers.find(u => u.id === userId);
    if (user) {
      setChatUsers(chatUsers.map(u => 
        u.id === userId ? { ...u, isBanned: true } : u
      ));
      toast.error(`${user.name} has been banned from the stream`, {
        icon: <Ban className="w-4 h-4" />
      });
      setSelectedUser(null);
    }
  };

  // Mute/Unmute user
  const handleToggleMute = (userId: string) => {
    const user = chatUsers.find(u => u.id === userId);
    if (user) {
      setChatUsers(chatUsers.map(u => 
        u.id === userId ? { ...u, isMuted: !u.isMuted } : u
      ));
      toast.success(`${user.name} has been ${user.isMuted ? 'unmuted' : 'muted'}`, {
        icon: user.isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />
      });
    }
  };

  // Promote to moderator
  const handlePromoteToModerator = (userId: string) => {
    const user = chatUsers.find(u => u.id === userId);
    if (user && user.role === 'viewer') {
      setChatUsers(chatUsers.map(u => 
        u.id === userId ? { ...u, role: 'moderator' } : u
      ));
      toast.success(`${user.name} is now a moderator`, {
        icon: <Shield className="w-4 h-4" />
      });
      setSelectedUser(null);
    }
  };

  // Demote from moderator
  const handleDemoteFromModerator = (userId: string) => {
    const user = chatUsers.find(u => u.id === userId);
    if (user && user.role === 'moderator') {
      setChatUsers(chatUsers.map(u => 
        u.id === userId ? { ...u, role: 'viewer' } : u
      ));
      toast.info(`${user.name} is no longer a moderator`);
      setSelectedUser(null);
    }
  };

  // Delete message
  const handleDeleteMessage = (messageId: string) => {
    setMessages(messages.map(m => 
      m.id === messageId ? { ...m, isDeleted: true } : m
    ));
    toast.success('Message deleted');
  };

  // Send message
  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: 'host',
      userName: 'Host',
      message: message,
      timestamp: new Date(),
    };
    
    setMessages([...messages, newMessage]);
    setMessage('');
  };

  const filteredUsers = chatUsers.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-700 border-red-300';
      case 'moderator': return 'bg-blue-100 text-blue-700 border-blue-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MessageCircle className="w-6 h-6" />
            <div>
              <h3 className="font-bold">Live Chat Management</h3>
              <p className="text-xs opacity-90">{chatUsers.length} active viewers</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowUserList(!showUserList)}
            className="text-white hover:bg-white/20"
          >
            <Shield className="w-4 h-4 mr-2" />
            {showUserList ? 'Hide' : 'Show'} Users
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Chat Messages */}
        <div className="flex-1 flex flex-col bg-gray-900">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-900">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2 group ${msg.isDeleted ? 'opacity-50' : ''}`}
              >
                <Avatar className="w-8 h-8">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.userName}`} />
                  <AvatarFallback>{msg.userName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-white">{msg.userName}</span>
                    <span className="text-xs text-gray-400">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className={`text-sm ${msg.isDeleted ? 'line-through text-gray-600' : 'text-gray-300'}`}>
                    {msg.isDeleted ? '[Message deleted]' : msg.message}
                  </p>
                </div>
                {isHost && !msg.isDeleted && (
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteMessage(msg.id)}
                      className="h-6 w-6 p-0 text-red-400 hover:text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-800 bg-gray-900">
            <div className="flex items-center gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Send a message..."
                className="flex-1 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Button onClick={handleSendMessage} size="sm" className="bg-purple-600 hover:bg-purple-700">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* User Management Panel */}
        {showUserList && (
          <div className="w-80 border-l border-gray-800 bg-gray-800 flex flex-col">
            {/* Search */}
            <div className="p-3 border-b border-gray-700 bg-gray-900">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search users..."
                  className="pl-9 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* User List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {filteredUsers.map((user) => (
                <Card
                  key={user.id}
                  className={`p-3 bg-gray-900 border-gray-700 hover:bg-gray-800 hover:border-purple-500/50 transition-all ${
                    user.isBanned ? 'border-red-500/50 bg-red-900/20' : ''
                  } ${user.isMuted ? 'border-yellow-500/50 bg-yellow-900/20' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="bg-purple-600 text-white">{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-sm truncate text-white">{user.name}</p>
                        {user.role !== 'viewer' && (
                          <Badge variant="outline" className={`text-xs border-purple-500 ${
                            user.role === 'admin' ? 'bg-red-500/20 text-red-400' :
                            user.role === 'moderator' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {user.role === 'moderator' && <Shield className="w-3 h-3 mr-1" />}
                            {user.role === 'admin' && <Crown className="w-3 h-3 mr-1" />}
                            {user.role}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>{user.messageCount} messages</span>
                        {user.isMuted && (
                          <Badge variant="outline" className="text-xs bg-yellow-900/30 text-yellow-400 border-yellow-500/50">
                            <VolumeX className="w-3 h-3 mr-1" />
                            Muted
                          </Badge>
                        )}
                        {user.isBanned && (
                          <Badge variant="outline" className="text-xs bg-red-900/30 text-red-400 border-red-500/50">
                            <Ban className="w-3 h-3 mr-1" />
                            Banned
                          </Badge>
                        )}
                      </div>

                      {/* User Actions (Only for Host/Moderators) */}
                      {isHost && (
                        <div className="flex gap-1 mt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleToggleMute(user.id)}
                            className="h-7 text-xs bg-gray-800 border-gray-700 hover:bg-gray-700 text-gray-300"
                            disabled={user.isBanned}
                          >
                            {user.isMuted ? (
                              <><Volume2 className="w-3 h-3 mr-1" /> Unmute</>
                            ) : (
                              <><VolumeX className="w-3 h-3 mr-1" /> Mute</>
                            )}
                          </Button>
                          
                          {user.role === 'viewer' ? (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handlePromoteToModerator(user.id)}
                              className="h-7 text-xs bg-gray-800 border-gray-700 hover:bg-gray-700 text-gray-300"
                              disabled={user.isBanned}
                            >
                              <Shield className="w-3 h-3 mr-1" />
                              Mod
                            </Button>
                          ) : user.role === 'moderator' ? (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDemoteFromModerator(user.id)}
                              className="h-7 text-xs bg-gray-800 border-gray-700 hover:bg-gray-700 text-gray-300"
                            >
                              Demote
                            </Button>
                          ) : null}
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleKickoutUser(user.id)}
                            className="h-7 text-xs bg-gray-800 border-orange-600/50 text-orange-400 hover:bg-orange-900/30"
                            disabled={user.role === 'admin' || user.isBanned}
                          >
                            <UserX className="w-3 h-3 mr-1" />
                            Kick
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleBanUser(user.id)}
                            className="h-7 text-xs bg-gray-800 border-red-600/50 text-red-400 hover:bg-red-900/30"
                            disabled={user.role === 'admin' || user.isBanned}
                          >
                            <Ban className="w-3 h-3 mr-1" />
                            Ban
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* User Panel Footer */}
            <div className="p-3 border-t border-gray-700 bg-gray-900">
              <div className="text-xs text-gray-400">
                <div className="flex justify-between mb-1">
                  <span>Total Users:</span>
                  <span className="font-semibold text-white">{chatUsers.length}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span>Moderators:</span>
                  <span className="font-semibold text-white">
                    {chatUsers.filter(u => u.role === 'moderator').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Muted:</span>
                  <span className="font-semibold text-white">
                    {chatUsers.filter(u => u.isMuted).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Warning Banner for Moderators */}
      {isHost && (
        <div className="bg-purple-900/30 border-t border-purple-500/30 p-2">
          <div className="flex items-center gap-2 text-xs text-purple-400">
            <Shield className="w-4 h-4" />
            <span>You have full moderation privileges. Use them responsibly.</span>
          </div>
        </div>
      )}
    </div>
  );
}