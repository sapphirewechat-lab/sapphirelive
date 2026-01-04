import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { DailyCheckIn } from './DailyCheckIn';
import { UniqueIdService } from '../utils/uniqueId';
import { toast } from 'sonner';
import { EnhancedSkinMarketplace } from './EnhancedSkinMarketplace';
import { FriendsSnapchat } from './FriendsSnapchat';
import { FollowersFollowingModal } from './FollowersFollowingModal';
import {
  Camera,
  Shield,
  Crown,
  Check,
  Copy,
  QrCode,
  Edit,
  Share2,
  User as UserIcon,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Globe,
  Clock,
  Zap,
  TrendingUp,
  Video,
  DollarSign,
  Gamepad2,
  Trophy,
  Gift,
  Heart,
  Sparkles,
  Users,
  UserPlus
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'agent' | 'admin';
  avatar?: string;
}

interface EnhancedUserProfileProps {
  user: User;
  onLogout: () => void;
}

export function EnhancedUserProfile({ user, onLogout }: EnhancedUserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [showQrCode, setShowQrCode] = useState(false);
  const [showSkinMarketplace, setShowSkinMarketplace] = useState(false);
  const [showFriends, setShowFriends] = useState(false);
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [followersModalTab, setFollowersModalTab] = useState<'followers' | 'following'>('followers');
  
  // Mock follower/following counts
  const followerCount = 1250;
  const followingCount = 890;

  // Generate unique ID (in real app, this would come from database)
  const uniqueId = UniqueIdService.generate('user');
  const idDisplay = UniqueIdService.formatForDisplay(uniqueId);

  // Mock user data
  const userData = {
    ...user,
    uniqueId,
    phone: '+1 (555) 123-4567',
    location: 'New York, USA',
    joinedDate: '2024-01-15',
    bio: 'Love connecting with people around the world! 🌍',
    language: 'English',
    timezone: 'EST (UTC-5)',
    verificationLevel: 'Verified',
    stats: {
      totalCalls: 234,
      totalSpent: 1234.50,
      favoriteAgents: 12,
      gamesPlayed: 156,
      gamesWon: 89,
      giftsGiven: 45,
      rating: 4.8,
      hoursOnline: 387,
      level: 15,
      points: 8950
    },
    badges: [
      { name: 'Early Adopter', icon: '🎖️', color: 'bg-blue-500' },
      { name: 'Top Caller', icon: '📞', color: 'bg-purple-500' },
      { name: 'Gift Master', icon: '🎁', color: 'bg-pink-500' },
      { name: 'Game Champion', icon: '🏆', color: 'bg-yellow-500' }
    ],
    achievements: [
      { name: '100 Calls', progress: 100, icon: Video },
      { name: '50 Games Won', progress: 89, icon: Gamepad2 },
      { name: 'Spend $1000', progress: 100, icon: DollarSign }
    ]
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(uniqueId);
    setCopiedId(true);
    toast.success('User ID copied to clipboard!');
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative">
            <div className="absolute inset-0 bg-black/10"></div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-purple-400/30"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </div>
          <CardContent className="pt-0 pb-6">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 relative">
              {/* Avatar */}
              <div className="relative">
                <Avatar className="w-32 h-32 border-4 border-white shadow-2xl">
                  <AvatarImage src={userData.avatar} />
                  <AvatarFallback className="text-4xl bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                    {userData.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute bottom-0 right-0 rounded-full w-10 h-10 p-0 bg-blue-600 hover:bg-blue-700 shadow-lg"
                >
                  <Camera className="w-4 h-4" />
                </Button>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
              </div>

              {/* User Info */}
              <div className="flex-1 space-y-3">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {userData.name}
                    </h2>
                    <Badge className="bg-blue-600">
                      <Shield className="w-3 h-3 mr-1" />
                      {userData.verificationLevel}
                    </Badge>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700">
                      <Crown className="w-3 h-3 mr-1" />
                      Level {userData.stats.level}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mt-1">{userData.bio}</p>
                </div>

                {/* Unique ID Display */}
                <div className="bg-white border-2 border-blue-200 rounded-lg p-3 inline-block">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">User ID:</span>
                    <code className={`font-mono font-bold ${idDisplay.color}`}>
                      {idDisplay.icon} {uniqueId}
                    </code>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleCopyId}
                      className="h-8 w-8 p-0"
                    >
                      {copiedId ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setShowQrCode(!showQrCode)}
                      className="h-8 w-8 p-0"
                    >
                      <QrCode className="w-4 h-4" />
                    </Button>
                  </div>
                  {showQrCode && (
                    <div className="mt-3 p-3 bg-gray-100 rounded-lg">
                      <div className="w-32 h-32 bg-white p-2 rounded-lg mx-auto">
                        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-mono break-all p-2">
                          QR Code for {uniqueId}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Stats */}
                <div className="flex gap-6 flex-wrap">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{userData.stats.totalCalls}</div>
                    <div className="text-xs text-gray-600">Total Calls</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{userData.stats.gamesWon}</div>
                    <div className="text-xs text-gray-600">Games Won</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-600">{userData.stats.giftsGiven}</div>
                    <div className="text-xs text-gray-600">Gifts Given</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">{userData.stats.rating} ⭐</div>
                    <div className="text-xs text-gray-600">Rating</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(!isEditing)}
                  className="gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </Button>
                <Button variant="outline" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
              </div>
            </div>

            {/* Badges */}
            <div className="mt-6 flex gap-2 flex-wrap">
              {userData.badges.map((badge, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Badge className={`${badge.color} text-white px-3 py-1 text-sm`}>
                    <span className="mr-1">{badge.icon}</span>
                    {badge.name}
                  </Badge>
                </motion.div>
              ))}
            </div>
            
            {/* Followers/Following Section */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
              <Button
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => {
                  setFollowersModalTab('followers');
                  setShowFollowersModal(true);
                }}
              >
                <Users className="w-6 h-6 text-purple-600" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{followerCount.toLocaleString()}</div>
                  <div className="text-xs text-gray-600">Followers</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-blue-50 hover:border-blue-300"
                onClick={() => {
                  setFollowersModalTab('following');
                  setShowFollowersModal(true);
                }}
              >
                <UserPlus className="w-6 h-6 text-blue-600" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{followingCount.toLocaleString()}</div>
                  <div className="text-xs text-gray-600">Following</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-pink-50 hover:border-pink-300"
                onClick={() => setShowSkinMarketplace(true)}
              >
                <Sparkles className="w-6 h-6 text-pink-600" />
                <div className="text-center">
                  <div className="text-sm font-semibold text-gray-900">Skin</div>
                  <div className="text-xs text-gray-600">Marketplace</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-orange-50 hover:border-orange-300"
                onClick={() => setShowFriends(true)}
              >
                <Heart className="w-6 h-6 text-orange-600" />
                <div className="text-center">
                  <div className="text-sm font-semibold text-gray-900">Friends</div>
                  <div className="text-xs text-gray-600">Network</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs Section */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stats">Statistics</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserIcon className="w-5 h-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{userData.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-medium">{userData.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-medium">{userData.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Member Since</p>
                    <p className="font-medium">
                      {new Date(userData.joinedDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Language</p>
                    <p className="font-medium">{userData.language}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Timezone</p>
                    <p className="font-medium">{userData.timezone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Level Progress */}
            <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-yellow-600" />
                  Level Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-6xl font-bold text-yellow-600 mb-2">
                    {userData.stats.level}
                  </div>
                  <p className="text-gray-600">Current Level</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress to Level {userData.stats.level + 1}</span>
                    <span className="font-medium">{userData.stats.points % 1000}/1000 XP</span>
                  </div>
                  <Progress value={(userData.stats.points % 1000) / 10} className="h-3" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-white rounded-lg">
                    <Zap className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{userData.stats.points}</p>
                    <p className="text-xs text-gray-600">Total XP</p>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg">
                    <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">+350</p>
                    <p className="text-xs text-gray-600">This Week</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Statistics Tab */}
        <TabsContent value="stats" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Video className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Calls</p>
                    <p className="text-2xl font-bold">{userData.stats.totalCalls}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Spent</p>
                    <p className="text-2xl font-bold">${userData.stats.totalSpent.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Gamepad2 className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Games Played</p>
                    <p className="text-2xl font-bold">{userData.stats.gamesPlayed}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Games Won</p>
                    <p className="text-2xl font-bold">{userData.stats.gamesWon}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                    <Gift className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Gifts Given</p>
                    <p className="text-2xl font-bold">{userData.stats.giftsGiven}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Heart className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Favorite Agents</p>
                    <p className="text-2xl font-bold">{userData.stats.favoriteAgents}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {userData.achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Icon className="w-5 h-5" />
                      {achievement.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-2">
                      <Progress value={achievement.progress} className="h-2" />
                    </div>
                    <p className="text-sm text-gray-600">{achievement.progress}% Complete</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Display Name</Label>
                <Input defaultValue={userData.name} />
              </div>
              <div>
                <Label>Email</Label>
                <Input defaultValue={userData.email} type="email" />
              </div>
              <div>
                <Label>Phone</Label>
                <Input defaultValue={userData.phone} type="tel" />
              </div>
              <div>
                <Label>Bio</Label>
                <Input defaultValue={userData.bio} />
              </div>
              <div className="flex gap-2">
                <Button>Save Changes</Button>
                <Button variant="outline">Cancel</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Daily Check-In Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <DailyCheckIn userId={user.id} />
      </motion.div>

      {/* Modals */}
      {showFollowersModal && (
        <FollowersFollowingModal
          onClose={() => setShowFollowersModal(false)}
          initialTab={followersModalTab}
          userId={user.id}
        />
      )}

      {showSkinMarketplace && (
        <EnhancedSkinMarketplace
          onClose={() => setShowSkinMarketplace(false)}
          userId={user.id}
        />
      )}

      {showFriends && (
        <FriendsSnapchat onClose={() => setShowFriends(false)} />
      )}
    </div>
  );
}