import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { 
  Radio, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  DollarSign, 
  Users, 
  Eye,
  UserPlus,
  X,
  MessageSquare,
  Coins,
  Play,
  TrendingUp,
  Monitor,
  Square,
  MessageCircle,
  Settings
} from 'lucide-react';
import { toast } from 'sonner';
import { LiveChatManagement } from '../LiveChatManagement';

interface Agent {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline';
}

export function AgentLiveStream() {
  const [isLive, setIsLive] = useState(false);
  const [streamFee, setStreamFee] = useState(10);
  const [streamTitle, setStreamTitle] = useState('');
  const [streamDescription, setStreamDescription] = useState('');
  const [viewers, setViewers] = useState(0);
  const [earnings, setEarnings] = useState(0);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [showCollabDialog, setShowCollabDialog] = useState(false);
  const [collaborators, setCollaborators] = useState<Agent[]>([]);
  const [showChatManagement, setShowChatManagement] = useState(false);
  
  // Admin-defined fee cap
  const MIN_FEE = 5;
  const MAX_FEE = 100;

  const availableAgents: Agent[] = [
    { id: '1', name: 'Emma Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma', status: 'online' },
    { id: '2', name: 'Michael Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael', status: 'online' },
    { id: '3', name: 'Sofia Martinez', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia', status: 'online' },
  ];

  const handleStartStream = () => {
    if (!streamTitle.trim()) {
      toast.error('Please enter a stream title');
      return;
    }
    if (streamFee < MIN_FEE || streamFee > MAX_FEE) {
      toast.error(`Stream fee must be between ${MIN_FEE} and ${MAX_FEE} credits`);
      return;
    }
    setIsLive(true);
    toast.success('Live stream started! 🎥');
    
    // Simulate viewers joining
    const viewerInterval = setInterval(() => {
      setViewers(prev => prev + Math.floor(Math.random() * 3));
      setEarnings(prev => prev + streamFee * Math.floor(Math.random() * 2));
    }, 5000);

    return () => clearInterval(viewerInterval);
  };

  const handleEndStream = () => {
    setIsLive(false);
    toast.success(`Stream ended! Total earnings: ${earnings} credits`);
    setViewers(0);
  };

  const handleInviteCollaborator = (agent: Agent) => {
    if (collaborators.find(c => c.id === agent.id)) {
      setCollaborators(collaborators.filter(c => c.id !== agent.id));
      toast.success(`${agent.name} removed from stream`);
    } else {
      if (collaborators.length >= 3) {
        toast.error('Maximum 3 collaborators allowed');
        return;
      }
      setCollaborators([...collaborators, agent]);
      toast.success(`${agent.name} invited to collaborate`);
    }
  };

  if (!isLive) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Live Streaming</h2>
          <p className="text-gray-600">Broadcast to multiple users and earn credits</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Stream Setup */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Radio className="w-5 h-5 text-red-600" />
                Start Live Stream
              </CardTitle>
              <CardDescription>Configure your live stream settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Stream Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Q&A Session, Evening Chat..."
                  value={streamTitle}
                  onChange={(e) => setStreamTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Tell viewers what to expect..."
                  value={streamDescription}
                  onChange={(e) => setStreamDescription(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fee">Entry Fee (Credits)</Label>
                <div className="relative">
                  <Input
                    id="fee"
                    type="number"
                    min={MIN_FEE}
                    max={MAX_FEE}
                    value={streamFee}
                    onChange={(e) => setStreamFee(Number(e.target.value))}
                  />
                  <Coins className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                <p className="text-xs text-gray-600">
                  Set between {MIN_FEE} - {MAX_FEE} credits (Admin limit)
                </p>
              </div>

              <Button onClick={handleStartStream} className="w-full" size="lg">
                <Play className="w-4 h-4 mr-2" />
                Go Live
              </Button>
            </CardContent>
          </Card>

          {/* Collaboration Setup */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Multi-Agent Collaboration
              </CardTitle>
              <CardDescription>Invite other agents to join your stream</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {availableAgents.map((agent) => {
                  const isSelected = collaborators.find(c => c.id === agent.id);
                  return (
                    <div
                      key={agent.id}
                      className={`flex items-center justify-between p-3 border rounded-lg transition-colors ${
                        isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={agent.avatar} alt={agent.name} />
                          <AvatarFallback>{agent.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{agent.name}</p>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-xs text-gray-600">Online</span>
                          </div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant={isSelected ? "default" : "outline"}
                        onClick={() => handleInviteCollaborator(agent)}
                      >
                        {isSelected ? 'Remove' : 'Invite'}
                      </Button>
                    </div>
                  );
                })}
              </div>

              {collaborators.length > 0 && (
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600 mb-2">
                    Selected Collaborators: {collaborators.length}/3
                  </p>
                  <div className="flex gap-2">
                    {collaborators.map(c => (
                      <Badge key={c.id} variant="secondary">
                        {c.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Stream Stats */}
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4 divide-x">
              <div className="text-center">
                <TrendingUp className="w-6 h-6 mx-auto mb-1 text-green-600" />
                <p className="text-xl font-bold">$1,245</p>
                <p className="text-xs text-gray-600">Total Stream Earnings</p>
              </div>
              <div className="text-center">
                <Eye className="w-6 h-6 mx-auto mb-1 text-blue-600" />
                <p className="text-xl font-bold">3,456</p>
                <p className="text-xs text-gray-600">Total Views</p>
              </div>
              <div className="text-center">
                <Radio className="w-6 h-6 mx-auto mb-1 text-purple-600" />
                <p className="text-xl font-bold">28</p>
                <p className="text-xs text-gray-600">Streams Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Live Stream Interface
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      {/* Live Stream Header */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge className="bg-red-500 animate-pulse">
              <Radio className="w-3 h-3 mr-1" />
              LIVE
            </Badge>
            <div>
              <h3 className="font-bold">{streamTitle}</h3>
              <p className="text-sm opacity-90">{streamDescription}</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <Eye className="w-5 h-5 mx-auto mb-1" />
              <p className="font-bold">{viewers}</p>
              <p className="text-xs opacity-75">Viewers</p>
            </div>
            <div className="text-center">
              <Coins className="w-5 h-5 mx-auto mb-1" />
              <p className="font-bold">{earnings}</p>
              <p className="text-xs opacity-75">Earned</p>
            </div>
            <div className="text-center">
              <Coins className="w-5 h-5 mx-auto mb-1" />
              <p className="font-bold">{streamFee}</p>
              <p className="text-xs opacity-75">Entry Fee</p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-1 bg-gray-900 relative">
        {/* Main Stream */}
        <div className="w-full h-full bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Video className="w-16 h-16" />
            </div>
            <h3 className="text-2xl font-bold mb-2">You're Live!</h3>
            <p className="text-blue-200">Broadcasting to {viewers} viewers</p>
          </div>
        </div>

        {/* Collaborators Sidebar */}
        {collaborators.length > 0 && (
          <div className="absolute top-4 right-4 space-y-2">
            {collaborators.map((collab) => (
              <div
                key={collab.id}
                className="w-32 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-lg overflow-hidden border-2 border-white/30"
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-white">
                    <Avatar className="w-10 h-10 mx-auto mb-1">
                      <AvatarImage src={collab.avatar} alt={collab.name} />
                      <AvatarFallback>{collab.name[0]}</AvatarFallback>
                    </Avatar>
                    <p className="text-xs">{collab.name.split(' ')[0]}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Live Chat Preview */}
        <div className="absolute bottom-24 left-4 right-4 max-w-sm">
          <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3 space-y-2 max-h-48 overflow-auto">
            <div className="flex items-start gap-2">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex-shrink-0"></div>
              <div className="flex-1">
                <p className="text-white text-sm">
                  <span className="font-semibold">User123:</span> Great stream! 🎉
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-6 h-6 bg-green-500 rounded-full flex-shrink-0"></div>
              <div className="flex-1">
                <p className="text-white text-sm">
                  <span className="font-semibold">Jane:</span> Love it!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar */}
      <div className="bg-gray-800 border-t border-gray-700 p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          {/* Left Controls */}
          <div className="flex items-center space-x-3">
            <Button
              variant={isVideoEnabled ? 'default' : 'destructive'}
              size="lg"
              onClick={() => setIsVideoEnabled(!isVideoEnabled)}
              className="rounded-full w-12 h-12"
            >
              {isVideoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </Button>
            <Button
              variant={isAudioEnabled ? 'default' : 'destructive'}
              size="lg"
              onClick={() => setIsAudioEnabled(!isAudioEnabled)}
              className="rounded-full w-12 h-12"
            >
              {isAudioEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full w-12 h-12"
            >
              <Monitor className="w-5 h-5" />
            </Button>
          </div>

          {/* Center - End Stream */}
          <Button
            variant="destructive"
            size="lg"
            onClick={handleEndStream}
            className="rounded-full px-8 h-12 bg-red-600 hover:bg-red-700"
          >
            <Square className="w-5 h-5 mr-2" />
            End Stream
          </Button>

          {/* Right Controls */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full w-12 h-12"
              onClick={() => setShowChatManagement(true)}
            >
              <MessageCircle className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full w-12 h-12"
              onClick={() => setShowCollabDialog(true)}
            >
              <UserPlus className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full w-12 h-12"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Live Chat Management */}
      {showChatManagement && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="w-full max-w-6xl h-[80vh] bg-white rounded-lg shadow-2xl overflow-hidden relative">
            <button
              onClick={() => setShowChatManagement(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              ×
            </button>
            <LiveChatManagement
              onClose={() => setShowChatManagement(false)}
              streamTitle={streamTitle}
              viewers={viewers}
            />
          </div>
        </div>
      )}
    </div>
  );
}