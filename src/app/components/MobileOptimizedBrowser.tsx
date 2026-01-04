import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  Search,
  Filter,
  X,
  Star,
  Video,
  Phone,
  Crown,
  Verified,
  MapPin,
  Heart,
  TrendingUp,
  Users,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Clock,
  DollarSign,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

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
  tags: string[];
  bio: string;
}

export function MobileOptimizedBrowser() {
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Filters
  const [filters, setFilters] = useState({
    onlineOnly: true,
    vipOnly: false,
    verifiedOnly: false,
    maxPrice: 100,
  });

  // Mock agents data
  const agents: Agent[] = [
    {
      id: '1',
      name: 'Sophie Anderson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      age: 24,
      location: 'Los Angeles',
      rating: 4.9,
      totalCalls: 3456,
      pricePerMin: 50,
      isOnline: true,
      isVIP: true,
      isVerified: true,
      tags: ['Friendly', 'Life Coach'],
      bio: 'Professional life coach and advisor',
    },
    {
      id: '2',
      name: 'Emma Wilson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      age: 26,
      location: 'New York',
      rating: 4.8,
      totalCalls: 2890,
      pricePerMin: 45,
      isOnline: true,
      isVIP: false,
      isVerified: true,
      tags: ['Entertainment', 'Gaming'],
      bio: 'Here for fun chats and good vibes!',
    },
    {
      id: '3',
      name: 'Mia Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      age: 23,
      location: 'Miami',
      rating: 4.95,
      totalCalls: 5234,
      pricePerMin: 60,
      isOnline: true,
      isVIP: true,
      isVerified: true,
      tags: ['Relationship Advice', 'Bilingual'],
      bio: 'Professional listener and advisor',
    },
  ];

  const filteredAgents = agents.filter((agent) => {
    if (filters.onlineOnly && !agent.isOnline) return false;
    if (filters.vipOnly && !agent.isVIP) return false;
    if (filters.verifiedOnly && !agent.isVerified) return false;
    if (agent.pricePerMin > filters.maxPrice) return false;
    if (searchQuery && !agent.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const toggleFavorite = (id: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
      toast.success('Removed from favorites');
    } else {
      newFavorites.add(id);
      toast.success('Added to favorites');
    }
    setFavorites(newFavorites);
  };

  const handleCall = (agent: Agent, type: 'video' | 'voice') => {
    toast.success(`Starting ${type} call with ${agent.name}...`);
  };

  if (selectedAgent) {
    return (
      <AgentDetailView 
        agent={selectedAgent}
        onBack={() => setSelectedAgent(null)}
        isFavorite={favorites.has(selectedAgent.id)}
        onToggleFavorite={() => toggleFavorite(selectedAgent.id)}
        onCall={handleCall}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pb-20">
      {/* Fixed Header */}
      <div className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="p-3 sm:p-4">
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-3">
            Find Agents
          </h1>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 sm:pl-10 pr-20 h-10 sm:h-12 text-sm sm:text-base"
            />
            <Button
              onClick={() => setShowFilters(!showFilters)}
              size="sm"
              variant={Object.values(filters).some(v => v === true) ? 'default' : 'outline'}
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 sm:h-10"
            >
              <Filter className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
              <span className="text-xs sm:text-sm">Filters</span>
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
              className="border-t bg-gray-50 overflow-hidden"
            >
              <div className="p-3 sm:p-4 space-y-3">
                {/* Toggle Filters */}
                <div className="flex flex-wrap gap-2">
                  <FilterToggle
                    label="Online Only"
                    active={filters.onlineOnly}
                    onChange={() => setFilters({ ...filters, onlineOnly: !filters.onlineOnly })}
                    color="green"
                  />
                  <FilterToggle
                    label="VIP Only"
                    active={filters.vipOnly}
                    onChange={() => setFilters({ ...filters, vipOnly: !filters.vipOnly })}
                    color="purple"
                  />
                  <FilterToggle
                    label="Verified Only"
                    active={filters.verifiedOnly}
                    onChange={() => setFilters({ ...filters, verifiedOnly: !filters.verifiedOnly })}
                    color="blue"
                  />
                </div>

                {/* Price Slider */}
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-2">
                    Max Price: {filters.maxPrice} coins/min
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="200"
                    step="10"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilters(false)}
                  className="w-full text-xs sm:text-sm"
                >
                  Apply Filters
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stats Bar */}
      <div className="p-3 sm:p-4">
        <div className="grid grid-cols-3 gap-2">
          <StatCard
            icon={Users}
            value={filteredAgents.length}
            label="Available"
            color="blue"
          />
          <StatCard
            icon={TrendingUp}
            value={filteredAgents.filter(a => a.isOnline).length}
            label="Online"
            color="green"
          />
          <StatCard
            icon={Crown}
            value={filteredAgents.filter(a => a.isVIP).length}
            label="VIP"
            color="purple"
          />
        </div>
      </div>

      {/* Agent List */}
      <div className="px-3 sm:px-4 space-y-3">
        {filteredAgents.map((agent, index) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            index={index}
            isFavorite={favorites.has(agent.id)}
            onToggleFavorite={() => toggleFavorite(agent.id)}
            onSelect={() => setSelectedAgent(agent)}
            onCall={handleCall}
          />
        ))}

        {filteredAgents.length === 0 && (
          <Card className="p-8 text-center">
            <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-base font-semibold mb-2">No agents found</h3>
            <p className="text-sm text-gray-600">Try adjusting your filters</p>
          </Card>
        )}
      </div>
    </div>
  );
}

// Filter Toggle Component
function FilterToggle({ label, active, onChange, color }: {
  label: string;
  active: boolean;
  onChange: () => void;
  color: 'green' | 'purple' | 'blue';
}) {
  const colorClasses = {
    green: active ? 'bg-green-500 text-white' : 'bg-white text-gray-700',
    purple: active ? 'bg-purple-500 text-white' : 'bg-white text-gray-700',
    blue: active ? 'bg-blue-500 text-white' : 'bg-white text-gray-700',
  };

  return (
    <button
      onClick={onChange}
      className={`px-3 py-1.5 rounded-full border text-xs sm:text-sm font-medium transition-all ${colorClasses[color]}`}
    >
      {label}
    </button>
  );
}

// Stat Card Component
function StatCard({ icon: Icon, value, label, color }: {
  icon: any;
  value: number;
  label: string;
  color: 'blue' | 'green' | 'purple';
}) {
  const colorClasses = {
    blue: 'from-blue-50 to-blue-100 text-blue-700',
    green: 'from-green-50 to-green-100 text-green-700',
    purple: 'from-purple-50 to-purple-100 text-purple-700',
  };

  return (
    <Card className={`bg-gradient-to-br ${colorClasses[color]} border-0`}>
      <CardContent className="p-3 text-center">
        <Icon className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1" />
        <div className="text-xl sm:text-2xl font-bold">{value}</div>
        <div className="text-xs">{label}</div>
      </CardContent>
    </Card>
  );
}

// Agent Card Component (Mobile-optimized)
function AgentCard({ agent, index, isFavorite, onToggleFavorite, onSelect, onCall }: {
  agent: Agent;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSelect: () => void;
  onCall: (agent: Agent, type: 'video' | 'voice') => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <div className="flex gap-3 p-3">
          {/* Avatar */}
          <div className="relative flex-shrink-0" onClick={onSelect}>
            <Avatar className="w-20 h-20 sm:w-24 sm:h-24 border-2 border-white ring-2 ring-purple-200">
              <AvatarImage src={agent.avatar} />
              <AvatarFallback>{agent.name[0]}</AvatarFallback>
            </Avatar>
            
            {/* Online Indicator */}
            {agent.isOnline && (
              <div className="absolute bottom-1 right-1">
                <div className="relative">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full border-2 border-white" />
                  <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75" />
                </div>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-0 left-0 flex gap-1">
              {agent.isVIP && (
                <Badge className="bg-yellow-500 text-white text-xs px-1 py-0 h-4">
                  <Crown className="w-2 h-2" />
                </Badge>
              )}
              {agent.isVerified && (
                <Badge className="bg-blue-500 text-white text-xs px-1 py-0 h-4">
                  <Verified className="w-2 h-2" />
                </Badge>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0" onClick={onSelect}>
            <div className="flex items-start justify-between mb-1">
              <h3 className="text-base sm:text-lg font-bold truncate">{agent.name}</h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite();
                }}
                className="flex-shrink-0 ml-2"
              >
                <Heart
                  className={`w-5 h-5 ${isFavorite ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`}
                />
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 mb-2">
              <div className="flex items-center gap-0.5">
                <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                <span className="font-bold">{agent.rating}</span>
              </div>
              <span>•</span>
              <MapPin className="w-3 h-3" />
              <span className="truncate">{agent.location}</span>
              <span>•</span>
              <span>{agent.age}y</span>
            </div>

            <div className="flex flex-wrap gap-1 mb-2">
              {agent.tags.slice(0, 2).map((tag, i) => (
                <Badge key={i} variant="outline" className="text-xs px-2 py-0 h-5">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-green-600 font-bold text-sm">
                <DollarSign className="w-4 h-4" />
                <span>{agent.pricePerMin}/min</span>
              </div>
              <div className="text-xs text-gray-500">
                {(agent.totalCalls / 1000).toFixed(1)}K calls
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 p-3 pt-0">
          <Button
            size="sm"
            className="bg-gradient-to-r from-purple-600 to-blue-600 h-9 text-xs sm:text-sm"
            onClick={(e) => {
              e.stopPropagation();
              onCall(agent, 'video');
            }}
          >
            <Video className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
            Video Call
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-9 text-xs sm:text-sm"
            onClick={(e) => {
              e.stopPropagation();
              onCall(agent, 'voice');
            }}
          >
            <Phone className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
            Voice Call
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

// Agent Detail View (Mobile-optimized)
function AgentDetailView({ agent, onBack, isFavorite, onToggleFavorite, onCall }: {
  agent: Agent;
  onBack: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onCall: (agent: Agent, type: 'video' | 'voice') => void;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header with Back Button */}
      <div className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="flex items-center gap-3 p-3 sm:p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="h-9 w-9 p-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg sm:text-xl font-bold">Agent Profile</h1>
        </div>
      </div>

      {/* Cover & Profile */}
      <div className="relative">
        {/* Cover */}
        <div className="h-32 sm:h-48 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600" />

        {/* Profile Card */}
        <div className="px-4 -mt-16 sm:-mt-20 pb-4">
          <Card className="p-4 sm:p-6">
            <div className="flex gap-4">
              {/* Avatar */}
              <Avatar className="w-24 h-24 sm:w-32 sm:h-32 border-4 border-white ring-4 ring-purple-200">
                <AvatarImage src={agent.avatar} />
                <AvatarFallback>{agent.name[0]}</AvatarFallback>
              </Avatar>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold">{agent.name}</h2>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{agent.location}</span>
                      <span>•</span>
                      <span>{agent.age} years</span>
                    </div>
                  </div>
                  <button onClick={onToggleFavorite}>
                    <Heart
                      className={`w-6 h-6 ${isFavorite ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`}
                    />
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                    <span className="font-bold text-lg">{agent.rating}</span>
                  </div>
                  {agent.isVIP && (
                    <Badge className="bg-yellow-500">
                      <Crown className="w-3 h-3 mr-1" />
                      VIP
                    </Badge>
                  )}
                  {agent.isVerified && (
                    <Badge className="bg-blue-500">
                      <Verified className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-700 mt-4">{agent.bio}</p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t">
              <div className="text-center">
                <div className="text-lg sm:text-xl font-bold text-purple-600">
                  {(agent.totalCalls / 1000).toFixed(1)}K
                </div>
                <div className="text-xs text-gray-600">Calls</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl font-bold text-green-600">
                  ${agent.pricePerMin}
                </div>
                <div className="text-xs text-gray-600">Per Min</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl font-bold text-blue-600">
                  {agent.rating}
                </div>
                <div className="text-xs text-gray-600">Rating</div>
              </div>
            </div>
          </Card>

          {/* Tags */}
          <Card className="mt-4 p-4">
            <h3 className="text-sm font-bold mb-3">Specialties</h3>
            <div className="flex flex-wrap gap-2">
              {agent.tags.map((tag, i) => (
                <Badge key={i} className="bg-purple-100 text-purple-700 hover:bg-purple-200">
                  {tag}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t shadow-lg p-3 sm:p-4">
        <div className="max-w-lg mx-auto grid grid-cols-2 gap-3">
          <Button
            className="bg-gradient-to-r from-purple-600 to-blue-600 h-12 text-sm sm:text-base"
            onClick={() => onCall(agent, 'video')}
          >
            <Video className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            Video Call
          </Button>
          <Button
            variant="outline"
            className="h-12 text-sm sm:text-base"
            onClick={() => onCall(agent, 'voice')}
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            Voice Call
          </Button>
        </div>
      </div>
    </div>
  );
}
