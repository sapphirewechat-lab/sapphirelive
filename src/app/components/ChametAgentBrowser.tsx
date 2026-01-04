import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import {
  Search,
  Filter,
  MapPin,
  Star,
  Video,
  Phone,
  Crown,
  Verified,
  Heart,
  Zap,
  TrendingUp,
  Clock,
  DollarSign,
  Users,
  Grid3x3,
  List,
  Sparkles,
  Play,
  UserCheck,
  Award,
  Globe,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChametAgentProfile } from './ChametAgentProfile';

interface Agent {
  id: string;
  name: string;
  avatar: string;
  age: number;
  location: string;
  rating: number;
  totalCalls: number;
  pricePerMin: number;
  isOnline: boolean;
  isVIP: boolean;
  isVerified: boolean;
  level: number;
  tags: string[];
  bio: string;
  languages: string[];
  responseTime: string;
}

interface ChametAgentBrowserProps {
  onStartCall: (agentId: string) => void;
}

export function ChametAgentBrowser({ onStartCall }: ChametAgentBrowserProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  // Filters
  const [filters, setFilters] = useState({
    gender: 'all',
    ageMin: 18,
    ageMax: 50,
    priceMin: 0,
    priceMax: 200,
    location: '',
    onlineOnly: true,
    vipOnly: false,
    verifiedOnly: false,
    minRating: 0,
  });

  // Mock data - Replace with real data
  const agents: Agent[] = [
    {
      id: '1',
      name: 'Sophie Anderson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      age: 24,
      location: 'Los Angeles, USA',
      rating: 4.9,
      totalCalls: 3456,
      pricePerMin: 50,
      isOnline: true,
      isVIP: true,
      isVerified: true,
      level: 25,
      tags: ['Friendly', 'Life Coach', 'Good Listener'],
      bio: 'Hey! Love meeting new people and having great conversations! 💕',
      languages: ['English', 'Spanish'],
      responseTime: '< 30s',
    },
    {
      id: '2',
      name: 'Emma Wilson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      age: 26,
      location: 'New York, USA',
      rating: 4.8,
      totalCalls: 2890,
      pricePerMin: 45,
      isOnline: true,
      isVIP: false,
      isVerified: true,
      level: 22,
      tags: ['Entertainment', 'Music', 'Gaming'],
      bio: 'Here for fun chats and good vibes! ✨',
      languages: ['English'],
      responseTime: '< 1m',
    },
    {
      id: '3',
      name: 'Mia Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      age: 23,
      location: 'Miami, USA',
      rating: 4.95,
      totalCalls: 5234,
      pricePerMin: 60,
      isOnline: true,
      isVIP: true,
      isVerified: true,
      level: 30,
      tags: ['Relationship Advice', 'Motivational', 'Bilingual'],
      bio: 'Professional listener and advisor. Let\'s talk! 🌟',
      languages: ['English', 'Spanish', 'French'],
      responseTime: '< 15s',
    },
    {
      id: '4',
      name: 'Olivia Chen',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400',
      age: 25,
      location: 'San Francisco, USA',
      rating: 4.7,
      totalCalls: 1890,
      pricePerMin: 40,
      isOnline: false,
      isVIP: false,
      isVerified: true,
      level: 18,
      tags: ['Tech', 'Gaming', 'Casual Chat'],
      bio: 'Tech enthusiast and gamer. Always up for a chat!',
      languages: ['English', 'Chinese'],
      responseTime: '< 2m',
    },
    {
      id: '5',
      name: 'Isabella Martinez',
      avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400',
      age: 27,
      location: 'Chicago, USA',
      rating: 4.85,
      totalCalls: 4123,
      pricePerMin: 55,
      isOnline: true,
      isVIP: true,
      isVerified: true,
      level: 28,
      tags: ['Fitness', 'Wellness', 'Motivation'],
      bio: 'Fitness coach and motivational speaker 💪',
      languages: ['English', 'Spanish'],
      responseTime: '< 20s',
    },
    {
      id: '6',
      name: 'Ava Thompson',
      avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400',
      age: 22,
      location: 'Seattle, USA',
      rating: 4.6,
      totalCalls: 1567,
      pricePerMin: 35,
      isOnline: true,
      isVIP: false,
      isVerified: false,
      level: 15,
      tags: ['Art', 'Music', 'Creative'],
      bio: 'Artist and musician. Let\'s be creative together! 🎨',
      languages: ['English'],
      responseTime: '< 1m',
    },
  ];

  const filteredAgents = agents.filter((agent) => {
    if (filters.onlineOnly && !agent.isOnline) return false;
    if (filters.vipOnly && !agent.isVIP) return false;
    if (filters.verifiedOnly && !agent.isVerified) return false;
    if (agent.rating < filters.minRating) return false;
    if (agent.pricePerMin < filters.priceMin || agent.pricePerMin > filters.priceMax) return false;
    if (agent.age < filters.ageMin || agent.age > filters.ageMax) return false;
    if (searchQuery && !agent.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const onlineAgents = filteredAgents.filter(a => a.isOnline);
  const vipAgents = filteredAgents.filter(a => a.isVIP);
  const topRatedAgents = filteredAgents.filter(a => a.rating >= 4.8);

  const formatNumber = (num: number) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  if (selectedAgent) {
    return (
      <div>
        <Button
          onClick={() => setSelectedAgent(null)}
          variant="outline"
          className="mb-4"
        >
          ← Back to Browse
        </Button>
        <ChametAgentProfile agent={selectedAgent} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur border border-purple-500/30 rounded-2xl shadow-xl p-6">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Discover Amazing Influencers
          </h1>
          <p className="text-gray-300">Connect with verified professionals for video calls, advice, and more!</p>
        </div>

        {/* Search & Filters */}
        <div className="bg-gray-800/50 backdrop-blur border border-purple-500/30 rounded-2xl shadow-lg p-4 md:p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by name, interests, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 bg-gray-900 border-gray-700 text-white placeholder:text-gray-500"
              />
            </div>

            {/* Filter Button */}
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="h-12 px-6 bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              <Filter className="w-5 h-5 mr-2" />
              Filters
              {Object.values(filters).filter(v => v !== 'all' && v !== 0 && v !== false).length > 2 && (
                <Badge className="ml-2 bg-gradient-to-r from-purple-600 to-pink-600">
                  {Object.values(filters).filter(v => v !== 'all' && v !== 0 && v !== false).length - 2}
                </Badge>
              )}
            </Button>

            {/* View Toggle */}
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
                className={`h-12 w-12 ${viewMode === 'grid' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800'}`}
              >
                <Grid3x3 className="w-5 h-5" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
                className={`h-12 w-12 ${viewMode === 'list' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800'}`}
              >
                <List className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Filter Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-700">
                  {/* Online Only */}
                  <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                    <span className="text-sm font-medium text-white">Online Only</span>
                    <button
                      onClick={() => setFilters({ ...filters, onlineOnly: !filters.onlineOnly })}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        filters.onlineOnly ? 'bg-green-500' : 'bg-gray-700'
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                        filters.onlineOnly ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>

                  {/* VIP Only */}
                  <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                    <span className="text-sm font-medium text-white">VIP Only</span>
                    <button
                      onClick={() => setFilters({ ...filters, vipOnly: !filters.vipOnly })}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        filters.vipOnly ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-700'
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                        filters.vipOnly ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>

                  {/* Verified Only */}
                  <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                    <span className="text-sm font-medium text-white">Verified Only</span>
                    <button
                      onClick={() => setFilters({ ...filters, verifiedOnly: !filters.verifiedOnly })}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        filters.verifiedOnly ? 'bg-blue-500' : 'bg-gray-700'
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                        filters.verifiedOnly ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>

                  {/* Price Range */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2 text-white">
                      Price Range: {filters.priceMin} - {filters.priceMax} sapphires/min
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={filters.priceMax}
                      onChange={(e) => setFilters({ ...filters, priceMax: Number(e.target.value) })}
                      className="w-full accent-purple-600"
                    />
                  </div>

                  {/* Min Rating */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white">Minimum Rating</label>
                    <select
                      value={filters.minRating}
                      onChange={(e) => setFilters({ ...filters, minRating: Number(e.target.value) })}
                      className="w-full px-3 py-2 border rounded-lg bg-gray-900 border-gray-700 text-gray-300"
                    >
                      <option value={0}>Any</option>
                      <option value={4}>4+ Stars</option>
                      <option value={4.5}>4.5+ Stars</option>
                      <option value={4.8}>4.8+ Stars</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Stats - Compact for mobile with icons */}
        <div className="grid grid-cols-4 gap-1.5 md:gap-4">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-2 md:p-4">
              <div className="flex flex-col md:flex-row items-center md:gap-3">
                <div className="p-1.5 md:p-3 bg-green-200 rounded-lg mb-1 md:mb-0">
                  <UserCheck className="w-3 h-3 md:w-6 md:h-6 text-green-700" />
                </div>
                <div className="text-center md:text-left">
                  <p className="text-[9px] md:text-sm text-green-600 leading-tight">Online</p>
                  <p className="text-sm md:text-3xl font-bold text-green-700">{onlineAgents.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-2 md:p-4">
              <div className="flex flex-col md:flex-row items-center md:gap-3">
                <div className="p-1.5 md:p-3 bg-purple-200 rounded-lg mb-1 md:mb-0">
                  <Crown className="w-3 h-3 md:w-6 md:h-6 text-purple-700" />
                </div>
                <div className="text-center md:text-left">
                  <p className="text-[9px] md:text-sm text-purple-600 leading-tight">VIP</p>
                  <p className="text-sm md:text-3xl font-bold text-purple-700">{vipAgents.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
            <CardContent className="p-2 md:p-4">
              <div className="flex flex-col md:flex-row items-center md:gap-3">
                <div className="p-1.5 md:p-3 bg-yellow-200 rounded-lg mb-1 md:mb-0">
                  <Award className="w-3 h-3 md:w-6 md:h-6 text-yellow-700" />
                </div>
                <div className="text-center md:text-left">
                  <p className="text-[9px] md:text-sm text-yellow-600 leading-tight">Top Rated</p>
                  <p className="text-sm md:text-3xl font-bold text-yellow-700">{topRatedAgents.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-2 md:p-4">
              <div className="flex flex-col md:flex-row items-center md:gap-3">
                <div className="p-1.5 md:p-3 bg-blue-200 rounded-lg mb-1 md:mb-0">
                  <Globe className="w-3 h-3 md:w-6 md:h-6 text-blue-700" />
                </div>
                <div className="text-center md:text-left">
                  <p className="text-[9px] md:text-sm text-blue-600 leading-tight">Total</p>
                  <p className="text-sm md:text-3xl font-bold text-blue-700">{filteredAgents.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 bg-white shadow-sm">
            <TabsTrigger value="all">All ({filteredAgents.length})</TabsTrigger>
            <TabsTrigger value="online">Online ({onlineAgents.length})</TabsTrigger>
            <TabsTrigger value="vip">VIP ({vipAgents.length})</TabsTrigger>
            <TabsTrigger value="top">Top Rated ({topRatedAgents.length})</TabsTrigger>
          </TabsList>

          {/* All Agents */}
          <TabsContent value="all" className="mt-6">
            <AgentGrid
              agents={filteredAgents}
              viewMode={viewMode}
              onSelectAgent={setSelectedAgent}
              onStartCall={onStartCall}
            />
          </TabsContent>

          {/* Online */}
          <TabsContent value="online" className="mt-6">
            <AgentGrid
              agents={onlineAgents}
              viewMode={viewMode}
              onSelectAgent={setSelectedAgent}
              onStartCall={onStartCall}
            />
          </TabsContent>

          {/* VIP */}
          <TabsContent value="vip" className="mt-6">
            <AgentGrid
              agents={vipAgents}
              viewMode={viewMode}
              onSelectAgent={setSelectedAgent}
              onStartCall={onStartCall}
            />
          </TabsContent>

          {/* Top Rated */}
          <TabsContent value="top" className="mt-6">
            <AgentGrid
              agents={topRatedAgents}
              viewMode={viewMode}
              onSelectAgent={setSelectedAgent}
              onStartCall={onStartCall}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Agent Grid Component
function AgentGrid({ agents, viewMode, onSelectAgent, onStartCall }: {
  agents: Agent[];
  viewMode: 'grid' | 'list';
  onSelectAgent: (agent: Agent) => void;
  onStartCall: (agentId: string) => void;
}) {
  if (agents.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center text-gray-500">
          <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">No agents found</h3>
          <p className="text-sm">Try adjusting your filters</p>
        </div>
      </Card>
    );
  }

  return (
    <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
      {agents.map((agent, index) => (
        <AgentCard
          key={agent.id}
          agent={agent}
          index={index}
          viewMode={viewMode}
          onSelect={onSelectAgent}
          onStartCall={onStartCall}
        />
      ))}
    </div>
  );
}

// Agent Card Component
function AgentCard({ agent, index, viewMode, onSelect, onStartCall }: {
  agent: Agent;
  index: number;
  viewMode: 'grid' | 'list';
  onSelect: (agent: Agent) => void;
  onStartCall: (agentId: string) => void;
}) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="overflow-hidden hover:shadow-2xl transition-all group cursor-pointer">
        <div onClick={() => onSelect(agent)}>
          {/* Avatar Section */}
          <div className="relative h-64 overflow-hidden">
            <img
              src={agent.avatar}
              alt={agent.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Status Badges */}
            <div className="absolute top-3 left-3 flex gap-2">
              {agent.isOnline && (
                <Badge className="bg-green-500 text-white animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full mr-1" />
                  Online
                </Badge>
              )}
              {agent.isVIP && (
                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                  <Crown className="w-3 h-3 mr-1" />
                  VIP
                </Badge>
              )}
            </div>

            {/* Verified Badge */}
            {agent.isVerified && (
              <div className="absolute top-3 right-3 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <Verified className="w-5 h-5 text-white" />
              </div>
            )}

            {/* Quick Actions */}
            <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                size="sm"
                className="bg-white/90 hover:bg-white text-purple-600 backdrop-blur"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFavorite(!isFavorite);
                }}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current text-pink-500' : ''}`} />
              </Button>
            </div>

            {/* Level Badge */}
            <div className="absolute bottom-3 left-3">
              <Badge className="bg-black/70 backdrop-blur text-white">
                <Zap className="w-3 h-3 mr-1" />
                LV {agent.level}
              </Badge>
            </div>
          </div>

          {/* Info Section */}
          <CardContent className="p-4">
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-bold truncate">{agent.name}</h3>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  <span className="font-bold">{agent.rating}</span>
                </div>
              </div>
              
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <MapPin className="w-3 h-3 mr-1" />
                <span className="truncate">{agent.location}</span>
                <span className="mx-2">•</span>
                <span>{agent.age} years</span>
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {agent.tags.slice(0, 2).map((tag, i) => (
                  <Badge key={i} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {agent.tags.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{agent.tags.length - 2}
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{(agent.totalCalls / 1000).toFixed(1)}K calls</span>
                </div>
                <div className="flex items-center gap-1 text-green-600 font-bold">
                  <DollarSign className="w-4 h-4" />
                  <span>{agent.pricePerMin}/min</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                className="bg-gradient-to-r from-purple-600 to-blue-600"
                onClick={(e) => {
                  e.stopPropagation();
                  onStartCall(agent.id);
                }}
              >
                <Video className="w-4 h-4 mr-1" />
                Video
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <Phone className="w-4 h-4 mr-1" />
                Voice
              </Button>
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  );
}