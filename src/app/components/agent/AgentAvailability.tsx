import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Power, 
  Heart, 
  Star,
  Users, 
  Phone,
  Zap,
  TrendingUp,
  Bell,
  Sparkles,
  Coins,
  Crown,
  Activity,
  Video,
  Clock,
  MessageCircle
} from 'lucide-react';
import { toast } from 'sonner';

interface AgentAvailabilityProps {
  onAcceptRandomCall: () => void;
}

interface User {
  id: string;
  name: string;
  avatar: string;
  countryFlag: string;
  status: 'active' | 'liked' | 'super-liked' | 'new' | 'purchased';
  timestamp: string;
  sapphires?: number;
  message?: string;
  isVIP?: boolean;
}

export function AgentAvailability({ onAcceptRandomCall }: AgentAvailabilityProps) {
  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState('active');

  const activeUsers: User[] = [
    { id: '1', name: 'John Smith', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john1', countryFlag: '🇺🇸', status: 'active', timestamp: '2 min ago', isVIP: true },
    { id: '2', name: 'Emma Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma1', countryFlag: '🇬🇧', status: 'active', timestamp: '5 min ago' },
    { id: '3', name: 'Carlos Garcia', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos', countryFlag: '🇪🇸', status: 'active', timestamp: '8 min ago' },
    { id: '4', name: 'Yuki Tanaka', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yuki1', countryFlag: '🇯🇵', status: 'active', timestamp: '10 min ago', isVIP: true },
    { id: '5', name: 'Sophie Martin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sophie', countryFlag: '🇫🇷', status: 'active', timestamp: '12 min ago' },
    { id: '6', name: 'Ahmed Ali', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed', countryFlag: '🇦🇪', status: 'active', timestamp: '15 min ago' },
  ];

  const likedProfiles: User[] = [
    { id: '11', name: 'Sarah Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah1', countryFlag: '🇨🇦', status: 'liked', timestamp: '3 min ago', message: 'Liked your profile' },
    { id: '12', name: 'Mike Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike1', countryFlag: '🇨🇳', status: 'liked', timestamp: '7 min ago', message: 'Added to favorites' },
    { id: '13', name: 'Isabella Rose', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=isabella', countryFlag: '🇮🇹', status: 'liked', timestamp: '20 min ago', message: 'Liked your profile', isVIP: true },
    { id: '14', name: 'David Kim', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david2', countryFlag: '🇰🇷', status: 'liked', timestamp: '35 min ago', message: 'Added to favorites' },
  ];

  const superLikeProfiles: User[] = [
    { id: '21', name: 'Lisa Anderson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisa', countryFlag: '🇦🇺', status: 'super-liked', timestamp: '1 min ago', message: 'Super liked! Wants priority call', sapphires: 45, isVIP: true },
    { id: '22', name: 'Robert Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=robert1', countryFlag: '🇳🇿', status: 'super-liked', timestamp: '4 min ago', message: 'Super liked! Waiting for your call', sapphires: 30 },
    { id: '23', name: 'Maria Garcia', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria', countryFlag: '🇲🇽', status: 'super-liked', timestamp: '6 min ago', message: 'Super liked! Ready to connect', sapphires: 60 },
  ];

  const newUsers: User[] = [
    { id: '31', name: 'Alex Turner', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex1', countryFlag: '🇺🇸', status: 'new', timestamp: 'Just joined', message: 'New user exploring' },
    { id: '32', name: 'Nina Patel', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nina', countryFlag: '🇮🇳', status: 'new', timestamp: 'Just joined', message: 'First time user' },
    { id: '33', name: 'Lucas Silva', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lucas', countryFlag: '🇧🇷', status: 'new', timestamp: '5 min ago', message: 'New member' },
    { id: '34', name: 'Maya Kowalski', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maya', countryFlag: '🇵🇱', status: 'new', timestamp: '8 min ago', message: 'Just registered' },
  ];

  const recentPurchases: User[] = [
    { id: '41', name: 'James Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james1', countryFlag: '🇬🇧', status: 'purchased', timestamp: '2 min ago', sapphires: 500, isVIP: true },
    { id: '42', name: 'Emily Davis', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emily1', countryFlag: '🇺🇸', status: 'purchased', timestamp: '5 min ago', sapphires: 1000 },
    { id: '43', name: 'Thomas Lee', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=thomas', countryFlag: '🇸🇬', status: 'purchased', timestamp: '10 min ago', sapphires: 250 },
    { id: '44', name: 'Olivia Martin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=olivia', countryFlag: '🇫🇷', status: 'purchased', timestamp: '12 min ago', sapphires: 750, isVIP: true },
  ];

  const handleToggleOnline = () => {
    setIsOnline(!isOnline);
    toast.success(isOnline ? 'You are now offline' : 'You are now online and ready for calls');
  };

  const handleCallUser = (user: User) => {
    if (user.status === 'super-liked') {
      toast.success(`💎 Calling ${user.name} back! You'll earn ${user.sapphires} Sapphires`, {
        description: 'Priority super-like call',
        duration: 3000
      });
    } else {
      toast.success(`📞 Calling ${user.name}...`);
    }
    onAcceptRandomCall();
  };

  const UserCard = ({ user }: { user: User }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.02 }}
      className="relative"
    >
      <Card className="overflow-hidden hover:shadow-lg transition-all bg-gray-800/50 backdrop-blur border-purple-500/30">
        {user.status === 'super-liked' && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 animate-pulse" />
        )}
        <CardContent className="p-3">
          <div className="flex items-start gap-3">
            <div className="relative">
              <Avatar className="w-12 h-12 border-2 border-purple-500">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              {user.status === 'active' && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
              )}
              {user.isVIP && (
                <div className="absolute -top-1 -right-1">
                  <Crown className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-white truncate">{user.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mb-1">
                    <span className="text-base">{user.countryFlag}</span>
                    <span>{user.timestamp}</span>
                  </div>
                </div>
                
                {user.status === 'super-liked' && (
                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-[10px] px-1.5 py-0 flex items-center gap-1 animate-pulse">
                    <Star className="w-2.5 h-2.5 fill-current" />
                    SUPER
                  </Badge>
                )}
                
                {user.status === 'liked' && (
                  <Badge className="bg-pink-600 text-white text-[10px] px-1.5 py-0">
                    <Heart className="w-2.5 h-2.5 fill-current" />
                  </Badge>
                )}

                {user.status === 'new' && (
                  <Badge className="bg-blue-600 text-white text-[10px] px-1.5 py-0">
                    <Sparkles className="w-2.5 h-2.5" />
                  </Badge>
                )}
              </div>

              {user.message && (
                <p className="text-xs text-gray-300 mb-2 line-clamp-1">{user.message}</p>
              )}

              {user.sapphires && (
                <div className="flex items-center gap-1 mb-2">
                  <Coins className="w-3 h-3 text-purple-400" />
                  <span className="text-xs font-bold text-purple-400">{user.sapphires} Sapphires</span>
                </div>
              )}

              <div className="flex gap-1.5">
                <Button
                  size="sm"
                  onClick={() => handleCallUser(user)}
                  className={`flex-1 h-7 text-[10px] ${
                    user.status === 'super-liked'
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 animate-pulse'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                  }`}
                >
                  <Video className="w-3 h-3 mr-1" />
                  {user.status === 'super-liked' ? 'Call Back' : 'Call'}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 px-2 border-gray-700 hover:bg-gray-700"
                  onClick={() => toast.info(`Sent message to ${user.name}`)}
                >
                  <Bell className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const stats = {
    activeUsers: activeUsers.length,
    likedProfiles: likedProfiles.length,
    superLikes: superLikeProfiles.length,
    newUsers: newUsers.length,
    purchases: recentPurchases.length,
  };

  return (
    <div className="space-y-4">
      {/* Header with Online Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Availability & User Activity</h2>
          <p className="text-gray-400">Monitor active users, likes, and super-like requests</p>
        </div>
        <Button
          onClick={handleToggleOnline}
          size="lg"
          className={`${
            isOnline
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-gray-600 hover:bg-gray-700'
          }`}
        >
          <Power className="w-4 h-4 mr-2" />
          {isOnline ? 'Online' : 'Offline'}
        </Button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-5 md:grid-cols-5 gap-1.5 md:gap-3">
        <Card className="bg-gradient-to-br from-green-600 to-emerald-700 border-0">
          <CardContent className="p-1.5 md:p-3">
            <div className="flex flex-col items-center md:block">
              <Activity className="w-3 h-3 md:w-5 md:h-5 text-white mb-0.5 md:mb-1" />
              <div className="text-center md:text-left">
                <p className="text-sm md:text-2xl font-bold text-white leading-tight">{stats.activeUsers}</p>
                <p className="text-[8px] md:text-xs text-green-100 leading-tight">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-pink-600 to-rose-700 border-0">
          <CardContent className="p-1.5 md:p-3">
            <div className="flex flex-col items-center md:block">
              <Heart className="w-3 h-3 md:w-5 md:h-5 text-white mb-0.5 md:mb-1 fill-current" />
              <div className="text-center md:text-left">
                <p className="text-sm md:text-2xl font-bold text-white leading-tight">{stats.likedProfiles}</p>
                <p className="text-[8px] md:text-xs text-pink-100 leading-tight">Likes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500 to-orange-600 border-0 animate-pulse">
          <CardContent className="p-1.5 md:p-3">
            <div className="flex flex-col items-center md:block">
              <Star className="w-3 h-3 md:w-5 md:h-5 text-white mb-0.5 md:mb-1 fill-current" />
              <div className="text-center md:text-left">
                <p className="text-sm md:text-2xl font-bold text-white leading-tight">{stats.superLikes}</p>
                <p className="text-[8px] md:text-xs text-yellow-100 leading-tight">Super</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 border-0">
          <CardContent className="p-1.5 md:p-3">
            <div className="flex flex-col items-center md:block">
              <Sparkles className="w-3 h-3 md:w-5 md:h-5 text-white mb-0.5 md:mb-1" />
              <div className="text-center md:text-left">
                <p className="text-sm md:text-2xl font-bold text-white leading-tight">{stats.newUsers}</p>
                <p className="text-[8px] md:text-xs text-blue-100 leading-tight">New</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600 to-violet-700 border-0">
          <CardContent className="p-1.5 md:p-3">
            <div className="flex flex-col items-center md:block">
              <Coins className="w-3 h-3 md:w-5 md:h-5 text-white mb-0.5 md:mb-1" />
              <div className="text-center md:text-left">
                <p className="text-sm md:text-2xl font-bold text-white leading-tight">{stats.purchases}</p>
                <p className="text-[8px] md:text-xs text-purple-100 leading-tight">Buys</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-gray-800">
          <TabsTrigger value="active" className="text-xs">
            <Activity className="w-3 h-3 mr-1" />
            Active
          </TabsTrigger>
          <TabsTrigger value="liked" className="text-xs">
            <Heart className="w-3 h-3 mr-1" />
            Likes
          </TabsTrigger>
          <TabsTrigger value="super" className="text-xs relative">
            <Star className="w-3 h-3 mr-1" />
            Super
            {stats.superLikes > 0 && (
              <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center bg-red-600 text-[8px]">
                {stats.superLikes}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="new" className="text-xs">
            <Sparkles className="w-3 h-3 mr-1" />
            New
          </TabsTrigger>
          <TabsTrigger value="purchases" className="text-xs">
            <Coins className="w-3 h-3 mr-1" />
            Purchases
          </TabsTrigger>
        </TabsList>

        {/* Active Users */}
        <TabsContent value="active" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            <AnimatePresence>
              {activeUsers.map(user => (
                <UserCard key={user.id} user={user} />
              ))}
            </AnimatePresence>
          </div>
        </TabsContent>

        {/* Liked Profiles */}
        <TabsContent value="liked" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            <AnimatePresence>
              {likedProfiles.map(user => (
                <UserCard key={user.id} user={user} />
              ))}
            </AnimatePresence>
          </div>
        </TabsContent>

        {/* Super Likes - Priority */}
        <TabsContent value="super" className="mt-4">
          {superLikeProfiles.length > 0 && (
            <Card className="mb-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-yellow-400">
                  <Bell className="w-5 h-5 animate-pulse" />
                  <p className="font-bold">Priority Notifications! {superLikeProfiles.length} users want to call you NOW!</p>
                </div>
              </CardContent>
            </Card>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            <AnimatePresence>
              {superLikeProfiles.map(user => (
                <UserCard key={user.id} user={user} />
              ))}
            </AnimatePresence>
          </div>
        </TabsContent>

        {/* New Users */}
        <TabsContent value="new" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            <AnimatePresence>
              {newUsers.map(user => (
                <UserCard key={user.id} user={user} />
              ))}
            </AnimatePresence>
          </div>
        </TabsContent>

        {/* Recent Purchases */}
        <TabsContent value="purchases" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            <AnimatePresence>
              {recentPurchases.map(user => (
                <UserCard key={user.id} user={user} />
              ))}
            </AnimatePresence>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}