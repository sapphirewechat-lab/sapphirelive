import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  PhoneOff, 
  Settings,
  Monitor,
  MessageCircle,
  Gift,
  Shield,
  AlertTriangle,
  Volume2,
  VolumeX,
  UserPlus,
  Users,
  X as XIcon,
  Send,
  Wand2
} from 'lucide-react';
import { Progress } from './ui/progress';
import { useCredits } from '../contexts/CreditsContext';
import { VideoFiltersAndSkins } from './VideoFiltersAndSkins';
import { toast } from 'sonner';

interface VideoCallInterfaceProps {
  onEndCall: () => void;
  isUser: boolean;
  disableSupport?: boolean;
}

export function VideoCallInterface({ onEndCall, isUser, disableSupport = false }: VideoCallInterfaceProps) {
  const { credits, deductCredits } = useCredits();
  const [callDuration, setCallDuration] = useState(0);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ text: string; sender: 'me' | 'them'; timestamp: Date }>>([
    { text: 'Hi! Thanks for the call 👋', sender: 'them', timestamp: new Date(Date.now() - 120000) }
  ]);
  const [showInviteDialog, setShowInviteDialog] = useState(false);
  const [showGiftStore, setShowGiftStore] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [connectionQuality, setConnectionQuality] = useState<'excellent' | 'good' | 'poor'>('excellent');
  const [creditsDeducted, setCreditsDeducted] = useState(0);
  const CREDIT_RATE_PER_MINUTE = 1; // 1 credit per minute for users

  // Hide floating chatbot by adding class to body
  useEffect(() => {
    document.body.classList.add('in-video-call');
    // Disable support button during call
    const supportButtons = document.querySelectorAll('[data-support-button]');
    supportButtons.forEach(btn => {
      (btn as HTMLButtonElement).disabled = true;
      btn.classList.add('opacity-50', 'cursor-not-allowed');
    });
    
    return () => {
      document.body.classList.remove('in-video-call');
      // Re-enable support buttons after call
      supportButtons.forEach(btn => {
        (btn as HTMLButtonElement).disabled = false;
        btn.classList.remove('opacity-50', 'cursor-not-allowed');
      });
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1);
      
      // Deduct credits every minute for users only
      if (isUser && callDuration > 0 && callDuration % 60 === 0) {
        const success = deductCredits(CREDIT_RATE_PER_MINUTE);
        if (success) {
          setCreditsDeducted((prev) => prev + CREDIT_RATE_PER_MINUTE);
        } else {
          // Insufficient credits, end call
          toast.error('Call ended due to insufficient credits');
          onEndCall();
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [callDuration, isUser, deductCredits, onEndCall]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatMessages([...chatMessages, { text: chatMessage, sender: 'me', timestamp: new Date() }]);
      setChatMessage('');
    }
  };

  return (
    <div className="h-screen bg-gray-900 flex flex-col relative overflow-hidden">
      {/* Security Overlay */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50">
        <Badge className="bg-green-600 px-4 py-2">
          <Shield className="w-4 h-4 mr-2" />
          End-to-End Encrypted • No Recording
        </Badge>
      </div>

      {/* Screenshot Prevention Warning */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-yellow-900/80 backdrop-blur-sm text-yellow-100 px-4 py-2 rounded-full text-sm flex items-center">
          <AlertTriangle className="w-4 h-4 mr-2" />
          Screenshot protection active
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-1 relative">
        {/* Remote Video (Large) */}
        <div className="w-full h-full bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Video className="w-16 h-16" />
            </div>
            <h3 className="text-2xl font-bold mb-2">
              {isUser ? 'Sarah Johnson' : 'John Doe'}
            </h3>
            <p className="text-blue-200">
              {isUser ? 'Top Rated Agent' : 'Premium User'}
            </p>
          </div>
        </div>

        {/* Local Video (Picture in Picture) */}
        <div className="absolute bottom-6 right-6 w-48 h-36 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-2xl overflow-hidden border-2 border-white/30">
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <Video className="w-6 h-6" />
              </div>
              <p className="text-xs">You</p>
            </div>
          </div>
        </div>

        {/* Call Stats Overlay */}
        <div className="absolute top-4 right-4 space-y-2">
          <div className="bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg text-white text-sm">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                connectionQuality === 'excellent' ? 'bg-green-500' :
                connectionQuality === 'good' ? 'bg-yellow-500' :
                'bg-red-500'
              } animate-pulse`}></div>
              <span className="capitalize">{connectionQuality}</span>
            </div>
          </div>
          <div className="bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg text-white text-sm">
            Duration: {formatDuration(callDuration)}
          </div>
          {isUser && (
            <div className="bg-green-600/80 backdrop-blur-sm px-3 py-2 rounded-lg text-white text-sm">
              Credits: -1/min
            </div>
          )}
        </div>
      </div>

      {/* Control Bar */}
      <div className="bg-gray-800 border-t border-gray-700 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            {/* Left Controls */}
            <div className="flex items-center space-x-3">
              <Button
                variant={isVideoEnabled ? 'default' : 'destructive'}
                size="lg"
                onClick={() => setIsVideoEnabled(!isVideoEnabled)}
                className="rounded-full w-14 h-14"
              >
                {isVideoEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
              </Button>
              <Button
                variant={isAudioEnabled ? 'default' : 'destructive'}
                size="lg"
                onClick={() => setIsAudioEnabled(!isAudioEnabled)}
                className="rounded-full w-14 h-14"
              >
                {isAudioEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsScreenSharing(!isScreenSharing)}
                className="rounded-full w-14 h-14"
              >
                <Monitor className="w-6 h-6" />
              </Button>
            </div>

            {/* Center - End Call */}
            <Button
              variant="destructive"
              size="lg"
              onClick={onEndCall}
              className="rounded-full px-8 h-14 bg-red-600 hover:bg-red-700"
            >
              <PhoneOff className="w-6 h-6 mr-2" />
              End Call
            </Button>

            {/* Right Controls */}
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowChat(!showChat)}
                className="rounded-full w-14 h-14"
              >
                <MessageCircle className="w-6 h-6" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowFilters(true)}
                className="rounded-full w-14 h-14 bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/30 hover:to-pink-600/30"
              >
                <Wand2 className="w-6 h-6 text-purple-400" />
              </Button>
              {isUser && (
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full w-14 h-14"
                >
                  <Gift className="w-6 h-6" />
                </Button>
              )}
              <Button
                variant="outline"
                size="lg"
                className="rounded-full w-14 h-14"
              >
                <Settings className="w-6 h-6" />
              </Button>
            </div>
          </div>

          {/* Connection Quality Indicator */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
              <span>Connection Quality</span>
              <span className="capitalize">{connectionQuality}</span>
            </div>
            <Progress 
              value={
                connectionQuality === 'excellent' ? 100 :
                connectionQuality === 'good' ? 60 :
                30
              } 
              className="h-1"
            />
          </div>
        </div>
      </div>

      {/* Chat Sidebar */}
      {showChat && (
        <div className="absolute right-0 top-0 h-full w-80 bg-gray-800 border-l border-gray-700 shadow-2xl z-40">
          <div className="h-full flex flex-col">
            <div className="p-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-white">In-Call Chat</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowChat(false)}>
                ✕
              </Button>
            </div>
            <div className="flex-1 p-4 overflow-auto">
              <div className="space-y-3">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`bg-gray-700 p-3 rounded-lg ${msg.sender === 'me' ? 'self-end' : 'self-start'}`}>
                    <p className="text-sm text-white">{msg.text}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(msg.timestamp).toLocaleTimeString()}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 border-t border-gray-700">
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Type a message..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 bg-gray-700 text-white border-gray-600"
                />
                {chatMessage && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setChatMessage('')}
                    className="text-gray-400 hover:text-white"
                  >
                    <XIcon className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleSendMessage}
                  disabled={!chatMessage.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Security Watermark */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-white/20 text-xs pointer-events-none">
        SAPPHIRE CHAT • SECURE CONNECTION • {new Date().toISOString()}
      </div>

      {/* Filters and Skins Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <VideoFiltersAndSkins 
            onClose={() => setShowFilters(false)} 
            userType={isUser ? 'user' : 'influencer'}
          />
        </div>
      )}
    </div>
  );
}