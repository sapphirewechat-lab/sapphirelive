import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import {
  Dices,
  Users,
  Clock,
  Coins,
  Trophy,
  ArrowLeft,
  Flame,
  Target,
  Zap,
  Play,
  Crown,
} from 'lucide-react';
import { gameHostingService, GameRoom } from '../../services/gameHosting';
import { toast } from 'sonner';

interface EnhancedLuckyDiceGameProps {
  room: GameRoom;
  userId: string;
  userName: string;
  userRole: 'user' | 'agent';
  onBack: () => void;
}

export function EnhancedLuckyDiceGame({ room, userId, userName, userRole, onBack }: EnhancedLuckyDiceGameProps) {
  const [betAmount, setBetAmount] = useState('');
  const [predictionType, setPredictionType] = useState<'exact' | 'range' | 'oddEven'>('exact');
  const [exactValue, setExactValue] = useState(7);
  const [rangeType, setRangeType] = useState<'low' | 'high'>('low');
  const [oddEvenValue, setOddEvenValue] = useState<'odd' | 'even'>('even');
  const [remainingTime, setRemainingTime] = useState(0);
  const [dice1, setDice1] = useState(1);
  const [dice2, setDice2] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [livePlayers, setLivePlayers] = useState<any[]>([]);
  const [recentBets, setRecentBets] = useState<any[]>([]);

  useEffect(() => {
    // Simulate live players
    const mockPlayers = [
      { id: '1', name: 'Player_123', avatar: '👤', role: 'user', bet: 50 },
      { id: '2', name: 'Agent_Sarah', avatar: '👩', role: 'agent', bet: 200 },
      { id: '3', name: 'Lucky_777', avatar: '🎲', role: 'user', bet: 100 },
      { id: '4', name: 'Agent_Mike', avatar: '👨', role: 'agent', bet: 150 },
      { id: '5', name: 'ProGamer', avatar: '🎮', role: 'user', bet: 75 },
    ];
    setLivePlayers(mockPlayers);

    // Simulate recent bets
    const interval = setInterval(() => {
      if (remainingTime > 0) {
        const randomPlayer = mockPlayers[Math.floor(Math.random() * mockPlayers.length)];
        const randomAmount = [10, 20, 50, 100, 200][Math.floor(Math.random() * 5)];
        setRecentBets(prev => [{
          id: Date.now(),
          player: randomPlayer.name,
          amount: randomAmount,
          prediction: ['Exact 7', 'Low', 'High', 'Odd', 'Even'][Math.floor(Math.random() * 5)],
          timestamp: new Date(),
        }, ...prev].slice(0, 10));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [remainingTime]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const end = new Date(room.bettingEndTime).getTime();
      const remaining = Math.max(0, Math.floor((end - now) / 1000));
      setRemainingTime(remaining);

      if (remaining === 0 && room.status === 'betting' && !isRolling) {
        setTimeout(() => {
          playGame();
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [room, isRolling]);

  const playGame = async () => {
    setIsRolling(true);
    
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
          toast.success('🎉 You Won!', {
            description: `+${userPayout.amount} ${room.currency}`,
          });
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
      prediction = rangeType === 'low' 
        ? { type: 'range', min: 2, max: 6 }
        : { type: 'range', min: 8, max: 12 };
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
      toast.success('✅ Bet Placed!');
      setBetAmount('');
    } else {
      toast.error(result.message);
    }
  };

  const isLate = remainingTime === 0;
  const userBets = room.bets.filter(b => b.userId === userId);
  const totalUserBet = userBets.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="space-y-4 md:space-y-6 p-3 md:p-0 bg-gray-900 min-h-screen text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur border-b border-red-500/30">
        <div className="flex items-center justify-between p-4">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="text-white hover:bg-red-500/20"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          <div className="flex-1 text-center">
            <h2 className="font-bold text-lg flex items-center justify-center gap-2">
              <Dices className="w-5 h-5 text-red-400" />
              Lucky Dice
            </h2>
            <p className="text-xs text-gray-400">Round #{room.currentRound}</p>
          </div>

          <Badge className="bg-red-600">
            <Flame className="w-3 h-3 mr-1" />
            Live
          </Badge>
        </div>

        {/* Timer - HIDDEN */}
        {/* {!isRolling && (
          <div className="px-4 pb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400 flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {isLate ? 'Late Betting' : 'Betting Time'}
              </span>
              <span className={`text-lg font-bold ${
                remainingTime <= 5 ? 'text-red-400 animate-pulse' : 'text-red-400'
              }`}>
                {Math.floor(remainingTime / 60)}:{(remainingTime % 60).toString().padStart(2, '0')}
              </span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div 
                className={`h-full ${isLate ? 'bg-orange-500' : 'bg-red-500'}`}
                style={{ width: `${(remainingTime / 30) * 100}%` }}
              />
            </div>
            {isLate && (
              <p className="text-xs text-orange-400 mt-1 text-center">
                ⚠️ Late bets = 100% to house
              </p>
            )}
          </div>
        )} */}
      </div>

      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card className="bg-gradient-to-br from-yellow-600 to-orange-600 border-0 text-white">
            <CardContent className="p-4 text-center">
              <Trophy className="w-6 h-6 mx-auto mb-2" />
              <p className="text-2xl font-bold">{room.totalBetAmount}</p>
              <p className="text-xs opacity-80">Prize Pool</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-600 to-blue-800 border-0 text-white">
            <CardContent className="p-4 text-center">
              <Users className="w-6 h-6 mx-auto mb-2" />
              <p className="text-2xl font-bold">{room.players.length}</p>
              <p className="text-xs opacity-80">Players</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-600 to-purple-800 border-0 text-white">
            <CardContent className="p-4 text-center">
              <Target className="w-6 h-6 mx-auto mb-2" />
              <p className="text-2xl font-bold">{(room.systemCommission * 100).toFixed(0)}%</p>
              <p className="text-xs opacity-80">House Edge</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Dice Display */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gray-800/50 backdrop-blur border-red-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center gap-8 py-16">
                  <motion.div
                    animate={isRolling ? { 
                      rotateX: 360,
                      rotateY: 360,
                    } : {}}
                    transition={{ 
                      duration: 0.5,
                      repeat: isRolling ? Infinity : 0,
                      ease: 'linear',
                    }}
                    className="relative"
                  >
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl shadow-2xl flex items-center justify-center text-white text-5xl md:text-6xl font-bold border-4 border-red-300">
                      {dice1}
                    </div>
                  </motion.div>

                  <motion.div
                    animate={isRolling ? { 
                      rotateX: -360,
                      rotateY: -360,
                    } : {}}
                    transition={{ 
                      duration: 0.5,
                      repeat: isRolling ? Infinity : 0,
                      ease: 'linear',
                    }}
                    className="relative"
                  >
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl shadow-2xl flex items-center justify-center text-white text-5xl md:text-6xl font-bold border-4 border-blue-300">
                      {dice2}
                    </div>
                  </motion.div>
                </div>
                
                {!isRolling && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <p className="text-gray-400 mb-2 text-sm">Total</p>
                    <p className="text-6xl font-bold bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">
                      {dice1 + dice2}
                    </p>
                  </motion.div>
                )}

                {isRolling && (
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-400 animate-pulse">
                      🎲 Rolling...
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Betting Panel */}
            {!isRolling && (
              <Card className="bg-gray-800/50 backdrop-blur border-red-500/30">
                <CardContent className="pt-6 space-y-4">
                  {/* Prediction Type */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { type: 'exact', label: 'Exact', payout: '6x', icon: '🎯' },
                      { type: 'range', label: 'Range', payout: '2x', icon: '📊' },
                      { type: 'oddEven', label: 'Odd/Even', payout: '1.95x', icon: '⚖️' },
                    ].map(option => (
                      <Button
                        key={option.type}
                        variant={predictionType === option.type ? 'default' : 'outline'}
                        onClick={() => setPredictionType(option.type as any)}
                        className={`h-16 flex flex-col ${
                          predictionType === option.type
                            ? 'bg-gradient-to-r from-red-600 to-pink-600 border-0'
                            : 'bg-gray-900/50 border-gray-700'
                        }`}
                      >
                        <span className="text-xl mb-1">{option.icon}</span>
                        <span className="text-xs">{option.label}</span>
                        <span className="text-xs text-yellow-400">{option.payout}</span>
                      </Button>
                    ))}
                  </div>

                  {/* Exact */}
                  {predictionType === 'exact' && (
                    <div className="grid grid-cols-6 gap-2">
                      {[2,3,4,5,6,7,8,9,10,11,12].map(num => (
                        <Button
                          key={num}
                          variant={exactValue === num ? 'default' : 'outline'}
                          onClick={() => setExactValue(num)}
                          className={exactValue === num 
                            ? 'bg-gradient-to-r from-red-600 to-pink-600 border-0'
                            : 'bg-gray-900/50 border-gray-700'
                          }
                        >
                          {num}
                        </Button>
                      ))}
                    </div>
                  )}

                  {/* Range */}
                  {predictionType === 'range' && (
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant={rangeType === 'low' ? 'default' : 'outline'}
                        onClick={() => setRangeType('low')}
                        className={`h-16 ${
                          rangeType === 'low'
                            ? 'bg-gradient-to-r from-red-600 to-pink-600 border-0'
                            : 'bg-gray-900/50 border-gray-700'
                        }`}
                      >
                        <div>
                          <p className="font-bold">Low (2-6)</p>
                          <p className="text-xs text-yellow-400">2x payout</p>
                        </div>
                      </Button>
                      <Button
                        variant={rangeType === 'high' ? 'default' : 'outline'}
                        onClick={() => setRangeType('high')}
                        className={`h-16 ${
                          rangeType === 'high'
                            ? 'bg-gradient-to-r from-red-600 to-pink-600 border-0'
                            : 'bg-gray-900/50 border-gray-700'
                        }`}
                      >
                        <div>
                          <p className="font-bold">High (8-12)</p>
                          <p className="text-xs text-yellow-400">2x payout</p>
                        </div>
                      </Button>
                    </div>
                  )}

                  {/* Odd/Even */}
                  {predictionType === 'oddEven' && (
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant={oddEvenValue === 'odd' ? 'default' : 'outline'}
                        onClick={() => setOddEvenValue('odd')}
                        className={`h-16 ${
                          oddEvenValue === 'odd'
                            ? 'bg-gradient-to-r from-red-600 to-pink-600 border-0'
                            : 'bg-gray-900/50 border-gray-700'
                        }`}
                      >
                        <div>
                          <p className="font-bold">Odd</p>
                          <p className="text-xs text-yellow-400">1.95x payout</p>
                        </div>
                      </Button>
                      <Button
                        variant={oddEvenValue === 'even' ? 'default' : 'outline'}
                        onClick={() => setOddEvenValue('even')}
                        className={`h-16 ${
                          oddEvenValue === 'even'
                            ? 'bg-gradient-to-r from-red-600 to-pink-600 border-0'
                            : 'bg-gray-900/50 border-gray-700'
                        }`}
                      >
                        <div>
                          <p className="font-bold">Even</p>
                          <p className="text-xs text-yellow-400">1.95x payout</p>
                        </div>
                      </Button>
                    </div>
                  )}

                  {/* Bet Amount */}
                  <div className="space-y-2">
                    <Input
                      type="number"
                      value={betAmount}
                      onChange={(e) => setBetAmount(e.target.value)}
                      placeholder="Enter bet amount"
                      className="bg-gray-900 border-gray-700 text-white h-12 text-lg"
                    />
                    <div className="grid grid-cols-4 gap-2">
                      {[10, 50, 100, 500].map(amount => (
                        <Button
                          key={amount}
                          variant="outline"
                          size="sm"
                          onClick={() => setBetAmount(amount.toString())}
                          className="bg-gray-900 border-gray-700"
                        >
                          {amount}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handlePlaceBet}
                    disabled={!betAmount}
                    className={`w-full h-14 text-lg font-bold ${
                      isLate 
                        ? 'bg-gradient-to-r from-orange-600 to-red-600' 
                        : 'bg-gradient-to-r from-red-600 to-pink-600'
                    }`}
                  >
                    <Play className="w-5 h-5 mr-2" />
                    {isLate ? '⚠️ Place Late Bet' : 'Place Bet'}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Live Players */}
            <Card className="bg-gray-800/50 backdrop-blur border-red-500/30">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2 text-white">
                  <Users className="w-5 h-5 text-red-400" />
                  Live Players ({livePlayers.length})
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {livePlayers.map(player => (
                    <div key={player.id} className="flex items-center gap-2 p-2 bg-gray-900/50 rounded">
                      <span className="text-xl">{player.avatar}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{player.name}</p>
                        <p className="text-xs text-gray-400">{player.role}</p>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Bets */}
            <Card className="bg-gray-800/50 backdrop-blur border-red-500/30">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2 text-white">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Recent Bets
                </h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  <AnimatePresence>
                    {recentBets.map(bet => (
                      <motion.div
                        key={bet.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="p-3 bg-gray-900/50 rounded border border-gray-700"
                      >
                        <div className="flex justify-between items-start mb-1">
                          <p className="text-sm font-medium text-white">{bet.player}</p>
                          <p className="text-sm font-bold text-yellow-400">{bet.amount}</p>
                        </div>
                        <p className="text-xs text-gray-400">{bet.prediction}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>

            {/* Your Bets */}
            {totalUserBet > 0 && (
              <Card className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur border-purple-500/30">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-4 text-white flex items-center gap-2">
                    <Crown className="w-5 h-5 text-yellow-400" />
                    Your Bets
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Total Bet:</span>
                      <span className="font-bold text-white">{totalUserBet} coins</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Bets Placed:</span>
                      <span className="font-bold text-white">{userBets.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}