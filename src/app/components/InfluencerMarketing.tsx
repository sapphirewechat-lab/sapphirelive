import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import {
  Share2,
  Video,
  Image as ImageIcon,
  Copy,
  Download,
  QrCode,
  Users,
  Gift,
  TrendingUp,
  Sparkles,
  DollarSign,
  UserPlus,
  Award,
  Target,
  BarChart3,
  FileText,
  Play,
  Upload
} from 'lucide-react';
import { motion } from 'motion/react';

interface InfluencerMarketingProps {
  userId: string;
  influencerName: string;
  influencerCode: string;
}

interface InviteStats {
  totalInvites: number;
  activePurchasers: number;
  totalRevenue: number;
  pendingRewards: number;
  completedRewards: number;
}

interface MarketingContent {
  id: string;
  type: 'image' | 'video';
  title: string;
  url: string;
  downloads: number;
  createdAt: string;
}

export function InfluencerMarketing({ userId, influencerName, influencerCode }: InfluencerMarketingProps) {
  const [activeTab, setActiveTab] = useState('invite');
  const [uploadingContent, setUploadingContent] = useState(false);
  const [contentTitle, setContentTitle] = useState('');
  const [contentDescription, setContentDescription] = useState('');

  // Mock stats - Replace with real data
  const stats: InviteStats = {
    totalInvites: 145,
    activePurchasers: 42,
    totalRevenue: 12500,
    pendingRewards: 3750,
    completedRewards: 8750
  };

  // Mock marketing content
  const [marketingContent, setMarketingContent] = useState<MarketingContent[]>([
    {
      id: '1',
      type: 'video',
      title: 'Influencer Profile Video',
      url: 'https://example.com/video1.mp4',
      downloads: 234,
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      type: 'image',
      title: 'Profile Promotional Banner',
      url: 'https://example.com/banner1.jpg',
      downloads: 567,
      createdAt: '2024-01-10'
    }
  ]);

  // Invited users with purchase history
  const invitedUsers = [
    {
      id: '1',
      name: 'John Smith',
      joinedDate: '2024-01-20',
      totalPurchases: 3,
      totalSpent: 500,
      rewardEarned: 150,
      status: 'active'
    },
    {
      id: '2',
      name: 'Emma Wilson',
      joinedDate: '2024-01-18',
      totalPurchases: 5,
      totalSpent: 850,
      rewardEarned: 255,
      status: 'active'
    },
    {
      id: '3',
      name: 'Michael Brown',
      joinedDate: '2024-01-15',
      totalPurchases: 2,
      totalSpent: 300,
      rewardEarned: 90,
      status: 'active'
    }
  ];

  const inviteLink = `https://sapphirelive.com/join?ref=${influencerCode}`;

  const copyInviteLink = () => {
    navigator.clipboard.writeText(inviteLink);
    toast.success('Invite link copied to clipboard!');
  };

  const copyInviteCode = () => {
    navigator.clipboard.writeText(influencerCode);
    toast.success('Invite code copied to clipboard!');
  };

  const shareInvite = (platform: string) => {
    const message = `Join Sapphire Live using my invite code: ${influencerCode} and get exclusive benefits!`;
    const url = encodeURIComponent(inviteLink);
    const text = encodeURIComponent(message);

    let shareUrl = '';
    switch (platform) {
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${text}%20${url}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
        break;
      case 'instagram':
        toast.info('Copy the link and share it on Instagram!');
        copyInviteLink();
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank');
    }
  };

  const handleContentUpload = (type: 'image' | 'video') => {
    setUploadingContent(true);
    // Simulate upload
    setTimeout(() => {
      const newContent: MarketingContent = {
        id: Date.now().toString(),
        type,
        title: contentTitle || `New ${type}`,
        url: `https://example.com/${type}_${Date.now()}`,
        downloads: 0,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setMarketingContent([newContent, ...marketingContent]);
      setUploadingContent(false);
      setContentTitle('');
      setContentDescription('');
      toast.success(`${type === 'image' ? 'Image' : 'Video'} uploaded successfully!`);
    }, 1500);
  };

  return (
    <div className="space-y-6 p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Marketing & Invites
          </h1>
          <p className="text-gray-600 mt-1">Grow your audience and earn rewards</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
        <Card>
          <CardContent className="p-3 md:p-6">
            <div className="flex flex-col md:flex-row items-center md:gap-3">
              <div className="p-2 md:p-3 bg-blue-100 rounded-lg mb-2 md:mb-0">
                <Users className="w-4 h-4 md:w-6 md:h-6 text-blue-600" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm text-gray-600">Total Invites</p>
                <p className="text-lg md:text-2xl font-bold">{stats.totalInvites}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 md:p-6">
            <div className="flex flex-col md:flex-row items-center md:gap-3">
              <div className="p-2 md:p-3 bg-green-100 rounded-lg mb-2 md:mb-0">
                <UserPlus className="w-4 h-4 md:w-6 md:h-6 text-green-600" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm text-gray-600">Purchasers</p>
                <p className="text-lg md:text-2xl font-bold">{stats.activePurchasers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 md:p-6">
            <div className="flex flex-col md:flex-row items-center md:gap-3">
              <div className="p-2 md:p-3 bg-purple-100 rounded-lg mb-2 md:mb-0">
                <DollarSign className="w-4 h-4 md:w-6 md:h-6 text-purple-600" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm text-gray-600">Revenue</p>
                <p className="text-lg md:text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 md:p-6">
            <div className="flex flex-col md:flex-row items-center md:gap-3">
              <div className="p-2 md:p-3 bg-yellow-100 rounded-lg mb-2 md:mb-0">
                <Gift className="w-4 h-4 md:w-6 md:h-6 text-yellow-600" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm text-gray-600">Pending</p>
                <p className="text-lg md:text-2xl font-bold">${stats.pendingRewards.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 md:p-6">
            <div className="flex flex-col md:flex-row items-center md:gap-3">
              <div className="p-2 md:p-3 bg-emerald-100 rounded-lg mb-2 md:mb-0">
                <Award className="w-4 h-4 md:w-6 md:h-6 text-emerald-600" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm text-gray-600">Earned</p>
                <p className="text-lg md:text-2xl font-bold">${stats.completedRewards.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 bg-white shadow-sm">
          <TabsTrigger value="invite">
            <Share2 className="w-4 h-4 mr-2" />
            Invite System
          </TabsTrigger>
          <TabsTrigger value="content">
            <Video className="w-4 h-4 mr-2" />
            Marketing Content
          </TabsTrigger>
          <TabsTrigger value="analytics">
            <BarChart3 className="w-4 h-4 mr-2" />
            Analytics
          </TabsTrigger>
        </TabsList>

        {/* Invite System Tab */}
        <TabsContent value="invite" className="space-y-6">
          {/* Invite Link & Code */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Your Invite Code & Link
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
                <div className="text-center space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Your Unique Invite Code</p>
                    <div className="flex items-center justify-center gap-3">
                      <code className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {influencerCode}
                      </code>
                      <Button size="sm" onClick={copyInviteCode} variant="outline">
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Share Link</p>
                    <div className="flex items-center gap-2 bg-white rounded-lg p-3">
                      <Input
                        value={inviteLink}
                        readOnly
                        className="border-none bg-transparent"
                      />
                      <Button size="sm" onClick={copyInviteLink}>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                    </div>
                  </div>

                  {/* Social Share Buttons */}
                  <div className="flex flex-wrap gap-3 justify-center mt-6">
                    <Button
                      onClick={() => shareInvite('whatsapp')}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      WhatsApp
                    </Button>
                    <Button
                      onClick={() => shareInvite('facebook')}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Facebook
                    </Button>
                    <Button
                      onClick={() => shareInvite('twitter')}
                      className="bg-sky-500 hover:bg-sky-600"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Twitter
                    </Button>
                    <Button
                      onClick={() => shareInvite('instagram')}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Instagram
                    </Button>
                  </div>
                </div>
              </div>

              {/* Reward Structure */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-200">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Gift className="w-5 h-5 text-orange-600" />
                  Reward Structure
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">User purchases Sapphires</span>
                    <Badge className="bg-green-600 text-white">30% commission</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Per $100 purchase</span>
                    <Badge className="bg-purple-600 text-white">You earn $30</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Minimum payout</span>
                    <Badge className="bg-blue-600 text-white">$50</Badge>
                  </div>
                  <p className="text-xs text-gray-600 mt-3 p-3 bg-white rounded-lg">
                    💡 <strong>Pro Tip:</strong> Earnings are automatically credited when invited users make their first purchase. Share your code widely to maximize rewards!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Invited Users List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Invited Users ({invitedUsers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {invitedUsers.map((user) => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold">{user.name}</p>
                          <p className="text-xs text-gray-600">Joined: {user.joinedDate}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm font-semibold text-green-600">
                        +${user.rewardEarned} earned
                      </p>
                      <p className="text-xs text-gray-600">
                        {user.totalPurchases} purchases • ${user.totalSpent}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Marketing Content Tab */}
        <TabsContent value="content" className="space-y-6">
          {/* Upload New Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Upload Marketing Content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Input
                  placeholder="Content title"
                  value={contentTitle}
                  onChange={(e) => setContentTitle(e.target.value)}
                />
                <Textarea
                  placeholder="Content description (optional)"
                  value={contentDescription}
                  onChange={(e) => setContentDescription(e.target.value)}
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={() => handleContentUpload('image')}
                  disabled={uploadingContent}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600"
                >
                  <ImageIcon className="w-4 h-4 mr-2" />
                  {uploadingContent ? 'Uploading...' : 'Upload Image'}
                </Button>
                <Button
                  onClick={() => handleContentUpload('video')}
                  disabled={uploadingContent}
                  className="bg-gradient-to-r from-purple-600 to-pink-600"
                >
                  <Video className="w-4 h-4 mr-2" />
                  {uploadingContent ? 'Uploading...' : 'Upload Video'}
                </Button>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>💡 Content Guidelines:</strong> Upload high-quality images and videos showcasing your profile, skills, and personality. This helps attract more users!
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Marketing Content Library */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Your Marketing Library
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {marketingContent.map((content) => (
                  <motion.div
                    key={content.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="border rounded-lg overflow-hidden hover:shadow-lg transition-all"
                  >
                    <div className="bg-gradient-to-br from-purple-100 to-pink-100 h-40 flex items-center justify-center">
                      {content.type === 'video' ? (
                        <Play className="w-16 h-16 text-purple-600" />
                      ) : (
                        <ImageIcon className="w-16 h-16 text-pink-600" />
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={content.type === 'video' ? 'default' : 'secondary'}>
                          {content.type}
                        </Badge>
                        <span className="text-xs text-gray-600">{content.createdAt}</span>
                      </div>
                      <h4 className="font-semibold mb-1">{content.title}</h4>
                      <p className="text-xs text-gray-600 mb-3">
                        {content.downloads} downloads
                      </p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Download className="w-3 h-3 mr-1" />
                          Download
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Share2 className="w-3 h-3 mr-1" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Performance Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Conversion Rate */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Conversion Rate</span>
                    <span className="text-2xl font-bold text-green-600">
                      {((stats.activePurchasers / stats.totalInvites) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all"
                      style={{ width: `${(stats.activePurchasers / stats.totalInvites) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Average Purchase Value */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Average Purchase Value</p>
                  <p className="text-3xl font-bold text-purple-600">
                    ${(stats.totalRevenue / stats.activePurchasers).toFixed(2)}
                  </p>
                </div>

                {/* Monthly Trend */}
                <div>
                  <h4 className="font-semibold mb-3">Monthly Performance</h4>
                  <div className="space-y-3">
                    {[
                      { month: 'January', invites: 45, revenue: 4200 },
                      { month: 'December', invites: 52, revenue: 5100 },
                      { month: 'November', invites: 48, revenue: 3200 }
                    ].map((data) => (
                      <div key={data.month} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium">{data.month}</span>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">{data.invites} invites</p>
                          <p className="font-bold text-green-600">${data.revenue}</p>
                        </div>
                      </div>
                    ))}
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
