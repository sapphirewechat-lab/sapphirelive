import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Video,
  Users,
  Eye,
  Heart,
  Gift,
  DollarSign,
  TrendingUp,
  Ban,
  Flag,
  Play,
  Pause,
  StopCircle,
  Calendar,
  Clock,
  MapPin,
  Filter,
  Download,
  Share2,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { toast } from 'sonner';

interface LiveStream {
  id: string;
  influencerId: string;
  influencerName: string;
  influencerAvatar: string;
  title: string;
  description: string;
  thumbnail: string;
  status: 'live' | 'scheduled' | 'ended' | 'suspended';
  category: string;
  viewers: number;
  peakViewers: number;
  totalViews: number;
  likes: number;
  gifts: number;
  revenue: number;
  duration: number;
  startedAt: string;
  endedAt?: string;
  scheduledFor?: string;
  isRecorded: boolean;
  recordingUrl?: string;
  isFeatured: boolean;
  language: string;
  tags: string[];
  location?: string;
  violations: number;
  reports: number;
}

export function LiveStreamingManagement() {
  const [streams, setStreams] = useState<LiveStream[]>([]);
  const [activeTab, setActiveTab] = useState('live-now');
  const [selectedStream, setSelectedStream] = useState<LiveStream | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showSuspendDialog, setShowSuspendDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStreams();
  }, []);

  const loadStreams = async () => {
    setLoading(true);
    try {
      const mockStreams: LiveStream[] = [
        {
          id: '1',
          influencerId: 'inf1',
          influencerName: 'Sarah Johnson',
          influencerAvatar: '/avatars/sarah.jpg',
          title: 'Late Night Chat & Games 🎮',
          description: 'Playing games and chatting with you all!',
          thumbnail: '🎮',
          status: 'live',
          category: 'Gaming',
          viewers: 1247,
          peakViewers: 1853,
          totalViews: 5432,
          likes: 892,
          gifts: 156,
          revenue: 2847.50,
          duration: 7200,
          startedAt: new Date(Date.now() - 7200000).toISOString(),
          isRecorded: true,
          isFeatured: true,
          language: 'en',
          tags: ['gaming', 'fun', 'interactive'],
          location: 'Los Angeles, CA',
          violations: 0,
          reports: 0,
        },
        {
          id: '2',
          influencerId: 'inf2',
          influencerName: 'Maria Garcia',
          influencerAvatar: '/avatars/maria.jpg',
          title: 'Cooking Spanish Cuisine 🍳',
          description: 'Traditional paella cooking class',
          thumbnail: '🍳',
          status: 'live',
          category: 'Cooking',
          viewers: 543,
          peakViewers: 678,
          totalViews: 1234,
          likes: 234,
          gifts: 45,
          revenue: 567.80,
          duration: 3600,
          startedAt: new Date(Date.now() - 3600000).toISOString(),
          isRecorded: true,
          isFeatured: false,
          language: 'es',
          tags: ['cooking', 'food', 'spanish'],
          location: 'Madrid, Spain',
          violations: 0,
          reports: 0,
        },
        {
          id: '3',
          influencerId: 'inf3',
          influencerName: 'Alex Chen',
          influencerAvatar: '/avatars/alex.jpg',
          title: 'Music Production Live 🎵',
          description: 'Creating beats and mixing tracks',
          thumbnail: '🎵',
          status: 'scheduled',
          category: 'Music',
          viewers: 0,
          peakViewers: 0,
          totalViews: 0,
          likes: 0,
          gifts: 0,
          revenue: 0,
          duration: 0,
          startedAt: '',
          scheduledFor: new Date(Date.now() + 3600000).toISOString(),
          isRecorded: true,
          isFeatured: true,
          language: 'en',
          tags: ['music', 'production', 'dj'],
          location: 'Tokyo, Japan',
          violations: 0,
          reports: 0,
        },
        {
          id: '4',
          influencerId: 'inf4',
          influencerName: 'Emma Wilson',
          influencerAvatar: '/avatars/emma.jpg',
          title: 'Fitness & Yoga Session 🧘',
          description: 'Morning yoga and meditation',
          thumbnail: '🧘',
          status: 'ended',
          category: 'Fitness',
          viewers: 0,
          peakViewers: 892,
          totalViews: 2456,
          likes: 456,
          gifts: 89,
          revenue: 1234.60,
          duration: 5400,
          startedAt: new Date(Date.now() - 86400000).toISOString(),
          endedAt: new Date(Date.now() - 81000000).toISOString(),
          isRecorded: true,
          recordingUrl: '/recordings/stream4.mp4',
          isFeatured: false,
          language: 'en',
          tags: ['fitness', 'yoga', 'health'],
          location: 'London, UK',
          violations: 0,
          reports: 0,
        },
      ];

      setStreams(mockStreams);
    } catch (error) {
      console.error('Error loading streams:', error);
      toast.error('Failed to load streams');
    } finally {
      setLoading(false);
    }
  };

  const handleSuspendStream = async (stream: LiveStream) => {
    setLoading(true);
    try {
      setStreams(prev =>
        prev.map(s =>
          s.id === stream.id
            ? { ...s, status: 'suspended' as const }
            : s
        )
      );
      toast.success(`Stream "${stream.title}" has been suspended`);
      setShowSuspendDialog(false);
      setSelectedStream(null);
    } catch (error) {
      console.error('Error suspending stream:', error);
      toast.error('Failed to suspend stream');
    } finally {
      setLoading(false);
    }
  };

  const handleFeatureStream = async (stream: LiveStream) => {
    try {
      setStreams(prev =>
        prev.map(s =>
          s.id === stream.id
            ? { ...s, isFeatured: !s.isFeatured }
            : s
        )
      );
      toast.success(`Stream ${stream.isFeatured ? 'unfeatured' : 'featured'} successfully`);
    } catch (error) {
      console.error('Error featuring stream:', error);
      toast.error('Failed to update stream');
    }
  };

  const openDetailsDialog = (stream: LiveStream) => {
    setSelectedStream(stream);
    setShowDetailsDialog(true);
  };

  const openSuspendDialog = (stream: LiveStream) => {
    setSelectedStream(stream);
    setShowSuspendDialog(true);
  };

  const filteredStreams = streams.filter(stream => {
    const matchesSearch =
      stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stream.influencerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stream.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = filterStatus === 'all' || stream.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const liveStreams = filteredStreams.filter(s => s.status === 'live');
  const scheduledStreams = filteredStreams.filter(s => s.status === 'scheduled');
  const endedStreams = filteredStreams.filter(s => s.status === 'ended');

  const stats = {
    liveNow: streams.filter(s => s.status === 'live').length,
    totalViewers: streams.filter(s => s.status === 'live').reduce((sum, s) => sum + s.viewers, 0),
    totalRevenue: streams.reduce((sum, s) => sum + s.revenue, 0),
    scheduledCount: streams.filter(s => s.status === 'scheduled').length,
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getStatusBadge = (status: LiveStream['status']) => {
    const statusConfig = {
      live: { color: 'bg-red-500', text: 'LIVE', icon: Video },
      scheduled: { color: 'bg-blue-500', text: 'SCHEDULED', icon: Calendar },
      ended: { color: 'bg-gray-500', text: 'ENDED', icon: StopCircle },
      suspended: { color: 'bg-orange-500', text: 'SUSPENDED', icon: Ban },
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <Badge className={`${config.color} text-white`}>
        <Icon className="w-3 h-3 mr-1" />
        {config.text}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2 text-white">Live Streaming Management</h2>
        <p className="text-gray-400">Monitor and manage all live streams and broadcasts</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Live Now</p>
                <p className="text-2xl font-bold">{stats.liveNow}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <Video className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Viewers</p>
                <p className="text-2xl font-bold">{stats.totalViewers.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                <p className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Scheduled</p>
                <p className="text-2xl font-bold">{stats.scheduledCount}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="Search streams, influencers, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="border rounded-md p-2 bg-white"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="live">Live Now</option>
              <option value="scheduled">Scheduled</option>
              <option value="ended">Ended</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full max-w-2xl">
          <TabsTrigger value="live-now">
            <Video className="w-4 h-4 mr-2" />
            Live Now ({liveStreams.length})
          </TabsTrigger>
          <TabsTrigger value="scheduled">
            <Calendar className="w-4 h-4 mr-2" />
            Scheduled ({scheduledStreams.length})
          </TabsTrigger>
          <TabsTrigger value="history">
            <Clock className="w-4 h-4 mr-2" />
            History ({endedStreams.length})
          </TabsTrigger>
        </TabsList>

        {/* Live Now Tab */}
        <TabsContent value="live-now" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveStreams.map((stream) => (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Thumbnail */}
                  <div className="relative h-48 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                    <div className="text-6xl">{stream.thumbnail}</div>
                    <div className="absolute top-2 left-2">
                      {getStatusBadge(stream.status)}
                    </div>
                    {stream.isFeatured && (
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-yellow-500 text-white">FEATURED</Badge>
                      </div>
                    )}
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {stream.viewers.toLocaleString()}
                    </div>
                  </div>

                  <CardContent className="p-4">
                    {/* Influencer Info */}
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={stream.influencerAvatar} />
                        <AvatarFallback>{stream.influencerName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{stream.influencerName}</p>
                        <p className="text-xs text-gray-500">{stream.category}</p>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold mb-2 line-clamp-2">{stream.title}</h3>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 text-xs mb-3">
                      <div className="text-center">
                        <p className="text-gray-600">Likes</p>
                        <p className="font-bold">{stream.likes}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-gray-600">Gifts</p>
                        <p className="font-bold">{stream.gifts}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-gray-600">Revenue</p>
                        <p className="font-bold">${stream.revenue.toFixed(0)}</p>
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDuration(stream.duration)}
                      </span>
                      {stream.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {stream.location.split(',')[0]}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openDetailsDialog(stream)}
                        className="flex-1"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Details
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleFeatureStream(stream)}
                        className={stream.isFeatured ? 'bg-yellow-50' : ''}
                      >
                        {stream.isFeatured ? <CheckCircle className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openSuspendDialog(stream)}
                        className="text-red-600"
                      >
                        <Ban className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {liveStreams.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <Video className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500">No live streams at the moment</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Scheduled Tab */}
        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Influencer</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Scheduled For</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scheduledStreams.map((stream) => (
                    <TableRow key={stream.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={stream.influencerAvatar} />
                            <AvatarFallback>{stream.influencerName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{stream.influencerName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p className="truncate font-medium">{stream.title}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{stream.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="w-4 h-4" />
                          {new Date(stream.scheduledFor!).toLocaleString()}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(stream.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" onClick={() => openDetailsDialog(stream)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => openSuspendDialog(stream)}>
                            <Ban className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Influencer</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Peak Viewers</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Recording</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {endedStreams.map((stream) => (
                    <TableRow key={stream.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={stream.influencerAvatar} />
                            <AvatarFallback>{stream.influencerName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{stream.influencerName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p className="truncate font-medium">{stream.title}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4 text-gray-500" />
                          {stream.peakViewers.toLocaleString()}
                        </div>
                      </TableCell>
                      <TableCell>{formatDuration(stream.duration)}</TableCell>
                      <TableCell className="font-bold text-green-600">
                        ${stream.revenue.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        {stream.isRecorded ? (
                          <Badge className="bg-green-500 text-white">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Available
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Not Recorded</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" onClick={() => openDetailsDialog(stream)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          {stream.isRecorded && (
                            <Button size="sm" variant="ghost">
                              <Download className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Stream Details</DialogTitle>
            <DialogDescription>View comprehensive information about this live stream</DialogDescription>
          </DialogHeader>

          {selectedStream && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={selectedStream.influencerAvatar} />
                  <AvatarFallback>{selectedStream.influencerName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{selectedStream.title}</h3>
                  <p className="text-gray-600 mb-2">{selectedStream.influencerName}</p>
                  <div className="flex gap-2">
                    {getStatusBadge(selectedStream.status)}
                    <Badge variant="outline">{selectedStream.category}</Badge>
                    {selectedStream.isFeatured && (
                      <Badge className="bg-yellow-500 text-white">FEATURED</Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Current Viewers</p>
                  <p className="text-2xl font-bold">{selectedStream.viewers.toLocaleString()}</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Peak Viewers</p>
                  <p className="text-2xl font-bold">{selectedStream.peakViewers.toLocaleString()}</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Total Views</p>
                  <p className="text-2xl font-bold">{selectedStream.totalViews.toLocaleString()}</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Likes</p>
                  <p className="text-2xl font-bold text-red-600">{selectedStream.likes}</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Gifts</p>
                  <p className="text-2xl font-bold text-purple-600">{selectedStream.gifts}</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Revenue</p>
                  <p className="text-2xl font-bold text-green-600">${selectedStream.revenue.toFixed(2)}</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{formatDuration(selectedStream.duration)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Language:</span>
                  <span className="font-medium">{selectedStream.language}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{selectedStream.location || 'N/A'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Reports:</span>
                  <span className={`font-medium ${selectedStream.reports > 0 ? 'text-red-600' : ''}`}>
                    {selectedStream.reports}
                  </span>
                </div>
              </div>

              {/* Tags */}
              <div>
                <p className="text-sm text-gray-600 mb-2">Tags:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedStream.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary">#{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailsDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Suspend Dialog */}
      <Dialog open={showSuspendDialog} onOpenChange={setShowSuspendDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">Suspend Live Stream</DialogTitle>
            <DialogDescription>
              Are you sure you want to suspend this stream? The stream will be terminated immediately.
            </DialogDescription>
          </DialogHeader>

          {selectedStream && (
            <div className="py-4">
              <div className="p-4 border rounded-lg bg-gray-50">
                <p className="font-medium">{selectedStream.title}</p>
                <p className="text-sm text-gray-500">by {selectedStream.influencerName}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Current viewers: {selectedStream.viewers.toLocaleString()}
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSuspendDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => selectedStream && handleSuspendStream(selectedStream)}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {loading ? 'Suspending...' : 'Suspend Stream'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}