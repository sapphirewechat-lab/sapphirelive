import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import {
  Gift,
  Zap,
  Trophy,
  Clock,
  Users,
  TrendingUp,
  Crown,
  Sparkles,
  Target,
} from 'lucide-react';
import { toast } from 'sonner';
import { giftDropSystemService } from '../services/giftDropSystem';
import { motion, AnimatePresence } from 'motion/react';

interface GiftDropInterfaceProps {
  streamId: string;
  streamerId?: string;
  streamerName?: string;
  isStreamer: boolean;
  userCoins?: number;
}

export function GiftDropInterface({
  streamId,
  streamerId,
  streamerName,
  isStreamer,
  userCoins = 5000,
}: GiftDropInterfaceProps) {
  const [activeDrops, setActiveDrops] = useState<any[]>([]);
  const [dropEvents, setDropEvents] = useState<any[]>([]);
  const [userStats, setUserStats] = useState({
    totalClaimed: 0,
    rank: 0,
    averageSpeed: 0,
  });
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newDrop, setNewDrop] = useState({
    totalCoins: 1000,
    dropsCount: 10,
    durationMinutes: 5,
  });
  const [claimingDropId, setClaimingDropId] = useState<string | null>(null);
  
  const dropSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    loadActiveDrops();
    const interval = setInterval(loadActiveDrops, 2000); // Refresh every 2 seconds
    return () => clearInterval(interval);
  }, [streamId]);

  const loadActiveDrops = () => {
    const drops = giftDropSystemService.getActiveDropsForStream(streamId);
    setActiveDrops(drops);

    if (drops.length > 0) {
      const currentDrop = drops[0];
      const events = giftDropSystemService.getUpcomingDrops(currentDrop.id);
      setDropEvents(events);

      if (!isStreamer) {
        const stats = giftDropSystemService.getUserDropStats(currentDrop.id, 'current_user');
        setUserStats({
          totalClaimed: stats.totalClaimed,
          rank: stats.rank,
          averageSpeed: stats.averageSpeed,
        });
      }

      const leaders = giftDropSystemService.getDropLeaderboard(currentDrop.id, 5);
      setLeaderboard(leaders);
    }
  };

  const handleCreateDrop = () => {
    if (newDrop.totalCoins > userCoins) {
      toast.error('Insufficient coins');
      return;
    }

    if (newDrop.totalCoins < 100) {
      toast.error('Minimum drop amount is 100 coins');
      return;
    }

    const drop = giftDropSystemService.createGiftDrop(
      streamId,
      streamerId || 'current_streamer',
      streamerName || 'You',
      newDrop.totalCoins,
      newDrop.dropsCount,
      newDrop.durationMinutes
    );

    // Start the drop
    giftDropSystemService.startGiftDrop(drop.id);

    // Calculate benefits
    const benefits = giftDropSystemService.calculateStreamerBenefits(
      newDrop.totalCoins,
      0 // No participants yet
    );

    toast.success(
      `Gift drop started! You'll earn ${benefits.rankingPoints} ranking points and ${benefits.popularityBoost} popularity boost!`
    );

    setShowCreateDialog(false);
    setNewDrop({ totalCoins: 1000, dropsCount: 10, durationMinutes: 5 });
    loadActiveDrops();
  };

  const handleClaimDrop = async (eventId: string, giftDropId: string) => {
    setClaimingDropId(eventId);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 500));

    const reward = giftDropSystemService.claimDrop(
      giftDropId,
      eventId,
      'current_user',
      'You'
    );

    setClaimingDropId(null);

    if (reward) {
      // Play sound effect
      if (dropSoundRef.current) {
        dropSoundRef.current.play();
      }

      let message = `Claimed ${reward.totalReward} coins!`;
      if (reward.speedBonus > 0) {
        message += ` ⚡ Speed bonus: +${reward.speedBonus}`;
      }
      if (reward.consistencyBonus > 0) {
        message += ` 🎯 Consistency bonus: +${reward.consistencyBonus}`;
      }

      toast.success(message);
      loadActiveDrops();
    } else {
      toast.error('Someone else claimed it first!');
    }
  };

  const currentDrop = activeDrops[0];
  const dropProgress = currentDrop 
    ? (currentDrop.claimedCount / currentDrop.dropsCount) * 100 
    : 0;

  return (
    <div className="space-y-4">
      {/* Hidden audio element for sound effects */}
      <audio ref={dropSoundRef} src="/coin-sound.mp3" preload="auto" />

      {/* Streamer Controls */}
      {isStreamer && (
        <Card className="bg-gradient-to-br from-purple-600 to-blue-600 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gift className="w-5 h-5" />
              Gift Drop Controls
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activeDrops.length > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Active Drop</span>
                  <Badge className="bg-green-500">
                    {currentDrop.claimedCount} / {currentDrop.dropsCount} claimed
                  </Badge>
                </div>
                <Progress value={dropProgress} className="bg-white/20" />
                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                  <div>
                    <div className="font-bold">{currentDrop.totalCoins}</div>
                    <div className="text-xs text-purple-100">Total Coins</div>
                  </div>
                  <div>
                    <div className="font-bold">{currentDrop.participants.length}</div>
                    <div className="text-xs text-purple-100">Participants</div>
                  </div>
                  <div>
                    <div className="font-bold">{currentDrop.coinsPerDrop}</div>
                    <div className="text-xs text-purple-100">Per Drop</div>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <p className="mb-4 text-purple-100">
                  Create a gift drop to boost your ranking and engage viewers!
                </p>
                <Button
                  onClick={() => setShowCreateDialog(true)}
                  className="w-full bg-white text-purple-600 hover:bg-purple-50"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start Gift Drop
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Viewer Interface */}
      {!isStreamer && currentDrop && (
        <>
          {/* Drop Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-purple-600" />
                  Gift Drop Active!
                </span>
                <Badge variant="outline" className="text-green-600 border-green-600">
                  <Clock className="w-3 h-3 mr-1" />
                  {Math.ceil((currentDrop.endTime.getTime() - Date.now()) / 1000 / 60)}m left
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Progress</span>
                <span className="font-semibold">
                  {currentDrop.claimedCount} / {currentDrop.dropsCount} claimed
                </span>
              </div>
              <Progress value={dropProgress} />

              {userStats.rank > 0 && (
                <div className="grid grid-cols-3 gap-3 pt-3 border-t">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{userStats.totalClaimed}</div>
                    <div className="text-xs text-gray-600">Coins Claimed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">#{userStats.rank}</div>
                    <div className="text-xs text-gray-600">Your Rank</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {(userStats.averageSpeed / 1000).toFixed(1)}s
                    </div>
                    <div className="text-xs text-gray-600">Avg Speed</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Active Drops */}
          <div className="space-y-2">
            <AnimatePresence>
              {dropEvents.slice(0, 3).map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: -20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50">
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold">
                          {event.coins}
                        </div>
                        <div>
                          <div className="font-semibold">Drop #{event.dropNumber}</div>
                          <div className="text-xs text-gray-600 flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            Be the fastest to claim!
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleClaimDrop(event.id, currentDrop.id)}
                        disabled={claimingDropId === event.id}
                        className="bg-gradient-to-r from-purple-600 to-blue-600"
                      >
                        {claimingDropId === event.id ? (
                          <>
                            <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                            Claiming...
                          </>
                        ) : (
                          <>
                            <Target className="w-4 h-4 mr-2" />
                            Claim
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

            {dropEvents.length === 0 && (
              <Card className="p-8 text-center">
                <Gift className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">Waiting for next drop...</p>
              </Card>
            )}
          </div>
        </>
      )}

      {/* Leaderboard */}
      {currentDrop && leaderboard.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-600" />
              Top Claimers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {leaderboard.map((participant, index) => (
                <div
                  key={participant.userId}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    index === 0 ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200' :
                    index === 1 ? 'bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200' :
                    index === 2 ? 'bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200' :
                    'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      index === 0 ? 'bg-yellow-500 text-white' :
                      index === 1 ? 'bg-gray-400 text-white' :
                      index === 2 ? 'bg-orange-500 text-white' :
                      'bg-gray-300 text-gray-700'
                    }`}>
                      {index === 0 ? <Crown className="w-4 h-4" /> : index + 1}
                    </div>
                    <div>
                      <div className="font-semibold">{participant.userName}</div>
                      <div className="text-xs text-gray-600">
                        {participant.claimCount} claims • {(participant.claimSpeed / 1000).toFixed(1)}s avg
                      </div>
                    </div>
                  </div>
                  <div className="font-bold text-purple-600">
                    {participant.claimedCoins}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Create Drop Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Gift Drop</DialogTitle>
            <DialogDescription>
              Drop coins to engage viewers and boost your ranking!
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Total Coins (You have: {userCoins})
              </label>
              <Input
                type="number"
                value={newDrop.totalCoins}
                onChange={(e) => setNewDrop({ ...newDrop, totalCoins: parseInt(e.target.value) || 0 })}
                min={100}
                max={userCoins}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Number of Drops
              </label>
              <Input
                type="number"
                value={newDrop.dropsCount}
                onChange={(e) => setNewDrop({ ...newDrop, dropsCount: parseInt(e.target.value) || 1 })}
                min={1}
                max={50}
              />
              <p className="text-xs text-gray-600 mt-1">
                {Math.floor(newDrop.totalCoins / newDrop.dropsCount)} coins per drop
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Duration (minutes)
              </label>
              <Input
                type="number"
                value={newDrop.durationMinutes}
                onChange={(e) => setNewDrop({ ...newDrop, durationMinutes: parseInt(e.target.value) || 1 })}
                min={1}
                max={30}
              />
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Benefits</h4>
              <div className="space-y-1 text-sm">
                <div>📊 Ranking Points: +{Math.floor(newDrop.totalCoins / 10)}</div>
                <div>🔥 Popularity Boost: Engage more viewers</div>
                <div>⭐ Level Progress: Contribute to your agent level</div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleCreateDrop} className="flex-1">
                Start Drop
              </Button>
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
