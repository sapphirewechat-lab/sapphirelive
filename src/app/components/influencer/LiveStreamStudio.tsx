import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Camera,
  X,
  Send,
  Gift,
  Users,
  Eye,
  Heart,
  Star,
  Sparkles,
  Zap,
  Crown,
  TrendingUp,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  Filter,
  Radio,
  DollarSign,
  Target,
  Trophy,
  Gamepad2,
  UserPlus,
  MessageCircle,
  Share2,
  MoreVertical,
  Wand2,
  ChevronRight,
  Flame,
  PartyPopper,
  Gem,
  Rocket,
  Clock
} from 'lucide-react';
import { toast } from 'sonner';

interface LiveStreamStudioProps {
  influencerId: string;
  influencerName: string;
  influencerAvatar: string;
}

interface Viewer {
  id: string;
  name: string;
  avatar: string;
  isVIP: boolean;
  level: number;
}

interface Gift {
  id: string;
  name: string;
  icon: string;
  sapphires: number;
  animation: string;
}

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  message: string;
  type: 'chat' | 'gift' | 'join' | 'like';
  timestamp: Date;
  giftData?: Gift;
  isVIP?: boolean;
}

interface TopGifter {
  id: string;
  name: string;
  avatar: string;
  totalSapphires: number;
  isVIP: boolean;
}

export function LiveStreamStudio({ influencerId, influencerName, influencerAvatar }: LiveStreamStudioProps) {
  const [isLive, setIsLive] = useState(false);
  const [viewers, setViewers] = useState<Viewer[]>([]);
  const [viewerCount, setViewerCount] = useState(0);
  const [totalLikes, setTotalLikes] = useState(0);
  const [liveEarnings, setLiveEarnings] = useState(0);
  const [duration, setDuration] = useState(0);
  
  // Stream controls
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isFrontCamera, setIsFrontCamera] = useState(true);
  const [showBeautyFilters, setShowBeautyFilters] = useState(false);
  const [beautyLevel, setBeautyLevel] = useState(50);
  
  // Chat and interaction
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [showGiftMenu, setShowGiftMenu] = useState(false);
  const [showViewerList, setShowViewerList] = useState(false);
  const [topGifters, setTopGifters] = useState<TopGifter[]>([]);
  
  // Advanced features
  const [isPKMode, setIsPKMode] = useState(false);
  const [pkOpponent, setPkOpponent] = useState<any>(null);
  const [pkScore, setPkScore] = useState({ me: 0, opponent: 0 });
  const [showLuckyDraw, setShowLuckyDraw] = useState(false);
  const [multiGuests, setMultiGuests] = useState<Viewer[]>([]);
  const [showSettings, setShowSettings] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Available gifts
  const availableGifts: Gift[] = [
    { id: '1', name: 'Rose', icon: '🌹', sapphires: 10, animation: 'float' },
    { id: '2', name: 'Heart', icon: '❤️', sapphires: 50, animation: 'burst' },
    { id: '3', name: 'Diamond', icon: '💎', sapphires: 100, animation: 'sparkle' },
    { id: '4', name: 'Crown', icon: '👑', sapphires: 500, animation: 'royal' },
    { id: '5', name: 'Rocket', icon: '🚀', sapphires: 1000, animation: 'fly' },
    { id: '6', name: 'Castle', icon: '🏰', sapphires: 5000, animation: 'epic' },
    { id: '7', name: 'Rainbow', icon: '🌈', sapphires: 200, animation: 'rainbow' },
    { id: '8', name: 'Fire', icon: '🔥', sapphires: 150, animation: 'flame' },
    { id: '9', name: 'Star', icon: '⭐', sapphires: 25, animation: 'twinkle' },
    { id: '10', name: 'Trophy', icon: '🏆', sapphires: 2000, animation: 'golden' },
  ];

  // Mock viewers
  const mockViewers: Viewer[] = [
    { id: '1', name: 'John Doe', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john', isVIP: true, level: 45 },
    { id: '2', name: 'Jane Smith', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane', isVIP: false, level: 12 },
    { id: '3', name: 'Mike Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike', isVIP: true, level: 78 },
    { id: '4', name: 'Sarah Williams', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah', isVIP: false, level: 23 },
    { id: '5', name: 'David Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david', isVIP: true, level: 56 },
  ];

  // Start live stream
  const startLiveStream = async () => {
    try {
      // Request camera and microphone access
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: isFrontCamera ? 'user' : 'environment' },
        audio: true
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setIsLive(true);
      setViewers(mockViewers);
      setViewerCount(mockViewers.length);

      // Initialize top gifters
      setTopGifters([
        { id: '1', name: 'Whale King', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=whale', totalSapphires: 50000, isVIP: true },
        { id: '2', name: 'Diamond Queen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=diamond', totalSapphires: 35000, isVIP: true },
        { id: '3', name: 'Gold Master', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=gold', totalSapphires: 20000, isVIP: true },
      ]);

      // Send notification to followers
      toast.success('🔴 You are now LIVE!', {
        description: `Notifications sent to your ${Math.floor(Math.random() * 5000 + 1000)} followers`,
        duration: 3000
      });

      // Add welcome message
      addSystemMessage('Welcome to the live stream! 🎉');

      // Simulate viewers joining
      simulateViewerActivity();
      
    } catch (error) {
      toast.error('Failed to start live stream', {
        description: 'Please check camera and microphone permissions'
      });
    }
  };

  // End live stream
  const endLiveStream = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }

    // Show stream summary
    toast.success('Live Stream Ended', {
      description: `Duration: ${formatDuration(duration)} | Earned: ${liveEarnings.toLocaleString()} 💎`,
      duration: 5000
    });

    setIsLive(false);
    setViewers([]);
    setViewerCount(0);
    setMessages([]);
    setDuration(0);
  };

  // Toggle camera
  const toggleCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsCameraOn(videoTrack.enabled);
      }
    }
  };

  // Toggle microphone
  const toggleMicrophone = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      const audioTrack = stream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMicOn(audioTrack.enabled);
      }
    }
  };

  // Switch camera
  const switchCamera = async () => {
    const newFacingMode = !isFrontCamera;
    setIsFrontCamera(newFacingMode);

    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());

      try {
        const newStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: newFacingMode ? 'user' : 'environment' },
          audio: true
        });
        videoRef.current.srcObject = newStream;
      } catch (error) {
        toast.error('Failed to switch camera');
      }
    }
  };

  // Send chat message
  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: 'influencer-id',
      userName: influencerName,
      userAvatar: influencerAvatar,
      message: newMessage,
      type: 'chat',
      timestamp: new Date(),
      isVIP: true
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
    scrollChatToBottom();
  };

  // Add system message
  const addSystemMessage = (text: string) => {
    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: 'system',
      userName: 'System',
      userAvatar: '',
      message: text,
      type: 'chat',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  // Receive gift
  const receiveGift = (gift: Gift, fromUser: Viewer) => {
    // Calculate revenue (40% to influencer, 60% to system/agency)
    // Breakdown: 40% influencer, 20% agency (if linked), 40% platform
    const influencerShare = gift.sapphires * 0.4;
    setLiveEarnings(prev => prev + influencerShare);

    // Add gift message to chat
    const giftMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: fromUser.id,
      userName: fromUser.name,
      userAvatar: fromUser.avatar,
      message: `sent ${gift.name}`,
      type: 'gift',
      timestamp: new Date(),
      giftData: gift,
      isVIP: fromUser.isVIP
    };

    setMessages(prev => [...prev, giftMessage]);

    // Show gift animation
    toast.success(`${fromUser.name} sent ${gift.icon} ${gift.name}!`, {
      description: `+${Math.floor(influencerShare)} Sapphires earned`,
      duration: 2000
    });

    // Update top gifters
    updateTopGifters(fromUser.id, gift.sapphires);

    scrollChatToBottom();
  };

  // Update top gifters leaderboard
  const updateTopGifters = (userId: string, sapphires: number) => {
    setTopGifters(prev => {
      const existing = prev.find(g => g.id === userId);
      if (existing) {
        return prev.map(g => 
          g.id === userId 
            ? { ...g, totalSapphires: g.totalSapphires + sapphires }
            : g
        ).sort((a, b) => b.totalSapphires - a.totalSapphires);
      }
      return prev;
    });
  };

  // Scroll chat to bottom
  const scrollChatToBottom = () => {
    setTimeout(() => {
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      }
    }, 100);
  };

  // Simulate viewer activity
  const simulateViewerActivity = () => {
    // Simulate viewers joining
    const joinInterval = setInterval(() => {
      if (!isLive) {
        clearInterval(joinInterval);
        return;
      }

      if (Math.random() > 0.7) {
        const randomViewer = mockViewers[Math.floor(Math.random() * mockViewers.length)];
        const joinMessage: ChatMessage = {
          id: Date.now().toString() + Math.random(),
          userId: randomViewer.id,
          userName: randomViewer.name,
          userAvatar: randomViewer.avatar,
          message: 'joined the live stream',
          type: 'join',
          timestamp: new Date(),
          isVIP: randomViewer.isVIP
        };
        setMessages(prev => [...prev, joinMessage]);
        setViewerCount(prev => prev + 1);
      }

      // Simulate gifts
      if (Math.random() > 0.8) {
        const randomViewer = mockViewers[Math.floor(Math.random() * mockViewers.length)];
        const randomGift = availableGifts[Math.floor(Math.random() * availableGifts.length)];
        receiveGift(randomGift, randomViewer);
      }

      // Simulate likes
      if (Math.random() > 0.6) {
        setTotalLikes(prev => prev + Math.floor(Math.random() * 10 + 1));
      }
    }, 5000);
  };

  // Start PK Battle
  const startPKBattle = () => {
    setIsPKMode(true);
    setPkOpponent({
      id: 'opponent-1',
      name: 'Rival Streamer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rival',
      viewers: Math.floor(Math.random() * 500 + 200)
    });
    setPkScore({ me: 0, opponent: 0 });
    
    toast.success('PK Battle Started! 🔥', {
      description: 'Compete for gifts and viewers!',
      duration: 3000
    });
  };

  // Format duration
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Duration timer
  useEffect(() => {
    if (isLive) {
      const timer = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isLive]);

  // Auto-scroll chat
  useEffect(() => {
    scrollChatToBottom();
  }, [messages]);

  if (!isLive) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-900 via-pink-900 to-purple-900 p-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-8 text-center space-y-6">
              {/* Preview */}
              <div className="relative aspect-video bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <div className="text-center">
                    <Radio className="w-20 h-20 text-white mb-4 mx-auto animate-pulse" />
                    <h2 className="text-3xl font-bold text-white mb-2">Ready to Go Live?</h2>
                    <p className="text-white/80">Share your talents with the world!</p>
                  </div>
                </div>
              </div>

              {/* Stream Title Input */}
              <div className="space-y-2">
                <label className="text-white font-semibold">Stream Title</label>
                <Input
                  placeholder="What's happening in your stream?"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  defaultValue="Just Chatting & Having Fun! 🎉"
                />
              </div>

              {/* Quick Settings */}
              <div className="grid grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  className={`${isCameraOn ? 'bg-white/20' : 'bg-red-500/50'} border-white/30 text-white`}
                  onClick={toggleCamera}
                >
                  {isCameraOn ? <Video className="w-5 h-5 mr-2" /> : <VideoOff className="w-5 h-5 mr-2" />}
                  Camera
                </Button>
                <Button
                  variant="outline"
                  className={`${isMicOn ? 'bg-white/20' : 'bg-red-500/50'} border-white/30 text-white`}
                  onClick={toggleMicrophone}
                >
                  {isMicOn ? <Mic className="w-5 h-5 mr-2" /> : <MicOff className="w-5 h-5 mr-2" />}
                  Mic
                </Button>
                <Button
                  variant="outline"
                  className="bg-white/20 border-white/30 text-white"
                  onClick={switchCamera}
                >
                  <Camera className="w-5 h-5 mr-2" />
                  Flip
                </Button>
              </div>

              {/* Go Live Button */}
              <Button
                onClick={startLiveStream}
                size="lg"
                className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white text-xl py-6"
              >
                <Radio className="w-6 h-6 mr-2 animate-pulse" />
                START LIVE STREAM
              </Button>

              {/* Info */}
              <div className="text-white/70 text-sm space-y-2">
                <p>💡 Tip: Great lighting and clear audio attract more viewers!</p>
                <p>🎁 Enable gifts to earn Sapphires during your stream</p>
                <p>👥 Your {Math.floor(Math.random() * 5000 + 1000)} followers will be notified</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Main Live Stream Layout */}
      <div className="relative h-screen flex flex-col md:flex-row">
        {/* Video Section */}
        <div className="flex-1 relative bg-gradient-to-b from-purple-900 to-black">
          {/* Live Video */}
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className={`w-full h-full object-cover ${!isCameraOn ? 'opacity-0' : ''}`}
          />

          {/* Camera Off Overlay */}
          {!isCameraOn && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 to-pink-900">
              <div className="text-center">
                <VideoOff className="w-20 h-20 text-white/50 mx-auto mb-4" />
                <p className="text-white/70">Camera is off</p>
              </div>
            </div>
          )}

          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-b from-black/60 to-transparent z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Live Badge */}
                <Badge className="bg-red-600 text-white animate-pulse px-3 py-1">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                  LIVE
                </Badge>

                {/* Viewer Count */}
                <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-semibold">{viewerCount.toLocaleString()}</span>
                </div>

                {/* Duration */}
                <div className="hidden md:flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1">
                  <Clock className="w-4 h-4 text-white" />
                  <span className="text-white font-mono">{formatDuration(duration)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Earnings Counter */}
                <motion.div
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full px-4 py-2 flex items-center gap-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Gem className="w-4 h-4 text-white" />
                  <span className="text-white font-bold">{Math.floor(liveEarnings).toLocaleString()}</span>
                </motion.div>

                {/* End Stream Button */}
                <Button
                  onClick={endLiveStream}
                  size="sm"
                  variant="destructive"
                  className="bg-red-600 hover:bg-red-700"
                >
                  <X className="w-4 h-4 md:mr-2" />
                  <span className="hidden md:inline">End</span>
                </Button>
              </div>
            </div>
          </div>

          {/* PK Battle Mode */}
          {isPKMode && pkOpponent && (
            <div className="absolute top-20 left-0 right-0 p-4 z-10">
              <Card className="bg-black/60 backdrop-blur-md border-2 border-yellow-500">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12 border-2 border-purple-500">
                        <AvatarImage src={influencerAvatar} />
                        <AvatarFallback>{influencerName[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-white font-bold">{influencerName}</p>
                        <div className="bg-purple-600 rounded-full px-3 py-1">
                          <span className="text-white font-bold">{pkScore.me}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-center">
                      <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-1" />
                      <p className="text-white font-bold">PK BATTLE</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-white font-bold">{pkOpponent.name}</p>
                        <div className="bg-pink-600 rounded-full px-3 py-1">
                          <span className="text-white font-bold">{pkScore.opponent}</span>
                        </div>
                      </div>
                      <Avatar className="w-12 h-12 border-2 border-pink-500">
                        <AvatarImage src={pkOpponent.avatar} />
                        <AvatarFallback>{pkOpponent.name[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Top Gifters Leaderboard */}
          <div className="absolute top-20 right-4 z-10 hidden md:block">
            <Card className="bg-black/60 backdrop-blur-md border-yellow-500/50 w-64">
              <CardContent className="p-3">
                <div className="flex items-center gap-2 mb-3">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <h3 className="text-white font-bold">Top Gifters</h3>
                </div>
                <div className="space-y-2">
                  {topGifters.slice(0, 3).map((gifter, index) => (
                    <div key={gifter.id} className="flex items-center gap-2">
                      <div className="text-lg font-bold text-yellow-500">#{index + 1}</div>
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={gifter.avatar} />
                        <AvatarFallback>{gifter.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-semibold truncate">{gifter.name}</p>
                        <div className="flex items-center gap-1">
                          <Gem className="w-3 h-3 text-purple-400" />
                          <span className="text-purple-300 text-xs">{gifter.totalSapphires.toLocaleString()}</span>
                        </div>
                      </div>
                      {gifter.isVIP && <Crown className="w-4 h-4 text-yellow-500" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent z-10">
            <div className="flex items-center justify-center gap-3 md:gap-4">
              {/* Camera Toggle */}
              <Button
                onClick={toggleCamera}
                size="lg"
                className={`rounded-full w-12 h-12 md:w-14 md:h-14 ${
                  isCameraOn 
                    ? 'bg-white/20 hover:bg-white/30' 
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {isCameraOn ? <Video className="w-5 h-5 md:w-6 md:h-6" /> : <VideoOff className="w-5 h-5 md:w-6 md:h-6" />}
              </Button>

              {/* Mic Toggle */}
              <Button
                onClick={toggleMicrophone}
                size="lg"
                className={`rounded-full w-12 h-12 md:w-14 md:h-14 ${
                  isMicOn 
                    ? 'bg-white/20 hover:bg-white/30' 
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {isMicOn ? <Mic className="w-5 h-5 md:w-6 md:h-6" /> : <MicOff className="w-5 h-5 md:w-6 md:h-6" />}
              </Button>

              {/* Switch Camera */}
              <Button
                onClick={switchCamera}
                size="lg"
                className="rounded-full w-12 h-12 md:w-14 md:h-14 bg-white/20 hover:bg-white/30"
              >
                <Camera className="w-5 h-5 md:w-6 md:h-6" />
              </Button>

              {/* Beauty Filters */}
              <Button
                onClick={() => setShowBeautyFilters(!showBeautyFilters)}
                size="lg"
                className="rounded-full w-12 h-12 md:w-14 md:h-14 bg-white/20 hover:bg-white/30"
              >
                <Wand2 className="w-5 h-5 md:w-6 md:h-6" />
              </Button>

              {/* PK Battle */}
              <Button
                onClick={startPKBattle}
                size="lg"
                className="rounded-full w-12 h-12 md:w-14 md:h-14 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
              >
                <Trophy className="w-5 h-5 md:w-6 md:h-6" />
              </Button>

              {/* Lucky Draw */}
              <Button
                onClick={() => setShowLuckyDraw(!showLuckyDraw)}
                size="lg"
                className="hidden md:flex rounded-full w-14 h-14 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
              >
                <Target className="w-6 h-6" />
              </Button>

              {/* Settings */}
              <Button
                onClick={() => setShowSettings(!showSettings)}
                size="lg"
                className="rounded-full w-12 h-12 md:w-14 md:h-14 bg-white/20 hover:bg-white/30"
              >
                <Settings className="w-5 h-5 md:w-6 md:h-6" />
              </Button>
            </div>
          </div>

          {/* Floating Hearts Animation */}
          <div className="absolute bottom-20 right-4 pointer-events-none">
            <AnimatePresence>
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={Date.now() + i}
                  initial={{ opacity: 1, y: 0, x: 0 }}
                  animate={{ 
                    opacity: 0, 
                    y: -200,
                    x: Math.random() * 40 - 20
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2, delay: i * 0.3 }}
                  className="absolute"
                >
                  <Heart className="w-8 h-8 text-red-500 fill-red-500" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Chat & Interaction Sidebar */}
        <div className="w-full md:w-96 bg-gray-900 flex flex-col max-h-96 md:max-h-screen">
          {/* Tabs */}
          <div className="flex border-b border-gray-700">
            <button className="flex-1 px-4 py-3 text-white font-semibold bg-purple-600">
              <MessageCircle className="w-4 h-4 inline mr-2" />
              Chat
            </button>
            <button 
              className="flex-1 px-4 py-3 text-gray-400 font-semibold hover:bg-gray-800"
              onClick={() => setShowViewerList(!showViewerList)}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Viewers ({viewerCount})
            </button>
          </div>

          {/* Chat Messages */}
          <div 
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar-slim"
          >
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex gap-2"
                >
                  {msg.type === 'chat' && msg.userId !== 'system' && (
                    <>
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={msg.userAvatar} />
                        <AvatarFallback>{msg.userName[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">{msg.userName}</span>
                          {msg.isVIP && <Crown className="w-3 h-3 text-yellow-500" />}
                        </div>
                        <p className="text-sm text-gray-300">{msg.message}</p>
                      </div>
                    </>
                  )}

                  {msg.type === 'gift' && msg.giftData && (
                    <div className="w-full bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-lg p-3 border border-purple-500/50">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={msg.userAvatar} />
                          <AvatarFallback>{msg.userName[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-white">{msg.userName}</span>
                            {msg.isVIP && <Crown className="w-3 h-3 text-yellow-500" />}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{msg.giftData.icon}</span>
                            <span className="text-sm text-purple-300">sent {msg.giftData.name}</span>
                            <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50">
                              <Gem className="w-3 h-3 mr-1" />
                              {msg.giftData.sapphires}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {msg.type === 'join' && (
                    <div className="w-full text-center">
                      <div className="inline-flex items-center gap-2 bg-blue-600/20 rounded-full px-3 py-1 border border-blue-500/30">
                        <UserPlus className="w-3 h-3 text-blue-400" />
                        <span className="text-xs text-blue-300">
                          <span className="font-semibold">{msg.userName}</span> {msg.message}
                        </span>
                        {msg.isVIP && <Crown className="w-3 h-3 text-yellow-500" />}
                      </div>
                    </div>
                  )}

                  {msg.type === 'chat' && msg.userId === 'system' && (
                    <div className="w-full text-center">
                      <p className="text-xs text-gray-400 bg-gray-800/50 rounded-full px-3 py-1 inline-block">
                        {msg.message}
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Gift Menu */}
          {showGiftMenu && (
            <div className="border-t border-gray-700 p-4 bg-gray-800">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Gift className="w-5 h-5 text-pink-500" />
                Send Gift (Preview)
              </h3>
              <div className="grid grid-cols-5 gap-2 max-h-40 overflow-y-auto">
                {availableGifts.map((gift) => (
                  <button
                    key={gift.id}
                    onClick={() => {
                      const randomViewer = mockViewers[Math.floor(Math.random() * mockViewers.length)];
                      receiveGift(gift, randomViewer);
                    }}
                    className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <span className="text-2xl">{gift.icon}</span>
                    <span className="text-xs text-white font-semibold">{gift.name}</span>
                    <Badge className="bg-purple-600 text-white text-xs">
                      {gift.sapphires}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Input */}
          <div className="border-t border-gray-700 p-3 bg-gray-800">
            <div className="flex items-center gap-2">
              <Button
                onClick={() => setShowGiftMenu(!showGiftMenu)}
                size="sm"
                className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
              >
                <Gift className="w-4 h-4" />
              </Button>
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Say something..."
                className="flex-1 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
              />
              <Button
                onClick={sendMessage}
                size="sm"
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center justify-around mt-3 pt-3 border-t border-gray-700">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-pink-500">
                  <Heart className="w-4 h-4 fill-pink-500" />
                  <span className="font-bold">{totalLikes.toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-400">Likes</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-blue-500">
                  <Eye className="w-4 h-4" />
                  <span className="font-bold">{viewerCount}</span>
                </div>
                <p className="text-xs text-gray-400">Watching</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-yellow-500">
                  <Gem className="w-4 h-4" />
                  <span className="font-bold">{Math.floor(liveEarnings)}</span>
                </div>
                <p className="text-xs text-gray-400">Earned</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Beauty Filters Panel */}
      <AnimatePresence>
        {showBeautyFilters && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-gray-900/95 backdrop-blur-md rounded-xl p-4 border border-purple-500/50 z-50"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-purple-500" />
                Beauty Filters
              </h3>
              <Button
                onClick={() => setShowBeautyFilters(false)}
                size="sm"
                variant="ghost"
                className="text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-gray-300">Beauty Level</label>
                  <span className="text-sm text-purple-400 font-semibold">{beautyLevel}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={beautyLevel}
                  onChange={(e) => setBeautyLevel(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-4 gap-2">
                <button className="p-3 rounded-lg bg-gray-800 hover:bg-purple-600 transition-colors text-center">
                  <Filter className="w-5 h-5 mx-auto mb-1 text-white" />
                  <span className="text-xs text-white">Original</span>
                </button>
                <button className="p-3 rounded-lg bg-gray-800 hover:bg-purple-600 transition-colors text-center">
                  <Sparkles className="w-5 h-5 mx-auto mb-1 text-white" />
                  <span className="text-xs text-white">Smooth</span>
                </button>
                <button className="p-3 rounded-lg bg-gray-800 hover:bg-purple-600 transition-colors text-center">
                  <Star className="w-5 h-5 mx-auto mb-1 text-white" />
                  <span className="text-xs text-white">Bright</span>
                </button>
                <button className="p-3 rounded-lg bg-gray-800 hover:bg-purple-600 transition-colors text-center">
                  <Flame className="w-5 h-5 mx-auto mb-1 text-white" />
                  <span className="text-xs text-white">Warm</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}