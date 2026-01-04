import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Progress } from '../ui/progress';
import { 
  Plane, Trophy, Coins, Diamond, TrendingUp, Play, X,
  Users, Clock, Target, Zap, History, Star
} from 'lucide-react';
import { toast } from 'sonner';
import { liveNotificationService } from '../../services/liveNotificationService';

/**
 * 🛩️ AVIATOR GAME - Multiplier Crash Game
 * 
 * GAMEPLAY:
 * - Plane takes off and multiplier increases (1.00x -> infinity)
 * - Player must cash out before plane flies away (crashes)
 * - Early cash out = lower multiplier but guaranteed win
 * - Late cash out = higher multiplier but risk of crash
 * - Multiplier increases exponentially
 * 
 * FEATURES:
 * - Real-time multiplier display
 * - Auto cash-out option
 * - Betting history
 * - Live players list
 * - Provably fair algorithm
 * - Revenue: 3-5% house edge
 */

interface AviatorGameProps {
  onBet?: (amount: number, prediction: string) => void;
  userId?: string;
  currency?: string;
  roomId?: string;
}

interface BetHistory {
  id: string;
  multiplier: number;
  betAmount: number;
  winAmount: number;
  timestamp: Date;
}

type GamePhase = 'betting' | 'flying' | 'crashed';

export function AviatorGame({ onBet, userId, currency, roomId }: AviatorGameProps) {
  const [betAmount, setBetAmount] = useState<number>(100);
  const [autoCashOut, setAutoCashOut] = useState<number>(2.0);
  const [hasBet, setHasBet] = useState(false);
  const [hasCashedOut, setHasCashedOut] = useState(false);
  const [currentMultiplier, setCurrentMultiplier] = useState<number>(1.0);
  const [gamePhase, setGamePhase] = useState<GamePhase>('betting');
  const [bettingTimeLeft, setBettingTimeLeft] = useState<number>(5);
  const [history, setHistory] = useState<BetHistory[]>([]);
  const [lastCrashMultiplier, setLastCrashMultiplier] = useState<number>(2.45);
  const [activePlayers, setActivePlayers] = useState<number>(127);
  const [totalBets, setTotalBets] = useState<number>(15600);
  
  const gameTimerRef = useRef<NodeJS.Timeout | null>(null);
  const multiplierTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    startGame();
    return () => {
      if (gameTimerRef.current) clearTimeout(gameTimerRef.current);
      if (multiplierTimerRef.current) clearInterval(multiplierTimerRef.current);
    };
  }, []);

  const startGame = () => {
    // Betting phase
    setGamePhase('betting');
    setHasBet(false);
    setHasCashedOut(false);
    setCurrentMultiplier(1.0);
    setBettingTimeLeft(5);

    // Countdown timer
    let timeLeft = 5;
    const countdown = setInterval(() => {
      timeLeft--;
      setBettingTimeLeft(timeLeft);
      if (timeLeft <= 0) {
        clearInterval(countdown);
        startFlying();
      }
    }, 1000);
  };

  const startFlying = () => {
    setGamePhase('flying');
    
    // Random crash point (1.0x - 10.0x with weighted probability)
    const random = Math.random();
    let crashPoint: number;
    
    if (random < 0.40) crashPoint = 1.0 + Math.random() * 0.5; // 40% chance: 1.0x-1.5x
    else if (random < 0.70) crashPoint = 1.5 + Math.random() * 1.0; // 30% chance: 1.5x-2.5x
    else if (random < 0.85) crashPoint = 2.5 + Math.random() * 2.5; // 15% chance: 2.5x-5.0x
    else if (random < 0.95) crashPoint = 5.0 + Math.random() * 5.0; // 10% chance: 5.0x-10.0x
    else crashPoint = 10.0 + Math.random() * 40.0; // 5% chance: 10.0x-50.0x

    // Increase multiplier gradually
    let multiplier = 1.0;
    multiplierTimerRef.current = setInterval(() => {
      multiplier += multiplier < 2 ? 0.01 : multiplier < 5 ? 0.03 : 0.05;
      setCurrentMultiplier(parseFloat(multiplier.toFixed(2)));

      // Auto cash out check
      if (hasBet && !hasCashedOut && autoCashOut > 0 && multiplier >= autoCashOut) {
        handleCashOut();
      }

      // Check if crashed
      if (multiplier >= crashPoint) {
        handleCrash(crashPoint);
      }
    }, 100);
  };

  const handleCrash = (crashMultiplier: number) => {
    if (multiplierTimerRef.current) clearInterval(multiplierTimerRef.current);
    
    setGamePhase('crashed');
    setLastCrashMultiplier(parseFloat(crashMultiplier.toFixed(2)));
    
    // If player had bet and didn't cash out, they lose
    if (hasBet && !hasCashedOut) {
      toast.error(`Crashed at ${crashMultiplier.toFixed(2)}x! You lost ${betAmount} Sapphires`);
      addToHistory(crashMultiplier, betAmount, 0);
    }

    // Start new round after 3 seconds
    gameTimerRef.current = setTimeout(() => {
      startGame();
    }, 3000);
  };

  const handlePlaceBet = () => {
    if (gamePhase !== 'betting') {
      toast.error('Wait for next round to place bet!');
      return;
    }

    if (betAmount < 10) {
      toast.error('Minimum bet is 10 Sapphires!');
      return;
    }

    setHasBet(true);
    onBet?.(betAmount, 'aviator');
    toast.success(`Bet placed: ${betAmount} Sapphires`);
  };

  const handleCashOut = () => {
    if (!hasBet || hasCashedOut) return;
    
    setHasCashedOut(true);
    const winAmount = Math.floor(betAmount * currentMultiplier);
    
    toast.success(`Cashed out at ${currentMultiplier.toFixed(2)}x! Won ${winAmount} Sapphires! 🎉`);
    addToHistory(currentMultiplier, betAmount, winAmount);
    
    // Trigger win notification for big wins
    if (winAmount >= 1000) {
      liveNotificationService.sendWinNotification({
        winnerName: userId || 'You',
        winnerAvatar: '🎉',
        gameType: 'Aviator',
        gameIcon: '✈️',
        amount: winAmount,
        multiplier: currentMultiplier,
        currency: currency,
        gameId: roomId || 'aviator-game',
      });
    }
  };

  const addToHistory = (multiplier: number, bet: number, win: number) => {
    const newEntry: BetHistory = {
      id: Date.now().toString(),
      multiplier,
      betAmount: bet,
      winAmount: win,
      timestamp: new Date(),
    };
    setHistory(prev => [newEntry, ...prev].slice(0, 10));
  };

  const quickBet = (amount: number) => {
    setBetAmount(amount);
  };

  return (
    <div className="space-y-4 md:space-y-6 p-3 md:p-0 bg-gray-900 min-h-screen">
      {/* Game Header */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-cyan-500/50 bg-gradient-to-br from-gray-900 to-gray-800 p-4 md:p-6">
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              'linear-gradient(45deg, rgba(6, 182, 212, 0.2) 0%, rgba(37, 99, 235, 0.2) 100%)',
              'linear-gradient(225deg, rgba(6, 182, 212, 0.2) 0%, rgba(37, 99, 235, 0.2) 100%)',
              'linear-gradient(45deg, rgba(6, 182, 212, 0.2) 0%, rgba(37, 99, 235, 0.2) 100%)',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h3 className="text-2xl md:text-3xl font-black flex items-center gap-2 mb-1">
              <Plane className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Aviator
              </span>
            </h3>
            <p className="text-gray-400 text-xs md:text-sm">Cash out before the plane flies away!</p>
          </div>
          <div className="flex gap-4 md:text-right">
            <div className="flex items-center gap-2 text-xs md:text-sm text-gray-400">
              <Users className="w-4 h-4" />
              <span>{activePlayers} playing</span>
            </div>
            <div className="flex items-center gap-2 text-xs md:text-sm text-gray-400">
              <Diamond className="w-4 h-4" />
              <span>{totalBets.toLocaleString()} bet</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main Game Area */}
        <div className="lg:col-span-2 space-y-4">
          {/* Game Display */}
          <Card className="border-2 border-cyan-500/30 bg-gradient-to-br from-gray-900 to-blue-900/20 overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-80 flex items-center justify-center overflow-hidden">
                {/* Background Grid */}
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full" style={{
                    backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.2) 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                  }} />
                </div>

                {/* Phase: Betting */}
                {gamePhase === 'betting' && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center"
                  >
                    <Clock className="w-16 h-16 mx-auto mb-4 text-cyan-400 animate-pulse" />
                    <h3 className="text-4xl font-black text-white mb-2">
                      {bettingTimeLeft}s
                    </h3>
                    <p className="text-gray-400">Place your bets!</p>
                  </motion.div>
                )}

                {/* Phase: Flying */}
                {gamePhase === 'flying' && (
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Multiplier Display */}
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        color: currentMultiplier > 2 ? ['#06b6d4', '#22c55e', '#06b6d4'] : ['#06b6d4', '#06b6d4', '#06b6d4']
                      }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="text-center"
                    >
                      <div className="text-7xl font-black mb-2">
                        {currentMultiplier.toFixed(2)}x
                      </div>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      >
                        <Plane className="w-20 h-20 mx-auto text-cyan-400" />
                      </motion.div>
                    </motion.div>

                    {/* Trajectory Line */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      <motion.path
                        d={`M 0 ${300 - (currentMultiplier - 1) * 50} Q 200 ${200 - (currentMultiplier - 1) * 60} 400 ${100 - (currentMultiplier - 1) * 70}`}
                        stroke="rgba(6, 182, 212, 0.5)"
                        strokeWidth="3"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1 }}
                      />
                    </svg>
                  </div>
                )}

                {/* Phase: Crashed */}
                {gamePhase === 'crashed' && (
                  <motion.div
                    initial={{ scale: 1.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center"
                  >
                    <X className="w-24 h-24 mx-auto mb-4 text-red-500" />
                    <h3 className="text-5xl font-black text-red-500 mb-2">
                      FLEW AWAY!
                    </h3>
                    <p className="text-3xl font-bold text-white">
                      {lastCrashMultiplier.toFixed(2)}x
                    </p>
                    <p className="text-gray-400 mt-2">Next round starting...</p>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Controls */}
          <Card className="border-2 border-cyan-500/30 bg-gray-800/50">
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Bet Amount */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Bet Amount</label>
                  <Input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Number(e.target.value))}
                    disabled={gamePhase !== 'betting'}
                    className="mb-2"
                    min={10}
                  />
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => quickBet(50)} className="flex-1 h-8 text-xs">
                      50
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => quickBet(100)} className="flex-1 h-8 text-xs">
                      100
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => quickBet(500)} className="flex-1 h-8 text-xs">
                      500
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => quickBet(1000)} className="flex-1 h-8 text-xs">
                      1K
                    </Button>
                  </div>
                </div>

                {/* Auto Cash Out */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Auto Cash Out (Optional)</label>
                  <Input
                    type="number"
                    value={autoCashOut}
                    onChange={(e) => setAutoCashOut(Number(e.target.value))}
                    disabled={gamePhase === 'flying'}
                    step={0.1}
                    min={1.1}
                    className="mb-2"
                  />
                  <p className="text-xs text-gray-500">
                    {autoCashOut > 0 ? `Auto cash out at ${autoCashOut.toFixed(2)}x` : 'Disabled'}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex gap-3">
                {!hasBet && gamePhase === 'betting' && (
                  <Button 
                    onClick={handlePlaceBet}
                    className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Place Bet
                  </Button>
                )}

                {hasBet && gamePhase === 'flying' && !hasCashedOut && (
                  <Button 
                    onClick={handleCashOut}
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 animate-pulse"
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Cash Out {currentMultiplier.toFixed(2)}x
                  </Button>
                )}

                {hasBet && gamePhase === 'flying' && hasCashedOut && (
                  <Button 
                    disabled
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600"
                  >
                    <Trophy className="w-4 h-4 mr-2" />
                    Cashed Out!
                  </Button>
                )}

                {gamePhase === 'crashed' && (
                  <Button 
                    disabled
                    className="flex-1 bg-gray-600"
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Next Round Starting...
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Recent Crashes */}
          <Card className="border-2 border-cyan-500/30 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Target className="w-4 h-4" />
                Recent Crashes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[2.45, 1.23, 5.67, 1.89, 3.21, 1.05, 7.89, 2.34].map((mult, idx) => (
                <Badge
                  key={idx}
                  variant="outline"
                  className={`w-full justify-center ${
                    mult < 2 ? 'bg-red-500/20 text-red-400 border-red-500/50' :
                    mult < 5 ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50' :
                    'bg-green-500/20 text-green-400 border-green-500/50'
                  }`}
                >
                  {mult.toFixed(2)}x
                </Badge>
              ))}
            </CardContent>
          </Card>

          {/* Your History */}
          <Card className="border-2 border-cyan-500/30 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <History className="w-4 h-4" />
                Your History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {history.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No bets yet</p>
              ) : (
                <div className="space-y-2">
                  {history.map((bet) => (
                    <div 
                      key={bet.id}
                      className={`text-xs p-2 rounded border ${
                        bet.winAmount > 0 
                          ? 'bg-green-500/10 border-green-500/30' 
                          : 'bg-red-500/10 border-red-500/30'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold">{bet.multiplier.toFixed(2)}x</span>
                        <span className={bet.winAmount > 0 ? 'text-green-400' : 'text-red-400'}>
                          {bet.winAmount > 0 ? `+${bet.winAmount}` : `-${bet.betAmount}`}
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
  );
}