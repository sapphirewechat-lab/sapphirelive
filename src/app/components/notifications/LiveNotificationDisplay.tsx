import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Trophy, Sparkles, Flame } from 'lucide-react';
import { liveNotificationService, LiveNotification, GiftNotification, WinNotification } from '../../services/liveNotificationService';

interface LiveNotificationDisplayProps {
  contextId?: string;  // Stream ID or Game ID
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center';
  maxDisplay?: number; // Maximum notifications to display at once
}

export function LiveNotificationDisplay({ 
  contextId, 
  position = 'top-right',
  maxDisplay = 3 
}: LiveNotificationDisplayProps) {
  const [notifications, setNotifications] = useState<LiveNotification[]>([]);

  useEffect(() => {
    const unsubscribe = contextId
      ? liveNotificationService.subscribe(contextId, handleNotification)
      : liveNotificationService.subscribeGlobal(handleNotification);

    return unsubscribe;
  }, [contextId]);

  const handleNotification = (notification: LiveNotification) => {
    setNotifications(prev => {
      const updated = [notification, ...prev].slice(0, maxDisplay);
      return updated;
    });

    // Auto-remove after duration
    const duration = notification.type === 'win' && (notification as WinNotification).isBigWin 
      ? 10000 
      : 5000;

    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, duration);
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'top-right':
        return 'top-4 right-4';
      case 'top-left':
        return 'top-4 left-4';
      case 'bottom-right':
        return 'bottom-4 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'top-center':
        return 'top-4 left-1/2 transform -translate-x-1/2';
      default:
        return 'top-4 right-4';
    }
  };

  return (
    <div className={`fixed ${getPositionClasses()} z-50 space-y-3 max-w-md`}>
      <AnimatePresence>
        {notifications.map((notification) => (
          <NotificationCard key={notification.id} notification={notification} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function NotificationCard({ notification }: { notification: LiveNotification }) {
  if (notification.type === 'gift') {
    return <GiftNotificationCard notification={notification as GiftNotification} />;
  } else {
    return <WinNotificationCard notification={notification as WinNotification} />;
  }
}

function GiftNotificationCard({ notification }: { notification: GiftNotification }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.8 }}
      className="relative overflow-hidden rounded-2xl border-2 border-pink-500/50 bg-gradient-to-br from-pink-900/90 to-purple-900/90 backdrop-blur-xl shadow-2xl shadow-pink-500/30"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            'linear-gradient(45deg, rgba(236, 72, 153, 0.3) 0%, rgba(139, 92, 246, 0.3) 100%)',
            'linear-gradient(225deg, rgba(236, 72, 153, 0.3) 0%, rgba(139, 92, 246, 0.3) 100%)',
            'linear-gradient(45deg, rgba(236, 72, 153, 0.3) 0%, rgba(139, 92, 246, 0.3) 100%)',
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Particles Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-pink-400 rounded-full"
            initial={{ 
              x: Math.random() * 100 + '%', 
              y: '100%',
              opacity: 0.8,
            }}
            animate={{
              y: '-20%',
              opacity: 0,
            }}
            transition={{
              duration: Math.random() * 2 + 1,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 p-4">
        <div className="flex items-center gap-3">
          {/* Animated Gift Icon */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-3xl shadow-lg"
          >
            {notification.giftIcon}
          </motion.div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Gift className="w-4 h-4 text-pink-400" />
              <p className="text-pink-300 text-sm font-semibold">Gift Received!</p>
            </div>
            <p className="text-white font-bold truncate">
              <span className="text-pink-300">{notification.senderName}</span>
              {' sent '}
              <span className="text-yellow-300">{notification.giftName}</span>
            </p>
            <div className="flex items-center gap-1 mt-1">
              <Sparkles className="w-3 h-3 text-yellow-400" />
              <p className="text-yellow-300 text-sm font-bold">
                {notification.giftValue} {notification.currency}
              </p>
            </div>
          </div>

          {/* Sender Avatar */}
          <div className="text-3xl">{notification.senderAvatar}</div>
        </div>
      </div>
    </motion.div>
  );
}

function WinNotificationCard({ notification }: { notification: WinNotification }) {
  const isBigWin = notification.isBigWin;
  const isJackpot = notification.isJackpot;

  return (
    <motion.div
      initial={{ opacity: 0, y: -100, scale: 0.5 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -100, scale: 0.5 }}
      className={`relative overflow-hidden rounded-2xl border-2 shadow-2xl ${
        isJackpot
          ? 'border-yellow-500 bg-gradient-to-br from-yellow-900/95 to-orange-900/95 shadow-yellow-500/50'
          : isBigWin
          ? 'border-green-500 bg-gradient-to-br from-green-900/90 to-emerald-900/90 shadow-green-500/40'
          : 'border-blue-500/50 bg-gradient-to-br from-blue-900/80 to-purple-900/80 shadow-blue-500/30'
      } backdrop-blur-xl`}
    >
      {/* Jackpot Rays Animation */}
      {isJackpot && (
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0"
              style={{
                background: `conic-gradient(from ${i * 45}deg at 50% 50%, transparent 0deg, rgba(255, 215, 0, 0.3) 10deg, transparent 20deg)`,
              }}
              animate={{ rotate: 360 }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}

      {/* Confetti Animation for Big Wins */}
      {isBigWin && (
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'][i % 5],
                left: `${Math.random() * 100}%`,
              }}
              initial={{ y: '-10%', opacity: 1 }}
              animate={{
                y: '110%',
                opacity: 0,
                rotate: Math.random() * 720,
              }}
              transition={{
                duration: Math.random() * 2 + 1,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 p-4">
        <div className="flex items-center gap-3">
          {/* Animated Trophy/Flame Icon */}
          <motion.div
            animate={{
              scale: isJackpot ? [1, 1.3, 1] : isBigWin ? [1, 1.2, 1] : [1, 1.1, 1],
              rotate: isJackpot ? [0, 5, -5, 0] : [0],
            }}
            transition={{
              duration: isJackpot ? 0.5 : 1,
              repeat: Infinity,
            }}
            className={`flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-lg ${
              isJackpot
                ? 'bg-gradient-to-br from-yellow-500 to-orange-500'
                : isBigWin
                ? 'bg-gradient-to-br from-green-500 to-emerald-500'
                : 'bg-gradient-to-br from-blue-500 to-purple-500'
            }`}
          >
            {isJackpot ? '🎰' : isBigWin ? '🔥' : notification.gameIcon}
          </motion.div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Trophy className={`w-4 h-4 ${isJackpot ? 'text-yellow-300' : isBigWin ? 'text-green-300' : 'text-blue-300'}`} />
              <p className={`text-sm font-bold ${isJackpot ? 'text-yellow-200' : isBigWin ? 'text-green-200' : 'text-blue-200'}`}>
                {isJackpot ? '🎊 JACKPOT WIN! 🎊' : isBigWin ? '🔥 BIG WIN! 🔥' : 'Winner!'}
              </p>
            </div>
            <p className="text-white font-bold truncate">
              <span className={isJackpot ? 'text-yellow-300' : isBigWin ? 'text-green-300' : 'text-blue-300'}>
                {notification.winnerName}
              </span>
              {' won in '}
              <span className="text-purple-300">{notification.gameType}</span>
            </p>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <motion.p
                  animate={{ scale: isJackpot ? [1, 1.1, 1] : [1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className={`font-black text-lg ${
                    isJackpot ? 'text-yellow-300' : isBigWin ? 'text-green-300' : 'text-white'
                  }`}
                >
                  {notification.amount.toLocaleString()} {notification.currency}
                </motion.p>
              </div>
              {notification.multiplier && (
                <div className="flex items-center gap-1 bg-white/20 rounded-full px-2 py-0.5">
                  <Flame className="w-3 h-3 text-orange-400" />
                  <p className="text-xs font-bold text-white">{notification.multiplier}x</p>
                </div>
              )}
            </div>
          </div>

          {/* Winner Avatar */}
          <div className="text-3xl">{notification.winnerAvatar}</div>
        </div>
      </div>

      {/* Pulsing Border for Jackpot */}
      {isJackpot && (
        <motion.div
          className="absolute inset-0 rounded-2xl border-4 border-yellow-400"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}
