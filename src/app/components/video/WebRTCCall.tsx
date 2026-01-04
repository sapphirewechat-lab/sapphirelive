import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  Phone,
  Gift,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Button } from '../ui/button';
import { GiftPanel } from '../gifts/GiftPanel';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../../lib/supabase';
import { getWebRTCConfig, getMediaConstraints } from '../../config/webrtc.config';

interface WebRTCCallProps {
  callType: 'outgoing' | 'incoming';
  remoteUserId: string;
  remoteUserName: string;
  remoteUserAvatar?: string;
  onEndCall: () => void;
}

export const WebRTCCall: React.FC<WebRTCCallProps> = ({
  callType,
  remoteUserId,
  remoteUserName,
  remoteUserAvatar,
  onEndCall
}) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [peerConnection, setPeerConnection] = useState<RTCPeerConnection | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isSpeakerEnabled, setIsSpeakerEnabled] = useState(true);
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [callStatus, setCallStatus] = useState<'connecting' | 'ringing' | 'connected' | 'ended'>('connecting');

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const pollingIntervalRef = useRef<number | null>(null);
  const callStartTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    initializeCall();
    
    return () => {
      cleanup();
    };
  }, []);

  useEffect(() => {
    // Update call duration every second
    const interval = setInterval(() => {
      setCallDuration(Math.floor((Date.now() - callStartTimeRef.current) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const initializeCall = async () => {
    try {
      // Get user media
      const stream = await navigator.mediaDevices.getUserMedia(getMediaConstraints());

      setLocalStream(stream);
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      // Create peer connection
      const pc = new RTCPeerConnection(getWebRTCConfig());
      setPeerConnection(pc);

      // Add local stream tracks to peer connection
      stream.getTracks().forEach(track => {
        pc.addTrack(track, stream);
      });

      // Handle remote stream
      pc.ontrack = (event) => {
        setRemoteStream(event.streams[0]);
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
        setCallStatus('connected');
        callStartTimeRef.current = Date.now();
      };

      // Handle ICE candidates
      pc.onicecandidate = (event) => {
        if (event.candidate && sessionId) {
          sendIceCandidate(event.candidate);
        }
      };

      // Handle connection state changes
      pc.onconnectionstatechange = () => {
        console.log('Connection state:', pc.connectionState);
        if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed') {
          handleCallEnd();
        }
      };

      // Initiate or answer call
      if (callType === 'outgoing') {
        await initiateCall(pc);
      } else {
        await answerCall(pc);
      }

      // Start polling for signaling messages
      startSignalingPolling();

    } catch (error) {
      console.error('Error initializing call:', error);
      toast.error('Failed to access camera/microphone');
      onEndCall();
    }
  };

  const initiateCall = async (pc: RTCPeerConnection) => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');

      // Initiate call session
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/signaling/call/initiate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({
            callerId: user.id,
            recipientId: remoteUserId
          })
        }
      );

      const data = await response.json();
      if (data.success) {
        setSessionId(data.sessionId);
        setCallStatus('ringing');

        // Create and send offer
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        await sendOffer(data.sessionId, offer);
      } else {
        throw new Error(data.error || 'Failed to initiate call');
      }
    } catch (error) {
      console.error('Error initiating call:', error);
      toast.error('Failed to initiate call');
      onEndCall();
    }
  };

  const answerCall = async (pc: RTCPeerConnection) => {
    try {
      // In production, this would be triggered by receiving a call request
      // For now, we'll simulate accepting an incoming call
      setCallStatus('ringing');
      
      // Wait for offer from caller (would come from signaling server)
      // Then create answer
      // This is a simplified version - in production, handle via signaling
    } catch (error) {
      console.error('Error answering call:', error);
      toast.error('Failed to answer call');
      onEndCall();
    }
  };

  const sendOffer = async (sessionId: string, offer: RTCSessionDescriptionInit) => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/signaling/offer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({ sessionId, offer })
        }
      );
    } catch (error) {
      console.error('Error sending offer:', error);
    }
  };

  const sendAnswer = async (sessionId: string, answer: RTCSessionDescriptionInit) => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/signaling/answer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({ sessionId, answer })
        }
      );
    } catch (error) {
      console.error('Error sending answer:', error);
    }
  };

  const sendIceCandidate = async (candidate: RTCIceCandidate) => {
    try {
      if (!sessionId) return;
      
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/signaling/ice-candidate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({ sessionId, candidate })
        }
      );
    } catch (error) {
      console.error('Error sending ICE candidate:', error);
    }
  };

  const startSignalingPolling = () => {
    // Poll for signaling messages every 1 second
    pollingIntervalRef.current = window.setInterval(async () => {
      try {
        const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
        const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');
        
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/signaling/messages/${user.id}`,
          {
            headers: {
              'Authorization': `Bearer ${session.access_token || publicAnonKey}`
            }
          }
        );

        const data = await response.json();
        if (data.success && data.messages) {
          for (const message of data.messages) {
            await handleSignalingMessage(message);
          }
        }
      } catch (error) {
        console.error('Error polling signaling messages:', error);
      }
    }, 1000);
  };

  const handleSignalingMessage = async (message: any) => {
    if (!peerConnection) return;

    try {
      switch (message.type) {
        case 'offer':
          await peerConnection.setRemoteDescription(new RTCSessionDescription(message.data.offer));
          const answer = await peerConnection.createAnswer();
          await peerConnection.setLocalDescription(answer);
          if (sessionId) await sendAnswer(sessionId, answer);
          break;

        case 'answer':
          await peerConnection.setRemoteDescription(new RTCSessionDescription(message.data.answer));
          break;

        case 'ice-candidate':
          await peerConnection.addIceCandidate(new RTCIceCandidate(message.data.candidate));
          break;

        case 'call-end':
          handleCallEnd();
          break;
      }
    } catch (error) {
      console.error('Error handling signaling message:', error);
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
    if (remoteVideoRef.current) {
      remoteVideoRef.current.muted = isSpeakerEnabled;
      setIsSpeakerEnabled(!isSpeakerEnabled);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleCallEnd = async () => {
    setCallStatus('ended');
    cleanup();
    onEndCall();
  };

  const cleanup = () => {
    // Stop polling
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
    }

    // Stop local stream
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
    }

    // Close peer connection
    if (peerConnection) {
      peerConnection.close();
    }

    // End session on server
    if (sessionId) {
      endCallSession(sessionId);
    }
  };

  const endCallSession = async (sessionId: string) => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/signaling/call/end`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({ sessionId })
        }
      );
    } catch (error) {
      console.error('Error ending call session:', error);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`${isFullscreen ? 'fixed inset-0 z-50' : 'relative'} bg-black`}>
      {/* Remote Video */}
      <div className="relative w-full h-full">
        {remoteStream ? (
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600">
            {remoteUserAvatar ? (
              <img
                src={remoteUserAvatar}
                alt={remoteUserName}
                className="w-32 h-32 rounded-full mb-6"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center mb-6">
                <span className="text-6xl text-white font-bold">
                  {remoteUserName.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <h3 className="text-2xl font-bold text-white mb-2">{remoteUserName}</h3>
            <p className="text-white/80">
              {callStatus === 'connecting' && 'Connecting...'}
              {callStatus === 'ringing' && 'Ringing...'}
              {callStatus === 'connected' && 'Connected'}
            </p>
          </div>
        )}

        {/* Call Duration */}
        {callStatus === 'connected' && (
          <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full text-white font-semibold">
            {formatDuration(callDuration)}
          </div>
        )}

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="absolute top-4 right-4 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
        >
          {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
        </button>
      </div>

      {/* Local Video (Picture-in-Picture) */}
      <motion.div
        drag
        dragConstraints={{ top: 0, left: 0, right: 300, bottom: 500 }}
        className="absolute top-20 right-4 w-32 h-48 bg-black rounded-2xl overflow-hidden shadow-2xl cursor-move"
      >
        {isVideoEnabled ? (
          <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover transform scale-x-[-1]"
          />
        ) : (
          <div className="w-full h-full bg-gray-800 flex items-center justify-center">
            <VideoOff className="w-8 h-8 text-white/50" />
          </div>
        )}
      </motion.div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
        <div className="flex items-center justify-center gap-4">
          {/* Video Toggle */}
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

          {/* Audio Toggle */}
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

          {/* End Call */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleCallEnd}
            className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow-xl"
          >
            <PhoneOff className="w-7 h-7" />
          </motion.button>

          {/* Speaker Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleSpeaker}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              isSpeakerEnabled
                ? 'bg-white/20 text-white hover:bg-white/30'
                : 'bg-yellow-500 text-white'
            }`}
          >
            {isSpeakerEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
          </motion.button>

          {/* Send Gift */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowGiftPanel(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white flex items-center justify-center shadow-xl"
          >
            <Gift className="w-6 h-6" />
          </motion.button>
        </div>
      </div>

      {/* Gift Panel */}
      {showGiftPanel && (
        <GiftPanel
          recipientId={remoteUserId}
          recipientName={remoteUserName}
          context="call"
          contextId={sessionId || undefined}
          onClose={() => setShowGiftPanel(false)}
        />
      )}
    </div>
  );
};