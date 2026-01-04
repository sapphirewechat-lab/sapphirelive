import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  User, Camera, Check, Star, Heart, Phone, Video,
  Shield, Crown, Award, MapPin, Calendar, Edit2, Save
} from 'lucide-react';
import { verificationService } from '../services/verificationService';
import { vipSubscriptionService } from '../services/vipSubscriptionService';
import { achievementsService } from '../services/achievementsService';
import { walletService } from '../services/walletService';
import { toast } from 'sonner';

interface UserProfilePanelProps {
  userId: string;
}

export function UserProfilePanel({ userId }: UserProfilePanelProps) {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    displayName: 'User Name',
    bio: 'Hey there! I am using Sapphire Live',
    gender: 'other',
    age: 25,
    country: 'United States',
    city: 'New York',
    languages: ['English'],
    interests: ['Music', 'Travel', 'Gaming'],
  });

  const verification = verificationService.getUserVerification(userId);
  const vipStatus = vipSubscriptionService.getSubscription(userId);
  const stats = achievementsService.getUserStats(userId);
  const walletStats = walletService.getWalletStats(userId);

  const handleSave = () => {
    setEditing(false);
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <Card className="border-purple-500/30 bg-gradient-to-br from-purple-900/30 to-pink-900/30">
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-5xl">
                👤
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-purple-600 hover:bg-purple-700 flex items-center justify-center border-4 border-gray-900">
                <Camera className="w-5 h-5 text-white" />
              </button>
              {verification.isVerified && (
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center border-2 border-gray-900">
                  <Check className="w-5 h-5 text-white" />
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-3">
                <div>
                  {editing ? (
                    <Input
                      value={profile.displayName}
                      onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
                      className="text-2xl font-black mb-2"
                    />
                  ) : (
                    <h2 className="text-3xl font-black text-white mb-2">
                      {profile.displayName}
                    </h2>
                  )}
                  <div className="flex items-center gap-2 flex-wrap">
                    {vipStatus.tier !== 'free' && (
                      <Badge className="bg-gradient-to-r from-yellow-600 to-orange-600">
                        <Crown className="w-3 h-3 mr-1" />
                        {vipStatus.tier.toUpperCase()} VIP
                      </Badge>
                    )}
                    {verification.isVerified && (
                      <Badge className="bg-blue-600">
                        <Shield className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    <Badge variant="outline">
                      Level {stats.level}
                    </Badge>
                  </div>
                </div>
                
                <Button
                  onClick={editing ? handleSave : () => setEditing(true)}
                  variant={editing ? 'default' : 'outline'}
                >
                  {editing ? (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </>
                  ) : (
                    <>
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </>
                  )}
                </Button>
              </div>

              {/* Bio */}
              {editing ? (
                <Textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                  className="mb-3"
                />
              ) : (
                <p className="text-gray-300 mb-4">{profile.bio}</p>
              )}

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="text-center p-3 rounded bg-gray-800/50">
                  <p className="text-xs text-gray-400 mb-1">Calls</p>
                  <p className="text-xl font-black text-white">{stats.totalCalls}</p>
                </div>
                <div className="text-center p-3 rounded bg-gray-800/50">
                  <p className="text-xs text-gray-400 mb-1">Followers</p>
                  <p className="text-xl font-black text-white">{stats.totalFollowers}</p>
                </div>
                <div className="text-center p-3 rounded bg-gray-800/50">
                  <p className="text-xs text-gray-400 mb-1">Diamonds</p>
                  <p className="text-xl font-black text-purple-400">
                    💎 {walletStats.currentBalance.toLocaleString()}
                  </p>
                </div>
                <div className="text-center p-3 rounded bg-gray-800/50">
                  <p className="text-xs text-gray-400 mb-1">Trust</p>
                  <p className="text-xl font-black text-green-400">
                    {verification.trustScore}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Info */}
      <Tabs defaultValue="about">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="space-y-4">
          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {editing ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Age</Label>
                      <Input
                        type="number"
                        value={profile.age}
                        onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                      />
                    </div>
                    <div>
                      <Label>Gender</Label>
                      <select
                        value={profile.gender}
                        onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                        className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Country</Label>
                      <Input
                        value={profile.country}
                        onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>City</Label>
                      <Input
                        value={profile.city}
                        onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-400">Age</p>
                      <p className="text-white font-bold">{profile.age} years old</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Gender</p>
                      <p className="text-white font-bold capitalize">{profile.gender}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-400 flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        Location
                      </p>
                      <p className="text-white font-bold">{profile.city}, {profile.country}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Member Since
                      </p>
                      <p className="text-white font-bold">December 2024</p>
                    </div>
                  </div>
                </>
              )}

              <div>
                <p className="text-sm text-gray-400 mb-2">Languages</p>
                <div className="flex gap-2 flex-wrap">
                  {profile.languages.map(lang => (
                    <Badge key={lang} variant="outline">{lang}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-400 mb-2">Interests</p>
                <div className="flex gap-2 flex-wrap">
                  {profile.interests.map(interest => (
                    <Badge key={interest} className="bg-purple-600">{interest}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <Card className="border-yellow-500/30 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                Achievement Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-400">Level {stats.level}</span>
                    <span className="text-sm text-purple-400">
                      {stats.currentXP} / {stats.xpToNextLevel} XP
                    </span>
                  </div>
                  <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                      style={{ width: `${(stats.currentXP / stats.xpToNextLevel) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded bg-gray-700/50">
                    <p className="text-xs text-gray-400">Total Achievements</p>
                    <p className="text-2xl font-black text-white">{stats.totalAchievements}</p>
                  </div>
                  <div className="p-3 rounded bg-gray-700/50">
                    <p className="text-xs text-gray-400">Badges Earned</p>
                    <p className="text-2xl font-black text-yellow-400">{stats.badges}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-4">
          <Card className="border-blue-500/30 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-400" />
                Verification Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded bg-gray-700/50">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    verification.verifications.email.status === 'approved' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    ✉️
                  </div>
                  <div>
                    <p className="text-white font-bold">Email</p>
                    <p className="text-xs text-gray-400">user@example.com</p>
                  </div>
                </div>
                {verification.verifications.email.status === 'approved' ? (
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                    <Check className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                ) : (
                  <Button size="sm">Verify</Button>
                )}
              </div>

              <div className="flex items-center justify-between p-3 rounded bg-gray-700/50">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    verification.verifications.phone.status === 'approved' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    📱
                  </div>
                  <div>
                    <p className="text-white font-bold">Phone</p>
                    <p className="text-xs text-gray-400">+1 234 567 8900</p>
                  </div>
                </div>
                {verification.verifications.phone.status === 'approved' ? (
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                    <Check className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                ) : (
                  <Button size="sm">Verify</Button>
                )}
              </div>

              <div className="flex items-center justify-between p-3 rounded bg-gray-700/50">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    verification.verifications.id_document.status === 'approved' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    🆔
                  </div>
                  <div>
                    <p className="text-white font-bold">ID Document</p>
                    <p className="text-xs text-gray-400">Government ID</p>
                  </div>
                </div>
                {verification.verifications.id_document.status === 'approved' ? (
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                    <Check className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                ) : (
                  <Button size="sm">Upload</Button>
                )}
              </div>

              <div className="mt-4 p-4 rounded bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-white font-bold">Trust Score</p>
                  <p className="text-3xl font-black text-blue-400">{verification.trustScore}%</p>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-600 to-purple-600"
                    style={{ width: `${verification.trustScore}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card className="border-cyan-500/30 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-700/50">
                  <Video className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className="text-white text-sm">Video call completed</p>
                    <p className="text-xs text-gray-400">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-700/50">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <div>
                    <p className="text-white text-sm">Achievement unlocked</p>
                    <p className="text-xs text-gray-400">5 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-700/50">
                  <Heart className="w-5 h-5 text-pink-400" />
                  <div>
                    <p className="text-white text-sm">Received gift</p>
                    <p className="text-xs text-gray-400">1 day ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
