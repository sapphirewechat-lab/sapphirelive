import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  Eye,
  Heart,
  Star,
  Crown,
  Radio,
  TrendingUp,
  Users,
  Gift,
  Sparkles,
  Filter,
  Search,
  Play,
  Flame,
  Zap
} from 'lucide-react';
import { Input } from '../ui/input';
import { toast } from 'sonner';

interface LiveStream {
  id: string;
  influencerId: string;
  influencerName: string;
  influencerAvatar: string;
  title: string;
  thumbnail: string;
  viewers: number;
  likes: number;
  duration: number;
  category: string;
  isVIP: boolean;
  tags: string[];
  earnings: number;
  topGifter?: {
    name: string;
    avatar: string;
    amount: number;
  };
}

interface LiveStreamBrowserProps {
  onJoinStream?: (streamId: string) => void;
}

export function LiveStreamBrowser({ onJoinStream }: LiveStreamBrowserProps) {
  const [streams, setStreams] = useState<LiveStream[]>([]);
  const [filteredStreams, setFilteredStreams] = useState<LiveStream[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'viewers' | 'trending' | 'new'>('viewers');

  const categories = [
    { id: 'all', name: 'All', icon: Radio },
    { id: 'chat', name: 'Just Chatting', icon: Users },
    { id: 'music', name: 'Music', icon: Sparkles },
    { id: 'gaming', name: 'Gaming', icon: Zap },
    { id: 'talent', name: 'Talent Show', icon: Star },
    { id: 'beauty', name: 'Beauty', icon: Heart },
  ];

  // Mock live streams
  const mockStreams: LiveStream[] = [
    {
      id: '1',
      influencerId: 'inf-1',
      influencerName: 'Emma Wilson',
      influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      title: 'Late Night Vibes 🌙 Come Chat!',
      thumbnail: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400',
      viewers: 2847,
      likes: 45620,
      duration: 3600,
      category: 'chat',
      isVIP: true,
      tags: ['Chill', 'Q&A', 'Fun'],
      earnings: 15000,
      topGifter: {
        name: 'Diamond King',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=king',
        amount: 8000
      }
    },
    {
      id: '2',
      influencerId: 'inf-2',
      influencerName: 'Sofia Garcia',
      influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia',
      title: 'Singing Your Requests 🎤✨',
      thumbnail: 'https://images.unsplash.com/photo-1516223725307-6f76b9ec8742?w=400',
      viewers: 5234,
      likes: 89340,
      duration: 7200,
      category: 'music',
      isVIP: true,
      tags: ['Singing', 'Live Music', 'Requests'],
      earnings: 32000,
      topGifter: {
        name: 'Music Lover',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=music',
        amount: 15000
      }
    },
    {
      id: '3',
      influencerId: 'inf-3',
      influencerName: 'Mia Chen',
      influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mia',
      title: 'Makeup Tutorial: Evening Glam 💄',
      thumbnail: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
      viewers: 1823,
      likes: 23450,
      duration: 1800,
      category: 'beauty',
      isVIP: false,
      tags: ['Makeup', 'Tutorial', 'Beauty'],
      earnings: 8500,
    },
    {
      id: '4',
      influencerId: 'inf-4',
      influencerName: 'Jessica Lee',
      influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jessica',
      title: 'PK Battle Challenge! 🔥 Help Me Win!',
      thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      viewers: 8942,
      likes: 145230,
      duration: 5400,
      category: 'chat',
      isVIP: true,
      tags: ['PK Battle', 'Interactive', 'Gifts'],
      earnings: 56000,
      topGifter: {
        name: 'Whale Supreme',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=whale',
        amount: 35000
      }
    },
    {
      id: '5',
      influencerId: 'inf-5',
      influencerName: 'Luna Park',
      influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=luna',
      title: 'Gaming Night: Fortnite Wins! 🎮',
      thumbnail: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400',
      viewers: 3456,
      likes: 34560,
      duration: 4200,
      category: 'gaming',
      isVIP: false,
      tags: ['Gaming', 'Fortnite', 'Pro'],
      earnings: 12000,
    },
    {
      id: '6',
      influencerId: 'inf-6',
      influencerName: 'Aria Rose',
      influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aria',
      title: 'Dance Performance + Lucky Draw 💃🎁',
      thumbnail: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400',
      viewers: 6789,
      likes: 98760,
      duration: 6000,
      category: 'talent',
      isVIP: true,
      tags: ['Dance', 'Lucky Draw', 'Giveaway'],
      earnings: 45000,
      topGifter: {
        name: 'Golden Supporter',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=golden',
        amount: 25000
      }
    },
    {
      id: '7',
      influencerId: 'inf-7',
      influencerName: 'Zara Kim',
      influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zara',
      title: 'Good Morning! Coffee & Chat ☕',
      thumbnail: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400',
      viewers: 1234,
      likes: 12340,
      duration: 900,
      category: 'chat',
      isVIP: false,
      tags: ['Morning', 'Chill', 'Coffee'],
      earnings: 3200,
    },
    {
      id: '8',
      influencerId: 'inf-8',
      influencerName: 'Nina Belle',
      influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nina',
      title: 'Multi-Guest Party Room! 🎉 Join Us!',
      thumbnail: 'https://images.unsplash.com/photo-1513721032312-6a18a42c8763?w=400',
      viewers: 4567,
      likes: 67890,
      duration: 3000,
      category: 'chat',
      isVIP: true,
      tags: ['Party', 'Multi-Guest', 'Fun'],
      earnings: 28000,
    },
  ];

  useEffect(() => {
    setStreams(mockStreams);
    setFilteredStreams(mockStreams);
  }, []);

  useEffect(() => {
    let filtered = [...streams];

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(stream => stream.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(stream =>
        stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stream.influencerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stream.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Sort
    switch (sortBy) {
      case 'viewers':
        filtered.sort((a, b) => b.viewers - a.viewers);
        break;
      case 'trending':
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case 'new':
        filtered.sort((a, b) => a.duration - b.duration);
        break;
    }

    setFilteredStreams(filtered);
  }, [searchQuery, selectedCategory, sortBy, streams]);

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const handleJoinStream = (stream: LiveStream) => {
    toast.success(`Joining ${stream.influencerName}'s live stream!`, {
      description: stream.title,
      duration: 2000
    });
    
    if (onJoinStream) {
      onJoinStream(stream.id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2"
          >
            Live Now
          </motion.h1>
          <p className="text-gray-400">
            {filteredStreams.length} influencers streaming • {streams.reduce((acc, s) => acc + s.viewers, 0).toLocaleString()} watching
          </p>
        </div>

        {/* Search Bar */}
        <Card className="bg-white/5 backdrop-blur-sm border-white/10">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search live streams, influencers, tags..."
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar-slim">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                className={`flex-shrink-0 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 border-none'
                    : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {category.name}
              </Button>
            );
          })}
        </div>

        {/* Sort Options */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              onClick={() => setSortBy('viewers')}
              size="sm"
              variant={sortBy === 'viewers' ? 'default' : 'ghost'}
              className={sortBy === 'viewers' ? 'bg-purple-600' : 'text-gray-400'}
            >
              <Eye className="w-4 h-4 mr-1" />
              Most Viewers
            </Button>
            <Button
              onClick={() => setSortBy('trending')}
              size="sm"
              variant={sortBy === 'trending' ? 'default' : 'ghost'}
              className={sortBy === 'trending' ? 'bg-purple-600' : 'text-gray-400'}
            >
              <TrendingUp className="w-4 h-4 mr-1" />
              Trending
            </Button>
            <Button
              onClick={() => setSortBy('new')}
              size="sm"
              variant={sortBy === 'new' ? 'default' : 'ghost'}
              className={sortBy === 'new' ? 'bg-purple-600' : 'text-gray-400'}
            >
              <Sparkles className="w-4 h-4 mr-1" />
              New
            </Button>
          </div>
        </div>

        {/* Live Streams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {filteredStreams.map((stream, index) => (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="group bg-white/5 backdrop-blur-sm border-white/10 hover:border-purple-500/50 transition-all duration-300 overflow-hidden cursor-pointer hover:scale-105">
                  <CardContent className="p-0">
                    {/* Thumbnail */}
                    <div className="relative aspect-[9/12] overflow-hidden">
                      <img
                        src={stream.thumbnail}
                        alt={stream.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400';
                        }}
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                      {/* Live Badge */}
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-red-600 text-white animate-pulse">
                          <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                          LIVE
                        </Badge>
                      </div>

                      {/* Viewer Count */}
                      <div className="absolute top-3 right-3">
                        <div className="bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                          <Eye className="w-3 h-3 text-white" />
                          <span className="text-white text-xs font-semibold">{formatNumber(stream.viewers)}</span>
                        </div>
                      </div>

                      {/* VIP Badge */}
                      {stream.isVIP && (
                        <div className="absolute top-12 right-3">
                          <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                            <Crown className="w-3 h-3 mr-1" />
                            VIP
                          </Badge>
                        </div>
                      )}

                      {/* Duration */}
                      <div className="absolute bottom-20 left-3">
                        <div className="bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
                          <span className="text-white text-xs font-semibold">{formatDuration(stream.duration)}</span>
                        </div>
                      </div>

                      {/* Influencer Info */}
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <div className="flex items-start gap-2 mb-2">
                          <Avatar className="w-10 h-10 border-2 border-white">
                            <AvatarImage src={stream.influencerAvatar} />
                            <AvatarFallback>{stream.influencerName[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-white font-bold text-sm line-clamp-2 mb-1">{stream.title}</h3>
                            <p className="text-gray-300 text-xs">{stream.influencerName}</p>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-2">
                          {stream.tags.slice(0, 2).map((tag, idx) => (
                            <Badge
                              key={idx}
                              className="bg-white/20 backdrop-blur-sm border-white/30 text-white text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Stats */}
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-pink-400">
                              <Heart className="w-3 h-3 fill-pink-400" />
                              <span className="font-semibold">{formatNumber(stream.likes)}</span>
                            </div>
                            {stream.topGifter && (
                              <div className="flex items-center gap-1 text-yellow-400">
                                <Gift className="w-3 h-3" />
                                <span className="font-semibold">{formatNumber(stream.topGifter.amount)}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Hover Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          onClick={() => handleJoinStream(stream)}
                          size="lg"
                          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full w-16 h-16"
                        >
                          <Play className="w-8 h-8 fill-white" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredStreams.length === 0 && (
          <div className="text-center py-20">
            <Radio className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-400 mb-2">No Live Streams Found</h3>
            <p className="text-gray-500">Try adjusting your filters or search query</p>
          </div>
        )}

        {/* Floating Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-4 right-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-4 shadow-2xl hidden md:block"
        >
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{filteredStreams.length}</div>
              <div className="text-xs text-white/80">Live Now</div>
            </div>
            <div className="w-px h-10 bg-white/30" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                {formatNumber(streams.reduce((acc, s) => acc + s.viewers, 0))}
              </div>
              <div className="text-xs text-white/80">Watching</div>
            </div>
            <div className="w-px h-10 bg-white/30" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                {formatNumber(streams.reduce((acc, s) => acc + s.likes, 0))}
              </div>
              <div className="text-xs text-white/80">Total Likes</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
