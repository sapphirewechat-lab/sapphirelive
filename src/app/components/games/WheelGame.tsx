import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { 
  CircleDot, Trophy, Coins, Diamond, Play, RotateCcw,
  Sparkles, Target, TrendingUp, History
} from 'lucide-react';
import { toast } from 'sonner';
import { liveNotificationService } from '../../services/liveNotificationService';

/**
 * 🎡 WHEEL OF FORTUNE - Spin & Win
 * 
 * GAMEPLAY:
 * - 20 segments on wheel with different multipliers
 * - Player places bet and spins
 * - Wheel spins and lands on random segment
 * - Win = bet amount × multiplier
 * 
 * MULTIPLIERS:
 * - 0x (Lose) - 2 segments
 * - 1x - 6 segments
 * - 2x - 5 segments
 * - 3x - 3 segments
 * - 5x - 2 segments
 * - 10x - 1 segment
 * - 50x - 1 segment (Jackpot)
 */

interface WheelGameProps {
  onBet?: (amount: number, prediction: string) => void;
  userId?: string;
}

const SEGMENTS = [
  { id: 1, multiplier: 1, color: '#8B5CF6', label: '1x' },
  { id: 2, multiplier: 2, color: '#EC4899', label: '2x' },
  { id: 3, multiplier: 1, color: '#8B5CF6', label: '1x' },
  { id: 4, multiplier: 3, color: '#F59E0B', label: '3x' },
  { id: 5, multiplier: 1, color: '#8B5CF6', label: '1x' },
  { id: 6, multiplier: 2, color: '#EC4899', label: '2x' },
  { id: 7, multiplier: 0, color: '#EF4444', label: '0x' },
  { id: 8, multiplier: 1, color: '#8B5CF6', label: '1x' },
  { id: 9, multiplier: 5, color: '#10B981', label: '5x' },
  { id: 10, multiplier: 1, color: '#8B5CF6', label: '1x' },
  { id: 11, multiplier: 2, color: '#EC4899', label: '2x' },
  { id: 12, multiplier: 1, color: '#8B5CF6', label: '1x' },
  { id: 13, multiplier: 3, color: '#F59E0B', label: '3x' },
  { id: 14, multiplier: 2, color: '#EC4899', label: '2x' },
  { id: 15, multiplier: 1, color: '#8B5CF6', label: '1x' },
  { id: 16, multiplier: 10, color: '#06B6D4', label: '10x' },
  { id: 17, multiplier: 2, color: '#EC4899', label: '2x' },
  { id: 18, multiplier: 3, color: '#F59E0B', label: '3x' },
  { id: 19, multiplier: 0, color: '#EF4444', label: '0x' },
  { id: 20, multiplier: 50, color: '#FFD700', label: '50x' },
];

export function WheelGame({ onBet, userId }: WheelGameProps) {
  const [betAmount, setBetAmount] = useState<number>(100);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [lastWin, setLastWin] = useState<number | null>(null);
  const [history, setHistory] = useState<{ multiplier: number; win: number }[]>([]);

  const handleSpin = () => {
    if (isSpinning) return;
    
    if (betAmount < 10) {
      toast.error('Minimum bet is 10 Sapphires!');
      return;
    }

    setIsSpinning(true);
    onBet?.(betAmount, 'wheel');

    // Random segment
    const winningSegment = SEGMENTS[Math.floor(Math.random() * SEGMENTS.length)];
    const segmentAngle = 360 / SEGMENTS.length;
    const targetRotation = 360 * 5 + (winningSegment.id - 1) * segmentAngle;

    setRotation(targetRotation);

    // After spin completes
    setTimeout(() => {
      const winAmount = betAmount * winningSegment.multiplier;
      setLastWin(winAmount);
      
      if (winAmount > 0) {
        toast.success(`Won ${winAmount} Sapphires! (${winningSegment.multiplier}x) 🎉`);
        
        if (winAmount >= 1000) {
          liveNotificationService.sendWinNotification({
            winnerName: userId || 'You',
            winnerAvatar: '🎉',
            gameType: 'Wheel of Fortune',
            gameIcon: '🎡',
            amount: winAmount,
            multiplier: winningSegment.multiplier,
            currency: 'sapphires',
            gameId: 'wheel-game',
          });
        }
      } else {
        toast.error('Better luck next time!');
      }

      setHistory(prev => [{ multiplier: winningSegment.multiplier, win: winAmount }, ...prev].slice(0, 10));
      setIsSpinning(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-gray-900 p-2 md:p-4 overflow-hidden">
      <div className="max-w-7xl mx-auto h-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-6 h-full">
          {/* Wheel Display - Mobile Optimized with Dark Background */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <Card className="border-2 border-purple-500/30 bg-gray-900 w-full">
              <CardContent className="p-3 md:p-6 flex items-center justify-center">
                {/* Responsive Wheel Container - Perfect Circle that fits mobile height */}
                <div className="relative mx-auto" style={{ 
                  width: 'min(280px, calc(100vw - 3rem), calc(100vh - 20rem))', 
                  height: 'min(280px, calc(100vw - 3rem), calc(100vh - 20rem))',
                  maxWidth: '400px',
                  maxHeight: '400px'
                }}>
                  {/* Pointer */}
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-20">
                    <div className="w-3 h-6 md:w-4 md:h-8 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-b-lg shadow-lg" 
                         style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }} />
                  </div>

                  {/* Wheel - Perfect Circle */}
                  <motion.div
                    className="w-full h-full rounded-full relative overflow-hidden shadow-2xl border-3 md:border-4 border-purple-500/30"
                    animate={{ rotate: rotation }}
                    transition={{ duration: 4, ease: [0.25, 0.1, 0.25, 1] }}
                    style={{
                      background: 'conic-gradient(from 0deg, ' + SEGMENTS.map((seg, idx) => 
                        `${seg.color} ${(idx / SEGMENTS.length) * 360}deg ${((idx + 1) / SEGMENTS.length) * 360}deg`
                      ).join(', ') + ')',
                      aspectRatio: '1/1'
                    }}
                  >
                    {/* Center Circle */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 shadow-2xl flex items-center justify-center border-2 border-white/20">
                        <Sparkles className="w-4 h-4 md:w-6 md:h-6 text-white" />
                      </div>
                    </div>

                    {/* Segment Labels - Responsive */}
                    {SEGMENTS.map((seg, idx) => {
                      const angle = (idx * (360 / SEGMENTS.length)) - 90;
                      const radiusPercent = 40;
                      return (
                        <div
                          key={seg.id}
                          className="absolute text-white font-bold text-[8px] md:text-xs"
                          style={{
                            left: '50%',
                            top: '50%',
                            transform: `rotate(${angle}deg) translateY(-${radiusPercent}%)`,
                          }}
                        >
                          {seg.label}
                        </div>
                      );
                    })}
                  </motion.div>

                  {/* Result Display */}
                  {lastWin !== null && !isSpinning && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-3 md:p-4 text-center">
                        <p className="text-xl md:text-3xl font-black text-white mb-1">
                          {lastWin > 0 ? `+${lastWin}` : 'Lost'}
                        </p>
                        <p className="text-gray-400 text-[10px] md:text-xs">Sapphires</p>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Controls - Mobile Optimized */}
                <div className="mt-4 md:mt-6 space-y-3 md:space-y-4 w-full max-w-md mx-auto">
                  <div>
                    <label className="text-xs md:text-sm text-gray-400 mb-2 block">Bet Amount</label>
                    <Input
                      type="number"
                      value={betAmount}
                      onChange={(e) => setBetAmount(Number(e.target.value))}
                      disabled={isSpinning}
                      min={10}
                      className="h-10 md:h-12 text-sm md:text-base bg-gray-800 border-gray-700 text-white"
                    />
                    <div className="flex gap-2 mt-2">
                      {[50, 100, 500, 1000].map(amount => (
                        <Button 
                          key={amount}
                          size="sm" 
                          variant="outline" 
                          onClick={() => setBetAmount(amount)}
                          disabled={isSpinning}
                          className="flex-1 h-8 md:h-9 text-xs md:text-sm bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                        >
                          {amount}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handleSpin}
                    disabled={isSpinning}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 h-10 md:h-12 text-sm md:text-base"
                  >
                    {isSpinning ? (
                      <>
                        <RotateCcw className="w-4 h-4 md:w-5 md:h-5 mr-2 animate-spin" />
                        Spinning...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                        Spin the Wheel
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Mobile Optimized */}
          <div className="space-y-4">
            {/* Prize Distribution */}
            <Card className="border-2 border-purple-500/30 bg-gray-800/50">
              <CardHeader className="p-3 md:p-6">
                <CardTitle className="text-sm md:text-base flex items-center gap-2">
                  <Trophy className="w-4 h-4" />
                  Prize Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 p-3 md:p-6 pt-0">
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">50x Jackpot</span>
                  <Badge variant="outline" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50 text-[10px] md:text-xs">
                    1/20
                  </Badge>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">10x</span>
                  <Badge variant="outline" className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50 text-[10px] md:text-xs">
                    1/20
                  </Badge>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">5x</span>
                  <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50 text-[10px] md:text-xs">
                    1/20
                  </Badge>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">3x</span>
                  <Badge variant="outline" className="bg-orange-500/20 text-orange-400 border-orange-500/50 text-[10px] md:text-xs">
                    3/20
                  </Badge>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">2x</span>
                  <Badge variant="outline" className="bg-pink-500/20 text-pink-400 border-pink-500/50 text-[10px] md:text-xs">
                    5/20
                  </Badge>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">1x</span>
                  <Badge variant="outline" className="bg-purple-500/20 text-purple-400 border-purple-500/50 text-[10px] md:text-xs">
                    6/20
                  </Badge>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">0x (Lose)</span>
                  <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/50 text-[10px] md:text-xs">
                    2/20
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* History - Mobile Optimized */}
            <Card className="border-2 border-purple-500/30 bg-gray-800/50">
              <CardHeader className="p-3 md:p-6">
                <CardTitle className="text-sm md:text-base flex items-center gap-2">
                  <History className="w-4 h-4" />
                  Recent Spins
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3 md:p-6 pt-0">
                {history.length === 0 ? (
                  <p className="text-xs md:text-sm text-gray-500 text-center py-4">No spins yet</p>
                ) : (
                  <div className="space-y-2">
                    {history.map((spin, idx) => (
                      <div 
                        key={idx}
                        className={`text-xs p-2 rounded border ${
                          spin.win > 0 
                            ? 'bg-green-500/10 border-green-500/30' 
                            : 'bg-red-500/10 border-red-500/30'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-bold">{spin.multiplier}x</span>
                          <span className={spin.win > 0 ? 'text-green-400' : 'text-red-400'}>
                            {spin.win > 0 ? `+${spin.win}` : '0'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}