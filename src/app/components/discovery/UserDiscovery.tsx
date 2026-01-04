import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Video, 
  MessageCircle, 
  Heart, 
  MapPin, 
  Star, 
  Filter,
  Search,
  Gift,
  Users,
  Sparkles
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { projectId, publicAnonKey } from '../../lib/supabase';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  location?: string;
  rating?: number;
  status?: 'online' | 'offline' | 'busy';
  isLive?: boolean;
  bio?: string;
  age?: number;
  interests?: string[];
}

interface UserDiscoveryProps {
  currentUserId?: string;
  onStartCall: (user: User) => void;
  onStartChat: (user: User) => void;
}

export const UserDiscovery: React.FC<UserDiscoveryProps> = ({
  currentUserId,
  onStartCall,
  onStartChat
}) => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filter, setFilter] = useState({
    status: 'all',
    location: 'all',
    liveOnly: false
  });

  useEffect(() => {
    fetchUsers();
    // Refresh users every 30 seconds
    const interval = setInterval(fetchUsers, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    applyFilters();
  }, [users, searchQuery, filter]);

  const fetchUsers = async () => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/users`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        // Filter out current user and add mock data for demo
        const otherUsers = data.users
          .filter((u: any) => u.id !== currentUserId)
          .map((u: any) => ({
            ...u,
            status: Math.random() > 0.3 ? 'online' : 'offline',
            isLive: Math.random() > 0.8,
            rating: 4 + Math.random(),
            location: ['New York', 'Los Angeles', 'London', 'Tokyo', 'Paris'][Math.floor(Math.random() * 5)],
            bio: 'Hey there! I love meeting new people and having great conversations.',
            age: 20 + Math.floor(Math.random() * 20),
            interests: ['Music', 'Travel', 'Gaming', 'Fitness'].slice(0, 2 + Math.floor(Math.random() * 2))
          }));
        setUsers(otherUsers);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...users];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(u => 
        u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.location?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (filter.status !== 'all') {
      filtered = filtered.filter(u => u.status === filter.status);
    }

    // Live only filter
    if (filter.liveOnly) {
      filtered = filtered.filter(u => u.isLive);
    }

    // Sort: online first, then live, then by rating
    filtered.sort((a, b) => {
      if (a.status === 'online' && b.status !== 'online') return -1;
      if (a.status !== 'online' && b.status === 'online') return 1;
      if (a.isLive && !b.isLive) return -1;
      if (!a.isLive && b.isLive) return 1;
      return (b.rating || 0) - (a.rating || 0);
    });

    setFilteredUsers(filtered);
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-600">Finding amazing people...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Discover People
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {filteredUsers.length} people available
            </p>
          </div>
          
          <Button
            onClick={() => setShowFilters(!showFilters)}
            variant="outline"
            className="gap-2"
          >
            <Filter className="w-5 h-5" />
            Filters
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 py-6 text-lg"
          />
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mt-4 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Status</label>
                    <select
                      value={filter.status}
                      onChange={(e) => setFilter({ ...filter, status: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                    >
                      <option value="all">All</option>
                      <option value="online">Online</option>
                      <option value="offline">Offline</option>
                      <option value="busy">Busy</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <select
                      value={filter.location}
                      onChange={(e) => setFilter({ ...filter, location: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                    >
                      <option value="all">All Locations</option>
                      <option value="New York">New York</option>
                      <option value="Los Angeles">Los Angeles</option>
                      <option value="London">London</option>
                      <option value="Tokyo">Tokyo</option>
                      <option value="Paris">Paris</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filter.liveOnly}
                        onChange={(e) => setFilter({ ...filter, liveOnly: e.target.checked })}
                        className="w-5 h-5 rounded"
                      />
                      <span className="text-sm font-medium">Live Streams Only</span>
                    </label>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User Grid */}
      <div className="max-w-7xl mx-auto">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-20">
            <Users className="w-20 h-20 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No users found
            </h3>
            <p className="text-gray-500">Try adjusting your filters or search query</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredUsers.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow"
              >
                {/* User Avatar */}
                <div className="relative">
                  <div className="h-64 bg-gradient-to-br from-purple-400 via-pink-400 to-purple-500 flex items-center justify-center relative">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-white text-6xl font-bold">
                        {user.name?.charAt(0)?.toUpperCase()}
                      </div>
                    )}
                    
                    {/* Live Badge */}
                    {user.isLive && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2 animate-pulse">
                        <div className="w-2 h-2 bg-white rounded-full" />
                        LIVE
                      </div>
                    )}

                    {/* Status Indicator */}
                    <div className={`absolute top-4 right-4 w-4 h-4 rounded-full ${getStatusColor(user.status)} ring-4 ring-white`} />
                  </div>

                  {/* User Info */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{user.name}</h3>
                        {user.age && (
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{user.age} years</span>
                        )}
                      </div>
                      {user.rating && (
                        <div className="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900 px-2 py-1 rounded-full">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="text-sm font-semibold">{user.rating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>

                    {user.location && (
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-3">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{user.location}</span>
                      </div>
                    )}

                    {user.bio && (
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                        {user.bio}
                      </p>
                    )}

                    {user.interests && user.interests.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {user.interests.map((interest, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full text-xs font-medium"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        onClick={() => onStartCall(user)}
                        disabled={user.status !== 'online'}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2"
                      >
                        <Video className="w-4 h-4" />
                        Call
                      </Button>
                      <Button
                        onClick={() => onStartChat(user)}
                        variant="outline"
                        className="gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Chat
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};