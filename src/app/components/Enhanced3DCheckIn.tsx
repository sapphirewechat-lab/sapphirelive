import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Calendar, 
  Gift, 
  TrendingUp, 
  CheckCircle, 
  Flame,
  Award,
  Sparkles,
  Crown,
  Star,
  Zap,
  Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  dailyCheckInService, 
  CheckInStreak,
  CHECK_IN_REWARDS,
  CheckInRecord 
} from '../services/dailyCheckIn';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

interface Enhanced3DCheckInProps {
  userId: string;
  onSapphiresEarned?: (sapphires: number) => void;
}

export function Enhanced3DCheckIn({ userId, onSapphiresEarned }: Enhanced3DCheckInProps) {
  const [streak, setStreak] = useState<CheckInStreak | null>(null);
  const [canCheckIn, setCanCheckIn] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [showReward, setShowReward] = useState(false);
  const [lastReward, setLastReward] = useState<CheckInRecord | null>(null);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadCheckInData();
  }, [userId]);

  const loadCheckInData = async () => {
    const streakData = await dailyCheckInService.getStreak(userId);
    setStreak(streakData);

    const canCheck = await dailyCheckInService.canCheckInToday(userId);
    setCanCheckIn(canCheck);
  };

  const handleCheckIn = async () => {
    setIsChecking(true);
    
    try {
      const record = await dailyCheckInService.checkIn(userId);
      setLastReward(record);
      setShowReward(true);
      
      // Epic confetti celebration
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min;
      }

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        });
      }, 250);

      await loadCheckInData();
      onSapphiresEarned?.(record.coinsEarned);

      const reward = CHECK_IN_REWARDS.find(r => r.day === record.day);
      toast.success(reward?.title || 'Check-In Successful!', {
        description: `You earned ${record.coinsEarned} Sapphires! ${reward?.icon}`,
      });

      setTimeout(() => setShowReward(false), 4000);
    } catch (error: any) {
      toast.error('Check-In Failed', {
        description: error.message,
      });
    } finally {
      setIsChecking(false);
    }
  };

  if (!streak) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400">Loading your rewards...</p>
        </div>
      </div>
    );
  }

  const currentDay = (streak.currentStreak % 30) || 1;
  const nextDay = currentDay < 30 ? currentDay + 1 : 1;
  const todayReward = CHECK_IN_REWARDS.find(r => r.day === nextDay);
  const nextMilestone = dailyCheckInService.getNextMilestone(currentDay);

  return (
    <div className="space-y-6">
      {/* Hero Header with 3D Effect */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 opacity-90">
          <div className="absolute inset-0">
            <motion.div
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="w-full h-full"
              style={{
                backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                backgroundSize: '200% 200%',
              }}
            />
          </div>
        </div>

        <div className="relative z-10 p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left Side - Title & Stats */}
            <div className="text-white space-y-4 flex-1">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-3"
              >
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border-2 border-white/30 shadow-2xl">
                  <Gift className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold">Daily Rewards</h2>
                  <p className="text-white/80">Your streak is on fire! 🔥</p>
                </div>
              </motion.div>

              <div className="grid grid-cols-3 gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center"
                >
                  <div className="flex items-center justify-center gap-2 text-3xl font-bold mb-1">
                    <Flame className="w-6 h-6 text-orange-300" />
                    {streak.currentStreak}
                  </div>
                  <p className="text-sm text-white/70">Day Streak</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center"
                >
                  <div className="text-3xl font-bold mb-1">{streak.totalCheckIns}</div>
                  <p className="text-sm text-white/70">Total Check-Ins</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center"
                >
                  <div className="flex items-center justify-center gap-2 text-3xl font-bold mb-1">
                    <Trophy className="w-6 h-6 text-yellow-300" />
                    {streak.longestStreak}
                  </div>
                  <p className="text-sm text-white/70">Best Streak</p>
                </motion.div>
              </div>
            </div>

            {/* Right Side - Check-In Button */}
            <div className="flex-shrink-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={handleCheckIn}
                  disabled={!canCheckIn || isChecking}
                  size="lg"
                  className="h-32 w-48 text-xl font-bold bg-white text-purple-600 hover:bg-gray-100 disabled:opacity-50 shadow-2xl relative overflow-hidden group"
                >
                  {isChecking ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
                      <span className="text-sm">Checking In...</span>
                    </div>
                  ) : !canCheckIn ? (
                    <div className="flex flex-col items-center gap-2">
                      <CheckCircle className="w-12 h-12" />
                      <span className="text-sm">Done for Today!</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                      >
                        <Gift className="w-12 h-12" />
                      </motion.div>
                      <span>Claim Day {nextDay}</span>
                      <Badge className="bg-purple-600 text-white">
                        +{todayReward?.coins} 💎
                      </Badge>
                    </div>
                  )}
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3D Reward Calendar */}
      <Card className="border-2 border-purple-200 bg-gradient-to-b from-white to-purple-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Calendar className="w-6 h-6 text-purple-600" />
              30-Day Reward Calendar
            </CardTitle>
            <Badge variant="outline" className="text-lg px-4 py-2">
              <Star className="w-4 h-4 mr-2 text-yellow-500" />
              Day {currentDay}/30
            </Badge>
          </div>
          <CardDescription className="text-base">
            Complete daily check-ins to unlock amazing rewards!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 md:grid-cols-6 gap-3 md:gap-4">
            {CHECK_IN_REWARDS.map((reward, idx) => {
              const isPast = reward.day < nextDay;
              const isCurrent = reward.day === nextDay;
              const isFuture = reward.day > nextDay;
              const isHovered = hoveredDay === reward.day;

              return (
                <motion.div
                  key={reward.day}
                  initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ 
                    delay: idx * 0.03,
                    type: 'spring',
                    stiffness: 260,
                    damping: 20 
                  }}
                  whileHover={{ 
                    scale: 1.1, 
                    zIndex: 10,
                    rotateY: 10,
                    transition: { duration: 0.2 }
                  }}
                  onHoverStart={() => setHoveredDay(reward.day)}
                  onHoverEnd={() => setHoveredDay(null)}
                  className="relative cursor-pointer"
                  style={{
                    perspective: '1000px',
                  }}
                >
                  <div
                    className={`
                      relative p-4 rounded-2xl border-3 text-center
                      transition-all duration-300
                      ${isPast ? 'bg-gradient-to-br from-green-100 to-emerald-200 border-green-400 shadow-lg shadow-green-200' : ''}
                      ${isCurrent ? 'bg-gradient-to-br from-blue-100 to-purple-200 border-purple-500 ring-4 ring-purple-300 shadow-2xl shadow-purple-300' : ''}
                      ${isFuture ? 'bg-gradient-to-br from-gray-100 to-gray-200 border-gray-300' : ''}
                      ${reward.isMilestone ? 'bg-gradient-to-br from-yellow-100 via-orange-100 to-pink-100 border-yellow-500 shadow-xl shadow-yellow-200' : ''}
                      ${isHovered ? 'shadow-2xl' : ''}
                    `}
                    style={{
                      transform: isHovered ? 'translateZ(20px)' : 'translateZ(0)',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Milestone Crown */}
                    {reward.isMilestone && (
                      <motion.div
                        animate={{ 
                          rotate: [0, -10, 10, -10, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute -top-2 -right-2"
                      >
                        <Crown className="w-6 h-6 text-yellow-600 drop-shadow-lg" />
                      </motion.div>
                    )}
                    
                    {/* Day Icon */}
                    <motion.div 
                      className="text-4xl mb-2"
                      animate={isCurrent ? { 
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0]
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {reward.icon}
                    </motion.div>
                    
                    {/* Day Number */}
                    <p className="text-sm font-bold mb-2 text-gray-700">Day {reward.day}</p>
                    
                    {/* Coins Badge */}
                    <Badge 
                      variant={isPast ? 'default' : isCurrent ? 'default' : 'secondary'}
                      className={`
                        text-xs font-bold px-2 py-1
                        ${isPast ? 'bg-green-600' : ''}
                        ${isCurrent ? 'bg-gradient-to-r from-purple-600 to-pink-600 animate-pulse' : ''}
                        ${reward.isMilestone ? 'bg-gradient-to-r from-yellow-600 to-orange-600' : ''}
                      `}
                    >
                      {reward.coins} 💎
                    </Badge>

                    {/* Check Mark for Past Days */}
                    {isPast && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -left-2 bg-green-500 rounded-full p-1 shadow-lg"
                      >
                        <CheckCircle className="w-5 h-5 text-white" fill="currentColor" />
                      </motion.div>
                    )}

                    {/* Glow Effect for Current Day */}
                    {isCurrent && (
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-2xl bg-purple-400 opacity-30 blur-xl -z-10"
                      />
                    )}

                    {/* Hover Tooltip */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-gray-900 text-white text-xs rounded-lg p-3 shadow-2xl z-50"
                        >
                          <p className="font-bold mb-1">{reward.title}</p>
                          <p className="text-gray-300 mb-2">{reward.description}</p>
                          <div className="flex items-center justify-center gap-1 text-yellow-400">
                            <Sparkles className="w-3 h-3" />
                            <span className="font-bold">{reward.coins} Sapphires</span>
                          </div>
                          {/* Arrow */}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                            <div className="border-8 border-transparent border-t-gray-900" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Next Milestone Progress */}
      {nextMilestone && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-2 border-yellow-400 bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 overflow-hidden relative">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <motion.div
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
                className="w-full h-full"
                style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,215,0,0.2) 10px, rgba(255,215,0,0.2) 20px)',
                  backgroundSize: '200% 200%',
                }}
              />
            </div>

            <CardContent className="pt-6 relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* Icon */}
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center text-4xl shadow-xl"
                >
                  {nextMilestone.icon}
                </motion.div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-bold text-2xl text-yellow-900 mb-2 flex items-center justify-center md:justify-start gap-2">
                    <Crown className="w-6 h-6" />
                    {nextMilestone.title}
                  </h3>
                  <p className="text-yellow-800 mb-4">{nextMilestone.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <Progress 
                        value={(currentDay / nextMilestone.day) * 100} 
                        className="flex-1 h-3 bg-yellow-200"
                      />
                      <span className="text-sm font-bold text-yellow-900 whitespace-nowrap">
                        {nextMilestone.day - currentDay} days left
                      </span>
                    </div>
                    <p className="text-xs text-yellow-700">
                      {currentDay} of {nextMilestone.day} days completed
                    </p>
                  </div>
                </div>

                {/* Reward Amount */}
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="text-center bg-white/50 backdrop-blur-sm rounded-2xl p-4 border-2 border-yellow-400 shadow-lg"
                >
                  <div className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                    {nextMilestone.coins}
                  </div>
                  <p className="text-sm text-yellow-700 font-semibold">Sapphires</p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Reward Animation Modal */}
      <AnimatePresence>
        {showReward && lastReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowReward(false)}
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -20, y: 100 }}
              animate={{ scale: 1, rotate: 0, y: 0 }}
              exit={{ scale: 0.5, rotate: 20, y: -100 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="bg-gradient-to-br from-white via-purple-50 to-pink-50 rounded-3xl p-8 md:p-12 text-center max-w-md w-full border-4 border-purple-400 shadow-2xl relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Animated Background */}
              <div className="absolute inset-0 opacity-20">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                  }}
                  className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400"
                />
              </div>

              <div className="relative z-10">
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 0.6, repeat: 3 }}
                  className="text-8xl mb-6"
                >
                  {CHECK_IN_REWARDS.find(r => r.day === lastReward.day)?.icon}
                </motion.div>
                
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
                >
                  {CHECK_IN_REWARDS.find(r => r.day === lastReward.day)?.title}
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-gray-700 mb-6 text-lg"
                >
                  {CHECK_IN_REWARDS.find(r => r.day === lastReward.day)?.description}
                </motion.p>
                
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl p-6 mb-6 shadow-xl"
                >
                  <p className="text-lg mb-2">You Earned</p>
                  <div className="text-5xl font-bold flex items-center justify-center gap-2">
                    <Sparkles className="w-8 h-8" />
                    +{lastReward.coinsEarned}
                    <span className="text-3xl">💎</span>
                  </div>
                  <p className="text-sm mt-2 opacity-90">Sapphires</p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center justify-center gap-3 text-orange-600 bg-orange-100 rounded-full px-6 py-3 inline-flex"
                >
                  <Flame className="w-6 h-6" />
                  <span className="font-bold text-xl">
                    {streak.currentStreak} Day Streak! 🔥
                  </span>
                </motion.div>

                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  onClick={() => setShowReward(false)}
                  className="mt-6 text-gray-500 hover:text-gray-700 text-sm underline"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
