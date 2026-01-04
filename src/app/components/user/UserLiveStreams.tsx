import { useState, useRef } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import {
  Radio,
  Eye,
  Search,
  Crown,
  Clock,
  Coins,
  Play,
  Star,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Heart,
} from 'lucide-react';
import { useCredits } from '../../contexts/CreditsContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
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
}

interface UserLiveStreamsProps {
  onJoinStream?: (streamId: string) => void;
}

export function UserLiveStreams({ onJoinStream }: UserLiveStreamsProps) {
  const { credits, deductCredits } = useCredits();
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteStreams, setFavoriteStreams] = useState<Set<string>>(new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [activeStream, setActiveStream] = useState<LiveStream | null>(null);

  const liveStreams: LiveStream[] = [
    {
      id: '1',
      hostName: 'Sarah Johnson',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      title: 'Evening Chat & Q&A Session',
      description: 'Join me for a fun evening chat! Taking questions and requests.',
      viewers: 234,
      fee: 10,
      isVIP: true,
      collaborators: [
        { name: 'Emma', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma' },
      ],
      duration: '45:32',
      category: 'Entertainment'
    },
    {
      id: '5',
      hostName: 'Jessica Davis',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jessica',
      title: 'Game Night Live',
      description: 'Playing games and having fun with viewers!',
      viewers: 312,
      fee: 12,
      isVIP: false,
      collaborators: [],
      duration: '32:18',
      category: 'Entertainment'
    },
    {
      id: '7',
      hostName: 'Alex Turner',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      title: 'Party Time Live',
      description: 'Dance, music and great vibes!',
      viewers: 445,
      fee: 15,
      isVIP: true,
      collaborators: [
        { name: 'Lisa', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisa' },
        { name: 'Mike', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike' },
      ],
      duration: '1:05:22',
      category: 'Entertainment'
    },
    {
      id: '8',
      hostName: 'Rachel Green',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rachel',
      title: 'Just Chatting & Vibing',
      description: 'Lets talk about everything!',
      viewers: 187,
      fee: 8,
      isVIP: false,
      collaborators: [],
      duration: '28:11',
      category: 'Entertainment'
    },
    {
      id: '2',
      hostName: 'Emma Wilson',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      title: 'Late Night Talk Show',
      description: 'Comedy, stories, and good vibes only! 🎭',
      viewers: 156,
      fee: 15,
      isVIP: false,
      collaborators: [
        { name: 'Michael', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael' },
        { name: 'Sofia', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia' },
      ],
      duration: '1:12:05',
      category: 'Comedy'
    },
    {
      id: '6',
      hostName: 'Tom Richards',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tom',
      title: 'Stand-Up Comedy Night',
      description: 'Fresh jokes and improv comedy!',
      viewers: 198,
      fee: 10,
      isVIP: false,
      collaborators: [],
      duration: '28:45',
      category: 'Comedy'
    },
    {
      id: '9',
      hostName: 'Chris Rock',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chris',
      title: 'Improv Comedy Show',
      description: 'Spontaneous comedy with audience participation!',
      viewers: 267,
      fee: 18,
      isVIP: true,
      collaborators: [
        { name: 'Jerry', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jerry' },
      ],
      duration: '47:33',
      category: 'Comedy'
    },
    {
      id: '10',
      hostName: 'Kevin Hart',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kevin',
      title: 'Funny Stories Time',
      description: 'Real life stories that will make you laugh!',
      viewers: 523,
      fee: 20,
      isVIP: true,
      collaborators: [],
      duration: '55:12',
      category: 'Comedy'
    },
    {
      id: '3',
      hostName: 'Michael Chen',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
      title: 'Music & Chill Session',
      description: 'Playing your favorite songs and taking requests 🎵',
      viewers: 89,
      fee: 8,
      isVIP: false,
      collaborators: [],
      duration: '23:15',
      category: 'Music'
    },
    {
      id: '11',
      hostName: 'DJ Luna',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=luna',
      title: 'Electronic Dance Mix',
      description: 'Best EDM tracks and live mixing!',
      viewers: 678,
      fee: 12,
      isVIP: false,
      collaborators: [
        { name: 'Max', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=max' },
      ],
      duration: '1:34:22',
      category: 'Music'
    },
    {
      id: '12',
      hostName: 'Jazz Quartet',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jazz',
      title: 'Live Jazz Performance',
      description: 'Smooth jazz for your evening',
      viewers: 234,
      fee: 15,
      isVIP: true,
      collaborators: [
        { name: 'Sam', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sam' },
        { name: 'Nina', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nina' },
      ],
      duration: '42:08',
      category: 'Music'
    },
    {
      id: '4',
      hostName: 'Sofia Martinez',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia',
      title: 'Exclusive VIP Stream',
      description: 'Private session for premium members only',
      viewers: 45,
      fee: 25,
      isVIP: true,
      collaborators: [],
      duration: '15:42',
      category: 'Exclusive'
    },
    {
      id: '13',
      hostName: 'Diamond Elite',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=diamond',
      title: 'VIP Members Only Party',
      description: 'Exclusive content for premium members',
      viewers: 89,
      fee: 30,
      isVIP: true,
      collaborators: [
        { name: 'Ruby', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ruby' },
      ],
      duration: '1:15:30',
      category: 'Exclusive'
    },
    {
      id: '14',
      hostName: 'Platinum Club',
      hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=platinum',
      title: 'Private VIP Experience',
      description: 'Ultra exclusive premium stream',
      viewers: 67,
      fee: 50,
      isVIP: true,
      collaborators: [],
      duration: '38:55',
      category: 'Exclusive'
    },
  ];

  const categories = ['Entertainment', 'Comedy', 'Music', 'Exclusive'];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Entertainment':
        return '🎬';
      case 'Comedy':
        return '😂';
      case 'Music':
        return '🎵';
      case 'Exclusive':
        return '💎';
      default:
        return '⭐';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Entertainment':
        return 'from-blue-500 to-cyan-500';
      case 'Comedy':
        return 'from-yellow-500 to-orange-500';
      case 'Music':
        return 'from-pink-500 to-purple-500';
      case 'Exclusive':
        return 'from-purple-600 to-pink-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getStreamsByCategory = (category: string) => {
    return liveStreams.filter(stream => {
      const matchesSearch = stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           stream.hostName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = stream.category === category;
      const matchesFavorites = !showFavoritesOnly || favoriteStreams.has(stream.id);
      return matchesSearch && matchesCategory && matchesFavorites;
    });
  };

  const handleJoinStream = (stream: LiveStream) => {
    if (credits < stream.fee) {
      toast.error(`Insufficient credits! You need ${stream.fee} credits to join this stream.`);
      return;
    }

    const success = deductCredits(stream.fee);
    if (success) {
      toast.success(`Joined ${stream.hostName}'s stream! ${stream.fee} credits deducted.`);
      setActiveStream(stream);
      if (onJoinStream) {
        onJoinStream(stream.id);
      }
    }
  };

  const handleCloseStream = () => {
    setActiveStream(null);
  };

  const toggleFavorite = (streamId: string) => {
    setFavoriteStreams(prev => {
      const newSet = new Set(prev);
      if (newSet.has(streamId)) {
        newSet.delete(streamId);
        toast.success('Removed from favorites');
      } else {
        newSet.add(streamId);
        toast.success('⭐ Added to favorites!');
      }
      return newSet;
    });
  };

  const scrollStreams = (category: string, direction: 'left' | 'right') => {
    const container = document.getElementById(`streams-scroll-${category}`);
    if (container) {
      const scrollAmount = 400;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const StreamCard = ({ stream }: { stream: LiveStream }) => (
    <Card className="overflow-hidden hover:shadow-xl transition-all relative flex-shrink-0 w-[160px] md:w-[200px]">
      {/* Favorite Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => toggleFavorite(stream.id)}
        className="absolute top-1.5 right-1.5 z-10 w-6 h-6 md:w-7 md:h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 transition-colors"
      >
        <Star 
          className={`w-2.5 h-2.5 md:w-3 md:h-3 ${
            favoriteStreams.has(stream.id) 
              ? 'text-yellow-400 fill-yellow-400' 
              : 'text-white'
          }`}
        />
      </motion.button>

      {/* Stream Thumbnail */}
      <div className="relative h-28 md:h-36 bg-gradient-to-br from-purple-600 to-blue-600">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <Avatar className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-0.5 border-2 border-white/30">
              <AvatarImage src={stream.hostAvatar} alt={stream.hostName} />
              <AvatarFallback>{stream.hostName[0]}</AvatarFallback>
            </Avatar>
            <p className="font-semibold text-[9px] md:text-[10px] hidden md:block px-2 truncate">{stream.hostName}</p>
          </div>
        </div>

        {/* Live Badge */}
        <Badge className="absolute top-1 left-1 bg-red-500 animate-pulse text-[8px] md:text-[9px] px-1 py-0 h-4">
          <Radio className="w-1.5 h-1.5 mr-0.5" />
          LIVE
        </Badge>

        {/* VIP Badge */}
        {stream.isVIP && (
          <Badge className="absolute top-1 right-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-[8px] md:text-[9px] px-1 py-0 h-4 flex items-center">
            <Crown className="w-1.5 h-1.5 mr-0.5" />
            VIP
          </Badge>
        )}

        {/* Viewers */}
        <div className="absolute bottom-1 left-1 bg-black/50 backdrop-blur-sm px-1 py-0.5 rounded text-white text-[8px] md:text-[9px] flex items-center gap-0.5">
          <Eye className="w-1.5 h-1.5" />
          {stream.viewers}
        </div>

        {/* Duration */}
        <div className="absolute bottom-1 right-1 bg-black/50 backdrop-blur-sm px-1 py-0.5 rounded text-white text-[8px] md:text-[9px] flex items-center gap-0.5">
          <Clock className="w-1.5 h-1.5" />
          {stream.duration}
        </div>
      </div>

      {/* Compact Info */}
      <div className="p-2">
        <h3 className="font-semibold text-[10px] md:text-xs line-clamp-1 mb-0.5">{stream.hostName}</h3>
        <p className="text-[9px] md:text-[10px] text-gray-600 line-clamp-1 mb-1.5">{stream.title}</p>
        
        {/* Collaborators - Desktop only */}
        {stream.collaborators.length > 0 && (
          <div className="hidden md:flex items-center gap-1 mb-1.5">
            <div className="flex -space-x-1">
              {stream.collaborators.slice(0, 2).map((collab, idx) => (
                <Avatar key={idx} className="w-3.5 h-3.5 border border-white">
                  <AvatarImage src={collab.avatar} alt={collab.name} />
                  <AvatarFallback className="text-[7px]">{collab.name[0]}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span className="text-[8px] text-gray-600">
              +{stream.collaborators.length}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            <Coins className="w-3 h-3 text-yellow-600" />
            <span className="font-bold text-xs">{stream.fee}</span>
          </div>
          <Button
            size="sm"
            onClick={() => handleJoinStream(stream)}
            disabled={credits < stream.fee}
            className="h-6 px-2 text-[10px] bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <Play className="w-2 h-2 mr-0.5" />
            Join
          </Button>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6 pb-4">
      {/* Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <Radio className="w-5 h-5 md:w-6 md:h-6 text-red-600" />
          Live Streams
        </h2>
        <p className="text-gray-600 text-sm mt-0.5">Join live broadcasts from your favorite influencers</p>
      </div>

      {/* Search and Favorites Toggle */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search streams or influencers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>
        <Button
          variant={showFavoritesOnly ? 'default' : 'outline'}
          onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          className={`h-9 text-sm ${showFavoritesOnly ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' : ''}`}
          size="sm"
        >
          <Star className={`w-3 h-3 mr-1.5 ${showFavoritesOnly ? 'fill-current' : ''}`} />
          Favorites {favoriteStreams.size > 0 && `(${favoriteStreams.size})`}
        </Button>
      </div>

      {/* Category Sections - All displayed vertically */}
      {categories.map((category) => {
        const categoryStreams = getStreamsByCategory(category);
        if (categoryStreams.length === 0) return null;

        return (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-3"
          >
            {/* Category Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${getCategoryColor(category)} flex items-center justify-center text-xl shadow-lg`}>
                  {getCategoryIcon(category)}
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold flex items-center gap-2">
                    {category}
                    <Badge variant="outline" className="text-[10px] h-5">
                      {categoryStreams.length} Live
                    </Badge>
                  </h3>
                  <p className="text-xs text-gray-600">Discover amazing {category.toLowerCase()} content</p>
                </div>
              </div>
              <Sparkles className={`w-5 h-5 bg-gradient-to-r ${getCategoryColor(category)} bg-clip-text text-transparent`} />
            </div>

            {/* Horizontal Scrollable Stream Row */}
            <div 
              className="relative group"
              onMouseEnter={() => setHoveredCategory(category)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Left Scroll Button */}
              <AnimatePresence>
                {hoveredCategory === category && categoryStreams.length > 4 && (
                  <motion.button
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    onClick={() => scrollStreams(category, 'left')}
                    className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 bg-gradient-to-r ${getCategoryColor(category)} rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform`}
                  >
                    <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Right Scroll Button */}
              <AnimatePresence>
                {hoveredCategory === category && categoryStreams.length > 4 && (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    onClick={() => scrollStreams(category, 'right')}
                    className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 bg-gradient-to-r ${getCategoryColor(category)} rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform`}
                  >
                    <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Streams Container with Custom Scrollbar */}
              <div 
                id={`streams-scroll-${category}`}
                className="flex gap-2.5 md:gap-3 overflow-x-auto scroll-smooth px-1 py-2 custom-scrollbar-slim"
                style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: `rgb(168, 85, 247) rgb(31, 41, 55)`
                }}
              >
                {categoryStreams.map((stream) => (
                  <StreamCard key={stream.id} stream={stream} />
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className={`h-0.5 rounded-full bg-gradient-to-r ${getCategoryColor(category)} opacity-20`}></div>
          </motion.div>
        );
      })}

      {/* Empty State */}
      {categories.every(cat => getStreamsByCategory(cat).length === 0) && (
        <Card>
          <CardContent className="py-10">
            <div className="text-center text-gray-600">
              <Radio className="w-10 h-10 mx-auto mb-2 text-gray-400" />
              <p className="text-sm">No live streams found</p>
              <p className="text-xs">Check back later or try a different search</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar-slim::-webkit-scrollbar {
          height: 6px;
        }
        
        .custom-scrollbar-slim::-webkit-scrollbar-track {
          background: #f3f4f6;
          border-radius: 10px;
          margin: 0 10px;
        }
        
        .custom-scrollbar-slim::-webkit-scrollbar-thumb {
          background: linear-gradient(to right, rgb(168, 85, 247), rgb(236, 72, 153));
          border-radius: 10px;
          transition: all 0.3s ease;
        }
        
        .custom-scrollbar-slim::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to right, rgb(147, 51, 234), rgb(219, 39, 119));
        }
        
        .custom-scrollbar-slim::-webkit-scrollbar-thumb:active {
          background: linear-gradient(to right, rgb(126, 34, 206), rgb(190, 24, 93));
        }
      `}</style>

      {/* Live Stream Viewer Modal */}
      {activeStream && (
        <LiveStreamViewer
          streamId={activeStream.id}
          hostName={activeStream.hostName}
          hostAvatar={activeStream.hostAvatar}
          title={activeStream.title}
          onClose={handleCloseStream}
          isHost={false}
        />
      )}
    </div>
  );
}