import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Heart,
  X,
  Star,
  MapPin,
  Sparkles,
  Video,
  Undo,
  Phone,
  Zap,
  Crown,
  TrendingUp,
  Info,
  MessageCircle,
  Shield,
  Settings
} from 'lucide-react';
import { toast } from 'sonner';
import { useCall } from '../../contexts/CallContext';

interface RandomCallingProps {
  onStartCall: (agentId: string) => void;
}

interface Influencer {
  id: string;
  name: string;
  age: number;
  location: string;
  country: string;
  avatar: string;
  coverImage: string;
  bio: string;
  interests: string[];
  rating: number;
  totalCalls: number;
  isVIP: boolean;
  isVerified: boolean;
  distance: string;
  price: number;
  hasAgency: boolean; // New field to track if influencer is part of an agency
  agencyId?: string; // Agency ID if applicable
  agencyCommission?: number; // Agency commission percentage (if has agency)
  superLikePrice: number; // Price for super like (usually 2-3x regular price)
}

export function TinderStyleRandomCall({ onStartCall }: RandomCallingProps) {
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastAction, setLastAction] = useState<'like' | 'pass' | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [history, setHistory] = useState<Influencer[]>([]);
  const { initiateCall } = useCall();

  const mockInfluencers: Influencer[] = [
    {
      id: '1',
      name: 'Emma Wilson',
      age: 24,
      location: 'New York',
      country: 'USA 🇺🇸',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      coverImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
      bio: 'Love travel, music, and meeting new people! Let\\\'s chat and have fun! ✨',
      interests: ['Travel', 'Music', 'Photography', 'Dancing'],
      rating: 4.8,
      totalCalls: 1234,
      isVIP: true,
      isVerified: true,
      distance: '5 km away',
      price: 10,
      hasAgency: true,
      agencyId: 'agency-001',
      agencyCommission: 20,
      superLikePrice: 30
    },
    {
      id: '2',
      name: 'Sofia Garcia',
      age: 26,
      location: 'Barcelona',
      country: 'Spain 🇪🇸',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia',
      coverImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
      bio: 'Professional dancer and artist. Love connecting with creative souls! 💃',
      interests: ['Dance', 'Art', 'Food', 'Fashion'],
      rating: 4.9,
      totalCalls: 892,
      isVIP: false,
      isVerified: true,
      distance: '12 km away',
      price: 12,
      hasAgency: false, // Independent influencer
      superLikePrice: 36
    },
    {
      id: '3',
      name: 'Yuki Tanaka',
      age: 23,
      location: 'Tokyo',
      country: 'Japan 🇯🇵',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yuki',
      coverImage: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800',
      bio: 'Anime lover and gaming enthusiast! Let\\\'s talk about your favorite shows! 🎮',
      interests: ['Gaming', 'Anime', 'Cosplay', 'Technology'],
      rating: 4.7,
      totalCalls: 2156,
      isVIP: true,
      isVerified: true,
      distance: '8 km away',
      price: 15,
      hasAgency: true,
      agencyId: 'agency-002',
      agencyCommission: 15,
      superLikePrice: 45
    },
    {
      id: '4',
      name: 'Isabella Rose',
      age: 25,
      location: 'Paris',
      country: 'France 🇫🇷',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=isabella',
      coverImage: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800',
      bio: 'Fashion designer and lifestyle influencer. Passionate about style and beauty! 👗',
      interests: ['Fashion', 'Design', 'Beauty', 'Travel'],
      rating: 4.9,
      totalCalls: 3421,
      isVIP: true,
      isVerified: true,
      distance: '3 km away',
      price: 20,
      hasAgency: false, // Independent influencer
      superLikePrice: 60
    },
    {
      id: '5',
      name: 'Mia Rodriguez',
      age: 22,
      location: 'Miami',
      country: 'USA 🇺🇸',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mia',
      coverImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800',
      bio: 'Beach lover and fitness enthusiast! Let\\\'s stay motivated together! 🏖️',
      interests: ['Fitness', 'Beach', 'Yoga', 'Health'],
      rating: 4.6,
      totalCalls: 987,
      isVIP: false,
      isVerified: true,
      distance: '7 km away',
      price: 8,
      hasAgency: true,
      agencyId: 'agency-001',
      agencyCommission: 25,
      superLikePrice: 24
    },
  ];

  useEffect(() => {
    setInfluencers(mockInfluencers);
  }, []);

  const currentInfluencer = influencers[currentIndex];

  const handleLike = () => {
    if (!currentInfluencer) return;
    
    setLastAction('like');
    toast.success(`💖 You liked ${currentInfluencer.name}!`);
    
    // Move to next profile immediately after like
    setHistory([...history, currentInfluencer]);
    
    if (currentIndex < influencers.length - 1) {
      setCurrentIndex(currentIndex + 1);
      toast.info('Next profile loaded!');
    } else {
      toast.info('No more influencers available. Refreshing...');
      setTimeout(() => {
        setCurrentIndex(0);
        setHistory([]);
      }, 1000);
    }
  };
  
  // New function for initiating call with payment distribution
  const handleCall = async () => {
    if (!currentInfluencer) return;
    
    // Use the call dialog system
    initiateCall(
      {
        id: currentInfluencer.id,
        name: currentInfluencer.name,
        avatar: currentInfluencer.avatar
      },
      'video'
    );
  };

  const handlePass = () => {
    if (!currentInfluencer) return;
    
    setLastAction('pass');
    setHistory([...history, currentInfluencer]);
    
    if (currentIndex < influencers.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      toast.info('No more influencers available. Refreshing...');
      setTimeout(() => {
        setCurrentIndex(0);
        setHistory([]);
      }, 1000);
    }
  };

  const handleUndo = () => {
    if (history.length > 0) {
      const lastInfluencer = history[history.length - 1];
      setHistory(history.slice(0, -1));
      setCurrentIndex(Math.max(0, currentIndex - 1));
      toast.info('Undone! Going back...');
    }
  };
  
  // Super Like function with payment deduction and priority notification
  const handleSuperLike = async () => {
    if (!currentInfluencer) return;
    
    const superLikePrice = currentInfluencer.superLikePrice;
    
    // Calculate payment distribution (same as normal call but with super like price)
    let paymentBreakdown: {
      total: number;
      appShare: number;
      agencyShare?: number;
      influencerShare: number;
    };
    
    if (currentInfluencer.hasAgency && currentInfluencer.agencyId && currentInfluencer.agencyCommission) {
      // Payment flow: User → App → Agency → Influencer
      const appCommission = 30;
      const appShare = (superLikePrice * appCommission) / 100;
      const remainingAfterApp = superLikePrice - appShare;
      
      const agencyShare = (remainingAfterApp * currentInfluencer.agencyCommission) / 100;
      const influencerShare = remainingAfterApp - agencyShare;
      
      paymentBreakdown = {
        total: superLikePrice,
        appShare,
        agencyShare,
        influencerShare
      };
      
      // Server-side logging (hidden from user)
      console.log('💰 Super Like Payment Distribution (Agency Influencer):', {
        type: 'SUPER_LIKE',
        priority: 'HIGH',
        total: `${superLikePrice} Sapphires`,
        app: `${appShare.toFixed(2)} Sapphires (${appCommission}%)`,
        agency: `${agencyShare.toFixed(2)} Sapphires (${currentInfluencer.agencyCommission}%)`,
        influencer: `${influencerShare.toFixed(2)} Sapphires`,
        agencyId: currentInfluencer.agencyId,
        timestamp: new Date().toISOString()
      });
    } else {
      // Payment flow: User → App → Influencer (Independent)
      const appCommission = 30;
      const appShare = (superLikePrice * appCommission) / 100;
      const influencerShare = superLikePrice - appShare;
      
      paymentBreakdown = {
        total: superLikePrice,
        appShare,
        influencerShare
      };
      
      // Server-side logging (hidden from user)
      console.log('💰 Super Like Payment Distribution (Independent Influencer):', {
        type: 'SUPER_LIKE',
        priority: 'HIGH',
        total: `${superLikePrice} Sapphires`,
        app: `${appShare.toFixed(2)} Sapphires (${appCommission}%)`,
        influencer: `${influencerShare.toFixed(2)} Sapphires`,
        timestamp: new Date().toISOString()
      });
    }
    
    // Step 1: Deduct payment from user immediately
    toast.loading(`Processing ${superLikePrice} Sapphires...`, { duration: 1000 });
    
    setTimeout(() => {
      // Step 2: Show payment deducted
      toast.success(`⭐ ${superLikePrice} Sapphires deducted!`, {
        description: 'Super like sent with priority',
        duration: 2000
      });
      
      // Step 3: Send priority notification to influencer
      const notificationPayload = {
        type: 'SUPER_LIKE',
        priority: 'HIGH',
        influencerId: currentInfluencer.id,
        influencerName: currentInfluencer.name,
        userId: 'current-user-id', // This would be the actual logged-in user ID
        message: `You received a Super Like! 🌟 A user wants to connect with you on priority.`,
        action: 'CALL_USER_NOW',
        timestamp: new Date().toISOString(),
        expiresIn: 300000, // 5 minutes priority window
        sapphiresEarned: paymentBreakdown.influencerShare.toFixed(2)
      };
      
      console.log('🔔 Priority Notification Sent to Influencer:', notificationPayload);
      
      // Step 4: Show user confirmation and waiting state
      setTimeout(() => {
        toast.success(`🎯 Priority notification sent to ${currentInfluencer.name}!`, {
          description: 'They will call you within 5 minutes',
          duration: 4000
        });
        
        // Step 5: Simulate influencer calling back (in production, this would be real-time)
        setTimeout(() => {
          toast.info(`📞 ${currentInfluencer.name} is calling you back!`, {
            description: 'Click to answer...',
            duration: 10000
          });
          
          // Move to next profile after super like
          setHistory([...history, currentInfluencer]);
          
          if (currentIndex < influencers.length - 1) {
            setCurrentIndex(currentIndex + 1);
          } else {
            setCurrentIndex(0);
            setHistory([]);
          }
        }, 3000); // Simulate influencer response time
      }, 1000);
    }, 1000);
  };

  const SwipeableCard = ({ influencer, index }: { influencer: Influencer; index: number }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotate = useTransform(x, [-300, 0, 300], [-30, 0, 30]);
    const opacity = useTransform(x, [-300, -150, 0, 150, 300], [0, 1, 1, 1, 0]);

    const [exitX, setExitX] = useState(0);

    const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const threshold = 150;
      
      if (Math.abs(info.offset.x) > threshold) {
        if (info.offset.x > 0) {
          setExitX(1000);
          handleLike();
        } else {
          setExitX(-1000);
          handlePass();
        }
      }
    };

    return (
      <motion.div
        style={{
          x,
          y,
          rotate,
          opacity,
          position: 'absolute',
          width: '100%',
          height: '100%',
          cursor: 'grab',
        }}
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.7}
        onDragEnd={handleDragEnd}
        animate={exitX !== 0 ? { x: exitX } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        whileTap={{ cursor: 'grabbing' }}
      >
        <Card className="w-full h-full overflow-hidden border-4 border-white shadow-2xl">
          <CardContent className="p-0 relative h-full">
            {/* Cover Image */}
            <div className="relative h-full">
              <img
                src={influencer.coverImage}
                alt={influencer.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800`;
                }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              {/* Top Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <div className="flex gap-2">
                  {influencer.isVerified && (
                    <Badge className="bg-blue-500 text-white flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      Verified
                    </Badge>
                  )}
                  {influencer.isVIP && (
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      VIP
                    </Badge>
                  )}
                </div>
                <Badge className="bg-purple-600 text-white flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  {influencer.price} credits
                </Badge>
              </div>

              {/* Swipe Indicators */}
              <motion.div
                className="absolute top-1/4 left-12 transform -rotate-12"
                style={{
                  opacity: useTransform(x, [0, 150], [0, 1]),
                }}
              >
                <div className="text-6xl font-black text-green-500 border-8 border-green-500 px-8 py-4 rounded-2xl">
                  LIKE
                </div>
              </motion.div>

              <motion.div
                className="absolute top-1/4 right-12 transform rotate-12"
                style={{
                  opacity: useTransform(x, [-150, 0], [1, 0]),
                }}
              >
                <div className="text-6xl font-black text-red-500 border-8 border-red-500 px-8 py-4 rounded-2xl">
                  NOPE
                </div>
              </motion.div>

              {/* Profile Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-6 text-white z-10">
                {/* Name and Age */}
                <div className="flex items-end justify-between mb-2 md:mb-3">
                  <div>
                    <h2 className="text-2xl md:text-4xl font-bold mb-0.5 md:mb-1">
                      {influencer.name}, {influencer.age}
                    </h2>
                    <div className="flex items-center gap-1.5 md:gap-2 text-sm md:text-lg mb-1 md:mb-2">
                      <MapPin className="w-4 h-4 md:w-5 md:h-5" />
                      <span>{influencer.location} • {influencer.distance}</span>
                    </div>
                  </div>
                  <Button
                    size="lg"
                    className="rounded-full w-10 h-10 md:w-14 md:h-14 bg-white/20 hover:bg-white/30 backdrop-blur-md border-2 border-white/50 p-0"
                    onClick={() => toast.info('Profile details coming soon!')}
                  >
                    <Info className="w-4 h-4 md:w-6 md:h-6" />
                  </Button>
                </div>

                {/* Bio */}
                <p className="text-sm md:text-lg mb-2 md:mb-4 line-clamp-2">{influencer.bio}</p>

                {/* Stats */}
                <div className="flex items-center gap-2 md:gap-4 mb-2 md:mb-4 text-xs md:text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{influencer.rating}</span>
                  </div>
                  <div className="w-1 h-3 md:h-4 bg-white/30 rounded" />
                  <div className="flex items-center gap-1">
                    <Video className="w-3 h-3 md:w-4 md:h-4" />
                    <span>{influencer.totalCalls.toLocaleString()} calls</span>
                  </div>
                  <div className="w-1 h-3 md:h-4 bg-white/30 rounded" />
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
                    <span>Trending</span>
                  </div>
                </div>

                {/* Interests */}
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {influencer.interests.map((interest, idx) => (
                    <Badge
                      key={idx}
                      className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs"
                    >
                      <Sparkles className="w-2.5 h-2.5 md:w-3 md:h-3 mr-1" />
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 py-4 md:py-8 px-4 overflow-y-auto custom-scrollbar-slim max-h-screen">
      <div className="max-w-md mx-auto space-y-3 md:space-y-6">
        {/* Header */}
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-black bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-1 md:mb-2"
          >
            Sapphire Match
          </motion.h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Swipe to find your perfect video call match
          </p>
        </div>

        {/* Stats Header - HIDDEN as per requirements */}
        {/* <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-3 md:p-4 shadow-lg"
        >
          <div className="flex items-center justify-around">
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-600">{influencers.length - currentIndex}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Available</div>
            </div>
            <div className="w-px h-10 bg-gray-200 dark:bg-gray-700" />
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{history.length}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Viewed</div>
            </div>
            <div className="w-px h-10 bg-gray-200 dark:bg-gray-700" />
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">8.4K</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Online</div>
            </div>
          </div>
        </motion.div> */}

        {/* Card Stack Container */}
        <div className="relative" style={{ height: '500px' }}>
          <AnimatePresence>
            {influencers.slice(currentIndex, currentIndex + 3).map((influencer, index) => (
              <motion.div
                key={influencer.id}
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  zIndex: influencers.length - index,
                }}
                initial={false}
                animate={{
                  scale: 1 - index * 0.05,
                  y: index * 10,
                  opacity: 1 - index * 0.3,
                }}
              >
                {index === 0 ? (
                  <SwipeableCard influencer={influencer} index={currentIndex + index} />
                ) : (
                  <Card className="w-full h-full overflow-hidden border-4 border-white shadow-xl">
                    <CardContent className="p-0 relative h-full">
                      <img
                        src={influencer.coverImage}
                        alt={influencer.name}
                        className="w-full h-full object-cover blur-sm"
                        onError={(e) => {
                          e.currentTarget.src = `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800`;
                        }}
                      />
                      <div className="absolute inset-0 bg-black/50" />
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty State */}
          {influencers.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Sparkles className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 dark:text-gray-400">Loading influencers...</p>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons - Tinder Style - More Compact on Mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-2 md:gap-6"
        >
          {/* Undo Button */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button
              onClick={handleUndo}
              disabled={history.length === 0}
              className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-yellow-100 hover:bg-yellow-200 dark:bg-yellow-900/20 dark:hover:bg-yellow-900/30 disabled:opacity-30 shadow-lg p-0"
            >
              <Undo className="w-4 h-4 md:w-6 md:h-6 text-yellow-600" />
            </Button>
          </motion.div>

          {/* Pass Button */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
          >
            <Button
              onClick={handlePass}
              disabled={!currentInfluencer}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white hover:bg-red-50 dark:bg-gray-800 dark:hover:bg-red-900/20 shadow-2xl border-2 md:border-4 border-red-500 p-0"
            >
              <X className="w-6 h-6 md:w-8 md:h-8 text-red-500" />
            </Button>
          </motion.div>

          {/* Like Button */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
          >
            <Button
              onClick={handleLike}
              disabled={!currentInfluencer}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white hover:bg-green-50 dark:bg-gray-800 dark:hover:bg-green-900/20 shadow-2xl border-2 md:border-4 border-green-500 p-0"
            >
              <Heart className="w-6 h-6 md:w-8 md:h-8 text-green-500 fill-green-500" />
            </Button>
          </motion.div>

          {/* Super Like Button */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              onClick={handleSuperLike}
              disabled={!currentInfluencer}
              className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 shadow-lg p-0"
            >
              <Star className="w-4 h-4 md:w-6 md:h-6 text-blue-600 fill-blue-600" />
            </Button>
          </motion.div>

          {/* Call Button - Replaced Settings */}
          <motion.div 
            whileHover={{ scale: 1.15 }} 
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: [
                '0 0 20px rgba(168, 85, 247, 0.4)',
                '0 0 40px rgba(168, 85, 247, 0.6)',
                '0 0 20px rgba(168, 85, 247, 0.4)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Button
              onClick={handleCall}
              disabled={!currentInfluencer}
              className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-2xl border-2 border-white p-0"
              title="Start Video Call"
            >
              <Phone className="w-4 h-4 md:w-6 md:h-6 text-white" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Help Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-sm text-gray-600 dark:text-gray-400"
        >
          <p>Swipe right to like • Swipe left to pass • Click 📞 to call • Click ⭐ to super like</p>
        </motion.div>
      </div>
    </div>
  );
}