import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  Search,
  Filter,
  MapPin,
  Video,
  Heart,
  Star,
  Sparkles,
  TrendingUp,
  Globe,
  Crown,
  Phone,
  MessageCircle,
  Gift,
  Grid3x3,
  List,
  Eye,
  Flame,
  Zap,
  Award,
  X,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

interface Agent {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  rating: number;
  status: 'online' | 'busy' | 'offline';
  location: string;
  country: string;
  countryFlag: string;
  language: string;
  specialties: string[];
  callsCompleted: number;
  pricePerMinute: number;
  likes: number;
  followers: number;
  isVIP: boolean;
  tags: string[];
  thumbnail?: string;
}

interface PremiumAgentBrowserProps {
  onStartCall: (agentId: string) => void;
}

export function PremiumAgentBrowser({ onStartCall }: PremiumAgentBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCountry, setFilterCountry] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'online' | 'busy' | 'offline'>('all');
  const [favorites, setFavorites] = useState<string[]>(['1', '3']);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'trending' | 'new' | 'vip'>('all');
  const [showFilters, setShowFilters] = useState(false);

  const agents: Agent[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      bio: 'Professional life coach and business consultant. Let\'s talk about your goals!',
      rating: 4.9,
      status: 'online',
      location: 'New York',
      country: 'USA',
      countryFlag: '🇺🇸',
      language: 'English',
      specialties: ['Business', 'Lifestyle', 'Travel'],
      callsCompleted: 1250,
      pricePerMinute: 2.5,
      likes: 2450,
      followers: 1823,
      isVIP: true,
      tags: ['Top Rated', 'Verified']
    },
    {
      id: '2',
      name: 'Mike Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
      bio: 'Tech enthusiast and gaming expert. Always up for a fun conversation!',
      rating: 4.8,
      status: 'online',
      location: 'San Francisco',
      country: 'USA',
      countryFlag: '🇺🇸',
      language: 'English',
      specialties: ['Technology', 'Gaming', 'Entertainment'],
      callsCompleted: 890,
      pricePerMinute: 2.0,
      likes: 1680,
      followers: 942,
      isVIP: false,
      tags: ['Gaming Pro']
    },
    {
      id: '3',
      name: 'Emma Wilson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      bio: 'Art and music lover. Let\'s explore your creative side!',
      rating: 5.0,
      status: 'busy',
      location: 'London',
      country: 'UK',
      countryFlag: '🇬🇧',
      language: 'English',
      specialties: ['Art', 'Music', 'Culture'],
      callsCompleted: 1450,
      pricePerMinute: 3.0,
      likes: 3200,
      followers: 2100,
      isVIP: true,
      tags: ['Top Rated', 'Verified', 'Artist']
    },
    {
      id: '4',
      name: 'Alex Rodriguez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      bio: 'Fitness and wellness coach. Ready to help you reach your fitness goals!',
      rating: 4.7,
      status: 'online',
      location: 'Miami',
      country: 'USA',
      countryFlag: '🇺🇸',
      language: 'English',
      specialties: ['Fitness', 'Wellness', 'Motivation'],
      callsCompleted: 850,
      pricePerMinute: 2.2,
      likes: 1500,
      followers: 1200,
      isVIP: false,
      tags: ['Fitness Expert']
    },
    {
      id: '5',
      name: 'Lily Zhang',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lily',
      bio: 'Business and finance consultant. Let\'s discuss your financial strategy!',
      rating: 4.9,
      status: 'online',
      location: 'Singapore',
      country: 'Singapore',
      countryFlag: '🇸🇬',
      language: 'English',
      specialties: ['Business', 'Finance', 'Investment'],
      callsCompleted: 1100,
      pricePerMinute: 3.5,
      likes: 2100,
      followers: 1650,
      isVIP: true,
      tags: ['Top Rated', 'Finance Pro']
    },
    {
      id: '6',
      name: 'Carlos Martinez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
      bio: 'Language teacher and cultural guide. Learn Spanish with me!',
      rating: 4.6,
      status: 'online',
      location: 'Barcelona',
      country: 'Spain',
      countryFlag: '🇪🇸',
      language: 'Spanish',
      specialties: ['Language', 'Culture', 'Travel'],
      callsCompleted: 720,
      pricePerMinute: 1.8,
      likes: 980,
      followers: 650,
      isVIP: false,
      tags: ['Teacher']
    }
  ];

  const categories = [
    { id: 'all', label: 'All', icon: Grid3x3, count: agents.length },
    { id: 'trending', label: 'Trending', icon: Flame, count: 12 },
    { id: 'new', label: 'New', icon: Sparkles, count: 8 },
    { id: 'vip', label: 'VIP', icon: Crown, count: agents.filter(a => a.isVIP).length }
  ];

  const filteredAgents = useMemo(() => {
    let filtered = agents;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(agent =>
        agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Country filter
    if (filterCountry !== 'all') {
      filtered = filtered.filter(agent => agent.country === filterCountry);
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(agent => agent.status === filterStatus);
    }

    // Category filter
    if (selectedCategory === 'vip') {
      filtered = filtered.filter(agent => agent.isVIP);
    } else if (selectedCategory === 'trending') {
      filtered = filtered.sort((a, b) => b.likes - a.likes).slice(0, 6);
    } else if (selectedCategory === 'new') {
      filtered = filtered.slice(-6);
    }

    return filtered;
  }, [searchQuery, filterCountry, filterStatus, selectedCategory]);

  const toggleFavorite = (agentId: string) => {
    setFavorites(prev =>
      prev.includes(agentId)
        ? prev.filter(id => id !== agentId)
        : [...prev, agentId]
    );
    toast.success(
      favorites.includes(agentId) ? 'Removed from favorites' : 'Added to favorites'
    );
  };

  const getStatusColor = (status: Agent['status']) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
    }
  };

  const getStatusLabel = (status: Agent['status']) => {
    switch (status) {
      case 'online': return 'Available';
      case 'busy': return 'In Call';
      case 'offline': return 'Offline';
    }
  };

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
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 md:mb-8"
        >
          <h1 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
            Discover Influencers
          </h1>
          <p className="text-purple-200/80 text-sm md:text-base">
            Connect with amazing people from around the world
          </p>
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
                placeholder="Search by name, specialty, or interest..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 h-12 md:h-14 bg-white/10 backdrop-blur-xl border-white/20 text-white placeholder:text-purple-300/60 rounded-2xl focus:border-purple-400 focus:ring-purple-400/20"
              />
            </div>

            {/* Filter Button */}
            <Button
              onClick={() => setShowFilters(!showFilters)}
              className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 h-12 md:h-14 px-6 rounded-2xl"
            >
              <Filter className="w-5 h-5 mr-2" />
              Filters
              {(filterCountry !== 'all' || filterStatus !== 'all') && (
                <Badge className="ml-2 bg-purple-500">Active</Badge>
              )}
            </Button>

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

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 md:p-6 mb-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white text-lg">Filters</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setFilterCountry('all');
                      setFilterStatus('all');
                    }}
                    className="text-purple-300 hover:text-white"
                  >
                    Clear All
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Status Filter */}
                  <div>
                    <label className="block text-sm font-medium text-purple-200 mb-2">Status</label>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value as any)}
                      className="w-full h-10 bg-white/10 border border-white/20 rounded-xl text-white px-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    >
                      <option value="all" className="bg-gray-800">All Status</option>
                      <option value="online" className="bg-gray-800">Online</option>
                      <option value="busy" className="bg-gray-800">Busy</option>
                      <option value="offline" className="bg-gray-800">Offline</option>
                    </select>
                  </div>

                  {/* Country Filter */}
                  <div>
                    <label className="block text-sm font-medium text-purple-200 mb-2">Country</label>
                    <select
                      value={filterCountry}
                      onChange={(e) => setFilterCountry(e.target.value)}
                      className="w-full h-10 bg-white/10 border border-white/20 rounded-xl text-white px-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    >
                      <option value="all" className="bg-gray-800">All Countries</option>
                      <option value="USA" className="bg-gray-800">🇺🇸 USA</option>
                      <option value="UK" className="bg-gray-800">🇬🇧 UK</option>
                      <option value="Spain" className="bg-gray-800">🇪🇸 Spain</option>
                      <option value="Singapore" className="bg-gray-800">🇸🇬 Singapore</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 md:gap-3 mb-6 md:mb-8 overflow-x-auto pb-2 hide-scrollbar justify-center md:justify-start"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = selectedCategory === category.id;
            return (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id as any)}
                className={`flex-shrink-0 transition-all md:h-12 md:px-6 rounded-2xl
                  ${isActive
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shadow-lg h-14 w-14 md:w-auto'
                    : 'bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 h-14 w-14 md:w-auto'
                  }
                `}
                title={category.label}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'md:mr-2' : 'md:mr-2'}`} />
                <span className="hidden md:inline">{category.label}</span>
                <Badge className="ml-2 bg-white/20 hidden md:inline-flex">{category.count}</Badge>
              </Button>
            );
          })}
        </motion.div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-purple-200/80 text-sm md:text-base">
            {filteredAgents.length} influencer{filteredAgents.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Agents Grid */}
        <div className={`grid gap-4 md:gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          <AnimatePresence mode="popLayout">
            {filteredAgents.map((agent, index) => (
              <motion.div
                key={agent.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl relative group cursor-pointer ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                {/* VIP Badge */}
                {agent.isVIP && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 shadow-lg">
                      <Crown className="w-3 h-3 mr-1" />
                      VIP
                    </Badge>
                  </div>
                )}

                {/* Avatar Section */}
                <div className={`relative ${viewMode === 'list' ? 'w-40 flex-shrink-0' : ''}`}>
                  <div className={`relative ${viewMode === 'grid' ? 'aspect-square' : 'h-full'}`}>
                    <Avatar className="w-full h-full rounded-none">
                      <AvatarImage src={agent.avatar} alt={agent.name} />
                      <AvatarFallback>{agent.name[0]}</AvatarFallback>
                    </Avatar>
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Status Indicator */}
                    <div className="absolute top-3 left-3">
                      <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)} ${agent.status === 'online' ? 'animate-pulse' : ''}`} />
                        <span className="text-white text-xs font-medium">{getStatusLabel(agent.status)}</span>
                      </div>
                    </div>

                    {/* Quick Actions - Show on Hover */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartCall(agent.id);
                        }}
                        disabled={agent.status !== 'online'}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white h-12 px-6 rounded-xl"
                      >
                        <Video className="w-5 h-5 mr-2" />
                        Call Now
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-4 md:p-5 flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-black text-white text-lg md:text-xl mb-1 flex items-center gap-2">
                        {agent.name}
                        {agent.tags.includes('Verified') && (
                          <Award className="w-4 h-4 text-blue-400" />
                        )}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-purple-200/70">
                        <MapPin className="w-3 h-3" />
                        {agent.countryFlag} {agent.location}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(agent.id);
                      }}
                      className="text-white hover:bg-white/10 rounded-full"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.includes(agent.id)
                            ? 'fill-red-500 text-red-500'
                            : ''
                        }`}
                      />
                    </Button>
                  </div>

                  <p className="text-purple-200/80 text-sm mb-3 line-clamp-2">
                    {agent.bio}
                  </p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {agent.specialties.slice(0, 3).map((specialty, i) => (
                      <Badge
                        key={i}
                        className="bg-white/10 text-purple-200 border-0 text-xs"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-yellow-400 mb-1">
                        <Star className="w-4 h-4 fill-yellow-400" />
                        <span className="font-bold text-white">{agent.rating}</span>
                      </div>
                      <div className="text-xs text-purple-200/60">Rating</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Phone className="w-4 h-4 text-purple-400" />
                        <span className="font-bold text-white">{agent.callsCompleted}</span>
                      </div>
                      <div className="text-xs text-purple-200/60">Calls</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Heart className="w-4 h-4 text-pink-400" />
                        <span className="font-bold text-white">{agent.likes}</span>
                      </div>
                      <div className="text-xs text-purple-200/60">Likes</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => onStartCall(agent.id)}
                      disabled={agent.status !== 'online'}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white h-10 rounded-xl font-bold"
                    >
                      <Video className="w-4 h-4 mr-2" />
                      {agent.pricePerMinute} 💎/min
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20 h-10 px-4 rounded-xl"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20 h-10 px-4 rounded-xl"
                    >
                      <Gift className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredAgents.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12 max-w-md mx-auto">
              <Search className="w-16 h-16 text-purple-300/50 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No Results Found</h3>
              <p className="text-purple-200/70 mb-6">
                Try adjusting your search or filters
              </p>
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setFilterCountry('all');
                  setFilterStatus('all');
                  setSelectedCategory('all');
                }}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white"
              >
                Clear All Filters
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