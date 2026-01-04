import { toast } from 'sonner';
import { useCredits } from '../contexts/CreditsContext';
import { LiveNotificationDisplay } from './notifications/LiveNotificationDisplay';

interface LiveStreamViewerProps {
  streamId: string;
  hostName: string;
  hostAvatar: string;
  title: string;
  onClose: () => void;
  isHost?: boolean;
}

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  message: string;
  timestamp: Date;
  isVIP?: boolean;
  giftId?: string;
  giftName?: string;
  giftValue?: number;
}

interface Viewer {
  id: string;
  name: string;
  avatar: string;
  isVIP: boolean;
  joinedAt: Date;
}

interface GiftItem {
  id: string;
  name: string;
  icon: string;
  value: number;
  animation?: string;
}

const AVAILABLE_GIFTS: GiftItem[] = [
  { id: 'heart', name: 'Heart', icon: '❤️', value: 10 },
  { id: 'rose', name: 'Rose', icon: '🌹', value: 50 },
  { id: 'diamond', name: 'Diamond', icon: '💎', value: 100 },
  { id: 'crown', name: 'Crown', icon: '👑', value: 200 },
  { id: 'rocket', name: 'Rocket', icon: '🚀', value: 500 },
  { id: 'sports_car', name: 'Sports Car', icon: '🏎️', value: 1000 },
  { id: 'yacht', name: 'Yacht', icon: '🛥️', value: 2000 },
  { id: 'castle', name: 'Castle', icon: '🏰', value: 5000 },
];

export function LiveStreamViewer({ 
  streamId, 
  hostName, 
  hostAvatar, 
  title, 
  onClose,
  isHost = false 
}: LiveStreamViewerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [viewers, setViewers] = useState<Viewer[]>([]);
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [showViewersList, setShowViewersList] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [totalViewers, setTotalViewers] = useState(245);
  const [totalLikes, setTotalLikes] = useState(1240);
  const chatRef = useRef<HTMLDivElement>(null);
  const { credits, deductCredits } = useCredits();

  // Mock current user
  const currentUser = {
    id: 'current-user',
    name: 'You',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=currentuser',
    isVIP: true
  };

  // Initialize mock viewers
  useEffect(() => {
    const mockViewers: Viewer[] = [
      {
        id: '1',
        name: 'Sarah J.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
        isVIP: true,
        joinedAt: new Date(Date.now() - 300000)
      },
      {
        id: '2',
        name: 'Mike C.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
        isVIP: false,
        joinedAt: new Date(Date.now() - 180000)
      },
      {
        id: '3',
        name: 'Emma W.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
        isVIP: true,
        joinedAt: new Date(Date.now() - 120000)
      },
    ];
    setViewers(mockViewers);

    // Add initial chat messages
    const initialMessages: ChatMessage[] = [
      {
        id: '1',
        userId: '1',
        userName: 'Sarah J.',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
        message: 'Hey everyone! Great stream! 🎉',
        timestamp: new Date(Date.now() - 120000),
        isVIP: true
      },
      {
        id: '2',
        userId: '2',
        userName: 'Mike C.',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
        message: 'Just joined! What did I miss?',
        timestamp: new Date(Date.now() - 90000),
        isVIP: false
      }
    ];
    setMessages(initialMessages);

    // Simulate new viewers joining periodically
    const viewerInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newViewer: Viewer = {
          id: `viewer-${Date.now()}`,
          name: `User ${Math.floor(Math.random() * 1000)}`,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
          isVIP: Math.random() > 0.7,
          joinedAt: new Date()
        };
        
        setViewers(prev => [...prev, newViewer]);
        setTotalViewers(prev => prev + 1);
        
        // Show join notification
        showVisitorNotification(newViewer);
      }
    }, 8000);

    return () => clearInterval(viewerInterval);
  }, []);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const showVisitorNotification = (viewer: Viewer) => {
    // Add system message for new viewer - synced with live chat style
    const joinMessage: ChatMessage = {
      id: `join-${viewer.id}`,
      userId: 'system',
      userName: 'System',
      userAvatar: '',
      message: `${viewer.name} joined the stream ${viewer.isVIP ? '👑' : ''}`,
      timestamp: new Date(),
      isVIP: viewer.isVIP
    };
    
    setMessages(prev => [...prev, joinMessage]);
  };

  const handleKickUser = (viewerId: string) => {
    const viewer = viewers.find(v => v.id === viewerId);
    if (viewer) {
      setViewers(prev => prev.filter(v => v.id !== viewerId));
      toast.success(`${viewer.name} has been kicked from the stream`);
      
      // Add system message
      const kickMessage: ChatMessage = {
        id: `kick-${Date.now()}`,
        userId: 'system',
        userName: 'System',
        userAvatar: '',
        message: `${viewer.name} was removed from the stream`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, kickMessage]);
    }
  };

  const handleMakeAdmin = (viewerId: string) => {
    const viewer = viewers.find(v => v.id === viewerId);
    if (viewer) {
      toast.success(`${viewer.name} is now a moderator!`);
      
      // Add system message
      const adminMessage: ChatMessage = {
        id: `admin-${Date.now()}`,
        userId: 'system',
        userName: 'System',
        userAvatar: '',
        message: `${viewer.name} is now a moderator 🛡️`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, adminMessage]);
    }
  };

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      message: messageInput,
      timestamp: new Date(),
      isVIP: currentUser.isVIP
    };

    setMessages(prev => [...prev, newMessage]);
    setMessageInput('');
    toast.success('Message sent!');
  };

  const handleSendGift = (gift: GiftItem) => {
    if (credits < gift.value) {
      toast.error(`Insufficient Sapphires! You need ${gift.value} Sapphires.`);
      return;
    }

    const success = deductCredits(gift.value);
    if (success) {
      // Add gift message to chat
      const giftMessage: ChatMessage = {
        id: `gift-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        userAvatar: currentUser.avatar,
        message: `sent ${gift.icon} ${gift.name}`,
        timestamp: new Date(),
        isVIP: currentUser.isVIP,
        giftId: gift.id,
        giftName: gift.name,
        giftValue: gift.value
      };

      setMessages(prev => [...prev, giftMessage]);
      setShowGiftPanel(false);
      
      // Show gift animation
      showGiftAnimation(gift);
      
      toast.success(`${gift.icon} ${gift.name} sent!`);
    }
  };

  const showGiftAnimation = (gift: GiftItem) => {
    // Create floating gift animation
    const giftElement = document.createElement('div');
    giftElement.className = 'fixed z-50 text-6xl pointer-events-none';
    giftElement.style.left = '50%';
    giftElement.style.top = '50%';
    giftElement.style.transform = 'translate(-50%, -50%)';
    giftElement.textContent = gift.icon;
    
    document.body.appendChild(giftElement);
    
    // Animate
    setTimeout(() => {
      giftElement.style.transition = 'all 1.5s ease-out';
      giftElement.style.transform = 'translate(-50%, -150%) scale(2)';
      giftElement.style.opacity = '0';
    }, 100);
    
    setTimeout(() => {
      document.body.removeChild(giftElement);
    }, 1600);
  };

  const handleLike = () => {
    setTotalLikes(prev => prev + 1);
    
    // Create floating heart animation
    const heart = document.createElement('div');
    heart.className = 'fixed z-50 pointer-events-none';
    heart.style.right = `${Math.random() * 20 + 10}%`;
    heart.style.bottom = '10%';
    heart.innerHTML = '❤️';
    heart.style.fontSize = '32px';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
      heart.style.transition = 'all 2s ease-out';
      heart.style.transform = `translateY(-${window.innerHeight}px) rotate(${Math.random() * 360}deg)`;
      heart.style.opacity = '0';
    }, 100);
    
    setTimeout(() => {
      document.body.removeChild(heart);
    }, 2100);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    toast.success(isFollowing ? 'Unfollowed' : `Following ${hostName}!`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Live Notifications - Gift & Win Notifications */}
      <LiveNotificationDisplay contextId={streamId} position="top-center" maxDisplay={3} />
      
      {/* Video Stream Area */}
      <div className="relative h-full w-full">
        {/* Mock Video Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-gray-900 to-pink-900 flex items-center justify-center">
          <div className="text-center">
            <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-purple-500">
              <AvatarImage src={hostAvatar} />
              <AvatarFallback className="bg-purple-600 text-white text-4xl">
                {hostName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <VideoIcon className="w-16 h-16 text-white/30 mx-auto" />
            <p className="text-white/50 mt-2">Live Stream Video</p>
          </div>
        </div>

        {/* Top Overlay - Stream Info */}
        <div className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex items-center justify-between">
            {/* Host Info */}
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10 border-2 border-purple-500">
                <AvatarImage src={hostAvatar} />
                <AvatarFallback className="bg-purple-600 text-white">
                  {hostName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white text-sm">{hostName}</h3>
                  <Badge className="bg-red-600 text-white text-xs px-2 py-0 animate-pulse">
                    LIVE
                  </Badge>
                </div>
                <p className="text-xs text-gray-300 truncate max-w-[200px]">{title}</p>
              </div>
            </div>

            {/* Follow & Close */}
            <div className="flex items-center gap-2">
              {!isHost && (
                <Button
                  onClick={handleFollow}
                  size="sm"
                  className={`h-8 ${
                    isFollowing
                      ? 'bg-gray-700 text-white'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  }`}
                >
                  {isFollowing ? (
                    <>
                      <UserPlus className="w-3 h-3 mr-1" />
                      Following
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3 h-3 mr-1" />
                      Follow
                    </>
                  )}
                </Button>
              )}
              <Button
                onClick={onClose}
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 bg-black/30 hover:bg-black/50 text-white"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1 text-white text-xs bg-black/30 rounded-full px-2 py-1">
              <Eye className="w-3 h-3" />
              <span>{totalViewers.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1 text-white text-xs bg-black/30 rounded-full px-2 py-1">
              <Heart className="w-3 h-3 fill-current text-pink-500" />
              <span>{totalLikes.toLocaleString()}</span>
            </div>
            <Button
              onClick={() => setShowViewersList(!showViewersList)}
              size="sm"
              variant="ghost"
              className="h-6 text-xs bg-black/30 hover:bg-black/50 text-white px-2"
            >
              <Users className="w-3 h-3 mr-1" />
              Viewers
            </Button>
          </div>
        </div>

        {/* Right Side - Action Buttons */}
        <div className="absolute right-3 bottom-32 flex flex-col gap-3">
          {/* Like Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleLike}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-900/60 via-gray-900/60 to-pink-900/60 backdrop-blur flex flex-col items-center justify-center text-white hover:bg-black/60 transition-colors border border-purple-500/30"
          >
            <Heart className="w-6 h-6 text-pink-500 fill-current" />
            <span className="text-[10px] mt-1">{totalLikes > 1000 ? `${(totalLikes / 1000).toFixed(1)}K` : totalLikes}</span>
          </motion.button>

          {/* Chat Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-900/60 via-gray-900/60 to-pink-900/60 backdrop-blur flex flex-col items-center justify-center text-white border border-purple-500/30"
          >
            <MessageCircle className="w-6 h-6 text-purple-400" />
            <span className="text-[10px] mt-1">Chat</span>
          </motion.button>

          {/* Video Toggle (Host and Viewer) */}
          {isHost && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsCameraOn(!isCameraOn)}
              className={`w-12 h-12 rounded-full backdrop-blur flex items-center justify-center text-white transition-all border ${
                isCameraOn 
                  ? 'bg-gradient-to-br from-purple-900/60 via-gray-900/60 to-pink-900/60 border-purple-500/30' 
                  : 'bg-red-600 border-red-700'
              }`}
            >
              {isCameraOn ? <VideoIcon className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
            </motion.button>
          )}

          {/* Audio Toggle (Host and Viewer) */}
          {isHost && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMicOn(!isMicOn)}
              className={`w-12 h-12 rounded-full backdrop-blur flex items-center justify-center text-white transition-all border ${
                isMicOn 
                  ? 'bg-gradient-to-br from-purple-900/60 via-gray-900/60 to-pink-900/60 border-purple-500/30' 
                  : 'bg-red-600 border-red-700'
              }`}
            >
              {isMicOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
            </motion.button>
          )}

          {/* Gift Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowGiftPanel(!showGiftPanel)}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-900/60 via-gray-900/60 to-pink-900/60 backdrop-blur flex flex-col items-center justify-center text-white hover:bg-black/60 transition-colors border border-purple-500/30"
          >
            <Gift className="w-6 h-6 text-yellow-500" />
            <span className="text-[10px] mt-1">Gift</span>
          </motion.button>

          {/* Gift Store Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => toast.info('Gift Store coming soon!')}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-900/60 via-gray-900/60 to-pink-900/60 backdrop-blur flex flex-col items-center justify-center text-white hover:bg-black/60 transition-colors border border-purple-500/30"
          >
            <Store className="w-6 h-6 text-cyan-400" />
            <span className="text-[9px] mt-1">Store</span>
          </motion.button>

          {/* Gift Market Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => toast.info('Gift Market coming soon!')}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-900/60 via-gray-900/60 to-pink-900/60 backdrop-blur flex flex-col items-center justify-center text-white hover:bg-black/60 transition-colors border border-purple-500/30"
          >
            <ShoppingBag className="w-6 h-6 text-emerald-400" />
            <span className="text-[9px] mt-1">Market</span>
          </motion.button>

          {/* Share Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => toast.success('Share link copied!')}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-900/60 via-gray-900/60 to-pink-900/60 backdrop-blur flex flex-col items-center justify-center text-white hover:bg-black/60 transition-colors border border-purple-500/30"
          >
            <Share2 className="w-6 h-6 text-blue-500" />
            <span className="text-[10px] mt-1">Share</span>
          </motion.button>

          {/* Sound Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMuted(!isMuted)}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-900/60 via-gray-900/60 to-pink-900/60 backdrop-blur flex items-center justify-center text-white hover:bg-black/60 transition-colors border border-purple-500/30"
          >
            {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Bottom - Live Chat */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent h-[280px] flex flex-col">
          {/* Chat Messages */}
          <div 
            ref={chatRef}
            className="flex-1 overflow-y-auto space-y-2 mb-3 custom-scrollbar-slim"
          >
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`flex items-start gap-2 ${
                    msg.userId === 'system' ? 'justify-center' : ''
                  }`}
                >
                  {msg.userId !== 'system' && (
                    <Avatar className="w-6 h-6 border border-purple-500 flex-shrink-0">
                      <AvatarImage src={msg.userAvatar} />
                      <AvatarFallback className="bg-purple-600 text-white text-xs">
                        {msg.userName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  
                  <div className={`flex-1 ${msg.userId === 'system' ? 'text-center' : ''}`}>
                    {msg.userId === 'system' ? (
                      <p className="text-xs text-yellow-400 bg-black/30 rounded-full px-3 py-1 inline-block">
                        {msg.message}
                      </p>
                    ) : msg.giftId ? (
                      <div className="bg-gradient-to-r from-yellow-600/80 to-orange-600/80 backdrop-blur rounded-lg px-3 py-2 inline-block">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white text-xs flex items-center gap-1">
                            {msg.isVIP && <Crown className="w-3 h-3 text-yellow-400" />}
                            {msg.userName}
                          </span>
                          <span className="text-white text-xs">{msg.message}</span>
                          <Badge className="bg-white/20 text-white text-xs">
                            {msg.giftValue} 💎
                          </Badge>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-black/40 backdrop-blur rounded-lg px-3 py-1.5 inline-block max-w-[80%]">
                        <div className="flex items-center gap-1 mb-0.5">
                          <span className="font-semibold text-white text-xs flex items-center gap-1">
                            {msg.isVIP && <Crown className="w-3 h-3 text-yellow-400" />}
                            {msg.userName}
                          </span>
                        </div>
                        <p className="text-white text-xs break-words">{msg.message}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Chat Input */}
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <Input
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Say something..."
                className="bg-black/60 border-purple-500/30 text-white placeholder:text-gray-400 h-10 pr-10"
              />
            </div>
            <Button
              onClick={handleSendMessage}
              size="sm"
              className="h-10 w-10 p-0 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Gift Panel */}
        <AnimatePresence>
          {showGiftPanel && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 via-gray-800 to-transparent rounded-t-3xl p-4 max-h-[50vh]"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <Gift className="w-5 h-5 text-yellow-500" />
                  Send Gift
                </h3>
                <Button
                  onClick={() => setShowGiftPanel(false)}
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-4 gap-3 overflow-y-auto max-h-[40vh] custom-scrollbar-slim">
                {AVAILABLE_GIFTS.map((gift) => (
                  <motion.button
                    key={gift.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSendGift(gift)}
                    className="flex flex-col items-center gap-2 p-3 bg-gray-800/50 hover:bg-purple-600/30 rounded-xl border border-gray-700 hover:border-purple-500 transition-all"
                  >
                    <span className="text-4xl">{gift.icon}</span>
                    <span className="text-xs text-white font-semibold truncate w-full text-center">
                      {gift.name}
                    </span>
                    <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs">
                      {gift.value} 💎
                    </Badge>
                  </motion.button>
                ))}
              </div>

              <div className="mt-4 text-center text-xs text-gray-400">
                Your Balance: <span className="text-purple-400 font-bold">{credits} 💎</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Viewers List */}
        <AnimatePresence>
          {showViewersList && (
            <motion.div
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              className="absolute top-0 right-0 bottom-0 w-80 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 border-l border-purple-500/30 p-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-500" />
                  Viewers ({viewers.length})
                </h3>
                <Button
                  onClick={() => setShowViewersList(false)}
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <ScrollArea className="h-[calc(100vh-100px)]">
                <div className="space-y-2">
                  {viewers.map((viewer) => (
                    <div
                      key={viewer.id}
                      className="flex items-center gap-3 p-2 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors"
                    >
                      <Avatar className="w-10 h-10 border border-purple-500">
                        <AvatarImage src={viewer.avatar} />
                        <AvatarFallback className="bg-purple-600 text-white">
                          {viewer.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-1">
                          <span className="text-white text-sm font-semibold">{viewer.name}</span>
                          {viewer.isVIP && <Crown className="w-3 h-3 text-yellow-400" />}
                        </div>
                        <p className="text-xs text-gray-400">
                          {Math.floor((Date.now() - viewer.joinedAt.getTime()) / 60000)}m ago
                        </p>
                      </div>
                      {isHost && (
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => handleKickUser(viewer.id)}
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-600"
                          >
                            <UserX className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleMakeAdmin(viewer.id)}
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0 text-blue-500 hover:text-blue-600"
                          >
                            <ShieldCheck className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}