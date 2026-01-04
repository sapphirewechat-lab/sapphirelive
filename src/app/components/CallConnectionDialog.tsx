import { motion, AnimatePresence } from 'motion/react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { 
  Phone, 
  PhoneOff, 
  Video, 
  VideoOff, 
  MessageCircle, 
  Clock,
  PhoneMissed,
  UserX
} from 'lucide-react';
import { useState, useEffect } from 'react';

export type CallStatus = 'calling' | 'incoming' | 'busy' | 'missed' | 'rejected' | 'connected' | 'ended' | null;
export type CallType = 'video' | 'audio';

interface CallConnectionDialogProps {
  status: CallStatus;
  callType: CallType;
  caller?: {
    id: string;
    name: string;
    avatar?: string;
  };
  recipient?: {
    id: string;
    name: string;
    avatar?: string;
  };
  onAccept?: () => void;
  onReject?: () => void;
  onCancel?: () => void;
  onMessage?: () => void;
  onCallback?: () => void;
  isInfluencer?: boolean; // true if current user is influencer receiving call
}

export function CallConnectionDialog({
  status,
  callType,
  caller,
  recipient,
  onAccept,
  onReject,
  onCancel,
  onMessage,
  onCallback,
  isInfluencer = false
}: CallConnectionDialogProps) {
  const [ringCount, setRingCount] = useState(0);

  // Simulate ringing animation
  useEffect(() => {
    if (status === 'calling' || status === 'incoming') {
      const interval = setInterval(() => {
        setRingCount(prev => (prev + 1) % 3);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [status]);

  if (!status) return null;

  const renderCallingDialog = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <Card className="w-full max-w-sm mx-4 bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 border-purple-500/50 text-white">
        <CardContent className="p-8 text-center space-y-6">
          {/* Recipient Avatar */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="flex justify-center"
          >
            <div className="relative">
              <Avatar className="w-32 h-32 border-4 border-white shadow-2xl">
                <AvatarImage src={recipient?.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-4xl">
                  {recipient?.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {/* Pulse rings */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border-2 border-white"
                  initial={{ opacity: 0.8, scale: 1 }}
                  animate={{ 
                    opacity: 0, 
                    scale: 1.5,
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.5
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Status Text */}
          <div>
            <h3 className="text-2xl font-bold mb-2">{recipient?.name}</h3>
            <div className="flex items-center justify-center gap-2 text-purple-200">
              {callType === 'video' ? (
                <Video className="w-5 h-5" />
              ) : (
                <Phone className="w-5 h-5" />
              )}
              <span className="text-lg">
                Calling{'.'.repeat(ringCount + 1)}
              </span>
            </div>
          </div>

          {/* Cancel Button */}
          <Button
            onClick={onCancel}
            variant="destructive"
            className="w-full bg-red-600 hover:bg-red-700 text-white"
          >
            <PhoneOff className="w-5 h-5 mr-2" />
            Cancel Call
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderIncomingDialog = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <Card className="w-full max-w-sm mx-4 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 border-green-500/50 text-white">
        <CardContent className="p-8 text-center space-y-6">
          {/* Caller Avatar */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="flex justify-center"
          >
            <div className="relative">
              <Avatar className="w-32 h-32 border-4 border-white shadow-2xl">
                <AvatarImage src={caller?.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-green-600 to-teal-600 text-4xl">
                  {caller?.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {/* Animated rings */}
              {[0, 1].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border-4 border-green-400"
                  initial={{ opacity: 1, scale: 1 }}
                  animate={{ 
                    opacity: 0, 
                    scale: 1.8,
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.6
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Status Text */}
          <div>
            <h3 className="text-2xl font-bold mb-2">{caller?.name}</h3>
            <div className="flex items-center justify-center gap-2 text-green-200">
              {callType === 'video' ? (
                <Video className="w-5 h-5" />
              ) : (
                <Phone className="w-5 h-5" />
              )}
              <span className="text-lg">
                Incoming {callType} call{'.'.repeat(ringCount + 1)}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={onReject}
              variant="destructive"
              className="flex-1 bg-red-600 hover:bg-red-700 text-white h-14"
            >
              <PhoneOff className="w-5 h-5 mr-2" />
              Reject
            </Button>
            <Button
              onClick={onAccept}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white h-14"
            >
              <Phone className="w-5 h-5 mr-2" />
              Accept
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderBusyDialog = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <Card className="w-full max-w-sm mx-4 bg-gradient-to-br from-orange-900 via-red-900 to-pink-900 border-orange-500/50 text-white">
        <CardContent className="p-8 text-center space-y-6">
          {/* Busy Icon */}
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.5, repeat: 3 }}
            className="flex justify-center"
          >
            <div className="w-24 h-24 rounded-full bg-red-600/30 flex items-center justify-center">
              <UserX className="w-12 h-12 text-red-400" />
            </div>
          </motion.div>

          {/* Status Text */}
          <div>
            <h3 className="text-2xl font-bold mb-2">{recipient?.name}</h3>
            <p className="text-orange-200 text-lg">is currently busy</p>
            <p className="text-sm text-orange-300 mt-2">
              They're on another call right now
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={onMessage}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Send Message
            </Button>
            <Button
              onClick={onCallback}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Clock className="w-5 h-5 mr-2" />
              Request Callback
            </Button>
            <Button
              onClick={onCancel}
              variant="outline"
              className="w-full bg-white/10 hover:bg-white/20 text-white border-white/30"
            >
              Close
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderMissedDialog = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <Card className="w-full max-w-sm mx-4 bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 border-gray-500/50 text-white">
        <CardContent className="p-8 text-center space-y-6">
          {/* Missed Icon */}
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-gray-600/30 flex items-center justify-center">
              <PhoneMissed className="w-12 h-12 text-gray-400" />
            </div>
          </div>

          {/* Status Text */}
          <div>
            <h3 className="text-2xl font-bold mb-2">Missed Call</h3>
            <p className="text-gray-300 text-lg">{recipient?.name}</p>
            <p className="text-sm text-gray-400 mt-2">
              The call was not answered
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={onCallback}
              className="w-full bg-green-600 hover:bg-green-700 text-white"
            >
              <Phone className="w-5 h-5 mr-2" />
              Try Again
            </Button>
            <Button
              onClick={onMessage}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Send Message
            </Button>
            <Button
              onClick={onCancel}
              variant="outline"
              className="w-full bg-white/10 hover:bg-white/20 text-white border-white/30"
            >
              Close
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderRejectedDialog = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <Card className="w-full max-w-sm mx-4 bg-gradient-to-br from-red-900 via-pink-900 to-purple-900 border-red-500/50 text-white">
        <CardContent className="p-8 text-center space-y-6">
          {/* Rejected Icon */}
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-red-600/30 flex items-center justify-center">
              <PhoneOff className="w-12 h-12 text-red-400" />
            </div>
          </div>

          {/* Status Text */}
          <div>
            <h3 className="text-2xl font-bold mb-2">Call Declined</h3>
            <p className="text-red-200 text-lg">{recipient?.name}</p>
            <p className="text-sm text-red-300 mt-2">
              declined your call
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={onMessage}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Send Message
            </Button>
            <Button
              onClick={onCancel}
              variant="outline"
              className="w-full bg-white/10 hover:bg-white/20 text-white border-white/30"
            >
              Close
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <AnimatePresence>
      {status === 'calling' && renderCallingDialog()}
      {status === 'incoming' && renderIncomingDialog()}
      {status === 'busy' && renderBusyDialog()}
      {status === 'missed' && renderMissedDialog()}
      {status === 'rejected' && renderRejectedDialog()}
    </AnimatePresence>
  );
}
