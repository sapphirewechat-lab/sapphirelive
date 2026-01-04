import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import {
  Gamepad2,
  Trophy,
  Coins,
  Flame,
  Star,
  Target,
  Clock,
  Award,
  Sparkles,
  Medal,
  Play,
} from 'lucide-react';
import { GameRoom } from '../services/gameHosting';
import { EnhancedGameLobby } from './EnhancedGameLobby';
import { CarRacingGame } from './games/CarRacingGame';
import { EnhancedLuckyDiceGame } from './games/EnhancedLuckyDiceGame';
import { PlinkoGame } from './games/PlinkoGame';

// Types
interface UserGameStats {
  userId: string;
  totalGamesPlayed: number;
  gamesWon: number;
  gamesLost: number;
  winRate: number;
  totalBetsPlaced: number;
  totalBetAmount: number;
  totalWinnings: number;
  totalLosses: number;
  netProfit: number;
  favoriteGame: string;
  currentStreak: number;
  longestStreak: number;
  level: number;
  experience: number;
  nextLevelXP: number;
  achievements: Achievement[];
  rank: number;
  recentGames: GameHistory[];
}

interface GameHistory {
  id: string;
  gameName: string;
  gameIcon: string;
  result: 'win' | 'loss' | 'draw';
  betAmount: number;
  winnings: number;
  profit: number;
  playedAt: Date;
  duration: number;
  opponents?: number;
  position?: number;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  progress: number;
  maxProgress: number;
  completed: boolean;
  completedAt?: Date;
  reward: {
    type: 'coins' | 'xp' | 'badge';
    amount: number;
  };
}

interface Leaderboard {
  timeframe: 'daily' | 'weekly' | 'monthly' | 'alltime';
  entries: LeaderboardEntry[];
}

interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  avatar?: string;
  stats: {
    gamesWon: number;
    totalWinnings: number;
    winRate: number;
  };
  isCurrentUser: boolean;
}

const GAME_CATEGORIES = [
  { id: 'dice', name: 'Dice Games', icon: '🎲', color: 'bg-red-500' },
  { id: 'cards', name: 'Card Games', icon: '🃏', color: 'bg-blue-500' },
  { id: 'roulette', name: 'Roulette', icon: '🎰', color: 'bg-purple-500' },
  { id: 'spin', name: 'Spin Wheel', icon: '🎡', color: 'bg-green-500' },
  { id: 'coin', name: 'Coin Flip', icon: '🪙', color: 'bg-yellow-500' },
  { id: 'numbers', name: 'Lucky Numbers', icon: '🔢', color: 'bg-pink-500' },
  { id: 'dragon', name: 'Dragon Tiger', icon: '🐉', color: 'bg-orange-500' },
  { id: 'baccarat', name: 'Baccarat', icon: '💎', color: 'bg-indigo-500' },
  { id: 'andar', name: 'Andar Bahar', icon: '🎴', color: 'bg-teal-500' },
  { id: 'teen', name: 'Teen Patti', icon: '♠️', color: 'bg-cyan-500' },
  { id: 'lucky7', name: 'Lucky 7', icon: '7️⃣', color: 'bg-lime-500' },
  { id: 'mines', name: 'Mines', icon: '💣', color: 'bg-slate-500' },
  { id: 'plinko', name: 'Plinko', icon: '📍', color: 'bg-rose-500' },
  { id: 'limbo', name: 'Limbo', icon: '🚀', color: 'bg-violet-500' },
  { id: 'keno', name: 'Keno', icon: '🎱', color: 'bg-amber-500' },
  { id: 'aviator', name: 'Aviator', icon: '✈️', color: 'bg-sky-500' },
];

const GAME_LEVELS = [
  { level: 1, name: 'Novice', minXP: 0, icon: '🌱', color: 'text-gray-500' },
  { level: 2, name: 'Player', minXP: 100, icon: '⭐', color: 'text-blue-500' },
  { level: 3, name: 'Skilled', minXP: 500, icon: '💎', color: 'text-purple-500' },
  { level: 4, name: 'Expert', minXP: 1500, icon: '👑', color: 'text-yellow-500' },
  { level: 5, name: 'Master', minXP: 5000, icon: '🏆', color: 'text-red-500' },
  { level: 6, name: 'Legend', minXP: 15000, icon: '💫', color: 'text-indigo-500' },
];

export function UserGamesProfile({ userId }: { userId: string }) {
  const [stats, setStats] = useState<UserGameStats | null>(null);
  const [leaderboard, setLeaderboard] = useState<Leaderboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'daily' | 'weekly' | 'monthly' | 'alltime'>('weekly');
  const [view, setView] = useState<'stats' | 'lobby' | 'game'>('lobby');
  const [currentGameRoom, setCurrentGameRoom] = useState<GameRoom | null>(null);
  const [currentGameType, setCurrentGameType] = useState<string | null>(null);

  const loadGameStats = async () => {
    setLoading(true);
    
    // Mock data - replace with actual API call
    const mockStats: UserGameStats = {
      userId,
      totalGamesPlayed: 156,
      gamesWon: 89,
      gamesLost: 67,
      winRate: 57.05,
      totalBetsPlaced: 156,
      totalBetAmount: 15600,
      totalWinnings: 18900,
      totalLosses: 8700,
      netProfit: 3300,
      favoriteGame: 'Lucky Dice',
      currentStreak: 5,
      longestStreak: 12,
      level: 3,
      experience: 850,
      nextLevelXP: 1500,
      rank: 247,
      achievements: [
        {
          id: 'first_win',
          name: 'First Victory',
          description: 'Win your first game',
          icon: '🎉',
          rarity: 'common',
          progress: 1,
          maxProgress: 1,
          completed: true,
          completedAt: new Date('2024-11-01'),
          reward: { type: 'xp', amount: 50 },
        },
        {
          id: 'win_streak_5',
          name: 'Hot Streak',
          description: 'Win 5 games in a row',
          icon: '🔥',
          rarity: 'rare',
          progress: 5,
          maxProgress: 5,
          completed: true,
          completedAt: new Date('2024-12-15'),
          reward: { type: 'coins', amount: 100 },
        },
        {
          id: 'big_winner',
          name: 'Big Winner',
          description: 'Win 1000 coins in a single game',
          icon: '💰',
          rarity: 'epic',
          progress: 750,
          maxProgress: 1000,
          completed: false,
          reward: { type: 'coins', amount: 500 },
        },
        {
          id: 'game_master',
          name: 'Game Master',
          description: 'Play 1000 games',
          icon: '🏆',
          rarity: 'legendary',
          progress: 156,
          maxProgress: 1000,
          completed: false,
          reward: { type: 'badge', amount: 1 },
        },
      ],
      recentGames: [
        {
          id: '1',
          gameName: 'Lucky Dice',
          gameIcon: '🎲',
          result: 'win',
          betAmount: 100,
          winnings: 200,
          profit: 100,
          playedAt: new Date(),
          duration: 45,
          opponents: 3,
          position: 1,
        },
        {
          id: '2',
          gameName: 'Coin Flip',
          gameIcon: '🪙',
          result: 'win',
          betAmount: 50,
          winnings: 100,
          profit: 50,
          playedAt: new Date(Date.now() - 3600000),
          duration: 15,
        },
        {
          id: '3',
          gameName: 'Spin Wheel',
          gameIcon: '🎡',
          result: 'loss',
          betAmount: 150,
          winnings: 0,
          profit: -150,
          playedAt: new Date(Date.now() - 7200000),
          duration: 30,
        },
      ],
    };

    setStats(mockStats);
    setLoading(false);
  };

  const loadLeaderboard = async (timeframe: string) => {
    // Mock data
    const mockLeaderboard: Leaderboard = {
      timeframe: timeframe as any,
      entries: [
        {
          rank: 1,
          userId: 'user1',
          userName: 'GameMaster',
          avatar: '👑',
          stats: { gamesWon: 234, totalWinnings: 45600, winRate: 78.5 },
          isCurrentUser: false,
        },
        {
          rank: 2,
          userId: 'user2',
          userName: 'LuckyPlayer',
          avatar: '🍀',
          stats: { gamesWon: 198, totalWinnings: 38900, winRate: 72.3 },
          isCurrentUser: false,
        },
        {
          rank: 247,
          userId,
          userName: 'You',
          stats: { gamesWon: 89, totalWinnings: 18900, winRate: 57.05 },
          isCurrentUser: true,
        },
      ],
    };

    setLeaderboard(mockLeaderboard);
  };

  useEffect(() => {
    loadGameStats();
    loadLeaderboard(selectedTimeframe);
  }, [userId, selectedTimeframe]);

  const handleJoinGame = (room: GameRoom, gameType: string) => {
    setCurrentGameRoom(room);
    setCurrentGameType(gameType);
    setView('game');
  };

  const handleBackToLobby = () => {
    setCurrentGameRoom(null);
    setCurrentGameType(null);
    setView('lobby');
  };

  // Show game room
  if (view === 'game' && currentGameRoom && currentGameType) {
    // Car Racing
    if (currentGameType === 'car_racing') {
      return (
        <CarRacingGame
          roomId={currentGameRoom.id}
          userId={userId}
          userName="Player"
          userRole="user"
          onBack={handleBackToLobby}
        />
      );
    }
    
    // Lucky Dice
    if (currentGameType === 'lucky_dice') {
      return (
        <EnhancedLuckyDiceGame
          room={currentGameRoom}
          userId={userId}
          userName="Player"
          userRole="user"
          onBack={handleBackToLobby}
        />
      );
    }
    
    // Plinko
    if (currentGameType === 'plinko') {
      return (
        <PlinkoGame
          room={currentGameRoom}
          userId={userId}
          userName="Player"
          userRole="user"
          onBack={handleBackToLobby}
        />
      );
    }
    
    // Fallback to regular Lucky Dice for other games
    return (
      <EnhancedLuckyDiceGame
        room={currentGameRoom}
        userId={userId}
        userName="Player"
        userRole="user"
        onBack={handleBackToLobby}
      />
    );
  }

  // Show game lobby
  if (view === 'lobby') {
    return (
      <EnhancedGameLobby
        userId={userId}
        userRole="user"
        onJoinGame={handleJoinGame}
      />
    );
  }

  if (loading || !stats) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-32 bg-gray-200 rounded-xl"></div>
          <div className="h-64 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    );
  }

  const currentLevel = GAME_LEVELS.find(l => l.level === stats.level) || GAME_LEVELS[0];
  const nextLevel = GAME_LEVELS.find(l => l.level === stats.level + 1);
  const xpProgress = ((stats.experience - currentLevel.minXP) / (stats.nextLevelXP - currentLevel.minXP)) * 100;

  return (
    <div className="space-y-6 p-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Total Games</p>
                <p className="text-3xl font-bold mt-1">{stats.totalGamesPlayed}</p>
              </div>
              <Gamepad2 className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Win Rate</p>
                <p className="text-3xl font-bold mt-1">{stats.winRate.toFixed(1)}%</p>
              </div>
              <Trophy className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Net Profit</p>
                <p className="text-3xl font-bold mt-1">
                  {stats.netProfit > 0 ? '+' : ''}{stats.netProfit}
                </p>
              </div>
              <Coins className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Current Streak</p>
                <p className="text-3xl font-bold mt-1">{stats.currentStreak}</p>
              </div>
              <Flame className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Level Progress */}
      <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">{currentLevel.icon}</div>
              <div>
                <CardTitle className={currentLevel.color}>
                  Level {stats.level} - {currentLevel.name}
                </CardTitle>
                <CardDescription>
                  {stats.experience} / {stats.nextLevelXP} XP
                </CardDescription>
              </div>
            </div>
            {nextLevel && (
              <Badge className="bg-purple-500">
                Next: {nextLevel.icon} {nextLevel.name}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={xpProgress} className="h-3" />
          <p className="text-sm text-gray-600 mt-2">
            {stats.nextLevelXP - stats.experience} XP to next level
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="overview">
            <Gamepad2 className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="history">
            <Clock className="w-4 h-4 mr-2" />
            History
          </TabsTrigger>
          <TabsTrigger value="achievements">
            <Award className="w-4 h-4 mr-2" />
            Achievements
          </TabsTrigger>
          <TabsTrigger value="leaderboard">
            <Trophy className="w-4 h-4 mr-2" />
            Leaderboard
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          {/* Game Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Play Games</CardTitle>
              <CardDescription>Choose your favorite game and start playing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {GAME_CATEGORIES.map((game) => (
                  <Button
                    key={game.id}
                    variant="outline"
                    className="h-24 flex flex-col items-center justify-center gap-2 hover:scale-105 transition-transform"
                  >
                    <span className="text-3xl">{game.icon}</span>
                    <span className="text-sm font-semibold">{game.name}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                <p className="text-2xl font-bold">{stats.gamesWon}</p>
                <p className="text-sm text-gray-600">Wins</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Target className="w-8 h-8 mx-auto mb-2 text-red-500" />
                <p className="text-2xl font-bold">{stats.gamesLost}</p>
                <p className="text-sm text-gray-600">Losses</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Flame className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                <p className="text-2xl font-bold">{stats.longestStreak}</p>
                <p className="text-sm text-gray-600">Best Streak</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Star className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                <p className="text-2xl font-bold">#{stats.rank}</p>
                <p className="text-sm text-gray-600">Global Rank</p>
              </CardContent>
            </Card>
          </div>

          {/* Betting Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Betting Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-700 mb-1">Total Winnings</p>
                  <p className="text-2xl font-bold text-green-600">
                    +{stats.totalWinnings} coins
                  </p>
                </div>
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm text-red-700 mb-1">Total Losses</p>
                  <p className="text-2xl font-bold text-red-600">
                    -{stats.totalLosses} coins
                  </p>
                </div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                <p className="text-sm text-blue-700 mb-1">Net Profit/Loss</p>
                <p className={`text-3xl font-bold ${stats.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {stats.netProfit >= 0 ? '+' : ''}{stats.netProfit} coins
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Games</CardTitle>
              <CardDescription>Your latest game sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recentGames.map((game) => (
                  <div
                    key={game.id}
                    className="flex items-center justify-between p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{game.gameIcon}</div>
                      <div>
                        <p className="font-semibold">{game.gameName}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(game.playedAt).toLocaleString()}</span>
                          <span>•</span>
                          <span>{game.duration}s</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge
                        className={
                          game.result === 'win'
                            ? 'bg-green-500'
                            : game.result === 'loss'
                            ? 'bg-red-500'
                            : 'bg-gray-500'
                        }
                      >
                        {game.result.toUpperCase()}
                      </Badge>
                      <p className={`text-lg font-bold mt-1 ${game.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {game.profit >= 0 ? '+' : ''}{game.profit} coins
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>
                {stats.achievements.filter(a => a.completed).length} / {stats.achievements.length} completed
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stats.achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-lg border-2 ${
                      achievement.completed
                        ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-300'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{achievement.icon}</span>
                        <div>
                          <p className="font-semibold">{achievement.name}</p>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                        </div>
                      </div>
                      <Badge
                        className={
                          achievement.rarity === 'legendary'
                            ? 'bg-purple-500'
                            : achievement.rarity === 'epic'
                            ? 'bg-pink-500'
                            : achievement.rarity === 'rare'
                            ? 'bg-blue-500'
                            : 'bg-gray-500'
                        }
                      >
                        {achievement.rarity}
                      </Badge>
                    </div>
                    
                    {!achievement.completed && (
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-semibold">
                            {achievement.progress} / {achievement.maxProgress}
                          </span>
                        </div>
                        <Progress
                          value={(achievement.progress / achievement.maxProgress) * 100}
                          className="h-2"
                        />
                      </div>
                    )}

                    {achievement.completed && achievement.completedAt && (
                      <p className="text-xs text-gray-500 mt-2">
                        Completed {new Date(achievement.completedAt).toLocaleDateString()}
                      </p>
                    )}

                    <div className="mt-3 pt-3 border-t flex items-center gap-2 text-sm">
                      <Sparkles className="w-4 h-4 text-yellow-500" />
                      <span className="text-gray-600">
                        Reward: {achievement.reward.amount}{' '}
                        {achievement.reward.type === 'coins' ? 'coins' : achievement.reward.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Leaderboard Tab */}
        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Leaderboard</CardTitle>
                  <CardDescription>Top players this {selectedTimeframe}</CardDescription>
                </div>
                <select
                  value={selectedTimeframe}
                  onChange={(e) => setSelectedTimeframe(e.target.value as any)}
                  className="px-3 py-2 border rounded-lg"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="alltime">All Time</option>
                </select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {leaderboard?.entries.map((entry) => (
                  <div
                    key={entry.userId}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                      entry.isCurrentUser
                        ? 'bg-blue-50 border-blue-300'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          entry.rank === 1
                            ? 'bg-yellow-500 text-white'
                            : entry.rank === 2
                            ? 'bg-gray-400 text-white'
                            : entry.rank === 3
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-200'
                        }`}
                      >
                        {entry.rank <= 3 ? (
                          <Medal className="w-6 h-6" />
                        ) : (
                          `#${entry.rank}`
                        )}
                      </div>
                      <div className="text-2xl">{entry.avatar}</div>
                      <div>
                        <p className="font-semibold">
                          {entry.userName}
                          {entry.isCurrentUser && (
                            <Badge className="ml-2 bg-blue-500">You</Badge>
                          )}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{entry.stats.gamesWon} wins</span>
                          <span>•</span>
                          <span>{entry.stats.winRate.toFixed(1)}% win rate</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">
                        {entry.stats.totalWinnings.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600">total winnings</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}