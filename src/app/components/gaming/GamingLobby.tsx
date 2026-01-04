import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Gamepad2,
  Sparkles,
  TrendingUp,
  Trophy,
  Zap,
  Target,
  DollarSign,
  X,
  Play
} from 'lucide-react';
import { Button } from '../ui/button';
import { useSapphires } from '../../contexts/SapphiresContext';
import { projectId, publicAnonKey } from '../../lib/supabase';
import { toast } from 'sonner';

interface Game {
  id: string;
  name: string;
  minBet: number;
  maxBet: number;
  systemShare: number;
  icon: any;
  color: string;
  description: string;
}

interface GameSession {
  id: string;
  gameType: string;
  betAmount: number;
  multiplier: number;
  potentialWin: number;
  status: 'pending' | 'won' | 'lost';
}

export const GamingLobby: React.FC = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [betAmount, setBetAmount] = useState(100);
  const [activeSession, setActiveSession] = useState<GameSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [gameStats, setGameStats] = useState<any>(null);
  const { balance, refreshBalance } = useSapphires();

  useEffect(() => {
    fetchGames();
    fetchGameStats();
  }, []);

  const fetchGames = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gaming/games`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        const gamesList = Object.values(data.games).map((game: any) => ({
          ...game,
          icon: getGameIcon(game.id),
          color: getGameColor(game.id),
          description: getGameDescription(game.id)
        }));
        setGames(gamesList);
      }
    } catch (error) {
      console.error('Error fetching games:', error);
    }
  };

  const fetchGameStats = async () => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gaming/${user.id}/stats`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        setGameStats(data.stats);
      }
    } catch (error) {
      console.error('Error fetching game stats:', error);
    }
  };

  const getGameIcon = (gameId: string) => {
    switch (gameId) {
      case 'lucky_spin': return Zap;
      case 'color_prediction': return Target;
      case 'number_guess': return Trophy;
      case 'dice_roll': return Gamepad2;
      default: return Gamepad2;
    }
  };

  const getGameColor = (gameId: string) => {
    switch (gameId) {
      case 'lucky_spin': return 'from-yellow-500 to-orange-600';
      case 'color_prediction': return 'from-pink-500 to-purple-600';
      case 'number_guess': return 'from-blue-500 to-cyan-600';
      case 'dice_roll': return 'from-green-500 to-emerald-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getGameDescription = (gameId: string) => {
    switch (gameId) {
      case 'lucky_spin': return 'Spin the wheel for instant wins!';
      case 'color_prediction': return 'Predict the color and win big!';
      case 'number_guess': return 'Guess the lucky number!';
      case 'dice_roll': return 'Roll the dice for fortune!';
      default: return 'Try your luck!';
    }
  };

  const placeBet = async () => {
    if (!selectedGame) return;
    
    if (balance < betAmount) {
      toast.error('Insufficient Sapphires');
      return;
    }

    if (betAmount < selectedGame.minBet || betAmount > selectedGame.maxBet) {
      toast.error(`Bet must be between ${selectedGame.minBet} and ${selectedGame.maxBet} 💎`);
      return;
    }

    setLoading(true);

    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gaming/bet`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({
            gameType: selectedGame.id,
            betAmount,
            multiplier: 2
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        setActiveSession(data.session);
        // Simulate game play
        setTimeout(() => {
          playGame(data.session.id);
        }, 2000);
      } else {
        toast.error(data.error || 'Failed to place bet');
      }
    } catch (error) {
      console.error('Error placing bet:', error);
      toast.error('Failed to place bet');
    } finally {
      setLoading(false);
    }
  };

  const playGame = async (sessionId: string) => {
    // Simulate game result (50% win chance for demo)
    const won = Math.random() > 0.5;
    const result = {
      outcome: won ? 'win' : 'lose',
      value: Math.random()
    };

    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gaming/resolve/${sessionId}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({ won, result })
        }
      );

      const data = await response.json();

      if (data.success) {
        if (won) {
          toast.success(`🎉 You won ${data.netWinnings} Sapphires!`, {
            description: data.tdsDeducted > 0 ? `TDS: ${data.tdsDeducted} 💎 deducted` : undefined
          });
        } else {
          toast.error('Better luck next time!');
        }

        await refreshBalance();
        await fetchGameStats();
        setActiveSession(null);
        setSelectedGame(null);
      }
    } catch (error) {
      console.error('Error resolving game:', error);
      toast.error('Failed to resolve game');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 flex items-center gap-3">
            <Gamepad2 className="w-10 h-10 text-purple-600" />
            Gaming Lobby
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Try your luck and win big!
          </p>
        </div>

        {/* Balance & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-purple-600 to-pink-600 text-white p-6 rounded-2xl shadow-xl"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold opacity-90">Your Balance</h3>
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{balance.toLocaleString()} 💎</div>
          </motion.div>

          {gameStats && (
            <>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Total Games</h3>
                  <Gamepad2 className="w-5 h-5 text-blue-500" />
                </div>
                <div className="text-3xl font-bold">{gameStats.totalGames}</div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Win Rate</h3>
                  <Trophy className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="text-3xl font-bold">{gameStats.winRate}%</div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Total Wins</h3>
                  <DollarSign className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-3xl font-bold">{gameStats.totalWinnings.toLocaleString()} 💎</div>
              </div>
            </>
          )}
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((game, index) => {
            const Icon = game.icon;
            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedGame(game)}
                className="cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${game.color} text-white p-6 rounded-2xl shadow-xl h-full`}>
                  <div className="flex flex-col h-full">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2">{game.name}</h3>
                    <p className="text-sm opacity-90 mb-4">{game.description}</p>
                    
                    <div className="mt-auto">
                      <div className="text-xs opacity-90 mb-1">Bet Range</div>
                      <div className="font-semibold">
                        {game.minBet} - {game.maxBet.toLocaleString()} 💎
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Game Modal */}
        <AnimatePresence>
          {selectedGame && !activeSession && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full p-8"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold">{selectedGame.name}</h2>
                  <button
                    onClick={() => setSelectedGame(null)}
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {selectedGame.description}
                </p>

                {/* Bet Amount */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-3">Bet Amount</label>
                  <div className="flex items-center gap-4 mb-3">
                    <input
                      type="range"
                      min={selectedGame.minBet}
                      max={Math.min(selectedGame.maxBet, balance)}
                      value={betAmount}
                      onChange={(e) => setBetAmount(Number(e.target.value))}
                      className="flex-1"
                    />
                    <div className="text-2xl font-bold w-32 text-right">
                      {betAmount} 💎
                    </div>
                  </div>

                  {/* Quick Bet Buttons */}
                  <div className="grid grid-cols-4 gap-2">
                    {[selectedGame.minBet, 100, 500, 1000].map(amount => (
                      <button
                        key={amount}
                        onClick={() => setBetAmount(Math.min(amount, balance))}
                        disabled={amount > balance}
                        className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                          amount <= balance
                            ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-800'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {amount}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Potential Win */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Potential Win
                    </span>
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {(betAmount * 2).toLocaleString()} 💎
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    2x multiplier • TDS applies on winnings
                  </p>
                </div>

                {/* Play Button */}
                <Button
                  onClick={placeBet}
                  disabled={loading || balance < betAmount || betAmount < selectedGame.minBet}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg font-bold shadow-lg"
                >
                  {loading ? (
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                      />
                      Playing...
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <Play className="w-6 h-6" />
                      Play Now
                    </div>
                  )}
                </Button>

                <p className="text-center text-xs text-gray-500 mt-4">
                  🎲 Play responsibly • 18+ only
                </p>
              </motion.div>
            </div>
          )}

          {/* Playing Animation */}
          {activeSession && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ duration: 2, ease: 'easeInOut' }}
                className="text-center"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                  className="w-32 h-32 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Gamepad2 className="w-16 h-16 text-white" />
                </motion.div>
                <h3 className="text-3xl font-bold text-white mb-2">Playing...</h3>
                <p className="text-white/80">Good luck!</p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
