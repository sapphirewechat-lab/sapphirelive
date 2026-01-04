import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import {
  User as UserIcon,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  Video,
  DollarSign,
  Gift,
  Award,
  Shield,
  Edit,
  Camera,
  Copy,
  Check,
  Globe,
  Crown,
  TrendingUp,
  Heart,
  Gamepad2,
  Trophy,
  Zap,
  Clock,
  Share2,
  QrCode,
  Users,
  MessageCircle,
  Radio,
  Sparkles,
  Target,
  BarChart3
} from 'lucide-react';
import { toast } from 'sonner';
import { UniqueIdService } from '../utils/uniqueId';
import { motion } from 'motion/react';
import { DailyCheckIn } from './DailyCheckIn';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'agent' | 'admin';
  avatar?: string;
}

interface EnhancedAgentProfileProps {
  user: User;
  onLogout: () => void;
}

export function EnhancedAgentProfile({ user, onLogout }: EnhancedAgentProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [showQrCode, setShowQrCode] = useState(false);

  // Generate unique ID (in real app, this would come from database)
  const uniqueId = UniqueIdService.generate('agent');
  const idDisplay = UniqueIdService.formatForDisplay(uniqueId);

  // Mock agent data
  const agentData = {
    ...user,
    uniqueId,
    phone: '+1 (555) 987-6543',
    location: 'Los Angeles, CA',
    joinedDate: '2024-02-20',
    bio: 'Professional agent passionate about connecting and helping people! ✨💬',
    language: 'English, Spanish',
    timezone: 'PST (UTC-8)',
    verificationLevel: 'Elite Verified',
    agentLevel: 'Diamond',
    stats: {
      totalCalls: 892,
      totalEarnings: 15680.00,
      rating: 4.9,
      reviews: 456,
      followers: 2345,
      repeatClients: 234,
      responseTime: '< 30s',
      onlineHours: 1245,
      completionRate: 98,
      gamesHosted: 234,
      gamesParticipated: 67,
      gamesWon: 42,
      giftsReceived: 567,
      level: 28,
      points: 15680,
      clientSatisfaction: 97
    },
    badges: [
      { name: 'Top Agent', icon: '👑', color: 'bg-purple-600' },
      { name: 'Super Host', icon: '🎮', color: 'bg-indigo-600' },
      { name: 'Heart of Gold', icon: '💝', color: 'bg-pink-600' },
      { name: 'Speed Demon', icon: '⚡', color: 'bg-yellow-500' },
      { name: 'Night Owl', icon: '🦉', color: 'bg-blue-600' }
    ],
    specialties: [
      'Video Calls',
      'Gaming',
      'Live Streaming',
      'Group Parties'
    ],
    achievements: [
      { name: '1000 Calls', progress: 89, icon: Video },
      { name: '100 Games Hosted', progress: 100, icon: Gamepad2 },
      { name: 'Earn $10k', progress: 100, icon: DollarSign },
      { name: '1000 Followers', progress: 100, icon: Users },
      { name: '500 Gifts', progress: 100, icon: Gift }
    ]
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(uniqueId);
    setCopiedId(true);
    toast.success('Agent ID copied to clipboard!');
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
        <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 via-white to-pink-50 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 relative">
            <div className="absolute inset-0 bg-black/10"></div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-400/30 to-pink-400/30"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            {/* Floating sparkles */}
            <motion.div
              className="absolute top-4 right-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-8 h-8 text-yellow-300" />
            </motion.div>
          </div>
          <CardContent className="pt-0 pb-6">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 relative">
              {/* Avatar */}
              <div className="relative">
                <Avatar className="w-32 h-32 border-4 border-white shadow-2xl ring-4 ring-purple-200">
                  <AvatarImage src={agentData.avatar} />
                  <AvatarFallback className="text-4xl bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                    {agentData.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute bottom-0 right-0 rounded-full w-10 h-10 p-0 bg-purple-600 hover:bg-purple-700 shadow-lg"
                >
                  <Camera className="w-4 h-4" />
                </Button>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white animate-pulse"></div>
                <motion.div
                  className="absolute -top-4 -left-4"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Crown className="w-8 h-8 text-yellow-500" />
                </motion.div>
              </div>

              {/* Agent Info */}
              <div className="flex-1 space-y-3">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {agentData.name}
                    </h2>
                    <Badge className="bg-purple-600 text-white">
                      <Shield className="w-3 h-3 mr-1" />
                      {agentData.verificationLevel}
                    </Badge>
                    <Badge variant="outline" className="border-purple-500 text-purple-700 bg-purple-50">
                      <Crown className="w-3 h-3 mr-1" />
                      {agentData.agentLevel} Agent
                    </Badge>
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700">
                      Level {agentData.stats.level}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mt-1">{agentData.bio}</p>
                  
                  {/* Specialties */}
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {agentData.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Unique ID Display */}
                <div className="bg-white border-2 border-purple-200 rounded-lg p-3 inline-block">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Agent ID:</span>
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
                        <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-mono break-all p-2">
                          QR Code for {uniqueId}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Stats */}
                <div className="flex gap-6 flex-wrap">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{agentData.stats.rating} ⭐</div>
                    <div className="text-xs text-gray-600">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-600">{agentData.stats.totalCalls}</div>
                    <div className="text-xs text-gray-600">Total Calls</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">${agentData.stats.totalEarnings.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Earned</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{agentData.stats.followers}</div>
                    <div className="text-xs text-gray-600">Followers</div>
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
              {agentData.badges.map((badge, index) => (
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
          </CardContent>
        </Card>
      </motion.div>

      {/* Performance Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6 text-center">
            <Target className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-600">{agentData.stats.completionRate}%</p>
            <p className="text-xs text-gray-600">Completion Rate</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6 text-center">
            <Zap className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-600">{agentData.stats.responseTime}</p>
            <p className="text-xs text-gray-600">Response Time</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="pt-6 text-center">
            <Heart className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-600">{agentData.stats.clientSatisfaction}%</p>
            <p className="text-xs text-gray-600">Satisfaction</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="pt-6 text-center">
            <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-orange-600">{agentData.stats.repeatClients}</p>
            <p className="text-xs text-gray-600">Repeat Clients</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200">
          <CardContent className="pt-6 text-center">
            <Gift className="w-8 h-8 text-pink-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-pink-600">{agentData.stats.giftsReceived}</p>
            <p className="text-xs text-gray-600">Gifts Received</p>
          </CardContent>
        </Card>
      </div>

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
                    <p className="font-medium">{agentData.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-medium">{agentData.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-medium">{agentData.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Agent Since</p>
                    <p className="font-medium">
                      {new Date(agentData.joinedDate).toLocaleDateString('en-US', {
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
                    <p className="text-sm text-gray-600">Languages</p>
                    <p className="font-medium">{agentData.language}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Timezone</p>
                    <p className="font-medium">{agentData.timezone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Level Progress */}
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-purple-600" />
                  Agent Level Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-6xl font-bold text-purple-600 mb-2">
                    {agentData.stats.level}
                  </div>
                  <p className="text-gray-600">Current Level</p>
                  <Badge className="mt-2 bg-gradient-to-r from-purple-600 to-pink-600">
                    {agentData.agentLevel} Tier
                  </Badge>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress to Level {agentData.stats.level + 1}</span>
                    <span className="font-medium">{agentData.stats.points % 1000}/1000 XP</span>
                  </div>
                  <Progress value={(agentData.stats.points % 1000) / 10} className="h-3" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-white rounded-lg">
                    <Zap className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{agentData.stats.points}</p>
                    <p className="text-xs text-gray-600">Total XP</p>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg">
                    <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">+850</p>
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
                    <p className="text-2xl font-bold">{agentData.stats.totalCalls}</p>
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
                    <p className="text-sm text-gray-600">Total Earnings</p>
                    <p className="text-2xl font-bold">${agentData.stats.totalEarnings.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Rating</p>
                    <p className="text-2xl font-bold">{agentData.stats.rating} ⭐</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Followers</p>
                    <p className="text-2xl font-bold">{agentData.stats.followers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Gamepad2 className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Games Hosted</p>
                    <p className="text-2xl font-bold">{agentData.stats.gamesHosted}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Games Won</p>
                    <p className="text-2xl font-bold">{agentData.stats.gamesWon}</p>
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
                    <p className="text-sm text-gray-600">Gifts Received</p>
                    <p className="text-2xl font-bold">{agentData.stats.giftsReceived}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Reviews</p>
                    <p className="text-2xl font-bold">{agentData.stats.reviews}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Online Hours</p>
                    <p className="text-2xl font-bold">{agentData.stats.onlineHours}h</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {agentData.achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card key={index} className={achievement.progress === 100 ? 'border-2 border-yellow-300 bg-yellow-50' : ''}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Icon className="w-5 h-5" />
                      {achievement.name}
                      {achievement.progress === 100 && (
                        <Trophy className="w-5 h-5 text-yellow-600 ml-auto" />
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-2">
                      <Progress value={achievement.progress} className="h-2" />
                    </div>
                    <p className="text-sm text-gray-600">
                      {achievement.progress === 100 ? '✅ Completed!' : `${achievement.progress}% Complete`}
                    </p>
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
              <CardTitle>Agent Profile Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Display Name</Label>
                <Input defaultValue={agentData.name} />
              </div>
              <div>
                <Label>Email</Label>
                <Input defaultValue={agentData.email} type="email" />
              </div>
              <div>
                <Label>Phone</Label>
                <Input defaultValue={agentData.phone} type="tel" />
              </div>
              <div>
                <Label>Bio</Label>
                <Input defaultValue={agentData.bio} />
              </div>
              <div>
                <Label>Languages</Label>
                <Input defaultValue={agentData.language} />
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
    </div>
  );
}