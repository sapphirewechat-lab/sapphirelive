import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Users, UserPlus, UserCheck, MessageCircle, Video, MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';

interface User {
  id: string;
  name: string;
  username: string;
  avatar?: string;
  bio?: string;
  isFollowing?: boolean;
  isFollower?: boolean;
  isOnline?: boolean;
  mutualFriends?: number;
}

interface FollowersFollowingModalProps {
  onClose: () => void;
  initialTab?: 'followers' | 'following';
  userId: string;
}

const MOCK_FOLLOWERS: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    username: 'sarah_j',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Travel enthusiast 🌍',
    isFollowing: true,
    isFollower: true,
    isOnline: true,
    mutualFriends: 12,
  },
  {
    id: '2',
    name: 'Mike Chen',
    username: 'mike_chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    bio: 'Photographer 📸',
    isFollowing: false,
    isFollower: true,
    isOnline: false,
    mutualFriends: 5,
  },
  {
    id: '3',
    name: 'Emma Wilson',
    username: 'emma.wilson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    bio: 'Artist & Designer',
    isFollowing: true,
    isFollower: true,
    isOnline: true,
    mutualFriends: 8,
  },
  {
    id: '4',
    name: 'Alex Brown',
    username: 'alex_b',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    bio: 'Fitness coach 💪',
    isFollowing: false,
    isFollower: true,
    isOnline: false,
    mutualFriends: 3,
  },
  {
    id: '5',
    name: 'Lisa Garcia',
    username: 'lisa.g',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    bio: 'Food blogger 🍕',
    isFollowing: true,
    isFollower: true,
    isOnline: true,
    mutualFriends: 15,
  },
];

const MOCK_FOLLOWING: User[] = [
  {
    id: '6',
    name: 'John Smith',
    username: 'john_smith',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    bio: 'Tech enthusiast',
    isFollowing: true,
    isFollower: false,
    isOnline: true,
    mutualFriends: 7,
  },
  {
    id: '7',
    name: 'Kate Miller',
    username: 'kate_m',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kate',
    bio: 'Fashion lover 👗',
    isFollowing: true,
    isFollower: true,
    isOnline: false,
    mutualFriends: 10,
  },
  {
    id: '8',
    name: 'David Lee',
    username: 'david.lee',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    bio: 'Musician 🎸',
    isFollowing: true,
    isFollower: false,
    isOnline: true,
    mutualFriends: 4,
  },
];

export function FollowersFollowingModal({ 
  onClose, 
  initialTab = 'followers',
  userId 
}: FollowersFollowingModalProps) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [followers, setFollowers] = useState(MOCK_FOLLOWERS);
  const [following, setFollowing] = useState(MOCK_FOLLOWING);

  const handleFollow = (user: User) => {
    if (user.isFollowing) {
      // Unfollow
      toast.success(`Unfollowed ${user.name}`);
    } else {
      // Follow
      toast.success(`Following ${user.name}`);
    }

    // Update state
    if (activeTab === 'followers') {
      setFollowers(followers.map(f => 
        f.id === user.id ? { ...f, isFollowing: !f.isFollowing } : f
      ));
    } else {
      setFollowing(following.map(f => 
        f.id === user.id ? { ...f, isFollowing: !f.isFollowing } : f
      ));
    }
  };

  const handleRemoveFollower = (user: User) => {
    toast.success(`Removed ${user.name} from followers`);
    setFollowers(followers.filter(f => f.id !== user.id));
  };

  const handleMessage = (user: User) => {
    toast.info(`Opening chat with ${user.name}`);
    onClose();
  };

  const handleVideoCall = (user: User) => {
    toast.info(`Starting video call with ${user.name}`);
    onClose();
  };

  const filteredFollowers = followers.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFollowing = following.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentList = activeTab === 'followers' ? filteredFollowers : filteredFollowing;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[80vh] flex flex-col border-2 border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {activeTab === 'followers' 
                  ? `${followers.length} Followers` 
                  : `${following.length} Following`}
              </h2>
              <button
                onClick={onClose}
                className="w-8 h-8 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'followers' | 'following')}>
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="followers" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Followers
                </TabsTrigger>
                <TabsTrigger value="following" className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4" />
                  Following
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Search */}
            <div className="mt-4">
              <Input
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          {/* User List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {currentList.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No users found</p>
              </div>
            ) : (
              currentList.map((user) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group"
                >
                  {/* Avatar with Online Status */}
                  <div className="relative">
                    <Avatar className="w-12 h-12 border-2 border-white dark:border-gray-800">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {user.isOnline && (
                      <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full" />
                    )}
                  </div>

                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900 dark:text-white truncate">
                        {user.name}
                      </p>
                      {user.isFollowing && user.isFollower && (
                        <Badge variant="secondary" className="text-xs">
                          Friends
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                      @{user.username}
                    </p>
                    {user.mutualFriends && user.mutualFriends > 0 && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        {user.mutualFriends} mutual friends
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {/* Quick Actions (visible on hover) */}
                    <div className="hidden group-hover:flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleMessage(user)}
                        className="w-8 h-8 p-0"
                        title="Message"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleVideoCall(user)}
                        className="w-8 h-8 p-0"
                        title="Video Call"
                      >
                        <Video className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Follow/Following Button */}
                    {user.isFollowing ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleFollow(user)}
                        className="min-w-[90px]"
                      >
                        <UserCheck className="w-4 h-4 mr-1" />
                        Following
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleFollow(user)}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 min-w-[90px]"
                      >
                        <UserPlus className="w-4 h-4 mr-1" />
                        Follow
                      </Button>
                    )}

                    {/* More Options */}
                    {activeTab === 'followers' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveFollower(user)}
                        className="w-8 h-8 p-0"
                        title="Remove follower"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Footer Stats */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {followers.length}
                </p>
                <p className="text-xs text-gray-500">Followers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {following.length}
                </p>
                <p className="text-xs text-gray-500">Following</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-600">
                  {followers.filter(f => f.isFollowing && f.isFollower).length}
                </p>
                <p className="text-xs text-gray-500">Friends</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
