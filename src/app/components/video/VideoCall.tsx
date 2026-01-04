import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Gift,
  MessageCircle,
  Maximize,
  Minimize,
  Settings,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Button } from '../ui/button';
import { GiftPanel } from '../gifts/GiftPanel';
import { toast } from 'sonner';

interface VideoCallProps {
  recipientId: string;
  recipientName: string;
  recipientAvatar?: string;
  onEndCall: () => void;
}

export const VideoCall: React.FC<VideoCallProps> = ({
  recipientId,
  recipientName,
  recipientAvatar,
  onEndCall
}) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isSpeakerEnabled, setIsSpeakerEnabled] = useState(true);
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [connecting, setConnecting] = useState(true);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    initializeCall();
    return () => {
      cleanup();
    };
  }, []);

  useEffect(() => {
    // Call duration timer
    const interval = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const initializeCall = async () => {
    try {
      // Request access to camera and microphone
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
        audio: true
      });

      setLocalStream(stream);

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      // Simulate connection delay
      setTimeout(() => {
        setConnecting(false);
        toast.success(`Connected with ${recipientName}`);
      }, 2000);

      // In production, this would establish WebRTC connection
      // using signaling server, STUN/TURN servers, etc.
    } catch (error) {
      console.error('Error accessing media devices:', error);
      toast.error('Failed to access camera/microphone');
      setConnecting(false);
    }
  };

  const cleanup = () => {
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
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

  const toggleSpeaker = () => {
    setIsSpeakerEnabled(!isSpeakerEnabled);
    // In production, this would control audio output
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleEndCall = () => {
    cleanup();
    toast.info(`Call ended • Duration: ${formatDuration(callDuration)}`);
    onEndCall();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Video Container */}
      <div className="flex-1 relative">
        {/* Remote Video (Full Screen) */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-purple-900">
          {connecting ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-20 h-20 border-4 border-white border-t-transparent rounded-full mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold text-white mb-2">Connecting...</h3>
                <p className="text-white/80">Calling {recipientName}</p>
              </div>
            </div>
          ) : (
            <>
              {/* Placeholder for remote video */}
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
              
              {/* Fallback: Show avatar if no video */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white text-5xl font-bold mb-4 mx-auto">
                    {recipientAvatar ? (
                      <img src={recipientAvatar} alt={recipientName} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      recipientName.charAt(0).toUpperCase()
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{recipientName}</h3>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Local Video (Picture-in-Picture) */}
        <motion.div
          drag
          dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
          className="absolute top-4 right-4 w-48 h-36 rounded-2xl overflow-hidden shadow-2xl cursor-move"
        >
          <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover transform scale-x-[-1]"
          />
          {!isVideoEnabled && (
            <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
              <VideoOff className="w-12 h-12 text-white" />
            </div>
          )}
        </motion.div>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/60 to-transparent p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <span className="text-white font-semibold">{formatDuration(callDuration)}</span>
              </div>
              <div className="text-white/80">|</div>
              <div className="text-white font-medium">Video Call</div>
            </div>

            <Button
              onClick={toggleFullscreen}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Gift Panel Overlay */}
        <AnimatePresence>
          {showGiftPanel && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute right-0 top-0 bottom-20 w-96 p-4"
            >
              <GiftPanel
                recipientId={recipientId}
                recipientName={recipientName}
                context="call"
                onGiftSent={() => {
                  // Optional: Show animation
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Control Bar */}
      <div className="bg-gradient-to-t from-black/80 to-transparent p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-4">
          {/* Video Toggle */}
          <Button
            onClick={toggleVideo}
            variant={isVideoEnabled ? 'default' : 'destructive'}
            size="lg"
            className="w-16 h-16 rounded-full"
          >
            {isVideoEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </Button>

          {/* Audio Toggle */}
          <Button
            onClick={toggleAudio}
            variant={isAudioEnabled ? 'default' : 'destructive'}
            size="lg"
            className="w-16 h-16 rounded-full"
          >
            {isAudioEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </Button>

          {/* Speaker Toggle */}
          <Button
            onClick={toggleSpeaker}
            variant={isSpeakerEnabled ? 'default' : 'destructive'}
            size="lg"
            className="w-16 h-16 rounded-full"
          >
            {isSpeakerEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
          </Button>

          {/* End Call */}
          <Button
            onClick={handleEndCall}
            variant="destructive"
            size="lg"
            className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-700"
          >
            <PhoneOff className="w-8 h-8" />
          </Button>

          {/* Gift Button */}
          <Button
            onClick={() => setShowGiftPanel(!showGiftPanel)}
            variant={showGiftPanel ? 'secondary' : 'default'}
            size="lg"
            className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <Gift className="w-6 h-6" />
          </Button>

          {/* Chat Button */}
          <Button
            onClick={() => setShowChat(!showChat)}
            variant={showChat ? 'secondary' : 'default'}
            size="lg"
            className="w-16 h-16 rounded-full"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        </div>

        {/* Quick Info */}
        <div className="text-center mt-4 text-white/60 text-sm">
          💎 Video calls cost 1 Sapphire per minute • Send gifts to show appreciation
        </div>
      </div>
    </div>
  );
};
