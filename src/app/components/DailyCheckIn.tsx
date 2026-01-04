import { useState, useEffect } from 'react';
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
  Crown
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

interface DailyCheckInProps {
  userId: string;
  onSapphiresEarned?: (sapphires: number) => void;
}

export function DailyCheckIn({ userId, onSapphiresEarned }: DailyCheckInProps) {
  const [streak, setStreak] = useState<CheckInStreak | null>(null);
  const [canCheckIn, setCanCheckIn] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [showReward, setShowReward] = useState(false);
  const [lastReward, setLastReward] = useState<CheckInRecord | null>(null);
  const [calendarData, setCalendarData] = useState<any[]>([]);

  useEffect(() => {
    loadCheckInData();
  }, [userId]);

  const loadCheckInData = async () => {
    const streakData = await dailyCheckInService.getStreak(userId);
    setStreak(streakData);

    const canCheck = await dailyCheckInService.canCheckInToday(userId);
    setCanCheckIn(canCheck);

    const calendar = await dailyCheckInService.getCalendarData(userId);
    setCalendarData(calendar);
  };

  const handleCheckIn = async () => {
    setIsChecking(true);
    
    try {
      const record = await dailyCheckInService.checkIn(userId);
      setLastReward(record);
      setShowReward(true);
      
      // Fire confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      // Update data
      await loadCheckInData();

      // Notify parent
      onSapphiresEarned?.(record.coinsEarned);

      // Show toast
      const reward = CHECK_IN_REWARDS.find(r => r.day === record.day);
      toast.success(reward?.title || 'Check-In Successful!', {
        description: `You earned ${record.coinsEarned} Sapphires! ${reward?.icon}`,
      });

      // Hide reward modal after 3 seconds
      setTimeout(() => setShowReward(false), 3000);
    } catch (error: any) {
      toast.error('Check-In Failed', {
        description: error.message,
      });
    } finally {
      setIsChecking(false);
    }
  };

  if (!streak) {
    return <div>Loading...</div>;
  }

  const currentDay = (streak.currentStreak % 30) || 1;
  const nextDay = currentDay < 30 ? currentDay + 1 : 1;
  const todayReward = CHECK_IN_REWARDS.find(r => r.day === nextDay);
  const nextMilestone = dailyCheckInService.getNextMilestone(currentDay);

  return (
    <div className="space-y-6">
      {/* Check-In Header */}
      <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Gift className="w-6 h-6 text-blue-600" />
                Daily Check-In
              </CardTitle>
              <CardDescription className="mt-1">
                Check in daily to earn Sapphires and build your streak!
              </CardDescription>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-2 text-3xl font-bold text-orange-600 mb-1">
                <Flame className="w-8 h-8" />
                {streak.currentStreak}
              </div>
              <p className="text-xs text-gray-600">Day Streak</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2 md:gap-4 mb-6">
            <div className="text-center p-2 md:p-3 bg-white rounded-lg border">
              <p className="text-xl md:text-2xl font-bold text-purple-600">{streak.totalCheckIns}</p>
              <p className="text-[10px] md:text-xs text-gray-600">Total Check-Ins</p>
            </div>
            <div className="text-center p-2 md:p-3 bg-white rounded-lg border">
              <p className="text-xl md:text-2xl font-bold text-blue-600">{streak.longestStreak}</p>
              <p className="text-[10px] md:text-xs text-gray-600">Longest Streak</p>
            </div>
            <div className="text-center p-2 md:p-3 bg-white rounded-lg border">
              <p className="text-xl md:text-2xl font-bold text-green-600">
                {todayReward?.coins || 0}
              </p>
              <p className="text-[10px] md:text-xs text-gray-600">Next Reward</p>
            </div>
          </div>

          {/* Check-In Button */}
          <Button
            onClick={handleCheckIn}
            disabled={!canCheckIn || isChecking}
            className="w-full h-14 text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50"
          >
            {isChecking ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Checking In...
              </>
            ) : !canCheckIn ? (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Already Checked In Today!
              </>
            ) : (
              <>
                <Gift className="w-5 h-5 mr-2" />
                Check In Now - Day {nextDay}
              </>
            )}
          </Button>

          {!canCheckIn && (
            <p className="text-center text-sm text-gray-600 mt-2">
              Come back tomorrow for your next reward!
            </p>
          )}
        </CardContent>
      </Card>

      {/* Reward Calendar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base md:text-lg">
            <Calendar className="w-4 h-4 md:w-5 md:h-5" />
            30-Day Reward Calendar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 md:grid-cols-6 gap-1.5 md:gap-3 max-h-[400px] overflow-y-auto custom-scrollbar-slim">
            {CHECK_IN_REWARDS.map((reward, idx) => {
              const isPast = reward.day < nextDay;
              const isCurrent = reward.day === nextDay;
              const isFuture = reward.day > nextDay;

              return (
                <motion.div
                  key={reward.day}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.02 }}
                  className={`
                    p-1.5 md:p-3 rounded-lg border-2 text-center relative
                    ${isPast ? 'bg-green-50 border-green-300' : ''}
                    ${isCurrent ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-300' : ''}
                    ${isFuture ? 'bg-gray-50 border-gray-200' : ''}
                    ${reward.isMilestone ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-400' : ''}
                  `}
                >
                  {reward.isMilestone && (
                    <Crown className="w-3 h-3 md:w-4 md:h-4 text-yellow-600 absolute top-0.5 right-0.5 md:top-1 md:right-1" />
                  )}
                  
                  <div className="text-base md:text-2xl mb-0.5 md:mb-1">{reward.icon}</div>
                  <p className="text-[9px] md:text-xs font-semibold mb-0.5 md:mb-1">Day {reward.day}</p>
                  <Badge 
                    variant={isPast ? 'default' : isCurrent ? 'default' : 'secondary'}
                    className="text-[8px] md:text-xs px-1 py-0"
                  >
                    {reward.coins}
                  </Badge>

                  {isPast && (
                    <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-600 absolute top-0.5 left-0.5 md:top-1 md:left-1" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Next Milestone */}
      {nextMilestone && (
        <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-400">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-3xl">
                {nextMilestone.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-yellow-900 mb-1">
                  {nextMilestone.title}
                </h3>
                <p className="text-sm text-yellow-800 mb-2">{nextMilestone.description}</p>
                <div className="flex items-center gap-2">
                  <Progress 
                    value={(currentDay / nextMilestone.day) * 100} 
                    className="flex-1 h-2"
                  />
                  <span className="text-sm font-semibold text-yellow-900">
                    {nextMilestone.day - currentDay} days left
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-yellow-900">
                  {nextMilestone.coins}
                </div>
                <p className="text-xs text-yellow-700">Sapphires</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reward Animation Modal */}
      <AnimatePresence>
        {showReward && lastReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setShowReward(false)}
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.5, rotate: 10 }}
              className="bg-white rounded-2xl p-8 text-center max-w-sm"
            >
              <div className="text-6xl mb-4">
                {CHECK_IN_REWARDS.find(r => r.day === lastReward.day)?.icon}
              </div>
              <h2 className="text-2xl font-bold mb-2">
                {CHECK_IN_REWARDS.find(r => r.day === lastReward.day)?.title}
              </h2>
              <p className="text-gray-600 mb-4">
                {CHECK_IN_REWARDS.find(r => r.day === lastReward.day)?.description}
              </p>
              <div className="text-4xl font-bold text-green-600 mb-2">
                +{lastReward.coinsEarned} Sapphires
              </div>
              <div className="flex items-center justify-center gap-2 text-orange-600">
                <Flame className="w-5 h-5" />
                <span className="font-semibold">
                  {streak.currentStreak} Day Streak!
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}