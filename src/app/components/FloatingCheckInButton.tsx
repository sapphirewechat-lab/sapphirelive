import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Gift, Sparkles, X } from 'lucide-react';
import { DailyCheckIn } from './DailyCheckIn';

interface FloatingCheckInButtonProps {
  userId: string;
}

export function FloatingCheckInButton({ userId }: FloatingCheckInButtonProps) {
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  // Check if user has checked in today
  useEffect(() => {
    const checkInStatus = localStorage.getItem(`checkIn_${userId}_${new Date().toDateString()}`);
    setIsCheckedIn(checkInStatus === 'true');
  }, [userId]);

  // Hide button if already checked in
  if (isCheckedIn) return null;

  return (
    <>
      {/* Floating Check-In Button - Positioned below Sapphires Balance */}
      <AnimatePresence>
        <motion.div
          className="fixed right-4 top-20 z-30"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          <motion.button
            onClick={() => setShowCheckIn(true)}
            className="relative group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Pulsing Background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full blur-xl opacity-60"
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.6, 0.8, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            
            {/* Main Button */}
            <div className="relative bg-gradient-to-br from-orange-500 via-yellow-500 to-orange-600 rounded-full shadow-2xl shadow-orange-500/50 p-3 flex items-center justify-center overflow-hidden border-4 border-white/20">
              {/* Shine Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
              />
              
              {/* Icon */}
              <motion.div
                className="relative"
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                }}
              >
                <Calendar className="w-5 h-5 text-white" />
              </motion.div>

              {/* Sparkle */}
              <motion.div
                className="absolute -top-1 -right-1"
                animate={{
                  scale: [0, 1, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                }}
              >
                <Sparkles className="w-4 h-4 text-yellow-200" />
              </motion.div>
            </div>

            {/* FREE Badge */}
            <motion.div
              className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full shadow-lg"
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
              }}
            >
              FREE
            </motion.div>
          </motion.button>
        </motion.div>
      </AnimatePresence>

      {/* Daily Check-In Modal */}
      {showCheckIn && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <button
              onClick={() => {
                setShowCheckIn(false);
                // Refresh check-in status
                const checkInStatus = localStorage.getItem(`checkIn_${userId}_${new Date().toDateString()}`);
                setIsCheckedIn(checkInStatus === 'true');
              }}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <DailyCheckIn 
              userId={userId} 
              onSapphiresEarned={(sapphires) => {
                console.log('Earned sapphires:', sapphires);
                // Mark as checked in
                localStorage.setItem(`checkIn_${userId}_${new Date().toDateString()}`, 'true');
                setIsCheckedIn(true);
              }}
            />
          </motion.div>
        </div>
      )}
    </>
  );
}