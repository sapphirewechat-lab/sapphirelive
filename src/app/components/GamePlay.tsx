import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  Clock,
  Users,
  Diamond,
  Coins,
  Trophy,
  TrendingUp,
  ArrowLeft,
  Sparkles,
  Ban,
  CheckCircle2,
  XCircle,
  Zap,
} from 'lucide-react';
import { GameRoom, GameBet, gameHostingService, GAME_CONFIGS } from '../services/gameHosting';
import { toast } from 'sonner';

interface GamePlayProps {
  room: GameRoom;
  userId: string;
  userName: string;
  userRole: 'user' | 'agent';
  userAvatar?: string;
  onExit: () => void;
}

export function GamePlay({ room, userId, userName, userRole, userAvatar, onExit }: GamePlayProps) {
  const [timeLeft, setTimeLeft] = useState(0);
  const [betAmount, setBetAmount] = useState('');
  const [selectedPrediction, setSelectedPrediction] = useState<any>(null);
  const [myBets, setMyBets] = useState<GameBet[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [gameResult, setGameResult] = useState<any>(null);
  const [myWinnings, setMyWinnings] = useState(0);

  const config = GAME_CONFIGS[room.gameType];

  useEffect(() => {
    // Calculate time left
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const end = new Date(room.matchEndTime).getTime();
      const left = Math.max(0, Math.floor((end - now) / 1000));
      setTimeLeft(left);

      // Show results when betting phase ends
      if (left <= 30 && !showResults && room.status === 'ended') {
        setShowResults(true);
        loadResults();
      }

      // Auto-exit when time is up
      if (left === 0) {
        setTimeout(onExit, 5000); // Exit 5 seconds after game ends
      }
    }, 100);

    return () => clearInterval(interval);
  }, [room, showResults]);

  const loadResults = async () => {
    const result = await gameHostingService.executeGame(room.id);
    if (result) {
      setGameResult(result);
      
      // Calculate my winnings
      const myBetsData = room.userBets.get(userId) || [];
      const totalWon = myBetsData.reduce((sum, bet) => sum + (bet.winAmount || 0), 0);
      setMyWinnings(totalWon);
    }
  };

  const handlePlaceBet = () => {
    const amount = parseInt(betAmount);
    
    if (!amount || amount < config.minBet || amount > config.maxBet) {
      toast.error(`Bet must be between ${config.minBet} and ${config.maxBet}`);
      return;
    }

    if (!selectedPrediction) {
      toast.error('Please select your prediction');
      return;
    }

    // Check if betting time is over
    if (timeLeft <= 30) {
      toast.error('Betting phase has ended!');
      return;
    }

    const result = gameHostingService.placeBet(
      room.id,
      userId,
      userName,
      userRole,
      amount,
      selectedPrediction,
      userAvatar
    );

    if (result.success && result.bet) {
      setMyBets([...myBets, result.bet]);
      toast.success('Bet placed successfully! 🎲', {
        description: `${amount} ${room.currency} on ${selectedPrediction}`,
      });
      setBetAmount('');
      setSelectedPrediction(null);
    } else {
      toast.error(result.message);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTotalBet = () => {
    return myBets.reduce((sum, bet) => sum + bet.amount, 0);
  };

  const renderPredictionOptions = () => {
    switch (room.gameType) {
      case 'coin_flip':
        return (
          <div className="grid grid-cols-2 gap-3">
            {['heads', 'tails'].map(option => (
              <Button
                key={option}
                onClick={() => setSelectedPrediction(option)}
                className={`h-20 text-lg font-semibold ${
                  selectedPrediction === option
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600'
                    : 'bg-gray-800 hover:bg-gray-700'
                }`}
              >
                {option === 'heads' ? '🪙 Heads' : '🪙 Tails'}
              </Button>
            ))}
          </div>
        );

      case 'color_prediction':
        return (
          <div className="grid grid-cols-3 gap-3">
            {[
              { color: 'red', label: 'Red', bg: 'bg-red-600 hover:bg-red-700' },
              { color: 'green', label: 'Green', bg: 'bg-green-600 hover:bg-green-700' },
              { color: 'blue', label: 'Blue', bg: 'bg-blue-600 hover:bg-blue-700' },
            ].map(option => (
              <Button
                key={option.color}
                onClick={() => setSelectedPrediction(option.color)}
                className={`h-20 text-lg font-semibold ${
                  selectedPrediction === option.color
                    ? 'ring-4 ring-white'
                    : ''
                } ${option.bg}`}
              >
                {option.label}
              </Button>
            ))}
          </div>
        );

      case 'lucky_dice':
        return (
          <div className="grid grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map(num => (
              <Button
                key={num}
                onClick={() => setSelectedPrediction(num)}
                className={`h-16 text-2xl font-bold ${
                  selectedPrediction === num
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600'
                    : 'bg-gray-800 hover:bg-gray-700'
                }`}
              >
                {num}
              </Button>
            ))}
          </div>
        );

      default:
        return (
          <div className="text-center text-gray-400 py-8">
            Select your prediction for {config.name}
          </div>
        );
    }
  };

  const renderResults = () => {
    if (!gameResult) return null;

    const won = myWinnings > getTotalBet();

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-4"
      >
        <Card className="max-w-2xl w-full bg-gray-900 border-purple-500">
          <CardHeader className="text-center">
            {won ? (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="mx-auto mb-4"
                >
                  <Trophy className="w-20 h-20 text-yellow-400" />
                </motion.div>
                <CardTitle className="text-3xl text-white">You Won! 🎉</CardTitle>
              </>
            ) : (
              <>
                <XCircle className="w-20 h-20 mx-auto mb-4 text-red-400" />
                <CardTitle className="text-3xl text-white">Better Luck Next Time</CardTitle>
              </>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Game Result */}
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <p className="text-gray-400 mb-2">Result</p>
              <p className="text-4xl font-bold text-white">
                {JSON.stringify(gameResult.outcome)}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-gray-400 text-sm mb-1">Total Bet</p>
                <p className="text-2xl font-bold text-white flex items-center justify-center gap-2">
                  <Coins className="w-5 h-5 text-yellow-400" />
                  {getTotalBet()}
                </p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-gray-400 text-sm mb-1">Total Won</p>
                <p className={`text-2xl font-bold flex items-center justify-center gap-2 ${
                  won ? 'text-green-400' : 'text-red-400'
                }`}>
                  <Trophy className="w-5 h-5" />
                  {myWinnings}
                </p>
              </div>
            </div>

            {/* My Bets */}
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-3">Your Bets ({myBets.length})</p>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {myBets.map((bet, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm bg-gray-900 rounded p-2">
                    <span className="text-white">
                      {bet.amount} on {JSON.stringify(bet.prediction)}
                    </span>
                    <Badge className={bet.status === 'won' ? 'bg-green-600' : 'bg-red-600'}>
                      {bet.status === 'won' ? <CheckCircle2 className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
                      {bet.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={onExit}
              className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Exit Game
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 p-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            onClick={onExit}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Exit Game
          </Button>

          <Badge className="bg-green-600 text-white text-lg px-4 py-2">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse mr-2"></div>
            LIVE GAME
          </Badge>
        </div>

        {/* Timer Card - HIDDEN */}
        {/* <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-0 mb-6">
          <CardContent className="py-6">
            <div className="text-center">
              <p className="text-white/80 text-sm mb-2 flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                {timeLeft > 30 ? 'Betting Ends In' : 'Results Coming...'}
              </p>
              <div className={`text-6xl font-bold text-white tabular-nums ${
                timeLeft <= 10 ? 'animate-pulse text-red-300' : ''
              }`}>
                {formatTime(timeLeft)}
              </div>
              {timeLeft <= 30 && (
                <p className="text-white/80 text-sm mt-2">No more bets allowed</p>
              )}
            </div>
          </CardContent>
        </Card> */}
      </div>

      {/* Main Game Area */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Betting Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="w-6 h-6 text-purple-400" />
                {config.name}
              </CardTitle>
              <p className="text-gray-400 text-sm">{config.description}</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Prediction Options */}
              <div>
                <label className="text-white mb-3 block">Select Your Prediction</label>
                {renderPredictionOptions()}
              </div>

              {/* Bet Amount */}
              <div>
                <label className="text-white mb-3 block">Bet Amount</label>
                <div className="flex gap-3">
                  <Input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(e.target.value)}
                    placeholder={`Min: ${config.minBet}, Max: ${config.maxBet}`}
                    className="flex-1 bg-gray-900 border-purple-500/30 text-white"
                    disabled={timeLeft <= 30}
                  />
                  <div className="flex gap-2">
                    {[100, 500, 1000].map(amount => (
                      <Button
                        key={amount}
                        onClick={() => setBetAmount(amount.toString())}
                        variant="outline"
                        className="bg-gray-900 border-purple-500/30 text-white hover:bg-purple-600"
                        disabled={timeLeft <= 30}
                      >
                        {amount}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Place Bet Button */}
              <Button
                onClick={handlePlaceBet}
                disabled={timeLeft <= 30 || !selectedPrediction || !betAmount}
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {timeLeft <= 30 ? (
                  <>
                    <Ban className="w-5 h-5 mr-2" />
                    Betting Closed
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Place Bet
                  </>
                )}
              </Button>

              {/* Note */}
              <p className="text-xs text-gray-500 text-center">
                ⚠️ Bets cannot be withdrawn once placed. Bet responsibly.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* My Bets */}
          <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>My Bets</span>
                <Badge className="bg-purple-600">{myBets.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {myBets.length === 0 ? (
                  <p className="text-gray-500 text-center py-4 text-sm">
                    No bets placed yet
                  </p>
                ) : (
                  myBets.map((bet, idx) => (
                    <div key={idx} className="bg-gray-900 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white font-semibold">{bet.amount}</span>
                        <Badge className="bg-blue-600 text-xs">#{idx + 1}</Badge>
                      </div>
                      <p className="text-gray-400 text-xs">
                        Prediction: {JSON.stringify(bet.prediction)}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {bet.placedAt.toLocaleTimeString()}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* Total */}
              {myBets.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Total Bet:</span>
                    <span className="text-white font-bold text-lg flex items-center gap-1">
                      <Coins className="w-4 h-4 text-yellow-400" />
                      {getTotalBet()}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Players List */}
          <Card className="bg-gray-800/50 backdrop-blur border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Players
                </span>
                <Badge className="bg-green-600">
                  {room.players.length}/{room.maxPlayers}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {room.players.map((player, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-gray-900 rounded-lg p-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={player.avatar} />
                      <AvatarFallback className="bg-purple-600 text-white">
                        {player.userName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold truncate">
                        {player.userName}
                        {player.userId === userId && (
                          <span className="text-purple-400 text-xs ml-1">(You)</span>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Results Modal */}
      <AnimatePresence>
        {showResults && renderResults()}
      </AnimatePresence>
    </div>
  );
}