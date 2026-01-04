import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import {
  Crown,
  Star,
  DollarSign,
  TrendingUp,
  Clock,
  Phone,
  Video,
  Gift,
  Heart,
  MessageCircle,
  Verified,
  MapPin,
  Calendar,
  Zap,
  Award,
  Target,
  Users,
  Eye,
  Sparkles,
  Globe,
  Languages,
  CheckCircle,
  Play,
  ThumbsUp,
  Share2,
  BarChart3,
  Trophy,
  Flame,
  Shield,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface ChametAgentProfileProps {
  agent: {
    id: string;
    name: string;
    avatar?: string;
    coverImage?: string;
    age?: number;
    gender?: 'male' | 'female' | 'other';
    location?: string;
    bio?: string;
    isVIP?: boolean;
    isVerified?: boolean;
    level?: number;
    rating?: number;
  };
  isOwnProfile?: boolean;
}

export function ChametAgentProfile({ agent, isOwnProfile = false }: ChametAgentProfileProps) {
  const [activeTab, setActiveTab] = useState('about');
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock agent stats
  const stats = {
    rating: agent.rating || 4.9,
    totalCalls: 3456,
    totalMinutes: 87432,
    totalEarnings: 45678,
    responseTime: '< 30s',
    onlineHours: 156,
    level: agent.level || 25,
    vipLevel: 5,
    followers: 45230,
    likes: 128940,
    monthlyIncome: 12450,
    targetProgress: 85,
    popularity: 95,
  };

  const services = [
    { name: 'Video Call', price: 50, icon: Video, color: 'bg-blue-500' },
    { name: 'Voice Call', price: 30, icon: Phone, color: 'bg-green-500' },
    { name: 'Chat', price: 20, icon: MessageCircle, color: 'bg-purple-500' },
    { name: 'Party Room', price: 100, icon: Users, color: 'bg-pink-500' },
  ];

  const languages = ['English', 'Spanish', 'Chinese', 'French'];
  
  const specialties = [
    { label: 'Relationship Advice', icon: Heart },
    { label: 'Life Coaching', icon: Target },
    { label: 'Entertainment', icon: Sparkles },
    { label: 'Gaming Partner', icon: Play },
    { label: 'Language Practice', icon: Languages },
    { label: 'Emotional Support', icon: Shield },
  ];

  const availability = [
    { day: 'Monday', hours: '9:00 AM - 11:00 PM', available: true },
    { day: 'Tuesday', hours: '9:00 AM - 11:00 PM', available: true },
    { day: 'Wednesday', hours: '9:00 AM - 11:00 PM', available: true },
    { day: 'Thursday', hours: '9:00 AM - 11:00 PM', available: true },
    { day: 'Friday', hours: '2:00 PM - 11:00 PM', available: true },
    { day: 'Saturday', hours: '10:00 AM - 2:00 AM', available: true },
    { day: 'Sunday', hours: '10:00 AM - 10:00 PM', available: true },
  ];

  const reviews = [
    {
      id: 1,
      user: 'Sarah M.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      rating: 5,
      comment: 'Amazing conversation! Very helpful and friendly 💕',
      time: '2 days ago',
      verified: true,
    },
    {
      id: 2,
      user: 'Mike R.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      rating: 5,
      comment: 'Great advice and very professional. Highly recommend!',
      time: '1 week ago',
      verified: true,
    },
    {
      id: 3,
      user: 'Emma L.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      rating: 4,
      comment: 'Really enjoyed our chat. Will definitely call again ⭐',
      time: '2 weeks ago',
      verified: false,
    },
  ];

  const photos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400', verified: true },
    { id: 2, url: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400', verified: true },
    { id: 3, url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400', verified: true },
    { id: 4, url: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400', verified: false },
    { id: 5, url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400', verified: false },
    { id: 6, url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400', verified: true },
  ];

  const handleCall = (type: string) => {
    toast.success(`Initiating ${type}...`);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative">
        {/* Cover */}
        <div className="h-56 md:h-72 relative overflow-hidden">
          {agent.coverImage ? (
            <img src={agent.coverImage} alt="Cover" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 animate-gradient" />
          )}
          <div className="absolute inset-0 bg-black/30" />

          {/* Status Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge className="bg-green-500 text-white px-3 py-1 animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full mr-2" />
              Online Now
            </Badge>
            {agent.isVIP && (
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1">
                <Crown className="w-4 h-4 mr-1" />
                VIP Agent
              </Badge>
            )}
          </div>

          {/* Quick Stats */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            <div className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              {stats.rating}
            </div>
            <div className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {formatNumber(stats.totalCalls)}
            </div>
          </div>
        </div>

        {/* Profile Header */}
        <div className="max-w-7xl mx-auto px-4 -mt-20 md:-mt-24 relative z-10">
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Avatar */}
              <div className="relative mx-auto md:mx-0">
                <div className="relative">
                  <Avatar className="w-36 h-36 md:w-44 md:h-44 border-4 border-white shadow-xl ring-4 ring-purple-200">
                    <AvatarImage src={agent.avatar} />
                    <AvatarFallback className="text-4xl bg-gradient-to-br from-purple-600 to-blue-600 text-white">
                      {agent.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  
                  {/* Online Pulse */}
                  <div className="absolute bottom-3 right-3">
                    <div className="relative">
                      <div className="w-7 h-7 bg-green-500 rounded-full border-4 border-white" />
                      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75" />
                    </div>
                  </div>

                  {/* Verified Badge */}
                  {agent.isVerified && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring' }}
                      className="absolute -top-2 -right-2 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg"
                    >
                      <Verified className="w-6 h-6 text-white" />
                    </motion.div>
                  )}
                </div>

                {/* Level & Rank Badges */}
                <div className="flex gap-2 justify-center mt-3">
                  <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1.5">
                    <Zap className="w-4 h-4 mr-1" />
                    LV {stats.level}
                  </Badge>
                  <Badge className="bg-gradient-to-r from-pink-600 to-rose-600 text-white px-4 py-1.5">
                    <Trophy className="w-4 h-4 mr-1" />
                    Top 1%
                  </Badge>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                        {agent.name}
                      </h1>
                      {agent.isVerified && (
                        <Verified className="w-7 h-7 text-blue-500" />
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-gray-600 mb-3">
                      {agent.age && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {agent.age} years
                        </span>
                      )}
                      {agent.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {agent.location}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Response time: {stats.responseTime}
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= Math.floor(stats.rating)
                                ? 'fill-yellow-500 text-yellow-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-xl font-bold">{stats.rating}</span>
                        <span className="text-gray-600">({formatNumber(stats.totalCalls)} calls)</span>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4 max-w-3xl leading-relaxed">
                      {agent.bio || "Professional agent ready to chat! 💬 Let's connect and have a great conversation! ✨"}
                    </p>

                    {/* Languages */}
                    <div className="flex items-center gap-2 mb-4">
                      <Languages className="w-5 h-5 text-purple-600" />
                      <span className="text-sm text-gray-600">Languages:</span>
                      {languages.map((lang, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Service Buttons */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {services.map((service) => (
                    <Button
                      key={service.name}
                      onClick={() => handleCall(service.name)}
                      className={`${service.color} hover:opacity-90 h-auto py-3 flex-col gap-1`}
                    >
                      <service.icon className="w-5 h-5" />
                      <span className="text-xs font-semibold">{service.name}</span>
                      <span className="text-xs opacity-90">{service.price} coins/min</span>
                    </Button>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={`flex-1 ${isFavorite ? 'bg-pink-50 border-pink-300' : ''}`}
                  >
                    <Heart className={`w-4 h-4 mr-2 ${isFavorite ? 'fill-pink-500 text-pink-500' : ''}`} />
                    {isFavorite ? 'Favorited' : 'Add to Favorites'}
                  </Button>
                  <Button variant="outline">
                    <Gift className="w-4 h-4 mr-2" />
                    Send Gift
                  </Button>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6 pt-6 border-t">
              <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <div className="text-2xl font-bold text-green-600">
                    ${formatNumber(stats.monthlyIncome)}
                  </div>
                </div>
                <div className="text-xs text-gray-600">Monthly Income</div>
              </div>
              <div className="text-center p-3 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Users className="w-5 h-5 text-pink-600" />
                  <div className="text-2xl font-bold text-pink-600">
                    {formatNumber(stats.followers)}
                  </div>
                </div>
                <div className="text-xs text-gray-600">Followers</div>
              </div>
              <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <div className="text-2xl font-bold text-blue-600">
                    {formatNumber(stats.totalCalls)}
                  </div>
                </div>
                <div className="text-xs text-gray-600">Total Calls</div>
              </div>
              <div className="text-center p-3 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Clock className="w-5 h-5 text-orange-600" />
                  <div className="text-2xl font-bold text-orange-600">
                    {formatNumber(stats.totalMinutes)}
                  </div>
                </div>
                <div className="text-xs text-gray-600">Minutes</div>
              </div>
              <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <div className="text-2xl font-bold text-green-600">
                    {stats.popularity}%
                  </div>
                </div>
                <div className="text-xs text-gray-600">Popularity</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4 bg-white shadow-sm">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="photos">Photos</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="schedule">Schedule</TabsTrigger>
              </TabsList>

              {/* About */}
              <TabsContent value="about" className="space-y-6 mt-6">
                {/* Specialties */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-600" />
                      Specialties
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {specialties.map((specialty, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg hover:scale-105 transition-transform cursor-pointer"
                        >
                          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                            <specialty.icon className="w-5 h-5 text-purple-600" />
                          </div>
                          <span className="text-sm font-semibold">{specialty.label}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Performance */}
                {isOwnProfile && (
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-purple-600" />
                        This Month's Performance
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm text-gray-600">Target Progress</span>
                            <span className="text-sm font-semibold">{stats.targetProgress}%</span>
                          </div>
                          <Progress value={stats.targetProgress} className="h-3" />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <div className="text-xl font-bold text-blue-600">125</div>
                            <div className="text-xs text-gray-600">Calls This Month</div>
                          </div>
                          <div className="text-center p-3 bg-green-50 rounded-lg">
                            <div className="text-xl font-bold text-green-600">$2.4K</div>
                            <div className="text-xs text-gray-600">Earned This Month</div>
                          </div>
                          <div className="text-center p-3 bg-purple-50 rounded-lg">
                            <div className="text-xl font-bold text-purple-600">4.9</div>
                            <div className="text-xs text-gray-600">Avg Rating</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Photos */}
              <TabsContent value="photos" className="mt-6">
                <div className="grid grid-cols-3 gap-2">
                  {photos.map((photo, index) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer"
                    >
                      <img
                        src={photo.url}
                        alt={`Photo ${photo.id}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                      {photo.verified && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              {/* Reviews */}
              <TabsContent value="reviews" className="mt-6 space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback>{review.user[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold">{review.user}</span>
                                {review.verified && (
                                  <Badge className="bg-blue-500 text-white text-xs px-2 py-0">
                                    <Verified className="w-3 h-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              <div className="text-xs text-gray-600">{review.time}</div>
                            </div>
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-4 h-4 ${
                                    star <= review.rating
                                      ? 'fill-yellow-500 text-yellow-500'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                          <div className="flex gap-4 mt-3 text-gray-500">
                            <button className="flex items-center gap-1 hover:text-blue-500 text-sm">
                              <ThumbsUp className="w-4 h-4" />
                              <span>Helpful (23)</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              {/* Schedule */}
              <TabsContent value="schedule" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-purple-600" />
                      Weekly Availability
                    </h3>
                    <div className="space-y-2">
                      {availability.map((slot) => (
                        <div
                          key={slot.day}
                          className={`flex items-center justify-between p-3 rounded-lg ${
                            slot.available ? 'bg-green-50' : 'bg-gray-50'
                          }`}
                        >
                          <span className="font-semibold">{slot.day}</span>
                          <span className="text-sm text-gray-600">{slot.hours}</span>
                          <Badge className={slot.available ? 'bg-green-500' : 'bg-gray-400'}>
                            {slot.available ? 'Available' : 'Off'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-purple-600" />
                  Achievements
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Crown, label: 'Top Agent', color: 'from-yellow-500 to-orange-500' },
                    { icon: Star, label: '5 Star Pro', color: 'from-purple-500 to-pink-500' },
                    { icon: Flame, label: 'Hot Streak', color: 'from-red-500 to-orange-500' },
                    { icon: Award, label: 'Elite Club', color: 'from-blue-500 to-cyan-500' },
                  ].map((achievement, index) => (
                    <div
                      key={index}
                      className={`aspect-square bg-gradient-to-br ${achievement.color} rounded-xl flex flex-col items-center justify-center text-white p-3 hover:scale-105 transition-transform cursor-pointer`}
                    >
                      <achievement.icon className="w-8 h-8 mb-2" />
                      <span className="text-xs font-semibold text-center">{achievement.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Call */}
            <Card className="bg-gradient-to-br from-purple-600 to-blue-600 text-white">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Start a Call Now!</h3>
                <div className="space-y-3">
                  <Button className="w-full bg-white text-purple-600 hover:bg-gray-100">
                    <Video className="w-4 h-4 mr-2" />
                    Video Call - 50 coins/min
                  </Button>
                  <Button className="w-full bg-white/20 hover:bg-white/30 text-white">
                    <Phone className="w-4 h-4 mr-2" />
                    Voice Call - 30 coins/min
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
