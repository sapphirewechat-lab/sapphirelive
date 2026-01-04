import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  Search,
  Filter,
  MapPin,
  Video,
  Heart,
  Star,
  Sparkles,
  Users,
  TrendingUp,
  Clock,
  Globe,
  Zap,
  Award,
  Crown,
  Shield,
  X,
  Phone,
  MessageCircle,
  Gift,
  MoreVertical,
  UserPlus,
  Ban,
  Flag,
  Grid3x3,
  List,
  ChevronDown,
  Eye,
  ThumbsUp,
  Languages as LanguagesIcon,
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
  countryFlag: string; // Country flag emoji
  language: string;
  specialties: string[];
  callsCompleted: number;
  pricePerMinute: number;
  likes: number;
  followers: number;
  isVIP: boolean;
}

interface EnhancedAgentBrowserProps {
  onStartCall: (agentId: string) => void;
}

export function EnhancedAgentBrowser({ onStartCall }: EnhancedAgentBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCountry, setFilterCountry] = useState<string>('all');
  const [filterLanguage, setFilterLanguage] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>(['1', '3']);
  const [viewMode, setViewMode] = useState<'all' | 'favorites' | 'new' | 'popular' | 'worldwide'>('all');

  const agents: Agent[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      bio: 'Professional life coach and business consultant. Let\'s talk about your goals!',
      rating: 4.9,
      status: 'online',
      location: 'New York, USA',
      country: 'USA',
      countryFlag: '🇺🇸',
      language: 'English',
      specialties: ['Business', 'Lifestyle', 'Travel'],
      callsCompleted: 1250,
      pricePerMinute: 2.5,
      likes: 2450,
      followers: 1823,
      isVIP: true
    },
    {
      id: '2',
      name: 'Mike Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
      bio: 'Tech enthusiast and gaming expert. Always up for a fun conversation!',
      rating: 4.8,
      status: 'online',
      location: 'San Francisco, USA',
      country: 'USA',
      countryFlag: '🇺🇸',
      language: 'English',
      specialties: ['Technology', 'Gaming', 'Entertainment'],
      callsCompleted: 890,
      pricePerMinute: 2.0,
      likes: 1680,
      followers: 942,
      isVIP: false
    },
    {
      id: '3',
      name: 'Emma Wilson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      bio: 'Art and music lover. Let\'s explore your creative side!',
      rating: 5.0,
      status: 'busy',
      location: 'London, UK',
      country: 'UK',
      countryFlag: '🇬🇧',
      language: 'English',
      specialties: ['Art', 'Music', 'Culture'],
      callsCompleted: 1450,
      pricePerMinute: 3.0,
      likes: 3200,
      followers: 2100,
      isVIP: true
    },
    {
      id: '4',
      name: 'Alex Rodriguez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      bio: 'Fitness and wellness coach. Ready to help you reach your fitness goals!',
      rating: 4.7,
      status: 'online',
      location: 'Miami, USA',
      country: 'USA',
      countryFlag: '🇺🇸',
      language: 'English',
      specialties: ['Fitness', 'Wellness', 'Motivation'],
      callsCompleted: 850,
      pricePerMinute: 2.2,
      likes: 1500,
      followers: 1200,
      isVIP: false
    },
    {
      id: '5',
      name: 'Lily Zhang',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lily',
      bio: 'Business and finance consultant. Let\'s discuss your financial strategy!',
      rating: 4.9,
      status: 'offline',
      location: 'Singapore',
      country: 'Singapore',
      countryFlag: '🇸🇬',
      language: 'English',
      specialties: ['Business', 'Finance', 'Consulting'],
      callsCompleted: 1100,
      pricePerMinute: 2.8,
      likes: 1800,
      followers: 1500,
      isVIP: true
    },
    {
      id: '6',
      name: 'David Kim',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
      bio: 'Entertainment and comedy expert. Ready to make you laugh!',
      rating: 4.6,
      status: 'online',
      location: 'Seoul, Korea',
      country: 'Korea',
      countryFlag: '🇰🇷',
      language: 'Korean',
      specialties: ['Entertainment', 'Comedy', 'Movies'],
      callsCompleted: 720,
      pricePerMinute: 1.8,
      likes: 1200,
      followers: 800,
      isVIP: false
    }
  ];

  const handleLike = useCallback((agentId: string) => {
    setFavorites(prev => {
      if (!prev.includes(agentId)) {
        toast.success('Added to favorites! ❤️');
        return [...prev, agentId];
      }
      return prev;
    });
  }, []);

  const handleReject = useCallback((agentId: string) => {
    setFavorites(prev => {
      if (prev.includes(agentId)) {
        toast.success('Removed from favorites');
        return prev.filter(id => id !== agentId);
      }
      return prev;
    });
  }, []);

  // Memoize filtered agents
  const filteredAgents = useMemo(() => {
    let filtered = agents.filter(agent => {
      const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           agent.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCountry = filterCountry === 'all' || agent.country === filterCountry;
      const matchesLanguage = filterLanguage === 'all' || agent.language === filterLanguage;
      return matchesSearch && matchesCountry && matchesLanguage;
    });

    // Sort: favorites first, then non-favorites
    filtered.sort((a, b) => {
      const aIsFav = favorites.includes(a.id);
      const bIsFav = favorites.includes(b.id);
      
      if (aIsFav && !bIsFav) return -1;
      if (!aIsFav && bIsFav) return 1;
      return 0;
    });

    // Filter by view mode
    if (viewMode === 'favorites') {
      filtered = filtered.filter(agent => favorites.includes(agent.id));
    }

    return filtered;
  }, [searchQuery, filterCountry, filterLanguage, favorites, viewMode]);

  // Get unique countries and languages from agents
  const availableCountries = useMemo(() => {
    const countries = new Set(agents.map(agent => agent.country));
    return ['all', ...Array.from(countries)];
  }, []);

  const availableLanguages = useMemo(() => {
    const languages = new Set(agents.map(agent => agent.language));
    return ['all', ...Array.from(languages)];
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const favoriteCount = favorites.length;

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Influencers</h2>
          <p className="text-sm text-gray-400 hidden md:block">Choose from our verified professional influencers</p>
        </div>
        <div className="text-sm text-gray-400">
          {filteredAgents.length} influencers available
        </div>
      </div>

      {/* Mobile: Search with Filter Icons in Single Row */}
      <div className="md:hidden space-y-3">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search influencers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 h-10 text-sm"
          />
        </div>

        {/* Filter Icons Row - Single Line, Compact */}
        <div className="flex gap-1.5 overflow-x-auto hide-scrollbar">
          <motion.button
            onClick={() => setViewMode(viewMode === 'online' ? 'all' : 'online')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg transition-all flex-shrink-0 min-w-[62px] ${
              viewMode === 'online' 
                ? 'bg-gradient-to-br from-green-600 to-emerald-600 shadow-lg shadow-green-500/30' 
                : 'bg-gray-800/80 border border-gray-700'
            }`}
          >
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
              viewMode === 'online' ? 'bg-white/20' : 'bg-green-500/20'
            }`}>
              <Zap className={`w-2.5 h-2.5 ${viewMode === 'online' ? 'text-white' : 'text-green-400'}`} />
            </div>
            <span className={`text-[8px] font-semibold leading-tight text-center ${viewMode === 'online' ? 'text-white' : 'text-gray-400'}`}>
              Online
            </span>
          </motion.button>

          <motion.button
            onClick={() => setViewMode(viewMode === 'all' ? 'vip' : 'all')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg transition-all flex-shrink-0 min-w-[62px] ${
              viewMode === 'vip' 
                ? 'bg-gradient-to-br from-yellow-600 to-orange-600 shadow-lg shadow-yellow-500/30' 
                : 'bg-gray-800/80 border border-gray-700'
            }`}
          >
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
              viewMode === 'vip' ? 'bg-white/20' : 'bg-yellow-500/20'
            }`}>
              <Crown className={`w-2.5 h-2.5 ${viewMode === 'vip' ? 'text-white' : 'text-yellow-400'}`} />
            </div>
            <span className={`text-[8px] font-semibold leading-tight text-center ${viewMode === 'vip' ? 'text-white' : 'text-gray-400'}`}>
              VIP
            </span>
          </motion.button>

          <motion.button
            onClick={() => setViewMode(viewMode === 'all' ? 'popular' : 'all')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg transition-all flex-shrink-0 min-w-[62px] ${
              viewMode === 'popular' 
                ? 'bg-gradient-to-br from-purple-600 to-pink-600 shadow-lg shadow-purple-500/30' 
                : 'bg-gray-800/80 border border-gray-700'
            }`}
          >
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
              viewMode === 'popular' ? 'bg-white/20' : 'bg-purple-500/20'
            }`}>
              <Star className={`w-2.5 h-2.5 ${viewMode === 'popular' ? 'text-white' : 'text-purple-400'}`} />
            </div>
            <span className={`text-[8px] font-semibold leading-tight text-center ${viewMode === 'popular' ? 'text-white' : 'text-gray-400'}`}>
              Top
            </span>
          </motion.button>

          <motion.button
            onClick={() => setViewMode(viewMode === 'all' ? 'worldwide' : 'all')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg transition-all flex-shrink-0 min-w-[62px] ${
              viewMode === 'worldwide' 
                ? 'bg-gradient-to-br from-blue-600 to-cyan-600 shadow-lg shadow-blue-500/30' 
                : 'bg-gray-800/80 border border-gray-700'
            }`}
          >
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
              viewMode === 'worldwide' ? 'bg-white/20' : 'bg-blue-500/20'
            }`}>
              <Users className={`w-2.5 h-2.5 ${viewMode === 'worldwide' ? 'text-white' : 'text-blue-400'}`} />
            </div>
            <span className={`text-[8px] font-semibold leading-tight text-center ${viewMode === 'worldwide' ? 'text-white' : 'text-gray-400'}`}>
              All
            </span>
          </motion.button>
        </div>

        {/* Compact Country & Language Filters */}
        <div className="flex gap-2">
          <select
            value={filterCountry}
            onChange={(e) => setFilterCountry(e.target.value)}
            className="flex-1 h-9 px-2 pr-6 rounded-lg text-xs bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700 transition-colors appearance-none cursor-pointer"
          >
            {availableCountries.map((country) => (
              <option key={country} value={country}>
                {country === 'all' ? '🌍 All' : `${country}`}
              </option>
            ))}
          </select>

          <select
            value={filterLanguage}
            onChange={(e) => setFilterLanguage(e.target.value)}
            className="flex-1 h-9 px-2 pr-6 rounded-lg text-xs bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700 transition-colors appearance-none cursor-pointer"
          >
            {availableLanguages.map((language) => (
              <option key={language} value={language}>
                {language === 'all' ? '🗣️ All' : `${language}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Desktop View Mode Toggle */}
      <div className="hidden md:flex gap-2">
        <Button
          variant={viewMode === 'worldwide' ? 'default' : 'outline'}
          onClick={() => setViewMode('worldwide')}
          className={`${viewMode === 'worldwide' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'}`}
        >
          <Globe className="w-4 h-4 mr-2" />
          Worldwide
        </Button>
        <Button
          variant={viewMode === 'favorites' ? 'default' : 'outline'}
          onClick={() => setViewMode('favorites')}
          className={`${viewMode === 'favorites' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'}`}
        >
          <Heart className="w-4 h-4 mr-2" />
          Favorites ({favoriteCount})
        </Button>
        <Button
          variant={viewMode === 'new' ? 'default' : 'outline'}
          onClick={() => setViewMode('new')}
          className={`${viewMode === 'new' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'}`}
        >
          <Sparkles className="w-4 h-4 mr-2" />
          New Users
        </Button>
        <Button
          variant={viewMode === 'popular' ? 'default' : 'outline'}
          onClick={() => setViewMode('popular')}
          className={`${viewMode === 'popular' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'}`}
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          Popular
        </Button>
      </div>

      {/* Desktop Search and Filter */}
      <div className="hidden md:flex gap-2">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search influencers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 h-10 text-sm"
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <select
            value={filterCountry}
            onChange={(e) => setFilterCountry(e.target.value)}
            className="h-10 px-2 pr-6 rounded-md text-xs bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700 transition-colors appearance-none cursor-pointer"
          >
            {availableCountries.map((country) => (
              <option key={country} value={country}>
                {country === 'all' ? '🌍 All' : `${country}`}
              </option>
            ))}
          </select>

          <select
            value={filterLanguage}
            onChange={(e) => setFilterLanguage(e.target.value)}
            className="h-10 px-2 pr-6 rounded-md text-xs bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700 transition-colors appearance-none cursor-pointer"
          >
            {availableLanguages.map((language) => (
              <option key={language} value={language}>
                {language === 'all' ? '🗣️ All' : `${language}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 overflow-y-auto custom-scrollbar-slim max-h-[calc(100vh-400px)] md:max-h-[calc(100vh-350px)]">
        <AnimatePresence>
          {filteredAgents.map((agent) => {
            const isFavorite = favorites.includes(agent.id);
            
            return (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                layout
              >
                <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30 hover:border-purple-400 transition-all overflow-hidden group">
                  <div className="relative">
                    {/* Status Badge - Top Right */}
                    <div className="absolute top-1 right-1 z-10">
                      <Badge className={`${getStatusColor(agent.status)} text-white border-0 text-[10px] px-1.5 py-0`}>
                        {agent.status}
                      </Badge>
                    </div>

                    {/* VIP Badge - Top Left */}
                    {agent.isVIP && (
                      <div className="absolute top-1 left-1 z-10">
                        <Badge className="bg-yellow-600 text-white border-0 text-[10px] px-1.5 py-0">
                          <Crown className="w-2.5 h-2.5" />
                        </Badge>
                      </div>
                    )}

                    {/* Avatar Section */}
                    <div className="p-2 bg-gradient-to-b from-purple-600/20 to-transparent">
                      <div className="flex flex-col items-center text-center">
                        <Avatar className="w-14 h-14 border-2 border-purple-500 mb-1.5">
                          <AvatarImage src={agent.avatar} />
                          <AvatarFallback className="bg-purple-600 text-white text-sm">
                            {agent.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <h3 className="font-bold text-white text-xs mb-0.5 line-clamp-1">{agent.name}</h3>
                        <div className="flex items-center gap-0.5 text-yellow-400 mb-1">
                          <Star className="w-3 h-3 fill-current" />
                          <span className="text-[10px] font-semibold">{agent.rating}</span>
                        </div>
                        <div className="flex items-center gap-0.5 text-[10px] text-gray-400 mb-0.5">
                          <span className="text-sm">{agent.countryFlag}</span>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-2 space-y-1.5">
                      {/* Action Buttons */}
                      <div className="flex flex-col gap-1.5">
                        {/* Like/Unlike Button */}
                        <Button
                          onClick={() => isFavorite ? handleReject(agent.id) : handleLike(agent.id)}
                          variant="outline"
                          size="sm"
                          className={`w-full h-7 text-[10px] ${
                            isFavorite 
                              ? 'bg-pink-600 text-white border-pink-600 hover:bg-pink-700' 
                              : 'bg-gray-900 text-gray-300 border-gray-700 hover:bg-gray-800'
                          }`}
                        >
                          <Heart className={`w-3 h-3 ${isFavorite ? 'fill-current' : ''}`} />
                        </Button>

                        {/* Call Button */}
                        <Button
                          onClick={() => onStartCall(agent.id)}
                          disabled={agent.status === 'offline'}
                          size="sm"
                          className="w-full h-7 text-[10px] bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white disabled:opacity-50"
                        >
                          <Video className="w-3 h-3 mr-0.5" />
                          Call
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {filteredAgents.length === 0 && (
        <Card className="py-16 bg-gray-800/50 backdrop-blur border-purple-500/30">
          <CardContent className="text-center">
            <Sparkles className="w-20 h-20 mx-auto mb-4 text-purple-400 opacity-50" />
            <p className="text-xl font-semibold text-white mb-2">
              {viewMode === 'favorites' ? 'No Favorites Yet' : 'No influencers found'}
            </p>
            <p className="text-gray-400">
              {viewMode === 'favorites' 
                ? 'Start liking influencers to build your favorites list!' 
                : 'Try adjusting your search or filters'}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}