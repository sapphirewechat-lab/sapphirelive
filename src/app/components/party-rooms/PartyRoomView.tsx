import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  Gift,
  Users,
  Crown,
  MessageCircle,
  X,
  Lock
} from 'lucide-react';
import { Button } from '../ui/button';
import { GiftPanel } from '../gifts/GiftPanel';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../../lib/supabase';
import { useSapphires } from '../../contexts/SapphiresContext';

interface PartyRoomViewProps {
  roomId: string;
  onLeave: () => void;
}

export const PartyRoomView: React.FC<PartyRoomViewProps> = ({ roomId, onLeave }) => {
  const [room, setRoom] = useState<any>(null);
  const [participants, setParticipants] = useState<any[]>([]);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [joined, setJoined] = useState(false);
  const [password, setPassword] = useState('');
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const { balance, refreshBalance } = useSapphires();

  useEffect(() => {
    fetchRoom();
    const interval = setInterval(fetchRoom, 3000); // Refresh every 3 seconds
    return () => clearInterval(interval);
  }, [roomId]);

  useEffect(() => {
    if (joined) {
      initializeMedia();
    }
    return () => {
      cleanup();
    };
  }, [joined]);

  const fetchRoom = async () => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/party-rooms/${roomId}`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        setRoom(data.room);
        
        // Fetch participants
        const participantsResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/party-rooms/${roomId}/participants`,
          {
            headers: {
              'Authorization': `Bearer ${session.access_token || publicAnonKey}`
            }
          }
        );
        
        const participantsData = await participantsResponse.json();
        if (participantsData.success) {
          setParticipants(participantsData.participants);
        }
      }
    } catch (error) {
      console.error('Error fetching room:', error);
    }
  };

  const initializeMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });

      setLocalStream(stream);
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing media:', error);
      toast.error('Failed to access camera/microphone');
    }
  };

  const cleanup = () => {
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
    }
  };

  const handleJoin = async () => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');

      // Check entry cost
      if (room.settings.entryCost > 0) {
        if (balance < room.settings.entryCost) {
          toast.error('Insufficient Sapphires for entry');
          return;
        }

        const confirmJoin = window.confirm(
          `This room requires ${room.settings.entryCost} 💎 to join. Continue?`
        );
        
        if (!confirmJoin) return;
      }

      // Check if private
      if (room.isPrivate && !password) {
        setShowPasswordPrompt(true);
        return;
      }

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/party-rooms/${roomId}/join`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({
            userId: user.id,
            password: room.isPrivate ? password : undefined
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success('Joined party room!');
        setJoined(true);
        setShowPasswordPrompt(false);
        await refreshBalance();
        await fetchRoom();
      } else {
        toast.error(data.error || 'Failed to join room');
      }
    } catch (error) {
      console.error('Error joining room:', error);
      toast.error('Failed to join room');
    }
  };

  const handleLeave = async () => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');

      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/party-rooms/${roomId}/leave`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({ userId: user.id })
        }
      );

      cleanup();
      onLeave();
    } catch (error) {
      console.error('Error leaving room:', error);
      onLeave();
    }
  };

  const toggleVideo = () => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoEnabled(videoTrack.enabled);
      }
    }
  };

  const toggleAudio = () => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioEnabled(audioTrack.enabled);
      }
    }
  };

  const sendChatMessage = () => {
    if (!chatMessage.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      userId: 'current_user',
      userName: 'You',
      message: chatMessage,
      timestamp: new Date().toISOString()
    };

    setMessages([...messages, newMessage]);
    setChatMessage('');
  };

  if (!room) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!joined) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-8"
        >
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-2">{room.name}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {room.description || 'Join the party!'}
            </p>

            <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-6">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{room.participants.length}/{room.maxParticipants}</span>
              </div>
              {room.isPrivate && (
                <div className="flex items-center gap-1 text-red-500">
                  <Lock className="w-4 h-4" />
                  <span>Private</span>
                </div>
              )}
            </div>
          </div>

          {room.settings.entryCost > 0 && (
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-600 dark:text-gray-400">
                  Entry Cost
                </span>
                <span className="text-2xl font-bold text-purple-600">
                  {room.settings.entryCost} 💎
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Your balance: {balance.toLocaleString()} 💎
              </p>
            </div>
          )}

          {showPasswordPrompt && (
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Room Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:border-purple-600 outline-none"
                onKeyPress={(e) => e.key === 'Enter' && handleJoin()}
              />
            </div>
          )}

          <div className="flex gap-4">
            <Button
              onClick={onLeave}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleJoin}
              disabled={balance < room.settings.entryCost || room.participants.length >= room.maxParticipants}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Join Room
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative">
      {/* Main Video Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 h-screen">
        {/* Local Video */}
        <div className="relative bg-gray-900 rounded-xl overflow-hidden">
          {isVideoEnabled ? (
            <video
              ref={localVideoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover transform scale-x-[-1]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-800">
              <VideoOff className="w-16 h-16 text-white/50" />
            </div>
          )}
          <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-white font-semibold text-sm">You</span>
              <Crown className="w-4 h-4 text-yellow-400" />
            </div>
          </div>
        </div>

        {/* Other Participants (Mock for now) */}
        {participants.slice(0, 11).map((participant, index) => (
          <div key={participant.userId} className="relative bg-gray-900 rounded-xl overflow-hidden">
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600">
              <div className="text-white text-4xl font-bold">
                {participant.userName?.charAt(0) || 'P'}
              </div>
            </div>
            <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold text-sm truncate">
                  {participant.userName || `Participant ${index + 1}`}
                </span>
                {participant.role === 'host' && <Crown className="w-4 h-4 text-yellow-400" />}
              </div>
            </div>
            {participant.isMuted && (
              <div className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <MicOff className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-4 px-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleVideo}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
            isVideoEnabled
              ? 'bg-white/20 text-white hover:bg-white/30'
              : 'bg-red-500 text-white'
          }`}
        >
          {isVideoEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleAudio}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
            isAudioEnabled
              ? 'bg-white/20 text-white hover:bg-white/30'
              : 'bg-red-500 text-white'
          }`}
        >
          {isAudioEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleLeave}
          className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow-xl"
        >
          <PhoneOff className="w-7 h-7" />
        </motion.button>

        {room.settings.allowGifts && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowGiftPanel(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white flex items-center justify-center shadow-xl"
          >
            <Gift className="w-6 h-6" />
          </motion.button>
        )}

        {room.settings.allowChat && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowChat(!showChat)}
            className="w-14 h-14 rounded-full bg-white/20 text-white hover:bg-white/30 flex items-center justify-center"
          >
            <MessageCircle className="w-6 h-6" />
          </motion.button>
        )}
      </div>

      {/* Room Info */}
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full text-white">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5" />
          <span className="font-semibold">{room.name}</span>
          <span className="text-white/60">•</span>
          <span className="text-white/80">{participants.length} participants</span>
        </div>
      </div>

      {/* Chat Panel */}
      {showChat && (
        <motion.div
          initial={{ x: 300 }}
          animate={{ x: 0 }}
          exit={{ x: 300 }}
          className="absolute top-0 right-0 bottom-0 w-96 bg-white dark:bg-gray-800 shadow-2xl flex flex-col"
        >
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h3 className="font-bold text-lg">Chat</h3>
            <button
              onClick={() => setShowChat(false)}
              className="w-8 h-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                <div className="font-semibold text-sm mb-1">{msg.userName}</div>
                <div className="text-sm">{msg.message}</div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:border-purple-600 outline-none"
              />
              <Button onClick={sendChatMessage} className="bg-purple-600 hover:bg-purple-700">
                Send
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Gift Panel */}
      {showGiftPanel && (
        <GiftPanel
          recipientId={room.hostId}
          recipientName={room.host?.name || 'Host'}
          context="party_room"
          contextId={roomId}
          onClose={() => setShowGiftPanel(false)}
        />
      )}
    </div>
  );
};
