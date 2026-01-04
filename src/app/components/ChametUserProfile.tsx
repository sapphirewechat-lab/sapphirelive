import { useState, useRef } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import {
  Crown,
  Heart,
  Users,
  MapPin,
  Calendar,
  Edit3,
  Camera,
  Video,
  Gift,
  Star,
  Verified,
  Eye,
  MessageCircle,
  Phone,
  Share2,
  Settings,
  Grid3x3,
  Film,
  Award,
  Sparkles,
  TrendingUp,
  Clock,
  Zap,
  Globe,
  Instagram,
  Facebook,
  Twitter,
  Music,
  Gamepad2,
  Coffee,
  Book,
  Plane,
  Dumbbell,
  Palette,
  Code,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface ChametUserProfileProps {
  user: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    coverImage?: string;
    age?: number;
    gender?: 'male' | 'female' | 'other';
    location?: string;
    bio?: string;
    isVIP?: boolean;
    isVerified?: boolean;
    level?: number;
  };
  isOwnProfile?: boolean;
  onEdit?: () => void;
}

export function ChametUserProfile({ user, isOwnProfile = false, onEdit }: ChametUserProfileProps) {
  const [activeTab, setActiveTab] = useState('posts');
  const [showEditModal, setShowEditModal] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock data - Replace with real data from database
  const stats = {
    followers: 12450,
    following: 856,
    likes: 45200,
    visits: 2340,
    posts: 127,
    videos: 34,
    level: user.level || 15,
    vipLevel: user.isVIP ? 3 : 0,
  };

  const photos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400', likes: 234 },
    { id: 2, url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400', likes: 189 },
    { id: 3, url: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400', likes: 312 },
    { id: 4, url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400', likes: 445 },
    { id: 5, url: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400', likes: 567 },
    { id: 6, url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400', likes: 289 },
  ];

  const interests = [
    { icon: Music, label: 'Music', color: 'bg-pink-500' },
    { icon: Gamepad2, label: 'Gaming', color: 'bg-purple-500' },
    { icon: Coffee, label: 'Coffee', color: 'bg-orange-500' },
    { icon: Book, label: 'Reading', color: 'bg-blue-500' },
    { icon: Plane, label: 'Travel', color: 'bg-green-500' },
    { icon: Dumbbell, label: 'Fitness', color: 'bg-red-500' },
    { icon: Palette, label: 'Art', color: 'bg-yellow-500' },
    { icon: Code, label: 'Tech', color: 'bg-indigo-500' },
  ];

  const recentVisitors = [
    { id: 1, name: 'Sarah', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', time: '2 min ago' },
    { id: 2, name: 'Mike', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100', time: '5 min ago' },
    { id: 3, name: 'Emma', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100', time: '12 min ago' },
    { id: 4, name: 'Alex', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100', time: '28 min ago' },
  ];

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    toast.success(isFollowing ? 'Unfollowed' : 'Following!');
  };

  const handlePhotoUpload = () => {
    fileInputRef.current?.click();
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Cover & Profile Header */}
      <div className="relative">
        {/* Cover Image */}
        <div className="h-48 md:h-64 relative overflow-hidden">
          {user.coverImage ? (
            <img
              src={user.coverImage}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 animate-gradient" />
          )}
          <div className="absolute inset-0 bg-black/20" />
          
          {/* Edit Cover Button */}
          {isOwnProfile && (
            <Button
              size="sm"
              variant="outline"
              className="absolute top-4 right-4 bg-white/90 backdrop-blur"
              onClick={handlePhotoUpload}
            >
              <Camera className="w-4 h-4 mr-2" />
              Edit Cover
            </Button>
          )}

          {/* VIP Badge */}
          {user.isVIP && (
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-4 left-4"
            >
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 text-sm font-bold">
                <Crown className="w-4 h-4 mr-1" />
                VIP {stats.vipLevel}
              </Badge>
            </motion.div>
          )}
        </div>

        {/* Profile Info Section */}
        <div className="max-w-6xl mx-auto px-4 -mt-16 md:-mt-20 relative z-10">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Profile Picture */}
              <div className="relative mx-auto md:mx-0">
                <div className="relative group">
                  <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-white shadow-xl">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="text-4xl bg-gradient-to-br from-purple-600 to-blue-600 text-white">
                      {user.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  
                  {/* Online Indicator */}
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white" />
                  
                  {/* Verified Badge */}
                  {user.isVerified && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center border-4 border-white"
                    >
                      <Verified className="w-5 h-5 text-white" />
                    </motion.div>
                  )}

                  {/* Change Photo Overlay */}
                  {isOwnProfile && (
                    <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                  )}
                </div>

                {/* Level Badge */}
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1">
                    <Zap className="w-3 h-3 mr-1" />
                    LV {stats.level}
                  </Badge>
                </div>
              </div>

              {/* Profile Details */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                      <h1 className="text-2xl md:text-3xl font-bold">{user.name}</h1>
                      {user.isVerified && (
                        <Verified className="w-6 h-6 text-blue-500" />
                      )}
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-gray-600 mb-3">
                      {user.age && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {user.age} years old
                        </span>
                      )}
                      {user.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {user.location}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Globe className="w-4 h-4" />
                        English, Spanish
                      </span>
                    </div>

                    <p className="text-gray-700 mb-4 max-w-2xl">
                      {user.bio || "Hey there! I'm using Sapphire Chat 💎✨"}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 min-w-[200px]">
                    {isOwnProfile ? (
                      <>
                        <Button
                          onClick={() => setShowEditModal(true)}
                          className="bg-gradient-to-r from-purple-600 to-blue-600 w-full"
                        >
                          <Edit3 className="w-4 h-4 mr-2" />
                          Edit Profile
                        </Button>
                        <Button variant="outline" className="w-full">
                          <Settings className="w-4 h-4 mr-2" />
                          Settings
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          onClick={handleFollow}
                          className={`w-full ${
                            isFollowing
                              ? 'bg-gray-200 text-gray-800'
                              : 'bg-gradient-to-r from-pink-500 to-purple-500'
                          }`}
                        >
                          <Heart className={`w-4 h-4 mr-2 ${isFollowing ? 'fill-current' : ''}`} />
                          {isFollowing ? 'Following' : 'Follow'}
                        </Button>
                        <div className="grid grid-cols-3 gap-2">
                          <Button variant="outline" size="sm">
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Phone className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Gift className="w-4 h-4" />
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t">
              <div className="text-center cursor-pointer hover:bg-purple-50 rounded-lg p-2 transition-colors">
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {formatNumber(stats.followers)}
                </div>
                <div className="text-xs text-gray-600">Followers</div>
              </div>
              <div className="text-center cursor-pointer hover:bg-purple-50 rounded-lg p-2 transition-colors">
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {formatNumber(stats.following)}
                </div>
                <div className="text-xs text-gray-600">Following</div>
              </div>
              <div className="text-center cursor-pointer hover:bg-purple-50 rounded-lg p-2 transition-colors">
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {formatNumber(stats.likes)}
                </div>
                <div className="text-xs text-gray-600">Likes</div>
              </div>
              <div className="text-center cursor-pointer hover:bg-purple-50 rounded-lg p-2 transition-colors">
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {formatNumber(stats.visits)}
                </div>
                <div className="text-xs text-gray-600">Visits</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Interests */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Badge
                        className={`${interest.color} text-white px-4 py-2 cursor-pointer hover:scale-110 transition-transform`}
                      >
                        <interest.icon className="w-4 h-4 mr-2" />
                        {interest.label}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3 bg-white shadow-sm">
                <TabsTrigger value="posts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white">
                  <Grid3x3 className="w-4 h-4 mr-2" />
                  Photos ({stats.posts})
                </TabsTrigger>
                <TabsTrigger value="videos" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white">
                  <Film className="w-4 h-4 mr-2" />
                  Videos ({stats.videos})
                </TabsTrigger>
                <TabsTrigger value="moments" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white">
                  <Star className="w-4 h-4 mr-2" />
                  Moments
                </TabsTrigger>
              </TabsList>

              {/* Photos Grid */}
              <TabsContent value="posts" className="mt-6">
                <div className="grid grid-cols-3 gap-2">
                  {photos.map((photo, index) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative aspect-square rounded-lg overflow-hidden cursor-pointer group"
                      onClick={() => setSelectedImage(photo.url)}
                    >
                      <img
                        src={photo.url}
                        alt={`Photo ${photo.id}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="flex items-center gap-2 text-white">
                          <Heart className="w-5 h-5" />
                          <span>{photo.likes}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Add Photo Button (if own profile) */}
                  {isOwnProfile && (
                    <div
                      onClick={handlePhotoUpload}
                      className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-colors"
                    >
                      <Camera className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-xs text-gray-600">Add Photo</span>
                    </div>
                  )}
                </div>
              </TabsContent>

              {/* Videos */}
              <TabsContent value="videos" className="mt-6">
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((video) => (
                    <div
                      key={video}
                      className="relative aspect-video rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center cursor-pointer group"
                    >
                      <div className="absolute inset-0 bg-black/20" />
                      <Video className="w-12 h-12 text-white group-hover:scale-110 transition-transform" />
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="text-white text-sm font-semibold truncate">
                          My Video {video}
                        </div>
                        <div className="flex items-center gap-2 text-white/80 text-xs">
                          <Eye className="w-3 h-3" />
                          <span>12.5K views</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Moments */}
              <TabsContent value="moments" className="mt-6">
                <div className="space-y-4">
                  {[1, 2, 3].map((moment) => (
                    <Card key={moment}>
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <Avatar>
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="font-semibold">{user.name}</div>
                            <div className="text-sm text-gray-600 mb-2">2 hours ago</div>
                            <p className="text-gray-800 mb-3">
                              Having an amazing day! 🌟✨ #blessed
                            </p>
                            <div className="flex gap-4 text-gray-600">
                              <button className="flex items-center gap-1 hover:text-pink-500">
                                <Heart className="w-4 h-4" />
                                <span className="text-sm">234</span>
                              </button>
                              <button className="flex items-center gap-1 hover:text-blue-500">
                                <MessageCircle className="w-4 h-4" />
                                <span className="text-sm">45</span>
                              </button>
                              <button className="flex items-center gap-1 hover:text-green-500">
                                <Share2 className="w-4 h-4" />
                                <span className="text-sm">12</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Visitors */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-purple-600" />
                  Recent Visitors
                </h3>
                <div className="space-y-3">
                  {recentVisitors.map((visitor) => (
                    <div key={visitor.id} className="flex items-center gap-3 cursor-pointer hover:bg-purple-50 p-2 rounded-lg transition-colors">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={visitor.avatar} />
                        <AvatarFallback>{visitor.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold truncate">{visitor.name}</div>
                        <div className="text-xs text-gray-600">{visitor.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-purple-600" />
                  Social Links
                </h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Instagram className="w-4 h-4 mr-2 text-pink-600" />
                    Instagram
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Facebook className="w-4 h-4 mr-2 text-blue-600" />
                    Facebook
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Twitter className="w-4 h-4 mr-2 text-sky-500" />
                    Twitter
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  Achievements
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: Crown, color: 'text-yellow-500', label: 'VIP' },
                    { icon: Star, color: 'text-purple-500', label: 'Top' },
                    { icon: TrendingUp, color: 'text-green-500', label: 'Rising' },
                    { icon: Heart, color: 'text-pink-500', label: 'Popular' },
                    { icon: Zap, color: 'text-orange-500', label: 'Active' },
                    { icon: Award, color: 'text-blue-500', label: 'Elite' },
                  ].map((achievement, index) => (
                    <div
                      key={index}
                      className="aspect-square bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                    >
                      <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                      <span className="text-xs mt-1 text-gray-600">{achievement.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Image Viewer Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Image Viewer</DialogTitle>
            <DialogDescription>View full size image</DialogDescription>
          </DialogHeader>
          <img
            src={selectedImage || ''}
            alt="Full size"
            className="w-full h-auto rounded-lg"
          />
        </DialogContent>
      </Dialog>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            toast.success('Photo uploaded!');
          }
        }}
      />
    </div>
  );
}