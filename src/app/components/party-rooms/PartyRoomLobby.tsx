import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Plus,
  Lock,
  Unlock,
  Video,
  Gift,
  Crown,
  Eye,
  DollarSign,
  Search,
  Filter,
  TrendingUp
} from 'lucide-react';
import { Button } from '../ui/button';
import { useSapphires } from '../../contexts/SapphiresContext';
import { projectId, publicAnonKey } from '../../lib/supabase';
import { toast } from 'sonner';

interface PartyRoom {
  id: string;
  hostId: string;
  name: string;
  description: string;
  thumbnail?: string;
  status: 'active' | 'ended';
  maxParticipants: number;
  participants: string[];
  isPrivate: boolean;
  settings: {
    allowGifts: boolean;
    allowChat: boolean;
    entryCost: number;
  };
  stats: {
    totalJoins: number;
    totalGifts: number;
  };
  host?: {
    name: string;
    avatar?: string;
  };
}

export const PartyRoomLobby: React.FC = () => {
  const [rooms, setRooms] = useState<PartyRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterFree, setFilterFree] = useState(false);
  const { balance } = useSapphires();

  // Create room form state
  const [roomName, setRoomName] = useState('');
  const [roomDescription, setRoomDescription] = useState('');
  const [maxParticipants, setMaxParticipants] = useState(8);
  const [isPrivate, setIsPrivate] = useState(false);
  const [password, setPassword] = useState('');
  const [entryCost, setEntryCost] = useState(0);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchRooms();
    const interval = setInterval(fetchRooms, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchRooms = async () => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/party-rooms/active`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        // Enrich rooms with host data
        const enrichedRooms = await Promise.all(
          data.rooms.map(async (room: PartyRoom) => {
            const hostResponse = await fetch(
              `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/users/${room.hostId}`,
              { headers: { 'Authorization': `Bearer ${session.access_token || publicAnonKey}` }}
            );
            const hostData = await hostResponse.json();
            return {
              ...room,
              host: hostData.user ? {
                name: hostData.user.name,
                avatar: hostData.user.avatar
              } : null
            };
          })
        );
        setRooms(enrichedRooms);
      }
    } catch (error) {
      console.error('Error fetching rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRoom = async () => {
    if (!roomName.trim()) {
      toast.error('Please enter a room name');
      return;
    }

    if (maxParticipants < 2 || maxParticipants > 50) {
      toast.error('Max participants must be between 2 and 50');
      return;
    }

    if (isPrivate && !password) {
      toast.error('Please set a password for private room');
      return;
    }

    setCreating(true);

    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/party-rooms/create`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({
            hostId: user.id,
            name: roomName,
            description: roomDescription,
            maxParticipants,
            isPrivate,
            password: isPrivate ? password : undefined,
            entryCost
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success('Party room created!');
        setShowCreateModal(false);
        resetForm();
        fetchRooms();
        // Navigate to room
        window.location.hash = `#party-room/${data.room.id}`;
      } else {
        toast.error(data.error || 'Failed to create room');
      }
    } catch (error) {
      console.error('Error creating room:', error);
      toast.error('Failed to create room');
    } finally {
      setCreating(false);
    }
  };

  const resetForm = () => {
    setRoomName('');
    setRoomDescription('');
    setMaxParticipants(8);
    setIsPrivate(false);
    setPassword('');
    setEntryCost(0);
  };

  const handleJoinRoom = (roomId: string) => {
    window.location.hash = `#party-room/${roomId}`;
  };

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.host?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = !filterFree || room.settings.entryCost === 0;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 flex items-center gap-3">
                <Users className="w-10 h-10 text-purple-600" />
                Party Rooms
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Join multi-user video rooms or create your own
              </p>
            </div>
            <Button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-6 text-lg font-bold shadow-xl"
            >
              <Plus className="w-6 h-6 mr-2" />
              Create Room
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <Video className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{rooms.length}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Active Rooms</div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {rooms.reduce((sum, room) => sum + room.participants.length, 0)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Participants</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-4 shadow-lg text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{balance.toLocaleString()} 💎</div>
                  <div className="text-sm opacity-90">Your Balance</div>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search rooms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-purple-600 outline-none"
              />
            </div>
            <button
              onClick={() => setFilterFree(!filterFree)}
              className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors ${
                filterFree
                  ? 'bg-purple-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              <Filter className="w-5 h-5" />
              Free Only
            </button>
          </div>
        </div>

        {/* Rooms Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full"
            />
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl">
            <Users className="w-20 h-20 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-600 dark:text-gray-400 mb-2">
              No rooms found
            </h3>
            <p className="text-gray-500 mb-6">
              Be the first to create a party room!
            </p>
            <Button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Room
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl cursor-pointer"
                onClick={() => handleJoinRoom(room.id)}
              >
                {/* Thumbnail */}
                <div className="h-48 bg-gradient-to-br from-purple-600 to-pink-600 relative">
                  <div className="absolute top-4 left-4 flex gap-2">
                    {room.isPrivate ? (
                      <div className="px-3 py-1 rounded-full bg-red-500 text-white text-sm font-semibold flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Private
                      </div>
                    ) : (
                      <div className="px-3 py-1 rounded-full bg-green-500 text-white text-sm font-semibold flex items-center gap-1">
                        <Unlock className="w-3 h-3" />
                        Public
                      </div>
                    )}
                    {room.settings.entryCost === 0 && (
                      <div className="px-3 py-1 rounded-full bg-blue-500 text-white text-sm font-semibold">
                        FREE
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white">
                    <Users className="w-4 h-4" />
                    <span className="font-semibold">
                      {room.participants.length}/{room.maxParticipants}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 truncate">{room.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {room.description || 'Join the fun!'}
                  </p>

                  {/* Host */}
                  <div className="flex items-center gap-2 mb-4">
                    {room.host?.avatar ? (
                      <img
                        src={room.host.avatar}
                        alt={room.host.name}
                        className="w-8 h-8 rounded-full"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                        <Crown className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-semibold">
                        {room.host?.name || 'Host'}
                      </div>
                      <div className="text-xs text-gray-500">Room Host</div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{room.stats.totalJoins} joins</span>
                    </div>
                    {room.settings.allowGifts && (
                      <div className="flex items-center gap-1">
                        <Gift className="w-4 h-4" />
                        <span>{room.stats.totalGifts} gifts</span>
                      </div>
                    )}
                  </div>

                  {/* Entry Cost */}
                  {room.settings.entryCost > 0 && (
                    <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Entry Cost
                        </span>
                        <span className="text-lg font-bold text-purple-600">
                          {room.settings.entryCost} 💎
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Join Button */}
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleJoinRoom(room.id);
                    }}
                    disabled={room.participants.length >= room.maxParticipants}
                    className={`w-full ${
                      room.participants.length >= room.maxParticipants
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                    }`}
                  >
                    {room.participants.length >= room.maxParticipants ? 'Room Full' : 'Join Room'}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Create Room Modal */}
        <AnimatePresence>
          {showCreateModal && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
              >
                <h2 className="text-3xl font-bold mb-6">Create Party Room</h2>

                <div className="space-y-6">
                  {/* Room Name */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Room Name *</label>
                    <input
                      type="text"
                      value={roomName}
                      onChange={(e) => setRoomName(e.target.value)}
                      placeholder="Enter room name..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:border-purple-600 outline-none"
                      maxLength={50}
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Description</label>
                    <textarea
                      value={roomDescription}
                      onChange={(e) => setRoomDescription(e.target.value)}
                      placeholder="Describe your room..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:border-purple-600 outline-none resize-none"
                      rows={3}
                      maxLength={200}
                    />
                  </div>

                  {/* Max Participants */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Max Participants: {maxParticipants}
                    </label>
                    <input
                      type="range"
                      min="2"
                      max="50"
                      value={maxParticipants}
                      onChange={(e) => setMaxParticipants(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>2</span>
                      <span>50</span>
                    </div>
                  </div>

                  {/* Entry Cost */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Entry Cost: {entryCost} 💎
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="10"
                      value={entryCost}
                      onChange={(e) => setEntryCost(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Free</span>
                      <span>1,000 💎</span>
                    </div>
                    {entryCost > 0 && (
                      <p className="text-sm text-purple-600 mt-2">
                        You'll earn 70% ({Math.floor(entryCost * 0.7)} 💎) from each entry
                      </p>
                    )}
                  </div>

                  {/* Private Room */}
                  <div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isPrivate}
                        onChange={(e) => setIsPrivate(e.target.checked)}
                        className="w-5 h-5"
                      />
                      <span className="font-semibold">Private Room (Requires Password)</span>
                    </label>
                  </div>

                  {/* Password */}
                  {isPrivate && (
                    <div>
                      <label className="block text-sm font-semibold mb-2">Password *</label>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter room password..."
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:border-purple-600 outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-4 mt-8">
                  <Button
                    onClick={() => {
                      setShowCreateModal(false);
                      resetForm();
                    }}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateRoom}
                    disabled={creating || !roomName.trim() || (isPrivate && !password)}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    {creating ? 'Creating...' : 'Create Room'}
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
