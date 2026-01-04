import { useState } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, MessageSquare, Sparkles } from 'lucide-react';
import { SupportChat } from './SupportChat';

export function FloatingHelpButton() {
  const [showSupport, setShowSupport] = useState(false);

  return (
    <>
      {/* Floating Help Button */}
      <motion.div
        className="fixed bottom-6 right-24 z-40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <motion.button
          onClick={() => setShowSupport(true)}
          className="relative group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Pulsing Background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-xl opacity-60"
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
          <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full shadow-2xl shadow-blue-500/50 flex items-center justify-center overflow-hidden border-4 border-white/20">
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
                <HelpCircle className="w-8 h-8 text-white" />
              </motion.div>
              
              {/* AI Badge */}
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
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileHover={{ opacity: 1, x: 0 }}
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg whitespace-nowrap text-sm font-medium shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <span className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              AI Support
            </span>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-2 h-2 bg-gray-900 rotate-45" />
          </motion.div>

          {/* AI Badge */}
          <motion.div
            className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-400 to-cyan-400 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-lg"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          >
            AI
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Support Chat Modal */}
      {showSupport && (
        <SupportChat onClose={() => setShowSupport(false)} />
      )}
    </>
  );
}
