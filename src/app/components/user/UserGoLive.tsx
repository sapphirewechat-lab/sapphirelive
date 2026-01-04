import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Video, VideoOff, Mic, MicOff, Camera, Settings, X, Users,
  Heart, Gift, MessageCircle, Share2, Sparkles, TrendingUp,
  Crown, Zap, Star, Radio
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ScrollArea } from '../ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../../../lib/supabase';

interface UserGoLiveProps {
  currentUser: any;
  accessToken: string;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  message: string;
  type: 'chat' | 'gift' | 'join' | 'system';
  timestamp: Date;
}

interface Viewer {
  id: string;
  name: string;
  avatar: string;
  joinedAt: Date;
}

const UserGoLive: React.FC<UserGoLiveProps> = ({ currentUser, accessToken, onClose }) => {
  const [isLive, setIsLive] = useState(false);
  const [showSetup, setShowSetup] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [streamTitle, setStreamTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [viewers, setViewers] = useState<Viewer[]>([]);
  const [viewerCount, setViewerCount] = useState(0);
  const [likes, setLikes] = useState(0);
  const [earnings, setEarnings] = useState(0);
  const [duration, setDuration] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [streamId, setStreamId] = useState('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const durationIntervalRef = useRef<NodeJS.Timeout>();

  const categories = [
    { id: 'general', name: 'General', icon: Radio },
    { id: 'gaming', name: 'Gaming', icon: Zap },
    { id: 'music', name: 'Music', icon: Sparkles },
    { id: 'chat', name: 'Just Chatting', icon: MessageCircle },
    { id: 'talent', name: 'Talent Show', icon: Star },
  ];

  useEffect(() => {
    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
      stopStream();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startStream = async () => {
    try {
      // Check if title is provided
      if (!streamTitle.trim()) {
        toast.error('Please enter a stream title');
        return;
      }

      // Request permissions first
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720 },
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
      } catch (permError: any) {
        console.error('Permission error:', permError);
        
        if (permError.name === 'NotAllowedError') {
          toast.error('Camera/Microphone Permission Denied', {
            description: 'Please allow camera and microphone access in your browser settings'
          });
        } else if (permError.name === 'NotFoundError') {
          toast.error('No Camera/Microphone Found', {
            description: 'Please connect a camera and microphone'
          });
        } else {
          toast.error('Failed to Access Media Devices', {
            description: 'Please check your camera and microphone'
          });
        }
        return;
      }

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(e => console.error('Video play error:', e));
      }

      // Create stream in backend
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/streams/start`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              title: streamTitle || `${currentUser.name}'s Live Stream`,
              category,
              thumbnail: '',
              userId: currentUser.id,
              userName: currentUser.name,
              userAvatar: currentUser.avatar || ''
            })
          }
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
          throw new Error(errorData.error || 'Failed to start stream');
        }

        const data = await response.json();
        setStreamId(data.stream?.id || `stream-${Date.now()}`);
        setIsLive(true);
        setShowSetup(false);

        // Start duration counter
        durationIntervalRef.current = setInterval(() => {
          setDuration(prev => prev + 1);
        }, 1000);

        // Simulate viewers joining
        simulateViewerActivity();

        toast.success('🔴 You are now LIVE!', {
          description: 'Your stream is now visible to all users'
        });

        addSystemMessage('Welcome to the live stream! 🎉');
      } catch (apiError: any) {
        console.error('API error:', apiError);
        
        // Stop media tracks if API fails
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
        }
        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }

        toast.error('Failed to Start Stream', {
          description: apiError.message || 'Please try again later'
        });
      }
    } catch (error: any) {
      console.error('Failed to start stream:', error);
      toast.error('Failed to Start Stream', {
        description: 'An unexpected error occurred. Please try again.'
      });
    }
  };

  const stopStream = async () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }

    if (streamId) {
      try {
        await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/streams/${streamId}/end`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json'
            }
          }
        );
      } catch (error) {
        console.error('Failed to end stream:', error);
      }
    }

    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
    }

    toast.success('Stream Ended', {
      description: `Duration: ${formatDuration(duration)} | Earned: ${earnings.toLocaleString()} 💎`
    });

    setIsLive(false);
    onClose();
  };

  const simulateViewerActivity = () => {
    // Simulate viewers joining
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newViewer: Viewer = {
          id: `viewer-${Date.now()}`,
          name: `User${Math.floor(Math.random() * 9999)}`,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
          joinedAt: new Date()
        };
        setViewers(prev => [...prev, newViewer]);
        setViewerCount(prev => prev + 1);
        
        addSystemMessage(`${newViewer.name} joined the stream 👋`);
      }

      // Simulate likes
      if (Math.random() > 0.6) {
        const likeCount = Math.floor(Math.random() * 5) + 1;
        setLikes(prev => prev + likeCount);
      }

      // Simulate gifts
      if (Math.random() > 0.9) {
        const giftValue = [10, 20, 50, 100][Math.floor(Math.random() * 4)];
        setEarnings(prev => prev + giftValue * 0.4); // 40% to user
        const randomViewer = viewers[Math.floor(Math.random() * viewers.length)];
        if (randomViewer) {
          addGiftMessage(randomViewer, giftValue);
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  };

  const toggleVideo = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      const videoTrack = stream.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setVideoEnabled(videoTrack.enabled);
    }
  };

  const toggleAudio = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      const audioTrack = stream.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setAudioEnabled(audioTrack.enabled);
    }
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.id}`,
      message: newMessage,
      type: 'chat',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const addSystemMessage = (text: string) => {
    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: 'system',
      userName: 'System',
      userAvatar: '',
      message: text,
      type: 'system',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const addGiftMessage = (viewer: Viewer, value: number) => {
    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: viewer.id,
      userName: viewer.name,
      userAvatar: viewer.avatar,
      message: `Sent a ${value} 💎 gift!`,
      type: 'gift',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Setup Screen
  if (showSetup && !isLive) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Go Live
            </h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Preview */}
            <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <Button
                  size="icon"
                  variant={videoEnabled ? 'default' : 'destructive'}
                  onClick={toggleVideo}
                  className="w-12 h-12 rounded-full bg-gray-900/80 hover:bg-gray-800 backdrop-blur-sm border border-white/20"
                >
                  {videoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </Button>
                <Button
                  size="icon"
                  variant={audioEnabled ? 'default' : 'destructive'}
                  onClick={toggleAudio}
                  className="w-12 h-12 rounded-full bg-gray-900/80 hover:bg-gray-800 backdrop-blur-sm border border-white/20"
                >
                  {audioEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </Button>
              </div>
            </div>

            {/* Stream Details */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Stream Title</Label>
                <Input
                  id="title"
                  placeholder="Enter stream title..."
                  value={streamTitle}
                  onChange={(e) => setStreamTitle(e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label>Category</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                  {categories.map((cat) => (
                    <Button
                      key={cat.id}
                      variant={category === cat.name ? 'default' : 'outline'}
                      className={`justify-start ${
                        category === cat.name
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600'
                          : ''
                      }`}
                      onClick={() => setCategory(cat.name)}
                    >
                      <cat.icon className="w-4 h-4 mr-2" />
                      {cat.name}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={startStream}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-6"
              >
                <Radio className="w-5 h-5 mr-2" />
                Start Live Stream
              </Button>
              <Button variant="outline" onClick={onClose} className="py-6">
                Cancel
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Live Stream Screen
  return (
    <div className="fixed inset-0 bg-black z-50 flex">
      {/* Main Video Area */}
      <div className="flex-1 relative">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Live Indicator */}
        <div className="absolute top-4 left-4 flex items-center gap-3">
          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full"
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="font-semibold">LIVE</span>
          </motion.div>
          <div className="flex items-center gap-2 bg-black/50 backdrop-blur text-white px-4 py-2 rounded-full">
            <Users className="w-4 h-4" />
            <span className="font-semibold">{viewerCount}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-black/50 backdrop-blur text-white px-4 py-2 rounded-full flex items-center gap-2"
          >
            <Heart className="w-4 h-4 text-red-500" />
            <span className="font-semibold">{likes.toLocaleString()}</span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold">{earnings.toLocaleString()} 💎</span>
          </motion.div>
        </div>

        {/* Duration */}
        <div className="absolute bottom-24 left-4 bg-black/50 backdrop-blur text-white px-4 py-2 rounded-full font-mono">
          {formatDuration(duration)}
        </div>

        {/* Controls */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          <Button
            size="icon"
            variant={videoEnabled ? 'default' : 'destructive'}
            onClick={toggleVideo}
            className="w-12 h-12 rounded-full"
          >
            {videoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </Button>
          <Button
            size="icon"
            variant={audioEnabled ? 'default' : 'destructive'}
            onClick={toggleAudio}
            className="w-12 h-12 rounded-full"
          >
            {audioEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="w-12 h-12 rounded-full"
          >
            <Camera className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            variant="destructive"
            onClick={stopStream}
            className="w-12 h-12 rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Chat Sidebar */}
      <div className="w-80 bg-white dark:bg-gray-800 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-lg">Live Chat</h3>
          <p className="text-sm text-gray-500">{viewerCount} viewers</p>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`mb-3 ${msg.type === 'system' ? 'text-center' : ''}`}
              >
                {msg.type === 'system' ? (
                  <p className="text-sm text-gray-500 italic">{msg.message}</p>
                ) : msg.type === 'gift' ? (
                  <div className="bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={msg.userAvatar} />
                        <AvatarFallback>{msg.userName[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm">{msg.userName}</p>
                        <p className="text-sm">{msg.message}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={msg.userAvatar} />
                      <AvatarFallback>{msg.userName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{msg.userName}</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{msg.message}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </ScrollArea>

        {/* Message Input */}
        <form onSubmit={sendMessage} className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Say something..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="icon">
              <MessageCircle className="w-5 h-5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserGoLive;