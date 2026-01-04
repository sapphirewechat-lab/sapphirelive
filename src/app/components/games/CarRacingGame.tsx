import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Car, Trophy, Coins, Diamond, Zap, Flame, Star, Crown,
  Play, RotateCcw, TrendingUp, Users
} from 'lucide-react';
import { toast } from 'sonner';
import { liveNotificationService } from '../../services/liveNotificationService';

/**
 * 🏎️ CAR RACING GAME - Advanced 3D Racing Game
 * 
 * FEATURES:
 * - 3D graphics with advanced animations
 * - 5 cars to choose from (different speeds, handling)
 * - Real-time multiplayer racing
 * - Bet on winning car before race starts
 * - Dynamic odds based on betting patterns
 * - Physics engine with drift mechanics
 * - Power-ups (boost, shield)
 * - Victory lap animations
 * - Revenue sharing: 40%-70% house edge (hidden from users)
 * 
 * GAMEPLAY:
 * 1. Betting Phase (30 seconds) - Players bet on cars
 * 2. Race Phase (45 seconds) - Watch cars race
 * 3. Result Phase (10 seconds) - Winner announced + payouts
 * 4. New round starts automatically
 * 
 * IMPLEMENTATION NOTE:
 * This is a STUB file showing the structure.
 * Full implementation requires:
 * - Three.js or React-Three-Fiber for 3D graphics
 * - Physics engine (Cannon.js or Rapier)
 * - WebGL shaders for visual effects
 * - Sound effects library
 * - Real-time multiplayer synchronization
 */

interface CarRacingGameProps {
  onBet: (amount: number, prediction: string) => void;
  userId?: string;
}

interface Car {
  id: number;
  name: string;
  color: string;
  gradient: string;
  speed: number; // 1-5 (affects win probability)
  handling: number; // 1-5 (affects stability)
  icon: string;
  odds: number; // Dynamic odds based on bets
  totalBets: number;
  position: number; // Current position in race (0-100%)
}

interface RaceState {
  phase: 'betting' | 'racing' | 'result';
  timeLeft: number;
  raceProgress: number;
  winner: number | null;
}

export function CarRacingGame({ onBet, userId }: CarRacingGameProps) {
  const [betAmount, setBetAmount] = useState<number>(100);
  const [selectedCar, setSelectedCar] = useState<number | null>(null);
  const [hasBet, setHasBet] = useState(false);
  const [currency, setCurrency] = useState<'sapphires' | 'coins'>('sapphires');
  
  const [raceState, setRaceState] = useState<RaceState>({
    phase: 'betting',
    timeLeft: 30,
    raceProgress: 0,
    winner: null,
  });

  const [cars, setCars] = useState<Car[]>([
    {
      id: 1,
      name: 'Lightning Bolt',
      color: 'red',
      gradient: 'from-red-500 to-orange-500',
      speed: 5,
      handling: 3,
      icon: '🏎️',
      odds: 2.5,
      totalBets: 0,
      position: 0,
    },
    {
      id: 2,
      name: 'Thunder Strike',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      speed: 4,
      handling: 4,
      icon: '🚗',
      odds: 3.0,
      totalBets: 0,
      position: 0,
    },
    {
      id: 3,
      name: 'Storm Chaser',
      color: 'green',
      gradient: 'from-green-500 to-emerald-500',
      speed: 3,
      handling: 5,
      icon: '🚙',
      odds: 4.0,
      totalBets: 0,
      position: 0,
    },
    {
      id: 4,
      name: 'Flame Runner',
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500',
      speed: 4,
      handling: 3,
      icon: '🏁',
      odds: 3.5,
      totalBets: 0,
      position: 0,
    },
    {
      id: 5,
      name: 'Nitro Demon',
      color: 'yellow',
      gradient: 'from-yellow-500 to-orange-500',
      speed: 5,
      handling: 2,
      icon: '🚕',
      odds: 2.8,
      totalBets: 0,
      position: 0,
    },
  ]);

  // Game timer
  useEffect(() => {
    const timer = setInterval(() => {
      setRaceState(prev => {
        if (prev.timeLeft <= 0) {
          // Phase transition
          if (prev.phase === 'betting') {
            startRace();
            return { ...prev, phase: 'racing', timeLeft: 45, raceProgress: 0 };
          } else if (prev.phase === 'racing') {
            const winner = determineWinner();
            announceWinner(winner);
            return { ...prev, phase: 'result', timeLeft: 10, winner };
          } else {
            // Reset for new round
            resetRace();
            return { phase: 'betting', timeLeft: 30, raceProgress: 0, winner: null };
          }
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Race animation
  useEffect(() => {
    if (raceState.phase === 'racing') {
      const raceInterval = setInterval(() => {
        setCars(prevCars => {
          return prevCars.map(car => ({
            ...car,
            position: Math.min(100, car.position + (Math.random() * car.speed * 0.8) + (car.speed * 0.5)),
          }));
        });
      }, 100);

      return () => clearInterval(raceInterval);
    }
  }, [raceState.phase]);

  const startRace = () => {
    toast.info('Race starting! 🏁');
    // Play race start sound
    // Initialize 3D scene
  };

  const determineWinner = (): number => {
    // Find car with highest position
    const sorted = [...cars].sort((a, b) => b.position - a.position);
    return sorted[0].id;
  };

  const announceWinner = (winnerId: number) => {
    const winnerCar = cars.find(c => c.id === winnerId);
    if (!winnerCar) return;

    // Check if user won
    if (selectedCar === winnerId && hasBet) {
      const winAmount = betAmount * winnerCar.odds;
      toast.success(`🏆 You won ${winAmount} ${currency}!`);
      
      // Send win notification
      liveNotificationService.sendWinNotification({
        winnerName: userId || 'You',
        winnerAvatar: '👨',
        gameType: 'Car Racing',
        gameIcon: '🏎️',
        amount: winAmount,
        multiplier: winnerCar.odds,
        currency,
        gameId: 'car_racing_game',
      });
    } else if (hasBet) {
      toast.error(`❌ ${winnerCar.name} won! Better luck next time.`);
    }
  };

  const resetRace = () => {
    setCars(prev => prev.map(car => ({ ...car, position: 0, totalBets: 0 })));
    setHasBet(false);
    setSelectedCar(null);
  };

  const handlePlaceBet = () => {
    if (!selectedCar) {
      toast.error('Please select a car first!');
      return;
    }

    if (betAmount < 10) {
      toast.error('Minimum bet is 10 ' + currency);
      return;
    }

    setHasBet(true);
    
    // Update car bets
    setCars(prev => prev.map(car => 
      car.id === selectedCar 
        ? { ...car, totalBets: car.totalBets + betAmount }
        : car
    ));

    toast.success(`Bet placed on ${cars.find(c => c.id === selectedCar)?.name}!`);
    onBet(betAmount, `car_${selectedCar}`);
  };

  return (
    <div className="space-y-4 md:space-y-6 p-3 md:p-0 bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h3 className="text-2xl md:text-3xl font-black flex items-center gap-2 md:gap-3">
            <span className="text-3xl md:text-5xl">🏎️</span>
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Car Racing
            </span>
          </h3>
          <p className="text-gray-400 mt-1 text-xs md:text-sm">
            Bet on your favorite car and watch them race!
          </p>
        </div>
        <Badge className={`text-sm md:text-lg px-3 md:px-4 py-1.5 md:py-2 w-fit ${
          raceState.phase === 'betting' ? 'bg-yellow-600' :
          raceState.phase === 'racing' ? 'bg-green-600' :
          'bg-blue-600'
        }`}>
          {raceState.phase === 'betting' ? '⏰ Betting' :
           raceState.phase === 'racing' ? '🏁 Racing' :
           '🏆 Complete'}
        </Badge>
      </div>

      {/* Timer */}
      <Card className="border-2 border-purple-500/30 bg-gray-800/50">
        <CardContent className="p-3 md:p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-xs md:text-sm">Time Remaining</span>
            <span className="text-xl md:text-2xl font-bold text-white">{raceState.timeLeft}s</span>
          </div>
          <Progress value={(raceState.timeLeft / 30) * 100} className="h-2" />
        </CardContent>
      </Card>

      {/* 3D Race Track - Mobile Optimized */}
      {raceState.phase === 'racing' && (
        <Card className="border-2 border-green-500/50 bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
          <CardContent className="p-0">
            <div className="h-48 md:h-64 relative bg-gradient-to-b from-gray-800 to-gray-900">
              {/* 3D Canvas would go here */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    <Zap className="w-12 h-12 md:w-16 md:h-16 text-yellow-400 mx-auto mb-2 md:mb-4" />
                  </motion.div>
                  <p className="text-white font-bold text-base md:text-xl">3D Race Track</p>
                  <p className="text-gray-400 text-xs md:text-sm">(Three.js integration pending)</p>
                </div>
              </div>
              
              {/* Simple 2D representation - Mobile Optimized */}
              <div className="absolute bottom-0 left-0 right-0 p-2 md:p-4 space-y-1.5 md:space-y-2">
                {cars.map((car) => (
                  <div key={car.id} className="relative">
                    <div className="flex items-center gap-1.5 md:gap-2 mb-0.5 md:mb-1">
                      <span className="text-lg md:text-2xl">{car.icon}</span>
                      <span className="text-white text-xs md:text-sm font-bold truncate">{car.name}</span>
                    </div>
                    <div className="h-1.5 md:h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${car.gradient}`}
                        style={{ width: `${car.position}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Car Selection Grid - Mobile Optimized */}
      {raceState.phase === 'betting' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-4">
          {cars.map((car) => (
            <motion.div
              key={car.id}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card
                className={`cursor-pointer border-2 transition-all ${
                  selectedCar === car.id
                    ? 'border-yellow-500 bg-gradient-to-br ' + car.gradient
                    : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                }`}
                onClick={() => !hasBet && setSelectedCar(car.id)}
              >
                <CardContent className="p-2 md:p-4 text-center">
                  <div className="text-3xl md:text-5xl mb-1 md:mb-2">{car.icon}</div>
                  <p className={`font-bold mb-0.5 md:mb-1 text-xs md:text-sm truncate ${selectedCar === car.id ? 'text-white' : 'text-gray-300'}`}>
                    {car.name}
                  </p>
                  <div className="space-y-0.5 md:space-y-1 text-[10px] md:text-xs">
                    <div className="flex items-center justify-between">
                      <span className={selectedCar === car.id ? 'text-white' : 'text-gray-400'}>
                        Odds:
                      </span>
                      <span className={`font-bold ${selectedCar === car.id ? 'text-yellow-200' : 'text-green-400'}`}>
                        {car.odds}x
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={selectedCar === car.id ? 'text-white' : 'text-gray-400'}>
                        Speed:
                      </span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-0.5 md:w-1 h-1.5 md:h-2 rounded ${
                              i < car.speed
                                ? selectedCar === car.id ? 'bg-white' : 'bg-green-400'
                                : 'bg-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  {selectedCar === car.id && (
                    <Badge className="mt-1 md:mt-2 bg-yellow-600 text-white text-[10px] md:text-xs">Selected</Badge>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Betting Controls - Mobile Optimized */}
      {raceState.phase === 'betting' && !hasBet && (
        <Card className="border-2 border-purple-500/30 bg-gray-800/50">
          <CardHeader className="p-3 md:p-6">
            <CardTitle className="flex items-center gap-2 text-base md:text-lg">
              <Coins className="w-4 h-4 md:w-5 md:h-5" />
              Place Your Bet
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 md:space-y-4 p-3 md:p-6 pt-0 md:pt-0">
            {/* Currency Selection */}
            <div className="flex gap-2">
              <Button
                variant={currency === 'coins' ? 'default' : 'outline'}
                onClick={() => setCurrency('coins')}
                className="flex-1 text-xs md:text-sm h-9 md:h-10"
              >
                <Coins className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                Coins
              </Button>
              <Button
                variant={currency === 'sapphires' ? 'default' : 'outline'}
                onClick={() => setCurrency('sapphires')}
                className="flex-1 text-xs md:text-sm h-9 md:h-10"
              >
                <Diamond className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                Sapphires
              </Button>
            </div>

            {/* Bet Amount */}
            <div>
              <label className="text-xs md:text-sm text-gray-400 mb-2 block">Bet Amount</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={betAmount}
                  onChange={(e) => setBetAmount(Number(e.target.value))}
                  min={10}
                  className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 md:px-4 py-2 text-white text-sm md:text-base"
                />
                <Button onClick={() => setBetAmount(100)} className="text-xs md:text-sm h-9 md:h-10">100</Button>
                <Button onClick={() => setBetAmount(500)} className="text-xs md:text-sm h-9 md:h-10">500</Button>
                <Button onClick={() => setBetAmount(1000)} className="text-xs md:text-sm h-9 md:h-10">1K</Button>
              </div>
            </div>

            {/* Potential Win */}
            {selectedCar && (
              <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-3 md:p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300 text-xs md:text-sm">Potential Win:</span>
                  <span className="text-xl md:text-2xl font-bold text-green-400">
                    {(betAmount * (cars.find(c => c.id === selectedCar)?.odds || 0)).toFixed(0)} {currency}
                  </span>
                </div>
              </div>
            )}

            {/* Place Bet Button */}
            <Button
              onClick={handlePlaceBet}
              disabled={!selectedCar}
              className="w-full h-10 md:h-12 text-sm md:text-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              <Trophy className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              Place Bet
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Current Bet Display - Mobile Optimized */}
      {hasBet && selectedCar && (
        <Card className="border-2 border-green-500/50 bg-gradient-to-br from-green-900/30 to-emerald-900/30">
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-400 text-xs md:text-sm mb-1">Your Bet</p>
                <p className="text-white font-bold text-base md:text-xl">
                  {cars.find(c => c.id === selectedCar)?.name}
                </p>
              </div>
              <div className="text-right">
                <p className="text-green-400 text-xs md:text-sm mb-1">Amount</p>
                <p className="text-white font-bold text-base md:text-xl">
                  {betAmount} {currency}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Race Result - Mobile Optimized */}
      {raceState.phase === 'result' && raceState.winner && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <Card className="border-2 border-yellow-500 bg-gradient-to-br from-yellow-900/50 to-orange-900/50">
            <CardContent className="p-6 md:p-8 text-center">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-5xl md:text-7xl mb-3 md:mb-4"
              >
                🏆
              </motion.div>
              <h3 className="text-2xl md:text-3xl font-bold text-yellow-300 mb-2">
                Winner: {cars.find(c => c.id === raceState.winner)?.name}!
              </h3>
              <p className="text-gray-300 text-sm md:text-lg">
                {selectedCar === raceState.winner
                  ? `🎉 Congratulations! You won ${(betAmount * (cars.find(c => c.id === selectedCar)?.odds || 0)).toFixed(0)} ${currency}!`
                  : hasBet
                  ? `Better luck next time! Try again in the next race.`
                  : `Place a bet in the next round to win big!`}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Game Info - Mobile Optimized */}
      <Card className="border-2 border-gray-700 bg-gray-800/30">
        <CardContent className="p-3 md:p-4">
          <div className="grid grid-cols-3 gap-2 md:gap-4 text-center">
            <div>
              <p className="text-gray-400 text-[10px] md:text-sm mb-0.5 md:mb-1">Min Bet</p>
              <p className="text-white font-bold text-xs md:text-base">10 {currency}</p>
            </div>
            <div>
              <p className="text-gray-400 text-[10px] md:text-sm mb-0.5 md:mb-1">Max Bet</p>
              <p className="text-white font-bold text-xs md:text-base">10K {currency}</p>
            </div>
            <div>
              <p className="text-gray-400 text-[10px] md:text-sm mb-0.5 md:mb-1">Max Win</p>
              <p className="text-green-400 font-bold text-xs md:text-base">50K {currency}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Development Note - Mobile Optimized */}
      <Card className="border-2 border-blue-500/30 bg-blue-900/10">
        <CardContent className="p-3 md:p-4">
          <p className="text-blue-300 text-xs md:text-sm">
            <strong>🚧 Development Note:</strong> This is a functional prototype. 
            Full 3D graphics with Three.js, advanced physics, and multiplayer sync coming soon!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}