import { useState, useEffect } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { 
  Radio, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Users, 
  Eye,
  X,
  MessageCircle,
  Square,
  Monitor,
  Settings,
  Heart,
  Gift,
  Share2,
  Sparkles,
  Camera,
  Maximize2,
  Volume2,
  VolumeX
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface UserActiveLiveStreamProps {
  streamTitle: string;
  streamDescription: string;
  category: string;
  onEndStream: () => void;
}

interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  avatar: string;
}

interface GiftReceived {
  id: string;
  from: string;
  giftName: string;
  giftIcon: string;
}

export function UserActiveLiveStream({ 
  streamTitle, 
  streamDescription, 
  category, 
  onEndStream 
}: UserActiveLiveStreamProps) {
  const [viewers, setViewers] = useState(0);
  const [likes, setLikes] = useState(0);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVolumeEnabled, setIsVolumeEnabled] = useState(true);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      username: 'Sarah_123',
      message: 'Hey! Great to see you live! 👋',
      timestamp: new Date(),
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah'
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [showChat, setShowChat] = useState(true);
  const [giftsReceived, setGiftsReceived] = useState<GiftReceived[]>([]);
  const [streamDuration, setStreamDuration] = useState(0);

  // Simulate viewers joining/leaving
  useEffect(() => {
    const viewerInterval = setInterval(() => {
      setViewers(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2 viewers
        return Math.max(0, prev + change);
      });
    }, 3000);

    return () => clearInterval(viewerInterval);
  }, []);

  // Simulate random chat messages
  useEffect(() => {
    const messageInterval = setInterval(() => {
      if (Math.random() > 0.6) {
        const demoMessages = [
          'This is awesome! 🔥',
          'Keep it up!',
          'Hello from Brazil! 🇧🇷',
          'Amazing content!',
          'Can you wave? 👋',
          'Love your energy! ⚡',
          'First time here, loving it!'
        ];
        const demoUsers = ['Alex_89', 'Maria_K', 'John_Doe', 'Lisa_M', 'Mike_R'];
        
        const randomMessage: ChatMessage = {
          id: Date.now().toString(),
          username: demoUsers[Math.floor(Math.random() * demoUsers.length)],
          message: demoMessages[Math.floor(Math.random() * demoMessages.length)],
          timestamp: new Date(),
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`
        };
        
        setChatMessages(prev => [...prev, randomMessage].slice(-20)); // Keep last 20 messages
      }
    }, 8000);

    return () => clearInterval(messageInterval);
  }, []);

  // Simulate random gifts
  useEffect(() => {
    const giftInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        const gifts = [
          { name: 'Heart', icon: '❤️' },
          { name: 'Rose', icon: '🌹' },
          { name: 'Star', icon: '⭐' },
          { name: 'Trophy', icon: '🏆' },
          { name: 'Crown', icon: '👑' }
        ];
        const demoUsers = ['Alex_89', 'Maria_K', 'John_Doe', 'Lisa_M', 'Mike_R'];
        const randomGift = gifts[Math.floor(Math.random() * gifts.length)];
        
        const gift: GiftReceived = {
          id: Date.now().toString(),
          from: demoUsers[Math.floor(Math.random() * demoUsers.length)],
          giftName: randomGift.name,
          giftIcon: randomGift.icon
        };
        
        setGiftsReceived(prev => [...prev, gift]);
        
        // Show toast notification
        toast(
          <div className="flex items-center gap-2">
            <span className="text-2xl">{randomGift.icon}</span>
            <div>
              <p className="font-semibold">{gift.from} sent a {randomGift.name}!</p>
              <p className="text-xs text-gray-500">They appreciate your stream</p>
            </div>
          </div>,
          { duration: 3000 }
        );
        
        // Remove gift notification after 3 seconds
        setTimeout(() => {
          setGiftsReceived(prev => prev.filter(g => g.id !== gift.id));
        }, 3000);
      }
    }, 10000);

    return () => clearInterval(giftInterval);
  }, []);

  // Track stream duration
  useEffect(() => {
    const durationInterval = setInterval(() => {
      setStreamDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(durationInterval);
  }, []);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      username: 'You',
      message: newMessage,
      timestamp: new Date(),
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=you'
    };

    setChatMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const handleEndStream = () => {
    const minutes = Math.floor(streamDuration / 60);
    const seconds = streamDuration % 60;
    toast.success(
      <div>
        <p className="font-semibold">Stream Ended Successfully!</p>
        <p className="text-sm text-gray-600">
          Duration: {minutes}m {seconds}s • {viewers} max viewers • {likes} likes
        </p>
      </div>,
      { duration: 5000 }
    );
    onEndStream();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Live Stream Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 md:p-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
            <Badge className="bg-red-500 animate-pulse flex-shrink-0">
              <Radio className="w-3 h-3 mr-1" />
              LIVE
            </Badge>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold truncate">{streamTitle}</h3>
              <p className="text-xs md:text-sm opacity-90 truncate">{streamDescription}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-6 flex-shrink-0">
            <div className="text-center hidden md:block">
              <Eye className="w-5 h-5 mx-auto mb-1" />
              <p className="font-bold">{viewers}</p>
              <p className="text-xs opacity-75">Viewers</p>
            </div>
            <div className="text-center hidden md:block">
              <Heart className="w-5 h-5 mx-auto mb-1" />
              <p className="font-bold">{likes}</p>
              <p className="text-xs opacity-75">Likes</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-lg md:text-xl">{formatDuration(streamDuration)}</p>
              <p className="text-xs opacity-75">Duration</p>
            </div>
          </div>
        </div>

        {/* Mobile Stats */}
        <div className="flex md:hidden items-center gap-4 mt-2 text-sm">
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span className="font-semibold">{viewers}</span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="w-4 h-4" />
            <span className="font-semibold">{likes}</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Video Area */}
        <div className="flex-1 relative bg-gray-900">
          {/* Main Stream Preview */}
          <div className="w-full h-full bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                {isVideoEnabled ? (
                  <Video className="w-12 h-12 md:w-16 md:h-16" />
                ) : (
                  <VideoOff className="w-12 h-12 md:w-16 md:h-16" />
                )}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">You're Live!</h3>
              <p className="text-blue-200">Broadcasting to {viewers} viewers</p>
              <div className="mt-4 bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-3 max-w-md mx-auto">
                <p className="text-sm text-yellow-200">
                  <Sparkles className="w-4 h-4 inline mr-1" />
                  For Fun Only - No Sapphires Earned
                </p>
              </div>
            </div>
          </div>

          {/* Gift Animations Overlay */}
          <div className="absolute top-20 right-4 space-y-2 pointer-events-none">
            <AnimatePresence>
              {giftsReceived.map((gift) => (
                <motion.div
                  key={gift.id}
                  initial={{ opacity: 0, x: 50, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -50 }}
                  className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg flex items-center gap-2"
                >
                  <span className="text-2xl">{gift.giftIcon}</span>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-gray-800">{gift.from}</p>
                    <p className="text-xs text-gray-600">{gift.giftName}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Chat Toggle Button (Mobile) */}
          <div className="md:hidden absolute top-4 right-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowChat(!showChat)}
              className="bg-black/50 backdrop-blur-sm border-white/30 text-white hover:bg-black/70"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat
            </Button>
          </div>
        </div>

        {/* Chat Sidebar (Desktop) / Overlay (Mobile) */}
        {showChat && (
          <div className={`
            ${showChat ? 'block' : 'hidden'}
            md:block
            absolute md:relative
            bottom-20 md:bottom-0
            left-0 right-0 md:left-auto md:right-auto
            h-64 md:h-auto
            md:w-80 lg:w-96
            bg-gray-800/95 md:bg-gray-800
            backdrop-blur-sm md:backdrop-blur-none
            border-t md:border-t-0 md:border-l border-gray-700
            flex flex-col
            z-10
          `}>
            <div className="p-3 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Live Chat
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowChat(false)}
                className="md:hidden text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="flex items-start gap-2">
                  <Avatar className="w-6 h-6 flex-shrink-0">
                    <AvatarImage src={msg.avatar} />
                    <AvatarFallback>{msg.username[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400">{msg.username}</p>
                    <p className="text-sm text-white break-words">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-3 border-t border-gray-700">
              <div className="flex gap-2">
                <Input
                  placeholder="Say something..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
                />
                <Button
                  size="sm"
                  onClick={handleSendMessage}
                  className="bg-gradient-to-r from-purple-600 to-pink-600"
                >
                  Send
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Control Bar */}
      <div className="bg-gray-800 border-t border-gray-700 p-3 md:p-4 flex-shrink-0">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          {/* Left Controls */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <Button
              variant={isVideoEnabled ? 'default' : 'destructive'}
              size="sm"
              onClick={() => setIsVideoEnabled(!isVideoEnabled)}
              className="rounded-full w-10 h-10 md:w-12 md:h-12"
              title={isVideoEnabled ? 'Turn off camera' : 'Turn on camera'}
            >
              {isVideoEnabled ? <Video className="w-4 h-4 md:w-5 md:h-5" /> : <VideoOff className="w-4 h-4 md:w-5 md:h-5" />}
            </Button>
            <Button
              variant={isAudioEnabled ? 'default' : 'destructive'}
              size="sm"
              onClick={() => setIsAudioEnabled(!isAudioEnabled)}
              className="rounded-full w-10 h-10 md:w-12 md:h-12"
              title={isAudioEnabled ? 'Mute microphone' : 'Unmute microphone'}
            >
              {isAudioEnabled ? <Mic className="w-4 h-4 md:w-5 md:h-5" /> : <MicOff className="w-4 h-4 md:w-5 md:h-5" />}
            </Button>
            <Button
              variant={isVolumeEnabled ? 'outline' : 'destructive'}
              size="sm"
              onClick={() => setIsVolumeEnabled(!isVolumeEnabled)}
              className="rounded-full w-10 h-10 md:w-12 md:h-12 hidden md:flex"
              title={isVolumeEnabled ? 'Mute volume' : 'Unmute volume'}
            >
              {isVolumeEnabled ? <Volume2 className="w-4 h-4 md:w-5 md:h-5" /> : <VolumeX className="w-4 h-4 md:w-5 md:h-5" />}
            </Button>
          </div>

          {/* Center - End Stream */}
          <Button
            variant="destructive"
            size="sm"
            onClick={handleEndStream}
            className="rounded-full px-4 md:px-8 h-10 md:h-12 bg-red-600 hover:bg-red-700"
          >
            <Square className="w-4 h-4 md:w-5 md:h-5 mr-2" />
            <span className="hidden md:inline">End Stream</span>
            <span className="md:hidden">End</span>
          </Button>

          {/* Right Controls */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLikes(prev => prev + 1)}
              className="rounded-full w-10 h-10 md:w-12 md:h-12 bg-pink-600 hover:bg-pink-700 border-pink-500"
              title="Like stream"
            >
              <Heart className="w-4 h-4 md:w-5 md:h-5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full w-10 h-10 md:w-12 md:h-12 hidden md:flex"
              title="Share stream"
            >
              <Share2 className="w-4 h-4 md:w-5 md:h-5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full w-10 h-10 md:w-12 md:h-12 hidden lg:flex"
              title="Settings"
            >
              <Settings className="w-4 h-4 md:w-5 md:h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
