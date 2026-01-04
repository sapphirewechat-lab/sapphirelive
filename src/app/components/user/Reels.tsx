import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreVertical,
  Volume2,
  VolumeX,
  Play,
  Pause,
  User,
  Music,
  Sparkles,
  Gem,
  Crown,
  Verified,
  X,
  Gift,
  UserPlus,
  UserCheck
} from 'lucide-react';
import { useCredits } from '../../contexts/CreditsContext';
import { toast } from 'sonner';
import { ReelsPlusMenu } from '../ReelsPlusMenu';
import { TopRightHeader } from '../TopRightHeader';
import { SapphiresBalance } from '../SapphiresBalance';
import { ChametGiftStore } from '../ChametGiftStore';
import { EnhancedUserProfile } from '../EnhancedUserProfile';
import { EnhancedAgentProfile } from '../EnhancedAgentProfile';

interface Reel {
  id: string;
  influencerId: string;
  influencerName: string;
  influencerAvatar: string;
  influencerVerified: boolean;
  thumbnail: string;
  videoUrl?: string;
  caption: string;
  likes: number;
  comments: number;
  shares: number;
  music?: string;
  hashtags: string[];
  isVIP: boolean;
  views: number;
  duration: string;
}

const MOCK_REELS: Reel[] = [
  {
    id: '1',
    influencerId: 'inf1',
    influencerName: 'Sarah Johnson',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    influencerVerified: true,
    thumbnail: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    caption: 'Just vibing with my new dance routine! 💃✨ #dance #talent #sapphirelive',
    likes: 12450,
    comments: 324,
    shares: 156,
    music: 'Levitating - Dua Lipa',
    hashtags: ['dance', 'talent', 'sapphirelive'],
    isVIP: true,
    views: 45230,
    duration: '0:15'
  },
  {
    id: '2',
    influencerId: 'inf2',
    influencerName: 'Emma Wilson',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
    influencerVerified: true,
    thumbnail: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400',
    caption: 'Singing my heart out! 🎤❤️ Let me know what you think! #singing #music #live',
    likes: 8920,
    comments: 198,
    shares: 89,
    music: 'Original Audio',
    hashtags: ['singing', 'music', 'live'],
    isVIP: false,
    views: 28450,
    duration: '0:30'
  },
  {
    id: '3',
    influencerId: 'inf3',
    influencerName: 'Michael Chen',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
    influencerVerified: true,
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    caption: 'Magic tricks that will blow your mind! 🎩✨ #magic #talent #entertainment',
    likes: 15670,
    comments: 412,
    shares: 234,
    music: 'Mystery Vibes - Unknown',
    hashtags: ['magic', 'talent', 'entertainment'],
    isVIP: true,
    views: 62340,
    duration: '0:25'
  },
  {
    id: '4',
    influencerId: 'inf4',
    influencerName: 'Sofia Martinez',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia',
    influencerVerified: false,
    thumbnail: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400',
    caption: 'Quick makeup tutorial for that perfect glow! 💄✨ #makeup #beauty #tutorial',
    likes: 6540,
    comments: 145,
    shares: 67,
    music: 'Glamorous - Fergie',
    hashtags: ['makeup', 'beauty', 'tutorial'],
    isVIP: false,
    views: 19230,
    duration: '0:20'
  },
  {
    id: '5',
    influencerId: 'inf5',
    influencerName: 'Alex Rivera',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    influencerVerified: true,
    thumbnail: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    caption: 'Comedy sketch that will make you LOL! 😂🎭 #comedy #funny #entertainment',
    likes: 22340,
    comments: 678,
    shares: 423,
    music: 'Funny Sounds - Comedy Central',
    hashtags: ['comedy', 'funny', 'entertainment'],
    isVIP: true,
    views: 89560,
    duration: '0:18'
  },
  {
    id: '6',
    influencerId: 'inf6',
    influencerName: 'Olivia Brown',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=olivia',
    influencerVerified: true,
    thumbnail: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    caption: 'Yoga flow for a peaceful mind 🧘‍♀️☮️ #yoga #wellness #mindfulness',
    likes: 9870,
    comments: 234,
    shares: 123,
    music: 'Peaceful Meditation',
    hashtags: ['yoga', 'wellness', 'mindfulness'],
    isVIP: false,
    views: 34560,
    duration: '0:45'
  }
];

export function Reels() {
  const [currentReelIndex, setCurrentReelIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [likedReels, setLikedReels] = useState<Set<string>>(new Set());
  const [bookmarkedReels, setBookmarkedReels] = useState<Set<string>>(new Set());
  const [followedInfluencers, setFollowedInfluencers] = useState<Set<string>>(new Set());
  const [showComments, setShowComments] = useState(false);
  const [showSapphiresPurchase, setShowSapphiresPurchase] = useState(false);
  const [showGiftStore, setShowGiftStore] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showInfluencerProfile, setShowInfluencerProfile] = useState(false);
  const [selectedInfluencerId, setSelectedInfluencerId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { credits } = useCredits();

  const currentReel = MOCK_REELS[currentReelIndex];

  // Mock user for profile display
  const mockUser = {
    id: 'current-user-id',
    name: 'Current User',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=currentuser',
    email: 'user@sapphirelive.com',
    role: 'user' as const
  };

  // Handle scroll to next/previous reel
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY > 0 && currentReelIndex < MOCK_REELS.length - 1) {
        setCurrentReelIndex(prev => prev + 1);
      } else if (e.deltaY < 0 && currentReelIndex > 0) {
        setCurrentReelIndex(prev => prev - 1);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, [currentReelIndex]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' && currentReelIndex < MOCK_REELS.length - 1) {
        setCurrentReelIndex(prev => prev + 1);
      } else if (e.key === 'ArrowUp' && currentReelIndex > 0) {
        setCurrentReelIndex(prev => prev - 1);
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentReelIndex]);

  const handleLike = (reelId: string) => {
    setLikedReels(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reelId)) {
        newSet.delete(reelId);
        toast.success('Removed from likes');
      } else {
        newSet.add(reelId);
        toast.success('❤️ Liked!');
      }
      return newSet;
    });
  };

  const handleBookmark = (reelId: string) => {
    setBookmarkedReels(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reelId)) {
        newSet.delete(reelId);
        toast.success('Removed from bookmarks');
      } else {
        newSet.add(reelId);
        toast.success('📚 Bookmarked!');
      }
      return newSet;
    });
  };

  const handleShare = () => {
    toast.success('🔗 Link copied to clipboard!');
  };

  const handleComment = () => {
    setShowComments(true);
  };

  const handleFollow = (influencerId: string) => {
    setFollowedInfluencers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(influencerId)) {
        newSet.delete(influencerId);
        toast.success('Unfollowed');
      } else {
        newSet.add(influencerId);
        toast.success('✨ Following!');
      }
      return newSet;
    });
  };

  const handleInfluencerProfile = (influencerId: string) => {
    setSelectedInfluencerId(influencerId);
    setShowInfluencerProfile(true);
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div ref={containerRef} className="relative h-screen w-full bg-black overflow-hidden">
      {/* Hide Top Header for Reels - No Purchase Sapphires, Skin Market, Gift Store, Profile */}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentReel.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative h-screen w-full"
        >
          {/* Background Image/Video */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${currentReel.thumbnail})` }}
          >
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
          </div>

          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 p-3 flex items-center justify-between z-10">
            <h1 className="text-white font-bold text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              Reels
            </h1>
          </div>

          {/* Center - Play/Pause on tap */}
          <div
            className="absolute inset-0 flex items-center justify-center cursor-pointer"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            <AnimatePresence>
              {!isPlaying && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="bg-black/50 backdrop-blur rounded-full p-5"
                >
                  <Play className="w-12 h-12 text-white" fill="white" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Content */}
          <div className="absolute bottom-0 left-0 right-0 p-4 pb-6">
            <div className="flex items-end gap-3">
              {/* Left Side - Info */}
              <div className="flex-1 space-y-2">
                {/* Influencer Info */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 flex-1">
                    <Avatar 
                      onClick={() => handleInfluencerProfile(currentReel.influencerId)}
                      className="w-10 h-10 border-2 border-white cursor-pointer hover:scale-110 transition-transform"
                    >
                      <AvatarImage src={currentReel.influencerAvatar} />
                      <AvatarFallback>{currentReel.influencerName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-1.5">
                        <span 
                          onClick={() => handleInfluencerProfile(currentReel.influencerId)}
                          className="text-white font-bold hover:underline cursor-pointer"
                        >
                          {currentReel.influencerName}
                        </span>
                        {currentReel.influencerVerified && (
                          <Verified className="w-3.5 h-3.5 text-blue-500" fill="currentColor" />
                        )}
                        {currentReel.isVIP && (
                          <Crown className="w-3.5 h-3.5 text-yellow-400" />
                        )}
                      </div>
                      {/* Follow icon below name */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFollow(currentReel.influencerId);
                        }}
                        className="flex items-center gap-1 text-purple-400 text-[10px] font-medium mt-0.5 hover:text-purple-300 transition-colors"
                      >
                        {followedInfluencers.has(currentReel.influencerId) ? (
                          <>
                            <UserCheck className="w-2.5 h-2.5" />
                            <span>Following</span>
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-2.5 h-2.5" />
                            <span>Follow</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Caption */}
                <p className="text-white text-xs line-clamp-2">
                  {currentReel.caption}
                </p>

                {/* Hashtags */}
                <div className="flex flex-wrap gap-1.5">
                  {currentReel.hashtags.map((tag, index) => (
                    <span key={index} className="text-purple-400 text-xs font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Music */}
                {currentReel.music && (
                  <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur rounded-full px-2.5 py-1 max-w-fit">
                    <Music className="w-3 h-3 text-white" />
                    <span className="text-white text-xs">{currentReel.music}</span>
                  </div>
                )}

                {/* Stats */}
                <div className="flex items-center gap-3 text-white text-xs">
                  <span>{formatNumber(currentReel.views)} views</span>
                  <span>•</span>
                  <span>{currentReel.duration}</span>
                </div>
              </div>

              {/* Right Side - Actions */}
              <div className="flex flex-col items-center gap-4">
                {/* Gift - Above Likes */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowGiftStore(true)}
                  className="flex flex-col items-center gap-0.5"
                >
                  <motion.div 
                    className="w-10 h-10 bg-gradient-to-br from-yellow-500 via-orange-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{
                      boxShadow: [
                        '0 0 15px rgba(251, 191, 36, 0.5)',
                        '0 0 25px rgba(251, 191, 36, 0.8)',
                        '0 0 15px rgba(251, 191, 36, 0.5)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    <Gift className="w-5 h-5 text-white" />
                  </motion.div>
                  <span className="text-white text-[10px] font-medium">
                    Gift
                  </span>
                </motion.button>

                {/* Like */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleLike(currentReel.id)}
                  className="flex flex-col items-center gap-0.5"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    likedReels.has(currentReel.id)
                      ? 'bg-red-500'
                      : 'bg-white/20 backdrop-blur'
                  }`}>
                    <Heart
                      className={`w-5 h-5 ${
                        likedReels.has(currentReel.id) ? 'text-white' : 'text-white'
                      }`}
                      fill={likedReels.has(currentReel.id) ? 'white' : 'none'}
                    />
                  </div>
                  <span className="text-white text-[10px] font-medium">
                    {formatNumber(currentReel.likes + (likedReels.has(currentReel.id) ? 1 : 0))}
                  </span>
                </motion.button>

                {/* Comment */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleComment}
                  className="flex flex-col items-center gap-0.5"
                >
                  <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white text-[10px] font-medium">
                    {formatNumber(currentReel.comments)}
                  </span>
                </motion.button>

                {/* Share */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleShare}
                  className="flex flex-col items-center gap-0.5"
                >
                  <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                    <Send className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white text-[10px] font-medium">
                    {formatNumber(currentReel.shares)}
                  </span>
                </motion.button>

                {/* Bookmark */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleBookmark(currentReel.id)}
                  className="flex flex-col items-center gap-0.5"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    bookmarkedReels.has(currentReel.id)
                      ? 'bg-yellow-500'
                      : 'bg-white/20 backdrop-blur'
                  }`}>
                    <Bookmark
                      className={`w-5 h-5 text-white`}
                      fill={bookmarkedReels.has(currentReel.id) ? 'white' : 'none'}
                    />
                  </div>
                </motion.button>

                {/* More */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  className="flex flex-col items-center gap-0.5"
                >
                  <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                    <MoreVertical className="w-5 h-5 text-white" />
                  </div>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Right Side Controls */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2">
            {/* Mute/Unmute */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMuted(!isMuted)}
              className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-white" />
              ) : (
                <Volume2 className="w-4 h-4 text-white" />
              )}
            </motion.button>
          </div>

          {/* Progress Bar */}
          <div className="absolute top-12 left-0 right-0 px-3">
            <div className="w-full h-0.5 bg-white/20 backdrop-blur rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white"
                initial={{ width: '0%' }}
                animate={{ width: isPlaying ? '100%' : '0%' }}
                transition={{ duration: 15, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Hints */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-2 text-white/60 text-[10px] text-center">
        <p>Swipe up/down or use arrow keys to navigate • Tap to play/pause</p>
      </div>
    </div>
  );
}