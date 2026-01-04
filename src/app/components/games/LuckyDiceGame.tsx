import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import {
  Dices,
  Users,
  Clock,
  Coins,
  Diamond,
  TrendingUp,
  ArrowLeft,
  Flame,
  Trophy,
  Target,
  Zap,
} from 'lucide-react';
import { gameHostingService, GameRoom } from '../../services/gameHosting';
import { toast } from 'sonner';

interface LuckyDiceGameProps {
  room: GameRoom;
  userId: string;
  userName: string;
  userRole: 'user' | 'agent';
  onBack: () => void;
}

export function LuckyDiceGame({ room, userId, userName, userRole, onBack }: LuckyDiceGameProps) {
  const [betAmount, setBetAmount] = useState('');
  const [predictionType, setPredictionType] = useState<'exact' | 'range' | 'oddEven'>('exact');
  const [exactValue, setExactValue] = useState(7);
  const [rangeMin, setRangeMin] = useState(2);
  const [rangeMax, setRangeMax] = useState(6);
  const [oddEvenValue, setOddEvenValue] = useState<'odd' | 'even'>('even');
  const [remainingTime, setRemainingTime] = useState(0);
  const [dice1, setDice1] = useState(1);
  const [dice2, setDice2] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const end = new Date(room.bettingEndTime).getTime();
      const remaining = Math.max(0, Math.floor((end - now) / 1000));
      setRemainingTime(remaining);

      // Check if game ended
      if (remaining === 0 && room.status === 'betting') {
        setTimeout(() => {
          playGame();
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [room]);

  const playGame = async () => {
    setIsRolling(true);
    
    // Animate dice rolling
    const rollInterval = setInterval(() => {
      setDice1(Math.floor(Math.random() * 6) + 1);
      setDice2(Math.floor(Math.random() * 6) + 1);
    }, 100);

    setTimeout(async () => {
      clearInterval(rollInterval);
      
      const gameResult = await gameHostingService.executeGame(room.id);
      if (gameResult) {
        setDice1(gameResult.outcome.dice1);
        setDice2(gameResult.outcome.dice2);
        setResult(gameResult);
        
        const userPayout = room.payouts.find(p => p.userId === userId);
        if (userPayout) {
          toast.success('You Won!', {
            description: `+${userPayout.amount} ${room.currency}`,
          });
        } else {
          toast.error('Better Luck Next Time!');
        }
      }
      
      setIsRolling(false);
    }, 3000);
  };

  const handlePlaceBet = () => {
    const amount = parseInt(betAmount);
    
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid bet amount');
      return;
    }

    let prediction;
    if (predictionType === 'exact') {
      prediction = { type: 'exact', value: exactValue };
    } else if (predictionType === 'range') {
      prediction = { type: 'range', min: rangeMin, max: rangeMax };
    } else {
      prediction = { type: 'oddEven', value: oddEvenValue };
    }

    const result = gameHostingService.placeBet(
      room.id,
      userId,
      userName,
      userRole,
      amount,
      prediction
    );

    if (result.success) {
      toast.success('Bet Placed!', {
        description: `${amount} ${room.currency} on ${predictionType}`,
      });
      setBetAmount('');
    } else {
      toast.error(result.message);
    }
  };

  const isLate = remainingTime === 0;
  const userBets = room.bets.filter(b => b.userId === userId);
  const totalUserBet = userBets.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="space-y-4 md:space-y-6 p-3 md:p-0 bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="bg-gray-800 hover:bg-gray-700">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-white">
            <Dices className="w-6 h-6 md:w-7 md:h-7 text-red-600" />
            Lucky Dice
          </h2>
          <p className="text-xs md:text-sm text-gray-400">
            Hosted by {room.hostBot.name} {room.hostBot.avatar}
          </p>
        </div>
        <Badge className="px-4 py-2 text-lg">
          Round #{room.currentRound}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Game Board */}
        <div className="lg:col-span-2 space-y-6">
          {/* Timer & Status - HIDDEN */}
          {/* <Card className={isLate ? 'border-orange-300 bg-orange-50' : ''}>
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Time Remaining
                  </span>
                  <span className={`text-3xl font-bold ${
                    remainingTime <= 5 ? 'text-red-600 animate-pulse' : ''
                  }`}>
                    {Math.floor(remainingTime / 60)}:{(remainingTime % 60).toString().padStart(2, '0')}
                  </span>
                </div>
                <Progress 
                  value={(remainingTime / room.timeSlotDuration) * 100} 
                  className="h-3"
                />
                {isLate && (
                  <div className="bg-orange-200 text-orange-900 p-3 rounded-lg text-center font-semibold flex items-center justify-center gap-2">
                    <Flame className="w-5 h-5" />
                    Late Betting - 100% to House
                  </div>
                )}
              </div>
            </CardContent>
          </Card> */}

          {/* Dice Display */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-8 py-12">
                <motion.div
                  animate={isRolling ? { rotate: 360 } : {}}
                  transition={{ duration: 0.3, repeat: isRolling ? Infinity : 0 }}
                  className="w-32 h-32 bg-gradient-to-br from-red-500 to-pink-500 rounded-3xl shadow-2xl flex items-center justify-center text-white text-6xl font-bold"
                >
                  {dice1}
                </motion.div>
                <motion.div
                  animate={isRolling ? { rotate: -360 } : {}}
                  transition={{ duration: 0.3, repeat: isRolling ? Infinity : 0 }}
                  className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl shadow-2xl flex items-center justify-center text-white text-6xl font-bold"
                >
                  {dice2}
                </motion.div>
              </div>
              
              {!isRolling && result && (
                <div className="text-center mt-6">
                  <p className="text-gray-600 mb-2">Result</p>
                  <p className="text-5xl font-bold text-purple-600">
                    {dice1 + dice2}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Prize Pool */}
          <Card className="bg-gradient-to-r from-yellow-50 to-orange-50">
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                  <p className="text-sm text-gray-600">Prize Pool</p>
                  <p className="text-2xl font-bold text-yellow-900">
                    {room.totalBetAmount}
                  </p>
                  <p className="text-xs text-gray-500">{room.currency}</p>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-sm text-gray-600">Players</p>
                  <p className="text-2xl font-bold text-blue-900">
                    {room.players.length}
                  </p>
                  <p className="text-xs text-gray-500">/ {room.maxPlayers}</p>
                </div>
                <div className="text-center">
                  <Target className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <p className="text-sm text-gray-600">House Edge</p>
                  <p className="text-2xl font-bold text-purple-900">
                    {(room.systemCommission * 100).toFixed(0)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Betting Panel */}
        <div className="space-y-6">
          {/* Bet Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Place Your Bet</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Prediction Type */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Prediction Type</label>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    variant={predictionType === 'exact' ? 'default' : 'outline'}
                    onClick={() => setPredictionType('exact')}
                    className="text-xs"
                  >
                    Exact
                    <br />
                    (6x)
                  </Button>
                  <Button
                    variant={predictionType === 'range' ? 'default' : 'outline'}
                    onClick={() => setPredictionType('range')}
                    className="text-xs"
                  >
                    Range
                    <br />
                    (2x)
                  </Button>
                  <Button
                    variant={predictionType === 'oddEven' ? 'default' : 'outline'}
                    onClick={() => setPredictionType('oddEven')}
                    className="text-xs"
                  >
                    Odd/Even
                    <br />
                    (1.95x)
                  </Button>
                </div>
              </div>

              {/* Exact Number */}
              {predictionType === 'exact' && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Exact Sum (2-12)
                  </label>
                  <div className="grid grid-cols-6 gap-2">
                    {[2,3,4,5,6,7,8,9,10,11,12].map(num => (
                      <Button
                        key={num}
                        variant={exactValue === num ? 'default' : 'outline'}
                        onClick={() => setExactValue(num)}
                        size="sm"
                      >
                        {num}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Range */}
              {predictionType === 'range' && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Range Selection</label>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant={rangeMin === 2 && rangeMax === 6 ? 'default' : 'outline'}
                      onClick={() => { setRangeMin(2); setRangeMax(6); }}
                    >
                      Low (2-6)
                    </Button>
                    <Button
                      variant={rangeMin === 8 && rangeMax === 12 ? 'default' : 'outline'}
                      onClick={() => { setRangeMin(8); setRangeMax(12); }}
                    >
                      High (8-12)
                    </Button>
                  </div>
                </div>
              )}

              {/* Odd/Even */}
              {predictionType === 'oddEven' && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Odd or Even</label>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant={oddEvenValue === 'odd' ? 'default' : 'outline'}
                      onClick={() => setOddEvenValue('odd')}
                    >
                      Odd
                    </Button>
                    <Button
                      variant={oddEvenValue === 'even' ? 'default' : 'outline'}
                      onClick={() => setOddEvenValue('even')}
                    >
                      Even
                    </Button>
                  </div>
                </div>
              )}

              {/* Bet Amount */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Bet Amount ({room.currency})
                </label>
                <Input
                  type="number"
                  value={betAmount}
                  onChange={(e) => setBetAmount(e.target.value)}
                  placeholder="Enter amount"
                  min={10}
                  max={10000}
                />
                <p className="text-xs text-gray-500">
                  Min: 10 • Max: 10,000
                </p>
              </div>

              {/* Place Bet Button */}
              <Button
                onClick={handlePlaceBet}
                disabled={!betAmount || isRolling}
                className={`w-full h-12 text-lg font-semibold ${
                  isLate 
                    ? 'bg-orange-600 hover:bg-orange-700' 
                    : 'bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700'
                }`}
              >
                {isLate ? '⚠️ Place Late Bet' : '🎲 Place Bet'}
              </Button>
            </CardContent>
          </Card>

          {/* Your Bets */}
          {userBets.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Your Bets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Bet:</span>
                    <span className="font-bold">{totalUserBet} {room.currency}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Number of Bets:</span>
                    <span className="font-bold">{userBets.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Players List */}
          <Card>
            <CardHeader>
              <CardTitle>Active Players ({room.players.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {room.players.map(player => (
                  <div key={player.userId} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {player.userName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{player.userName}</p>
                        <p className="text-xs text-gray-500">{player.role}</p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold">{player.totalBet}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}