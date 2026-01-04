import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { 
  TrendingUp, TrendingDown, Trophy, Target, Play, RotateCcw,
  ArrowUp, ArrowDown, Equal, Zap, History, Diamond
} from 'lucide-react';
import { toast } from 'sonner';
import { liveNotificationService } from '../../services/liveNotificationService';

/**
 * 🗼 HI-LO TOWER - Prediction Climb Game
 * 
 * GAMEPLAY:
 * - Player starts at bottom of 10-level tower
 * - Each level shows a number (1-100)
 * - Predict if next number will be Higher, Lower, or Equal
 * - Correct prediction = climb one level + multiplier increases
 * - Wrong prediction = lose everything
 * - Can cash out any time with current multiplier
 * 
 * MULTIPLIERS:
 * - Level 1: 1.2x
 * - Level 5: 3x
 * - Level 10: 10x
 * 
 * FEATURES:
 * - Progressive multiplier
 * - Cash out option
 * - Risk/reward balance
 */

interface HiLoTowerProps {
  onBet?: (amount: number, prediction: string) => void;
  userId?: string;
}

type Prediction = 'higher' | 'lower' | 'equal';

interface GameState {
  level: number;
  currentNumber: number;
  nextNumber: number | null;
  multiplier: number;
  isPlaying: boolean;
  hasWon: boolean;
}

const LEVEL_MULTIPLIERS = [
  1.2,  // Level 1
  1.5,  // Level 2
  2.0,  // Level 3
  2.5,  // Level 4
  3.0,  // Level 5
  4.0,  // Level 6
  5.0,  // Level 7
  6.5,  // Level 8
  8.0,  // Level 9
  10.0, // Level 10
];

export function HiLoTowerGame({ onBet, userId }: HiLoTowerProps) {
  const [betAmount, setBetAmount] = useState<number>(100);
  const [gameState, setGameState] = useState<GameState>({
    level: 0,
    currentNumber: 0,
    nextNumber: null,
    multiplier: 1.0,
    isPlaying: false,
    hasWon: false,
  });
  const [history, setHistory] = useState<{ level: number; win: number }[]>([]);
  const [isRevealing, setIsRevealing] = useState(false);

  const startGame = () => {
    if (betAmount < 10) {
      toast.error('Minimum bet is 10 Sapphires!');
      return;
    }

    const firstNumber = Math.floor(Math.random() * 100) + 1;
    
    setGameState({
      level: 0,
      currentNumber: firstNumber,
      nextNumber: null,
      multiplier: 1.0,
      isPlaying: true,
      hasWon: false,
    });

    onBet?.(betAmount, 'hilo-tower');
    toast.success('Game started! Predict the next number.');
  };

  const makePrediction = (prediction: Prediction) => {
    if (isRevealing || !gameState.isPlaying) return;

    setIsRevealing(true);
    const nextNumber = Math.floor(Math.random() * 100) + 1;
    
    setGameState(prev => ({ ...prev, nextNumber }));

    setTimeout(() => {
      let isCorrect = false;
      
      if (prediction === 'higher' && nextNumber > gameState.currentNumber) isCorrect = true;
      if (prediction === 'lower' && nextNumber < gameState.currentNumber) isCorrect = true;
      if (prediction === 'equal' && nextNumber === gameState.currentNumber) isCorrect = true;

      if (isCorrect) {
        const newLevel = gameState.level + 1;
        const newMultiplier = LEVEL_MULTIPLIERS[newLevel];

        if (newLevel >= 10) {
          // Won the tower!
          handleWin(newMultiplier);
        } else {
          setGameState({
            ...gameState,
            level: newLevel,
            currentNumber: nextNumber,
            nextNumber: null,
            multiplier: newMultiplier,
          });
          toast.success(`Correct! Level ${newLevel + 1} - ${newMultiplier.toFixed(1)}x`);
        }
      } else {
        // Lost
        setGameState({
          ...gameState,
          isPlaying: false,
          nextNumber,
        });
        toast.error('Wrong prediction! You lost.');
        setHistory(prev => [{ level: gameState.level, win: 0 }, ...prev].slice(0, 10));
      }

      setIsRevealing(false);
    }, 1500);
  };

  const handleCashOut = () => {
    if (!gameState.isPlaying || gameState.level === 0) return;
    
    const winAmount = Math.floor(betAmount * gameState.multiplier);
    handleWin(gameState.multiplier);
  };

  const handleWin = (multiplier: number) => {
    const winAmount = Math.floor(betAmount * multiplier);
    
    setGameState(prev => ({
      ...prev,
      isPlaying: false,
      hasWon: true,
    }));

    toast.success(`Cashed out! Won ${winAmount} Sapphires! 🎉`);
    setHistory(prev => [{ level: gameState.level, win: winAmount }, ...prev].slice(0, 10));

    if (winAmount >= 1000) {
      liveNotificationService.sendWinNotification({
        winnerName: userId || 'You',
        winnerAvatar: '🎉',
        gameType: 'Hi-Lo Tower',
        gameIcon: '🎯',
        amount: winAmount,
        multiplier: multiplier,
        currency: 'sapphires',
        gameId: 'hilo-tower-game',
      });
    }
  };

  const reset = () => {
    setGameState({
      level: 0,
      currentNumber: 0,
      nextNumber: null,
      multiplier: 1.0,
      isPlaying: false,
      hasWon: false,
    });
  };

  return (
    <div className="space-y-4 md:space-y-6 p-3 md:p-0 bg-gray-900 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Main Game Area */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          {/* Tower Display */}
          <Card className="border-2 border-indigo-500/30 bg-gradient-to-br from-gray-900 to-gray-800">
            <CardContent className="p-4 md:p-6">
              <div className="space-y-2">
                {/* Tower Levels (reversed for bottom to top) */}
                {[...Array(10)].map((_, idx) => {
                  const level = 9 - idx;
                  const isActive = gameState.level === level && gameState.isPlaying;
                  const isPassed = gameState.level > level;
                  const multiplier = LEVEL_MULTIPLIERS[level];

                  return (
                    <motion.div
                      key={level}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`
                        relative h-12 rounded-lg border-2 flex items-center px-4
                        ${isActive ? 'bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-400 shadow-lg shadow-indigo-500/50' :
                          isPassed ? 'bg-green-500/20 border-green-500/50' :
                          'bg-gray-800/50 border-gray-700/50'}
                      `}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="h-6 px-2">
                            Lvl {level + 1}
                          </Badge>
                          {isActive && (
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            >
                              <Target className="w-4 h-4 text-white" />
                            </motion.div>
                          )}
                          {isPassed && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                            >
                              <Zap className="w-4 h-4 text-green-400" />
                            </motion.div>
                          )}
                        </div>
                        <span className="font-bold text-white">{multiplier.toFixed(1)}x</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Current Number Display */}
              {gameState.isPlaying && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mt-6 text-center"
                >
                  <p className="text-sm text-gray-400 mb-2">Current Number</p>
                  <div className="text-6xl font-black text-white mb-4">
                    {gameState.currentNumber}
                  </div>

                  {isRevealing && gameState.nextNumber && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-4xl font-bold text-cyan-400"
                    >
                      → {gameState.nextNumber}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </CardContent>
          </Card>

          {/* Controls */}
          <Card className="border-2 border-indigo-500/30 bg-gray-800/50">
            <CardContent className="p-4 space-y-4">
              {!gameState.isPlaying && (
                <>
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Bet Amount</label>
                    <Input
                      type="number"
                      value={betAmount}
                      onChange={(e) => setBetAmount(Number(e.target.value))}
                      min={10}
                    />
                    <div className="flex gap-2 mt-2">
                      {[50, 100, 500, 1000].map(amount => (
                        <Button 
                          key={amount}
                          size="sm" 
                          variant="outline" 
                          onClick={() => setBetAmount(amount)}
                          className="flex-1 h-8 text-xs"
                        >
                          {amount}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={startGame}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 h-12"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Start Climbing
                  </Button>
                </>
              )}

              {gameState.isPlaying && (
                <>
                  <div className="text-center mb-4">
                    <p className="text-sm text-gray-400">Current Multiplier</p>
                    <p className="text-3xl font-black text-white">{gameState.multiplier.toFixed(1)}x</p>
                    <p className="text-sm text-green-400">Potential Win: {Math.floor(betAmount * gameState.multiplier)} Sapphires</p>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <Button
                      onClick={() => makePrediction('lower')}
                      disabled={isRevealing}
                      className="bg-gradient-to-br from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700"
                    >
                      <ArrowDown className="w-5 h-5 mr-2" />
                      Lower
                    </Button>

                    <Button
                      onClick={() => makePrediction('equal')}
                      disabled={isRevealing}
                      className="bg-gradient-to-br from-yellow-600 to-amber-600 hover:from-yellow-700 hover:to-amber-700"
                    >
                      <Equal className="w-5 h-5 mr-2" />
                      Equal
                    </Button>

                    <Button
                      onClick={() => makePrediction('higher')}
                      disabled={isRevealing}
                      className="bg-gradient-to-br from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      <ArrowUp className="w-5 h-5 mr-2" />
                      Higher
                    </Button>
                  </div>

                  {gameState.level > 0 && (
                    <Button
                      onClick={handleCashOut}
                      disabled={isRevealing}
                      variant="outline"
                      className="w-full border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/20"
                    >
                      <Trophy className="w-5 h-5 mr-2" />
                      Cash Out {Math.floor(betAmount * gameState.multiplier)} Sapphires
                    </Button>
                  )}
                </>
              )}

              {!gameState.isPlaying && gameState.level > 0 && (
                <Button
                  onClick={reset}
                  variant="outline"
                  className="w-full"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Play Again
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Multipliers */}
          <Card className="border-2 border-indigo-500/30 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                Level Multipliers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {LEVEL_MULTIPLIERS.map((mult, idx) => (
                <div key={idx} className="flex justify-between text-xs">
                  <span className="text-gray-400">Level {idx + 1}</span>
                  <Badge 
                    variant="outline" 
                    className={`
                      ${idx >= 7 ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50' :
                        idx >= 4 ? 'bg-green-500/20 text-green-400 border-green-500/50' :
                        'bg-indigo-500/20 text-indigo-400 border-indigo-500/50'}
                    `}
                  >
                    {mult.toFixed(1)}x
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* History */}
          <Card className="border-2 border-indigo-500/30 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <History className="w-4 h-4" />
                Game History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {history.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No games yet</p>
              ) : (
                <div className="space-y-2">
                  {history.map((game, idx) => (
                    <div 
                      key={idx}
                      className={`text-xs p-2 rounded border ${
                        game.win > 0 
                          ? 'bg-green-500/10 border-green-500/30' 
                          : 'bg-red-500/10 border-red-500/30'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Level {game.level + 1}</span>
                        <span className={game.win > 0 ? 'text-green-400 font-bold' : 'text-red-400'}>
                          {game.win > 0 ? `+${game.win}` : 'Lost'}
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