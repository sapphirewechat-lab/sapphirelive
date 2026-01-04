import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Input } from './ui/input';
import {
  X,
  Search,
  UserPlus,
  UserCheck,
  MessageCircle,
  Video,
  Star,
  Clock,
  Zap,
  Flame,
  MoreVertical,
  Users,
  Crown,
  Sparkles
} from 'lucide-react';
import { toast } from 'sonner';

interface Friend {
  id: string;
  name: string;
  username: string;
  avatar: string;
  status: 'online' | 'offline' | 'busy';
  lastActive?: string;
  streakDays?: number;
  isVerified: boolean;
  isPremium: boolean;
  mutualFriends: number;
  bio: string;
}

const MOCK_FRIENDS: Friend[] = [
  {
    id: 'f1',
    name: 'Emma Wilson',
    username: '@emma_w',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
    status: 'online',
    streakDays: 15,
    isVerified: true,
    isPremium: true,
    mutualFriends: 8,
    bio: 'Travel enthusiast 🌍 | Coffee lover ☕'
  },
  {
    id: 'f2',
    name: 'Alex Chen',
    username: '@alex_chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    status: 'online',
    streakDays: 42,
    isVerified: true,
    isPremium: false,
    mutualFriends: 12,
    bio: 'Tech geek 💻 | Gaming pro 🎮'
  },
  {
    id: 'f3',
    name: 'Sofia Martinez',
    username: '@sofia_m',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia',
    status: 'busy',
    streakDays: 7,
    isVerified: false,
    isPremium: true,
    mutualFriends: 5,
    bio: 'Artist 🎨 | Music lover 🎵'
  },
  {
    id: 'f4',
    name: 'Michael Johnson',
    username: '@mike_j',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
    status: 'offline',
    lastActive: '2h ago',
    streakDays: 3,
    isVerified: true,
    isPremium: false,
    mutualFriends: 15,
    bio: 'Fitness trainer 💪 | Motivator ⚡'
  },
];

const MOCK_SUGGESTED: Friend[] = [
  {
    id: 's1',
    name: 'Oliver Smith',
    username: '@oliver_s',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=oliver',
    status: 'online',
    isVerified: true,
    isPremium: false,
    mutualFriends: 18,
    bio: 'Photographer 📸 | Traveler 🌏'
  },
  {
    id: 's2',
    name: 'Mia Rodriguez',
    username: '@mia_r',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mia',
    status: 'online',
    isVerified: false,
    isPremium: true,
    mutualFriends: 7,
    bio: 'Dancer 💃 | Yoga instructor 🧘‍♀️'
  },
];

interface FriendsSnapchatProps {
  onClose: () => void;
}

export function FriendsSnapchat({ onClose }: FriendsSnapchatProps) {
  const [activeTab, setActiveTab] = useState<'friends' | 'suggested' | 'requests'>('friends');
  const [searchQuery, setSearchQuery] = useState('');
  const [friends, setFriends] = useState<Friend[]>(MOCK_FRIENDS);
  const [suggested, setSuggested] = useState<Friend[]>(MOCK_SUGGESTED);
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    friend.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddFriend = (friend: Friend) => {
    setFriends([...friends, { ...friend, streakDays: 0 }]);
    setSuggested(suggested.filter(s => s.id !== friend.id));
    toast.success(`Added ${friend.name} as a friend!`, {
      icon: '👋'
    });
  };

  const handleRemoveFriend = (friendId: string) => {
    const friend = friends.find(f => f.id === friendId);
    if (friend) {
      setFriends(friends.filter(f => f.id !== friendId));
      toast.success(`Removed ${friend.name} from friends`);
    }
  };

  const handleVideoCall = (friend: Friend) => {
    toast.loading(`Calling ${friend.name}...`, { duration: 2000 });
    setTimeout(() => {
      toast.success(`Connected with ${friend.name}!`);
    }, 2000);
  };

  const handleMessage = (friend: Friend) => {
    toast.success(`Opening chat with ${friend.name}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm overflow-y-auto">
      <div className="min-h-screen p-4 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                <Users className="w-8 h-8 text-purple-400" />
                Friends
              </h1>
              <p className="text-gray-400 mt-1">Connect with your friends</p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="flex gap-2 mb-6">
            <Button
              variant={activeTab === 'friends' ? 'default' : 'outline'}
              onClick={() => setActiveTab('friends')}
              className={`flex-1 ${activeTab === 'friends' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-800/50 border-gray-700'}`}
            >
              <UserCheck className="w-4 h-4 mr-2" />
              My Friends ({friends.length})
            </Button>
            <Button
              variant={activeTab === 'suggested' ? 'default' : 'outline'}
              onClick={() => setActiveTab('suggested')}
              className={`flex-1 ${activeTab === 'suggested' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-800/50 border-gray-700'}`}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Suggested ({suggested.length})
            </Button>
          </div>

          {activeTab === 'friends' && (
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search friends..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500"
                />
              </div>
            </div>
          )}

          {activeTab === 'friends' && (
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {filteredFriends.map((friend) => (
                  <motion.div
                    key={friend.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    layout
                  >
                    <Card className="bg-gray-800/50 border-purple-500/30 hover:border-purple-400/50 transition-all overflow-hidden">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <Avatar className="w-16 h-16 border-2 border-purple-500">
                              <AvatarImage src={friend.avatar} />
                              <AvatarFallback>{friend.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className={`absolute bottom-0 right-0 w-5 h-5 ${getStatusColor(friend.status)} border-2 border-gray-800 rounded-full`} />
                            {friend.streakDays && friend.streakDays > 0 && (
                              <div className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                                <Flame className="w-3 h-3" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-white font-bold">{friend.name}</h3>
                              {friend.isVerified && (
                                <Badge className="bg-blue-600 text-white text-xs">
                                  <Star className="w-3 h-3" />
                                </Badge>
                              )}
                              {friend.isPremium && (
                                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs">
                                  <Crown className="w-3 h-3" />
                                </Badge>
                              )}
                            </div>
                            <p className="text-gray-400 text-sm mb-1">{friend.username}</p>
                            <div className="flex items-center gap-3 text-xs text-gray-500">
                              {friend.status === 'online' && (
                                <span className="text-green-400 flex items-center gap-1">
                                  <Zap className="w-3 h-3" />
                                  Online
                                </span>
                              )}
                              {friend.status === 'offline' && friend.lastActive && (
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {friend.lastActive}
                                </span>
                              )}
                              {friend.streakDays && friend.streakDays > 0 && (
                                <span className="text-orange-400 flex items-center gap-1">
                                  <Flame className="w-3 h-3" />
                                  {friend.streakDays} day streak
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                {friend.mutualFriends} mutual
                              </span>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleMessage(friend)}
                              className="bg-purple-600 hover:bg-purple-700 text-white"
                              title="Message"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleVideoCall(friend)}
                              disabled={friend.status === 'offline'}
                              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white disabled:opacity-50"
                              title="Video Call"
                            >
                              <Video className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedFriend(friend)}
                              className="border-gray-700 hover:bg-gray-700 text-gray-300"
                              title="More Options"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredFriends.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                  <p className="text-gray-400 text-lg">No friends found</p>
                  <p className="text-gray-500 text-sm">Try adjusting your search</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'suggested' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {suggested.map((friend) => (
                  <motion.div
                    key={friend.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    layout
                  >
                    <Card className="bg-gray-800/50 border-purple-500/30 hover:border-purple-400/50 transition-all overflow-hidden">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3 mb-3">
                          <Avatar className="w-14 h-14 border-2 border-purple-500">
                            <AvatarImage src={friend.avatar} />
                            <AvatarFallback>{friend.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-white font-bold text-sm">{friend.name}</h3>
                              {friend.isVerified && (
                                <Star className="w-3 h-3 text-blue-400" />
                              )}
                              {friend.isPremium && (
                                <Crown className="w-3 h-3 text-yellow-400" />
                              )}
                            </div>
                            <p className="text-gray-400 text-xs mb-1">{friend.username}</p>
                            <p className="text-gray-500 text-xs line-clamp-1">{friend.bio}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {friend.mutualFriends} mutual friends
                          </span>
                        </div>
                        <Button
                          onClick={() => handleAddFriend(friend)}
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                          size="sm"
                        >
                          <UserPlus className="w-4 h-4 mr-2" />
                          Add Friend
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>

              {suggested.length === 0 && (
                <div className="col-span-2 text-center py-12">
                  <Sparkles className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                  <p className="text-gray-400 text-lg">No suggestions available</p>
                  <p className="text-gray-500 text-sm">Check back later for new friend suggestions</p>
                </div>
              )}
            </div>
          )}
        </div>

        {selectedFriend && (
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedFriend(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-900 border border-purple-500/30 rounded-2xl overflow-hidden max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-8">
                <button
                  onClick={() => setSelectedFriend(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur rounded-full flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
                <div className="flex flex-col items-center text-center">
                  <Avatar className="w-24 h-24 border-4 border-white mb-4">
                    <AvatarImage src={selectedFriend.avatar} />
                    <AvatarFallback>{selectedFriend.name[0]}</AvatarFallback>
                  </Avatar>
                  <h2 className="text-2xl font-bold text-white mb-1">{selectedFriend.name}</h2>
                  <p className="text-gray-400 mb-2">{selectedFriend.username}</p>
                  <p className="text-gray-300 text-sm mb-4">{selectedFriend.bio}</p>
                  <div className="flex gap-2 mb-4">
                    {selectedFriend.isVerified && (
                      <Badge className="bg-blue-600 text-white">
                        <Star className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    {selectedFriend.isPremium && (
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                        <Crown className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <Button
                  onClick={() => handleMessage(selectedFriend)}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
                <Button
                  onClick={() => handleVideoCall(selectedFriend)}
                  disabled={selectedFriend.status === 'offline'}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white disabled:opacity-50"
                >
                  <Video className="w-5 h-5 mr-2" />
                  Video Call
                </Button>
                <Button
                  onClick={() => {
                    handleRemoveFriend(selectedFriend.id);
                    setSelectedFriend(null);
                  }}
                  variant="outline"
                  className="w-full border-red-600 text-red-500 hover:bg-red-900/20"
                >
                  Remove Friend
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}