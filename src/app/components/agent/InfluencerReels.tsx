import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Film,
  Upload,
  Sparkles,
  Plus,
  X,
  Play,
  Edit,
  Trash2,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  TrendingUp,
  Hash,
  Music,
  Check,
  Image as ImageIcon,
  Video,
  Radio,
  Gift,
  Search,
  Clock,
  Zap,
  Save,
  Star
} from 'lucide-react';
import { toast } from 'sonner';

interface Reel {
  id: string;
  thumbnail: string;
  caption: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  createdAt: string;
  hashtags: string[];
  music?: string;
  type: 'regular' | 'live-moment' | 'gift-moment';
  duration?: string;
}

const MOCK_INFLUENCER_REELS: Reel[] = [
  {
    id: '1',
    thumbnail: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    caption: 'Just vibing with my new dance routine! 💃✨',
    views: 45230,
    likes: 12450,
    comments: 324,
    shares: 156,
    createdAt: '2024-12-20',
    hashtags: ['dance', 'talent', 'sapphirelive'],
    music: 'Levitating - Dua Lipa',
    type: 'regular',
    duration: '0:15'
  },
  {
    id: '2',
    thumbnail: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400',
    caption: 'Singing my heart out! 🎤❤️',
    views: 28450,
    likes: 8920,
    comments: 198,
    shares: 89,
    createdAt: '2024-12-19',
    hashtags: ['singing', 'music', 'live'],
    music: 'Original Audio',
    type: 'regular',
    duration: '0:30'
  },
  {
    id: '3',
    thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400',
    caption: 'Epic live stream moment! 🔥',
    views: 18230,
    likes: 5420,
    comments: 142,
    shares: 67,
    createdAt: '2024-12-18',
    hashtags: ['livestream', 'moment', 'epic'],
    music: 'Live Audio',
    type: 'live-moment',
    duration: '0:45'
  },
  {
    id: '4',
    thumbnail: 'https://images.unsplash.com/photo-1513721032312-6a18a42c8763?w=400',
    caption: 'Received an amazing gift from a fan! 🎁💎',
    views: 12340,
    likes: 3890,
    comments: 89,
    shares: 34,
    createdAt: '2024-12-17',
    hashtags: ['gift', 'thankyou', 'fans'],
    type: 'gift-moment',
    duration: '0:10'
  }
];

const MUSIC_LIBRARY = [
  { id: '1', name: 'Levitating', artist: 'Dua Lipa', duration: '3:23', genre: 'Pop' },
  { id: '2', name: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20', genre: 'Pop' },
  { id: '3', name: 'Dance Monkey', artist: 'Tones and I', duration: '3:29', genre: 'Pop' },
  { id: '4', name: 'Savage Love', artist: 'Jawsh 685 & Jason Derulo', duration: '2:51', genre: 'Pop' },
  { id: '5', name: 'Roses', artist: 'SAINt JHN', duration: '2:39', genre: 'Hip Hop' },
  { id: '6', name: 'Say So', artist: 'Doja Cat', duration: '3:57', genre: 'Pop' },
  { id: '7', name: 'Mood', artist: '24kGoldn ft. iann dior', duration: '2:20', genre: 'Hip Hop' },
  { id: '8', name: 'Peaches', artist: 'Justin Bieber', duration: '3:18', genre: 'R&B' },
  { id: '9', name: 'Original Audio', artist: 'Your Voice', duration: 'Varies', genre: 'Original' },
  { id: '10', name: 'Trending Sound 1', artist: 'Viral', duration: '0:15', genre: 'Trending' }
];

export function InfluencerReels() {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [reels, setReels] = useState<Reel[]>(MOCK_INFLUENCER_REELS);
  const [uploadForm, setUploadForm] = useState({
    thumbnail: '',
    caption: '',
    hashtags: '',
    music: '',
    type: 'regular' as 'regular' | 'live-moment' | 'gift-moment',
    duration: '0:15'
  });
  const [uploading, setUploading] = useState(false);
  const [editingReel, setEditingReel] = useState<Reel | null>(null);
  const [showMusicLibrary, setShowMusicLibrary] = useState(false);
  const [musicSearch, setMusicSearch] = useState('');
  const [selectedMusic, setSelectedMusic] = useState('');

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const handleUploadReel = () => {
    if (!uploadForm.caption.trim()) {
      toast.error('Please add a caption for your reel');
      return;
    }

    setUploading(true);

    // Simulate upload
    setTimeout(() => {
      const newReel: Reel = {
        id: `reel_${Date.now()}`,
        thumbnail: uploadForm.thumbnail || 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400',
        caption: uploadForm.caption,
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        createdAt: new Date().toISOString().split('T')[0],
        hashtags: uploadForm.hashtags.split(' ').filter(tag => tag.startsWith('#')).map(tag => tag.slice(1)),
        music: uploadForm.music || 'Original Audio',
        type: uploadForm.type,
        duration: uploadForm.duration
      };

      setReels([newReel, ...reels]);
      setShowUploadModal(false);
      setUploadForm({ thumbnail: '', caption: '', hashtags: '', music: '', type: 'regular', duration: '0:15' });
      setUploading(false);
      
      const typeLabels = {
        'regular': 'Reel',
        'live-moment': 'Live Stream Moment',
        'gift-moment': 'Gift Moment'
      };
      
      toast.success(`🎉 ${typeLabels[uploadForm.type]} posted successfully!`, {
        description: 'Your content is now live for everyone to see!'
      });
    }, 2000);
  };

  const handleEditReel = (reel: Reel) => {
    setEditingReel(reel);
    setUploadForm({
      thumbnail: reel.thumbnail,
      caption: reel.caption,
      hashtags: reel.hashtags.map(tag => `#${tag}`).join(' '),
      music: reel.music || '',
      type: reel.type,
      duration: reel.duration || '0:15'
    });
    setSelectedMusic(reel.music || '');
    setShowUploadModal(true);
  };

  const handleSaveEdit = () => {
    if (!editingReel) return;

    setUploading(true);
    setTimeout(() => {
      const updatedReels = reels.map(reel => 
        reel.id === editingReel.id 
          ? {
              ...reel,
              thumbnail: uploadForm.thumbnail,
              caption: uploadForm.caption,
              hashtags: uploadForm.hashtags.split(' ').filter(tag => tag.startsWith('#')).map(tag => tag.slice(1)),
              music: uploadForm.music,
              type: uploadForm.type,
              duration: uploadForm.duration
            }
          : reel
      );
      
      setReels(updatedReels);
      setShowUploadModal(false);
      setEditingReel(null);
      setUploadForm({ thumbnail: '', caption: '', hashtags: '', music: '', type: 'regular', duration: '0:15' });
      setUploading(false);
      
      toast.success('✨ Reel updated successfully!');
    }, 1500);
  };

  const handleDeleteReel = (reelId: string) => {
    setReels(reels.filter(reel => reel.id !== reelId));
    toast.success('Reel deleted successfully');
  };

  const handleSelectMusic = (music: { name: string; artist: string }) => {
    const musicString = `${music.name} - ${music.artist}`;
    setSelectedMusic(musicString);
    setUploadForm({ ...uploadForm, music: musicString });
    setShowMusicLibrary(false);
    toast.success(`🎵 Selected: ${musicString}`);
  };

  const filteredMusic = MUSIC_LIBRARY.filter(music =>
    music.name.toLowerCase().includes(musicSearch.toLowerCase()) ||
    music.artist.toLowerCase().includes(musicSearch.toLowerCase()) ||
    music.genre.toLowerCase().includes(musicSearch.toLowerCase())
  );

  const totalViews = reels.reduce((sum, reel) => sum + reel.views, 0);
  const totalLikes = reels.reduce((sum, reel) => sum + reel.likes, 0);
  const totalComments = reels.reduce((sum, reel) => sum + reel.comments, 0);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'live-moment':
        return <Radio className="w-3 h-3" />;
      case 'gift-moment':
        return <Gift className="w-3 h-3" />;
      default:
        return <Film className="w-3 h-3" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'live-moment':
        return <Badge className="bg-red-600 text-white text-[9px] px-1.5 py-0">LIVE</Badge>;
      case 'gift-moment':
        return <Badge className="bg-yellow-600 text-white text-[9px] px-1.5 py-0">GIFT</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <Film className="w-8 h-8 text-purple-400" />
            My Reels
          </h2>
          <p className="text-gray-400 mt-1">Showcase your talent to the world</p>
        </div>
        <Button
          onClick={() => {
            setEditingReel(null);
            setUploadForm({ thumbnail: '', caption: '', hashtags: '', music: '', type: 'regular', duration: '0:15' });
            setSelectedMusic('');
            setShowUploadModal(true);
          }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create New
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-1.5 md:gap-4">
        <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30">
          <CardContent className="p-2 md:p-4">
            <div className="flex flex-col items-center md:flex-row md:justify-between md:gap-3">
              <div className="md:flex-1">
                <p className="text-gray-400 text-[9px] md:text-sm text-center md:text-left leading-tight">Reels</p>
                <p className="text-sm md:text-2xl font-bold text-white text-center md:text-left">{reels.length}</p>
              </div>
              <div className="w-6 h-6 md:w-12 md:h-12 bg-purple-500/20 rounded-full flex items-center justify-center mt-1 md:mt-0">
                <Film className="w-3 h-3 md:w-6 md:h-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30">
          <CardContent className="p-2 md:p-4">
            <div className="flex flex-col items-center md:flex-row md:justify-between md:gap-3">
              <div className="md:flex-1">
                <p className="text-gray-400 text-[9px] md:text-sm text-center md:text-left leading-tight">Views</p>
                <p className="text-sm md:text-2xl font-bold text-white text-center md:text-left">{formatNumber(totalViews)}</p>
              </div>
              <div className="w-6 h-6 md:w-12 md:h-12 bg-blue-500/20 rounded-full flex items-center justify-center mt-1 md:mt-0">
                <Eye className="w-3 h-3 md:w-6 md:h-6 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30">
          <CardContent className="p-2 md:p-4">
            <div className="flex flex-col items-center md:flex-row md:justify-between md:gap-3">
              <div className="md:flex-1">
                <p className="text-gray-400 text-[9px] md:text-sm text-center md:text-left leading-tight">Likes</p>
                <p className="text-sm md:text-2xl font-bold text-white text-center md:text-left">{formatNumber(totalLikes)}</p>
              </div>
              <div className="w-6 h-6 md:w-12 md:h-12 bg-red-500/20 rounded-full flex items-center justify-center mt-1 md:mt-0">
                <Heart className="w-3 h-3 md:w-6 md:h-6 text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30">
          <CardContent className="p-2 md:p-4">
            <div className="flex flex-col items-center md:flex-row md:justify-between md:gap-3">
              <div className="md:flex-1">
                <p className="text-gray-400 text-[9px] md:text-sm text-center md:text-left leading-tight">Comments</p>
                <p className="text-[11px] md:text-2xl font-bold text-white text-center md:text-left">{formatNumber(totalComments)}</p>
              </div>
              <div className="w-6 h-6 md:w-12 md:h-12 bg-green-500/20 rounded-full flex items-center justify-center mt-1 md:mt-0">
                <MessageCircle className="w-3 h-3 md:w-6 md:h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {reels.map((reel) => (
          <motion.div
            key={reel.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
          >
            <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30 overflow-hidden group">
              <div className="relative aspect-[9/16] bg-gray-900">
                <img
                  src={reel.thumbnail}
                  alt={reel.caption}
                  className="w-full h-full object-cover"
                />
                
                {/* Type Badge */}
                {getTypeBadge(reel.type) && (
                  <div className="absolute top-2 left-2">
                    {getTypeBadge(reel.type)}
                  </div>
                )}
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-white/10 backdrop-blur border-white/20 text-white hover:bg-white/20"
                  >
                    <Play className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-white/10 backdrop-blur border-white/20 text-white hover:bg-white/20"
                    onClick={() => handleEditReel(reel)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-red-500/20 backdrop-blur border-red-500/30 text-red-400 hover:bg-red-500/30"
                    onClick={() => handleDeleteReel(reel.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                {/* Stats Badge */}
                <div className="absolute top-2 right-2 bg-black/70 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white text-xs font-medium">{formatNumber(reel.views)}</span>
                </div>

                {/* Duration */}
                <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur px-2 py-0.5 rounded text-white text-xs font-medium">
                  {reel.duration}
                </div>
              </div>

              <CardContent className="p-3">
                <div className="flex items-start gap-2 mb-2">
                  {getTypeIcon(reel.type)}
                  <p className="text-white text-sm line-clamp-2 flex-1">{reel.caption}</p>
                </div>
                
                {/* Stats Row */}
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    {formatNumber(reel.likes)}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    {formatNumber(reel.comments)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Share2 className="w-3 h-3" />
                    {formatNumber(reel.shares)}
                  </span>
                </div>

                {/* Music */}
                {reel.music && (
                  <div className="flex items-center gap-1 text-xs text-purple-400 mb-1">
                    <Music className="w-3 h-3" />
                    <span className="truncate">{reel.music}</span>
                  </div>
                )}

                {/* Date */}
                <p className="text-xs text-gray-500">{reel.createdAt}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {reels.length === 0 && (
        <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30">
          <CardContent className="p-12 text-center">
            <Film className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No reels yet</h3>
            <p className="text-gray-400 mb-4">Start showcasing your talent to the world!</p>
            <Button
              onClick={() => setShowUploadModal(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Reel
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Upload/Edit Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              className="bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              {/* Header */}
              <div className="p-6 border-b border-purple-500/30 flex items-center justify-between sticky top-0 bg-gray-900/95 backdrop-blur z-10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    {editingReel ? <Edit className="w-6 h-6 text-white" /> : <Upload className="w-6 h-6 text-white" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {editingReel ? 'Edit Reel' : 'Create New Content'}
                    </h3>
                    <p className="text-gray-400 text-sm">Share your amazing moments</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowUploadModal(false);
                    setEditingReel(null);
                  }}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <div className="p-6 space-y-6">
                {/* Content Type Selection */}
                <div>
                  <label className="block text-white font-medium mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Content Type *
                  </label>
                  <Tabs value={uploadForm.type} onValueChange={(value) => setUploadForm({ ...uploadForm, type: value as any })} className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-gray-800/50 h-auto">
                      <TabsTrigger value="regular" className="flex flex-col md:flex-row items-center gap-1 md:gap-2 py-2">
                        <Film className="w-4 h-4" />
                        <span className="text-xs md:text-sm">Regular</span>
                      </TabsTrigger>
                      <TabsTrigger value="live-moment" className="flex flex-col md:flex-row items-center gap-1 md:gap-2 py-2">
                        <Radio className="w-4 h-4" />
                        <span className="text-xs md:text-sm">Live</span>
                      </TabsTrigger>
                      <TabsTrigger value="gift-moment" className="flex flex-col md:flex-row items-center gap-1 md:gap-2 py-2">
                        <Gift className="w-4 h-4" />
                        <span className="text-xs md:text-sm">Gift</span>
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="regular" className="mt-3">
                      <p className="text-gray-400 text-sm">📱 Create a regular reel with your talent showcase</p>
                    </TabsContent>
                    <TabsContent value="live-moment" className="mt-3">
                      <p className="text-gray-400 text-sm">🔴 Share an exciting moment from your live stream</p>
                    </TabsContent>
                    <TabsContent value="gift-moment" className="mt-3">
                      <p className="text-gray-400 text-sm">🎁 Highlight a special gift received during calls</p>
                    </TabsContent>
                  </Tabs>
                </div>

                {/* Thumbnail Upload */}
                <div>
                  <label className="block text-white font-medium mb-2 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Thumbnail URL
                  </label>
                  <Input
                    placeholder="https://example.com/image.jpg"
                    value={uploadForm.thumbnail}
                    onChange={(e) => setUploadForm({ ...uploadForm, thumbnail: e.target.value })}
                    className="bg-gray-800/50 border-purple-500/30 text-white"
                  />
                  <p className="text-gray-400 text-xs mt-1">Paste an image URL for your reel thumbnail</p>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-white font-medium mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Duration
                  </label>
                  <Input
                    placeholder="0:15"
                    value={uploadForm.duration}
                    onChange={(e) => setUploadForm({ ...uploadForm, duration: e.target.value })}
                    className="bg-gray-800/50 border-purple-500/30 text-white"
                  />
                  <p className="text-gray-400 text-xs mt-1">Format: minutes:seconds (e.g., 0:15, 1:30)</p>
                </div>

                {/* Caption */}
                <div>
                  <label className="block text-white font-medium mb-2">Caption *</label>
                  <Textarea
                    placeholder="Write a captivating caption..."
                    value={uploadForm.caption}
                    onChange={(e) => setUploadForm({ ...uploadForm, caption: e.target.value })}
                    className="bg-gray-800/50 border-purple-500/30 text-white min-h-[100px]"
                  />
                </div>

                {/* Hashtags */}
                <div>
                  <label className="block text-white font-medium mb-2 flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    Hashtags
                  </label>
                  <Input
                    placeholder="#dance #talent #sapphirelive"
                    value={uploadForm.hashtags}
                    onChange={(e) => setUploadForm({ ...uploadForm, hashtags: e.target.value })}
                    className="bg-gray-800/50 border-purple-500/30 text-white"
                  />
                  <p className="text-gray-400 text-xs mt-1">Add hashtags separated by spaces</p>
                </div>

                {/* Music Selection */}
                <div>
                  <label className="block text-white font-medium mb-2 flex items-center gap-2">
                    <Music className="w-4 h-4" />
                    Music
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Select from library or enter custom music"
                      value={uploadForm.music}
                      onChange={(e) => setUploadForm({ ...uploadForm, music: e.target.value })}
                      className="bg-gray-800/50 border-purple-500/30 text-white flex-1"
                    />
                    <Button
                      type="button"
                      onClick={() => setShowMusicLibrary(!showMusicLibrary)}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <Music className="w-4 h-4 mr-2" />
                      Library
                    </Button>
                  </div>
                  
                  {/* Music Library */}
                  <AnimatePresence>
                    {showMusicLibrary && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mt-3 bg-gray-800/50 border border-purple-500/30 rounded-lg overflow-hidden"
                      >
                        <div className="p-3 border-b border-purple-500/30">
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input
                              placeholder="Search music..."
                              value={musicSearch}
                              onChange={(e) => setMusicSearch(e.target.value)}
                              className="pl-10 bg-gray-700/50 border-purple-500/30 text-white"
                            />
                          </div>
                        </div>
                        <div className="max-h-60 overflow-y-auto">
                          {filteredMusic.map((music) => (
                            <button
                              key={music.id}
                              onClick={() => handleSelectMusic(music)}
                              className="w-full p-3 hover:bg-purple-500/10 transition-colors text-left border-b border-gray-700/50 last:border-0"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <p className="text-white font-medium text-sm">{music.name}</p>
                                  <p className="text-gray-400 text-xs">{music.artist}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                  <Badge variant="outline" className="text-xs">{music.genre}</Badge>
                                  <span className="text-gray-500 text-xs">{music.duration}</span>
                                  {selectedMusic === `${music.name} - ${music.artist}` && (
                                    <Check className="w-4 h-4 text-green-500" />
                                  )}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => {
                      setShowUploadModal(false);
                      setEditingReel(null);
                    }}
                    variant="outline"
                    className="flex-1 border-gray-700 text-white hover:bg-white/10"
                    disabled={uploading}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={editingReel ? handleSaveEdit : handleUploadReel}
                    disabled={uploading}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  >
                    {uploading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="mr-2"
                        >
                          <Sparkles className="w-4 h-4" />
                        </motion.div>
                        {editingReel ? 'Saving...' : 'Posting...'}
                      </>
                    ) : (
                      <>
                        {editingReel ? <Save className="w-4 h-4 mr-2" /> : <Check className="w-4 h-4 mr-2" />}
                        {editingReel ? 'Save Changes' : 'Post Content'}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}