import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Users,
  Video,
  Mic,
  Gamepad2,
  Crown,
  Lock,
  Plus,
  Search,
  Filter,
  MapPin,
  Star,
  TrendingUp,
  Play,
  Coins,
  Eye,
  Settings,
  Globe,
  UserCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { partyRoomService, PartyRoom, SocialMatchingFilter, ROOM_THEMES, AVAILABLE_GAMES } from '../services/partyRoomService';

interface PartyRoomBrowserProps {
  currentUserId: string;
  onJoinRoom: (room: PartyRoom) => void;
}

export function PartyRoomBrowser({ currentUserId, onJoinRoom }: PartyRoomBrowserProps) {
  const [rooms, setRooms] = useState<PartyRoom[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<SocialMatchingFilter>({});
  const [activeTab, setActiveTab] = useState('all');

  // Create Room Form
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomType, setNewRoomType] = useState<'video' | 'voice' | 'game'>('video');
  const [newRoomPrivate, setNewRoomPrivate] = useState(false);
  const [newRoomPassword, setNewRoomPassword] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(ROOM_THEMES[0]);

  useEffect(() => {
    loadRooms();
    const interval = setInterval(loadRooms, 5000); // Refresh every 5s
    return () => clearInterval(interval);
  }, [filters]);

  const loadRooms = async () => {
    const foundRooms = await partyRoomService.findRooms(filters);
    setRooms(foundRooms);
  };

  const handleCreateRoom = async () => {
    if (!newRoomName.trim()) {
      toast.error('Please enter a room name');
      return;
    }

    const room = await partyRoomService.createRoom(currentUserId, {
      name: newRoomName,
      type: newRoomType,
      isPrivate: newRoomPrivate,
      password: newRoomPrivate ? newRoomPassword : undefined,
      theme: selectedTheme,
    });

    toast.success('Room created!', {
      description: 'You are now the host',
    });

    setShowCreateModal(false);
    onJoinRoom(room);
  };

  const handleJoinRoom = async (room: PartyRoom) => {
    if (room.isPrivate) {
      const password = prompt('Enter room password:');
      const result = await partyRoomService.joinRoom(room.id, currentUserId, password || undefined);
      
      if (result.success && result.room) {
        onJoinRoom(result.room);
      } else {
        toast.error('Failed to join', {
          description: result.error,
        });
      }
    } else {
      const result = await partyRoomService.joinRoom(room.id, currentUserId);
      if (result.success && result.room) {
        onJoinRoom(result.room);
      } else {
        toast.error('Failed to join', {
          description: result.error,
        });
      }
    }
  };

  const filteredRooms = rooms.filter(room => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        room.name.toLowerCase().includes(query) ||
        room.hostName.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const videoRooms = filteredRooms.filter(r => r.type === 'video');
  const voiceRooms = filteredRooms.filter(r => r.type === 'voice');
  const gameRooms = filteredRooms.filter(r => r.type === 'game');

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Party Rooms
          </h1>
          <p className="text-gray-600 mt-1">Join or create group video, voice, and game rooms</p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowFilterModal(true)}
            className="gap-2"
          >
            <Filter className="w-4 h-4" />
            Filters
          </Button>
          <Button
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-purple-600 to-blue-600 gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Room
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Search rooms or hosts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Active Filters */}
      {Object.keys(filters).length > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.gender && (
            <Badge variant="outline" className="gap-1">
              Gender: {filters.gender}
              <button onClick={() => setFilters({ ...filters, gender: undefined })}>×</button>
            </Badge>
          )}
          {filters.location && (
            <Badge variant="outline" className="gap-1">
              <MapPin className="w-3 h-3" />
              {filters.location.country}
              <button onClick={() => setFilters({ ...filters, location: undefined })}>×</button>
            </Badge>
          )}
          {filters.vipOnly && (
            <Badge variant="outline" className="gap-1">
              <Star className="w-3 h-3" />
              VIP Only
              <button onClick={() => setFilters({ ...filters, vipOnly: false })}>×</button>
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFilters({})}
          >
            Clear All
          </Button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{filteredRooms.length}</div>
              <div className="text-sm text-gray-600">Active Rooms</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {filteredRooms.reduce((sum, r) => sum + r.currentParticipants, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Participants</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{gameRooms.length}</div>
              <div className="text-sm text-gray-600">Game Rooms</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600">
                {filteredRooms.filter(r => r.gameSession).length}
              </div>
              <div className="text-sm text-gray-600">Games in Progress</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">
            All ({filteredRooms.length})
          </TabsTrigger>
          <TabsTrigger value="video">
            <Video className="w-4 h-4 mr-2" />
            Video ({videoRooms.length})
          </TabsTrigger>
          <TabsTrigger value="voice">
            <Mic className="w-4 h-4 mr-2" />
            Voice ({voiceRooms.length})
          </TabsTrigger>
          <TabsTrigger value="game">
            <Gamepad2 className="w-4 h-4 mr-2" />
            Games ({gameRooms.length})
          </TabsTrigger>
        </TabsList>

        {/* All Rooms */}
        <TabsContent value="all">
          <RoomGrid rooms={filteredRooms} onJoin={handleJoinRoom} />
        </TabsContent>

        {/* Video Rooms */}
        <TabsContent value="video">
          <RoomGrid rooms={videoRooms} onJoin={handleJoinRoom} />
        </TabsContent>

        {/* Voice Rooms */}
        <TabsContent value="voice">
          <RoomGrid rooms={voiceRooms} onJoin={handleJoinRoom} />
        </TabsContent>

        {/* Game Rooms */}
        <TabsContent value="game">
          <RoomGrid rooms={gameRooms} onJoin={handleJoinRoom} />
        </TabsContent>
      </Tabs>

      {/* Create Room Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create Party Room</DialogTitle>
            <DialogDescription>
              Set up your own video, voice, or game room
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Room Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Room Name</label>
              <Input
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                placeholder="Enter room name..."
              />
            </div>

            {/* Room Type */}
            <div>
              <label className="block text-sm font-medium mb-2">Room Type</label>
              <div className="grid grid-cols-3 gap-2">
                {(['video', 'voice', 'game'] as const).map((type) => (
                  <div
                    key={type}
                    onClick={() => setNewRoomType(type)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all text-center ${
                      newRoomType === type
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {type === 'video' && <Video className="w-8 h-8 mx-auto mb-2" />}
                    {type === 'voice' && <Mic className="w-8 h-8 mx-auto mb-2" />}
                    {type === 'game' && <Gamepad2 className="w-8 h-8 mx-auto mb-2" />}
                    <div className="font-semibold capitalize">{type}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Theme */}
            <div>
              <label className="block text-sm font-medium mb-2">Theme</label>
              <div className="grid grid-cols-2 gap-2">
                {ROOM_THEMES.map((theme) => (
                  <div
                    key={theme.name}
                    onClick={() => setSelectedTheme(theme)}
                    className={`p-4 rounded-lg cursor-pointer transition-all ${
                      selectedTheme.name === theme.name ? 'ring-2 ring-purple-600' : ''
                    }`}
                    style={{ background: theme.background }}
                  >
                    <div className="text-white font-semibold">{theme.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-semibold">Private Room</div>
                <div className="text-sm text-gray-600">Require password to join</div>
              </div>
              <button
                onClick={() => setNewRoomPrivate(!newRoomPrivate)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  newRoomPrivate ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  newRoomPrivate ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>

            {newRoomPrivate && (
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <Input
                  type="password"
                  value={newRoomPassword}
                  onChange={(e) => setNewRoomPassword(e.target.value)}
                  placeholder="Enter password..."
                />
              </div>
            )}

            <Button onClick={handleCreateRoom} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Create Room
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Filter Modal */}
      <Dialog open={showFilterModal} onOpenChange={setShowFilterModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filter Rooms</DialogTitle>
            <DialogDescription>
              Find rooms that match your preferences
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Gender Filter */}
            <div>
              <label className="block text-sm font-medium mb-2">Gender Preference</label>
              <select
                className="w-full px-3 py-2 border rounded-lg"
                value={filters.gender || 'any'}
                onChange={(e) => setFilters({ ...filters, gender: e.target.value as any })}
              >
                <option value="any">Any</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="block text-sm font-medium mb-2">Location</label>
              <Input
                placeholder="Enter country or city..."
                value={filters.location?.country || ''}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    location: { country: e.target.value },
                  })
                }
              />
            </div>

            {/* Age Range */}
            <div>
              <label className="block text-sm font-medium mb-2">Age Range</label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters.ageRange?.min || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      ageRange: { ...filters.ageRange, min: Number(e.target.value) } as any,
                    })
                  }
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters.ageRange?.max || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      ageRange: { ...filters.ageRange, max: Number(e.target.value) } as any,
                    })
                  }
                />
              </div>
            </div>

            {/* VIP Only */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filters.vipOnly || false}
                onChange={(e) => setFilters({ ...filters, vipOnly: e.target.checked })}
              />
              <label className="text-sm">VIP Rooms Only</label>
            </div>

            {/* Betting Rooms */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filters.allowBetting || false}
                onChange={(e) => setFilters({ ...filters, allowBetting: e.target.checked })}
              />
              <label className="text-sm">Rooms with Betting</label>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setFilters({})} className="flex-1">
                Clear
              </Button>
              <Button onClick={() => setShowFilterModal(false)} className="flex-1">
                Apply
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Room Grid Component
function RoomGrid({ rooms, onJoin }: { rooms: PartyRoom[]; onJoin: (room: PartyRoom) => void }) {
  if (rooms.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center text-gray-500">
          <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">No rooms found</h3>
          <p className="text-sm">Be the first to create a room!</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
      {rooms.map((room) => (
        <RoomCard key={room.id} room={room} onJoin={onJoin} />
      ))}
    </div>
  );
}

// Room Card Component
function RoomCard({ room, onJoin }: { room: PartyRoom; onJoin: (room: PartyRoom) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group"
    >
      <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        {/* Room Header */}
        <div
          className="h-32 relative"
          style={{ background: room.theme.background }}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute top-2 left-2 flex gap-2">
            <Badge className={`${
              room.type === 'video' ? 'bg-blue-500' :
              room.type === 'voice' ? 'bg-purple-500' :
              'bg-green-500'
            }`}>
              {room.type === 'video' && <Video className="w-3 h-3 mr-1" />}
              {room.type === 'voice' && <Mic className="w-3 h-3 mr-1" />}
              {room.type === 'game' && <Gamepad2 className="w-3 h-3 mr-1" />}
              {room.type}
            </Badge>
            {room.isPrivate && (
              <Badge className="bg-red-500">
                <Lock className="w-3 h-3 mr-1" />
                Private
              </Badge>
            )}
          </div>
          <div className="absolute bottom-2 right-2">
            <Badge className="bg-white text-black">
              <Eye className="w-3 h-3 mr-1" />
              {room.currentParticipants}/{room.maxParticipants}
            </Badge>
          </div>
        </div>

        <CardContent className="p-4">
          {/* Room Info */}
          <div className="mb-3">
            <h3 className="font-bold text-lg mb-1 truncate">{room.name}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Avatar className="w-5 h-5">
                <AvatarImage src={room.hostAvatar} />
                <AvatarFallback>{room.hostName[0]}</AvatarFallback>
              </Avatar>
              <span className="truncate">{room.hostName}</span>
              <Crown className="w-4 h-4 text-yellow-500" />
            </div>
          </div>

          {/* Game Info */}
          {room.gameSession && (
            <div className="mb-3 p-2 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Gamepad2 className="w-4 h-4" />
                  <span className="font-semibold">{room.gameSession.gameName}</span>
                </div>
                <Badge className="bg-yellow-500">
                  <Coins className="w-3 h-3 mr-1" />
                  {room.gameSession.bettingPool.totalAmount}
                </Badge>
              </div>
            </div>
          )}

          {/* Participants Preview */}
          <div className="flex items-center gap-1 mb-3">
            {room.participants.slice(0, 3).map((p) => (
              <Avatar key={p.userId} className="w-8 h-8 border-2 border-white">
                <AvatarImage src={p.avatar} />
                <AvatarFallback>{p.userName[0]}</AvatarFallback>
              </Avatar>
            ))}
            {room.currentParticipants > 3 && (
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold">
                +{room.currentParticipants - 3}
              </div>
            )}
          </div>

          {/* Join Button */}
          <Button
            onClick={() => onJoin(room)}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            disabled={room.currentParticipants >= room.maxParticipants}
          >
            {room.currentParticipants >= room.maxParticipants ? (
              <>Full</>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Join Room
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
