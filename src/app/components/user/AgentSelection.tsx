import { useState, useMemo, useCallback, memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Video, Star, Heart, Search, Filter, MapPin, Clock, Phone, Loader2, X, ThumbsUp } from 'lucide-react';
import { toast } from 'sonner';
import { AgentCard } from '../AgentCard';
import { useInView } from 'react-intersection-observer';
import { useDebounce } from '../../hooks/useDebounce';

interface Agent {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  rating: number;
  status: 'online' | 'busy' | 'offline';
  location: string;
  specialties: string[];
  callsCompleted: number;
  pricePerMinute: number;
  isFavorite: boolean;
  likes: number;
  followers: number;
  isVIP: boolean;
}

interface AgentSelectionProps {
  onStartCall: (agentId: string) => void;
}

export function AgentSelection({ onStartCall }: AgentSelectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'online' | 'busy' | 'offline'>('all');
  const [favorites, setFavorites] = useState<string[]>(['1', '3']);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Debounce search query to prevent excessive re-renders
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  
  // Intersection observer for infinite scroll
  const { ref: loadMoreRef, inView } = useInView({
    threshold: 0,
    rootMargin: '100px',
  });

  const agents: Agent[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      bio: 'Professional life coach and business consultant. Let\'s talk about your goals!',
      rating: 4.9,
      status: 'online',
      location: 'New York, USA',
      specialties: ['Business', 'Lifestyle', 'Travel'],
      callsCompleted: 1250,
      pricePerMinute: 2.5,
      isFavorite: true,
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
      specialties: ['Technology', 'Gaming', 'Entertainment'],
      callsCompleted: 890,
      pricePerMinute: 2.0,
      isFavorite: false,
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
      specialties: ['Art', 'Music', 'Culture'],
      callsCompleted: 1450,
      pricePerMinute: 3.0,
      isFavorite: true,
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
      specialties: ['Fitness', 'Wellness', 'Motivation'],
      callsCompleted: 850,
      pricePerMinute: 2.2,
      isFavorite: false,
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
      specialties: ['Business', 'Finance', 'Consulting'],
      callsCompleted: 1100,
      pricePerMinute: 2.8,
      isFavorite: false,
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
      specialties: ['Entertainment', 'Comedy', 'Movies'],
      callsCompleted: 720,
      pricePerMinute: 1.8,
      isFavorite: false,
      likes: 1200,
      followers: 800,
      isVIP: false
    }
  ];

  const toggleFavorite = useCallback((agentId: string) => {
    setFavorites(prev => {
      if (prev.includes(agentId)) {
        toast.success('Removed from favorites');
        return prev.filter(id => id !== agentId);
      } else {
        toast.success('Added to favorites');
        return [...prev, agentId];
      }
    });
  }, []);

  // Memoize filtered agents to prevent unnecessary recalculations
  const filteredAgents = useMemo(() => {
    return agents.filter(agent => {
      const matchesSearch = agent.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
                           agent.specialties.some(s => s.toLowerCase().includes(debouncedSearchQuery.toLowerCase()));
      const matchesFilter = filterStatus === 'all' || agent.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [debouncedSearchQuery, filterStatus]);
  
  // Paginated agents for performance
  const paginatedAgents = useMemo(() => {
    return filteredAgents.slice(0, page * 12); // Load 12 agents per page
  }, [filteredAgents, page]);

  // Load more when scrolling
  useMemo(() => {
    if (inView && !loading && paginatedAgents.length < filteredAgents.length) {
      setLoading(true);
      // Simulate loading delay
      setTimeout(() => {
        setPage(prev => prev + 1);
        setLoading(false);
      }, 500);
    }
  }, [inView, loading, paginatedAgents.length, filteredAgents.length]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Browse Influencers</h2>
          <p className="text-gray-600">Choose from our verified professional influencers</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search influencers by name or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant={filterStatus === 'all' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('all')}
            size="sm"
          >
            <Filter className="w-4 h-4 mr-2" />
            All
          </Button>
          <Button
            variant={filterStatus === 'online' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('online')}
            size="sm"
          >
            Online
          </Button>
          <Button
            variant={filterStatus === 'busy' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('busy')}
            size="sm"
          >
            Busy
          </Button>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {paginatedAgents.map((agent) => (
          <AgentCard
            key={agent.id}
            id={agent.id}
            name={agent.name}
            avatar={agent.avatar}
            bio={agent.bio}
            rating={agent.rating}
            totalCalls={agent.callsCompleted}
            likes={agent.likes}
            followers={agent.followers}
            isOnline={agent.status === 'online'}
            isVIP={agent.isVIP}
            tags={agent.specialties}
            onStartCall={onStartCall}
          />
        ))}
      </div>

      {filteredAgents.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No agents found matching your criteria</p>
        </div>
      )}

      {/* Load More Button */}
      {loading && (
        <div className="text-center py-12">
          <Loader2 className="animate-spin h-6 w-6 text-gray-500" />
        </div>
      )}
      {!loading && paginatedAgents.length < filteredAgents.length && (
        <div className="text-center py-12" ref={loadMoreRef}>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage(prev => prev + 1)}
          >
            Load More
          </Button>
        </div>
      )}
    </div>
  );
}