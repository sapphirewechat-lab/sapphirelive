import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import {
  Radio,
  Eye,
  Search,
  Crown,
  Play,
  Star,
  Heart,
  Flame,
  Sparkles,
  Users,
  Filter,
  Grid3x3,
  List,
  TrendingUp,
  Clock,
  Gift,
  MessageCircle
} from 'lucide-react';
import { useCredits } from '../../contexts/CreditsContext';
import { useSapphires } from '../../contexts/SapphiresContext';
import { toast } from 'sonner';
import { LiveStreamViewer } from '../LiveStreamViewer';

interface LiveStream {
  id: string;
  hostName: string;
  hostAvatar: string;
  title: string;
  description: string;
  viewers: number;
  fee: number;
  isVIP: boolean;
  collaborators: { name: string; avatar: string }[];
  duration: string;
  category: string;
  tags: string[];
  thumbnail?: string;
}

interface PremiumLiveStreamsProps {
  onJoinStream?: (streamId: string) => void;
}

export function PremiumLiveStreams({ onJoinStream }: PremiumLiveStreamsProps) {
  const { credits } = useCredits();
  const { balance } = useSapphires();
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteStreams, setFavoriteStreams] = useState<Set<string>>(new Set(['1', '5']));
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'trending' | 'new' | 'vip'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeStream, setActiveStream] = useState<LiveStream | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const liveStreams: LiveStream[] = [
    {
      id: '1',
      hostName: 'Sarah Johnson',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      title: 'Evening Chat & Q&A Session',
      description: 'Join me for a fun evening chat! Taking questions and requests.',
      viewers: 2340,
      fee: 10,
      isVIP: true,
      collaborators: [
        { name: 'Emma', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma' },
      ],
      duration: '45:32',
      category: 'Entertainment',
      tags: ['Trending', 'Hot']
    },
    {
      id: '2',
      hostName: 'Emma Wilson',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      title: 'Late Night Talk Show',
      description: 'Comedy, stories, and good vibes only! 🎭',
      viewers: 1560,
      fee: 15,
      isVIP: false,
      collaborators: [
        { name: 'Michael', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael' },
        { name: 'Sofia', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia' },
      ],
      duration: '1:12:05',
      category: 'Comedy',
      tags: ['Popular']
    },
    {
      id: '3',
      hostName: 'Alex Turner',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      title: 'Party Time Live 🎉',
      description: 'Dance, music and great vibes!',
      viewers: 4450,
      fee: 15,
      isVIP: true,
      collaborators: [
        { name: 'Lisa', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisa' },
        { name: 'Mike', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike' },
      ],
      duration: '1:05:22',
      category: 'Music',
      tags: ['Trending', 'VIP']
    },
    {
      id: '4',
      hostName: 'Jessica Davis',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jessica',
      title: 'Game Night Live',
      description: 'Playing games and having fun with viewers!',
      viewers: 3120,
      fee: 12,
      isVIP: false,
      collaborators: [],
      duration: '32:18',
      category: 'Gaming',
      tags: ['Hot']
    },
    {
      id: '5',
      hostName: 'Rachel Green',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rachel',
      title: 'Just Chatting & Vibing',
      description: 'Let\'s talk about everything!',
      viewers: 1870,
      fee: 8,
      isVIP: false,
      collaborators: [],
      duration: '28:11',
      category: 'Talk Show',
      tags: ['New']
    },
    {
      id: '6',
      hostName: 'Tom Richards',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tom',
      title: 'Stand-Up Comedy Night',
      description: 'Fresh jokes and improv comedy!',
      viewers: 1980,
      fee: 10,
      isVIP: false,
      collaborators: [],
      duration: '28:45',
      category: 'Comedy',
      tags: ['Popular']
    }
  ];

  const categories = [
    { id: 'all', label: 'All Streams', icon: Radio, count: liveStreams.length },
    { id: 'trending', label: 'Trending', icon: Flame, count: liveStreams.filter(s => s.tags.includes('Trending')).length },
    { id: 'new', label: 'New', icon: Sparkles, count: liveStreams.filter(s => s.tags.includes('New')).length },
    { id: 'vip', label: 'VIP Only', icon: Crown, count: liveStreams.filter(s => s.isVIP).length }
  ];

  const filteredStreams = liveStreams.filter(stream => {
    if (searchQuery && !stream.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !stream.hostName.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedCategory === 'vip' && !stream.isVIP) return false;
    if (selectedCategory === 'trending' && !stream.tags.includes('Trending')) return false;
    if (selectedCategory === 'new' && !stream.tags.includes('New')) return false;
    return true;
  });

  const toggleFavorite = (streamId: string) => {
    setFavoriteStreams(prev => {
      const newSet = new Set(prev);
      if (newSet.has(streamId)) {
        newSet.delete(streamId);
        toast.success('Removed from favorites');
      } else {
        newSet.add(streamId);
        toast.success('Added to favorites');
      }
      return newSet;
    });
  };

  const handleJoinStream = (stream: LiveStream) => {
    if (balance >= stream.fee) {
      setActiveStream(stream);
      onJoinStream?.(stream.id);
    } else {
      toast.error(`You need ${stream.fee} 💎 to join this stream`);
    }
  };

  if (activeStream) {
    return (
      <LiveStreamViewer
        streamId={activeStream.id}
        hostName={activeStream.hostName}
        hostAvatar={activeStream.hostAvatar}
        streamTitle={activeStream.title}
        streamDescription={activeStream.description}
        viewerCount={activeStream.viewers}
        onLeave={() => setActiveStream(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 md:mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-white via-red-200 to-pink-200 bg-clip-text text-transparent mb-2 flex items-center gap-3">
                <Radio className="w-8 h-8 md:w-12 md:h-12 text-red-500 animate-pulse" />
                Live Streams
              </h1>
              <p className="text-purple-200/80 text-sm md:text-base">
                Watch live broadcasts from amazing influencers
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-4 md:px-6 py-3 md:py-4 shadow-2xl"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-yellow-400" />
                <div>
                  <p className="text-xs text-purple-200/60">Your Balance</p>
                  <p className="text-xl md:text-2xl font-black text-white">{balance} 💎</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 md:mb-8"
        >
          <div className="flex flex-col md:flex-row gap-3 md:gap-4 mb-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-300/60" />
              <Input
                placeholder="Search live streams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 h-12 md:h-14 bg-white/10 backdrop-blur-xl border-white/20 text-white placeholder:text-purple-300/60 rounded-2xl focus:border-purple-400 focus:ring-purple-400/20"
              />
            </div>

            {/* View Toggle */}
            <div className="hidden md:flex bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className={`${viewMode === 'grid' ? 'bg-purple-600' : 'bg-transparent'} text-white`}
              >
                <Grid3x3 className="w-5 h-5" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className={`${viewMode === 'list' ? 'bg-purple-600' : 'bg-transparent'} text-white`}
              >
                <List className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 md:gap-3 mb-6 md:mb-8 overflow-x-auto pb-2 hide-scrollbar"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id as any)}
                className={`flex-shrink-0 h-12 px-4 md:px-6 rounded-2xl transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white border-0 shadow-lg'
                    : 'bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20'
                }`}
              >
                <Icon className="w-5 h-5 mr-2" />
                {category.label}
                <Badge className="ml-2 bg-white/20">{category.count}</Badge>
              </Button>
            );
          })}
        </motion.div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-purple-200/80 text-sm md:text-base">
            {filteredStreams.length} stream{filteredStreams.length !== 1 ? 's' : ''} live now
          </p>
        </div>

        {/* Live Streams Grid */}
        <div className={`grid gap-4 md:gap-6 ${
          viewMode === 'grid'
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-1'
        }`}>
          <AnimatePresence mode="popLayout">
            {filteredStreams.map((stream, index) => (
              <motion.div
                key={stream.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => handleJoinStream(stream)}
                className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl relative group cursor-pointer ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                {/* Live Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <Badge className="bg-red-600 text-white border-0 shadow-lg animate-pulse">
                    <Radio className="w-3 h-3 mr-1" />
                    LIVE
                  </Badge>
                </div>

                {/* VIP Badge */}
                {stream.isVIP && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 shadow-lg">
                      <Crown className="w-3 h-3 mr-1" />
                      VIP
                    </Badge>
                  </div>
                )}

                {/* Thumbnail Section */}
                <div className={`relative ${viewMode === 'list' ? 'w-64 flex-shrink-0' : ''}`}>
                  <div className={`relative ${viewMode === 'grid' ? 'aspect-video' : 'h-full'}`}>
                    <Avatar className="w-full h-full rounded-none">
                      <AvatarImage src={stream.hostAvatar} alt={stream.hostName} className="object-cover" />
                      <AvatarFallback>{stream.hostName[0]}</AvatarFallback>
                    </Avatar>

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    {/* Viewer Count */}
                    <div className="absolute bottom-3 left-3">
                      <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        <Eye className="w-4 h-4 text-red-500" />
                        <span className="text-white text-sm font-bold">{stream.viewers.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="absolute bottom-3 right-3">
                      <div className="flex items-center gap-1 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        <Clock className="w-3 h-3 text-white" />
                        <span className="text-white text-xs font-medium">{stream.duration}</span>
                      </div>
                    </div>

                    {/* Play Overlay - Show on Hover */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 bg-gradient-to-r from-red-600 to-pink-600 rounded-full flex items-center justify-center shadow-2xl"
                      >
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-4 md:p-5 flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-black text-white text-base md:text-lg mb-1 line-clamp-1">
                        {stream.title}
                      </h3>
                      <p className="text-purple-200/70 text-sm mb-1">{stream.hostName}</p>
                      <Badge className="bg-purple-500/30 text-purple-200 border-0 text-xs">
                        {stream.category}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(stream.id);
                      }}
                      className="text-white hover:bg-white/10 rounded-full flex-shrink-0"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favoriteStreams.has(stream.id)
                            ? 'fill-red-500 text-red-500'
                            : ''
                        }`}
                      />
                    </Button>
                  </div>

                  <p className="text-purple-200/80 text-sm mb-3 line-clamp-2">
                    {stream.description}
                  </p>

                  {/* Collaborators */}
                  {stream.collaborators.length > 0 && (
                    <div className="flex items-center gap-2 mb-3">
                      <Users className="w-4 h-4 text-purple-300" />
                      <div className="flex -space-x-2">
                        {stream.collaborators.map((collab, i) => (
                          <Avatar key={i} className="w-6 h-6 border-2 border-gray-900">
                            <AvatarImage src={collab.avatar} />
                            <AvatarFallback>{collab.name[0]}</AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <span className="text-xs text-purple-200/70">
                        +{stream.collaborators.length} co-host{stream.collaborators.length > 1 ? 's' : ''}
                      </span>
                    </div>
                  )}

                  {/* Join Button */}
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleJoinStream(stream);
                    }}
                    className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white h-10 rounded-xl font-bold"
                  >
                    <Play className="w-4 h-4 mr-2 fill-white" />
                    Join • {stream.fee} 💎
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredStreams.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12 max-w-md mx-auto">
              <Radio className="w-16 h-16 text-purple-300/50 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No Live Streams</h3>
              <p className="text-purple-200/70 mb-6">
                No streams match your search. Try different keywords!
              </p>
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white"
              >
                View All Streams
              </Button>
            </div>
          </motion.div>
        )}
      </div>

      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
