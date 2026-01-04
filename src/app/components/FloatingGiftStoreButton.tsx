import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Sparkles } from 'lucide-react';
import { ChametGiftStore } from './ChametGiftStore';

interface FloatingGiftStoreButtonProps {
  recipientName?: string;
  onSendGift?: (gift: any, quantity: number) => void;
  isInCall?: boolean;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

export function FloatingGiftStoreButton({ 
  recipientName = 'User',
  onSendGift,
  isInCall = false,
  position = 'bottom-right'
}: FloatingGiftStoreButtonProps) {
  const [showGiftStore, setShowGiftStore] = useState(false);

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom-right':
        return 'bottom-6 right-6';
      case 'bottom-left':
        return 'bottom-6 left-6';
      case 'top-right':
        return 'top-6 right-6';
      case 'top-left':
        return 'top-6 left-6';
      default:
        return 'bottom-6 right-6';
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.div
        className={`fixed ${getPositionClasses()} z-40`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <motion.button
          onClick={() => setShowGiftStore(true)}
          className="relative group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Pulsing Background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-xl opacity-60"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.6, 0.8, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          
          {/* Main Button */}
          <div className="relative w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full shadow-2xl shadow-pink-500/50 flex items-center justify-center overflow-hidden border-4 border-white/20">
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
            <div className="relative">
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                <Gift className="w-8 h-8 text-white" />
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
                  repeatDelay: 1,
                }}
              >
                <Sparkles className="w-4 h-4 text-yellow-300" />
              </motion.div>
            </div>
          </div>

          {/* Tooltip */}
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg whitespace-nowrap text-sm font-medium shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <span className="flex items-center gap-2">
                <Gift className="w-4 h-4" />
                Send a Gift
              </span>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-2 h-2 bg-gray-900 rotate-45" />
            </motion.div>
          </AnimatePresence>

          {/* Badge - New/Hot */}
          <motion.div
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-lg"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          >
            HOT
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Gift Store Modal */}
      {showGiftStore && (
        <ChametGiftStore
          recipientName={recipientName}
          onClose={() => setShowGiftStore(false)}
          onSendGift={onSendGift}
          isInCall={isInCall}
        />
      )}
    </>
  );
}
