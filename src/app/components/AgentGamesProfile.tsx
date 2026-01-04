import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { EnhancedGameLobby } from './EnhancedGameLobby';
import { CarRacingGame } from './games/CarRacingGame';
import { EnhancedLuckyDiceGame } from './games/EnhancedLuckyDiceGame';
import { PlinkoGame } from './games/PlinkoGame';
import { GameRoom } from '../services/gameHosting';
import {
  Gamepad2,
  Trophy,
  TrendingUp,
  Coins,
  DollarSign,
  Users,
  Clock,
  Award,
  Sparkles,
  BarChart3,
  TrendingDown,
  Calendar,
  Zap,
  Crown,
  Star,
  ChevronRight,
  Eye,
  MessageSquare,
  Target,
  Flame,
} from 'lucide-react';

// Types
interface AgentGameStats {
  agentId: string;
  totalGamesHosted: number;
  totalPlayers: number;
  avgPlayersPerGame: number;
  totalRevenue: number;
  totalCommission: number;
  netEarnings: number;
  commissionRate: number;
  popularGame: string;
  peakPlayers: number;
  totalGameTime: number; // minutes
  gamesThisWeek: number;
  earningsThisWeek: number;
  earningsThisMonth: number;
  growthRate: number; // percentage
  playerRetention: number; // percentage
  avgBetAmount: number;
  topEarningGame: {
    name: string;
    earnings: number;
    plays: number;
  };
  recentSessions: GameSession[];
  earningsHistory: EarningsData[];
  playerDemographics: PlayerDemographic[];
}

interface GameSession {
  id: string;
  gameName: string;
  gameIcon: string;
  players: number;
  duration: number;
  totalBets: number;
  commission: number;
  earnings: number;
  startedAt: Date;
  endedAt: Date;
  rating?: number;
  reviews?: number;
}

interface EarningsData {
  date: string;
  earnings: number;
  games: number;
  players: number;
}

interface PlayerDemographic {
  level: string;
  count: number;
  avgSpend: number;
  color: string;
}

const AGENT_GAME_TIERS = [
  { 
    tier: 1, 
    name: 'Rookie Host', 
    minGames: 0, 
    commission: 10,
    icon: '🌱',
    benefits: ['10% commission', 'Basic analytics', 'Standard support']
  },
  { 
    tier: 2, 
    name: 'Rising Host', 
    minGames: 50, 
    commission: 15,
    icon: '⭐',
    benefits: ['15% commission', 'Advanced analytics', 'Priority support']
  },
  { 
    tier: 3, 
    name: 'Pro Host', 
    minGames: 200, 
    commission: 20,
    icon: '💎',
    benefits: ['20% commission', 'Premium analytics', 'VIP support', 'Featured listing']
  },
  { 
    tier: 4, 
    name: 'Elite Host', 
    minGames: 500, 
    commission: 25,
    icon: '👑',
    benefits: ['25% commission', 'Full analytics', 'Dedicated manager', 'Homepage feature']
  },
];

const GAME_CATEGORIES = [
  { id: 'dice', name: 'Dice Games', icon: '🎲', color: 'bg-red-500' },
  { id: 'cards', name: 'Card Games', icon: '🃏', color: 'bg-blue-500' },
  { id: 'roulette', name: 'Roulette', icon: '🎰', color: 'bg-purple-500' },
  { id: 'spin', name: 'Spin Wheel', icon: '🎡', color: 'bg-green-500' },
  { id: 'coin', name: 'Coin Flip', icon: '🪙', color: 'bg-yellow-500' },
  { id: 'numbers', name: 'Lucky Numbers', icon: '🔢', color: 'bg-pink-500' },
];

export function AgentGamesProfile({ agentId }: { agentId: string }) {
  const [stats, setStats] = useState<AgentGameStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');
  const [view, setView] = useState<'stats' | 'lobby' | 'game'>('lobby');
  const [currentGameRoom, setCurrentGameRoom] = useState<GameRoom | null>(null);
  const [currentGameType, setCurrentGameType] = useState<string | null>(null);

  useEffect(() => {
    loadAgentGameStats();
  }, [agentId, timeRange]);

  const loadAgentGameStats = async () => {
    setLoading(true);
    
    // Mock data - replace with actual API call
    const mockStats: AgentGameStats = {
      agentId,
      totalGamesHosted: 287,
      totalPlayers: 1543,
      avgPlayersPerGame: 5.4,
      totalRevenue: 45600,
      totalCommission: 6840,
      netEarnings: 6840,
      commissionRate: 15,
      popularGame: 'Lucky Dice',
      peakPlayers: 12,
      totalGameTime: 8640, // minutes
      gamesThisWeek: 42,
      earningsThisWeek: 980,
      earningsThisMonth: 4200,
      growthRate: 23.5,
      playerRetention: 67.8,
      avgBetAmount: 125,
      topEarningGame: {
        name: 'Spin Wheel',
        earnings: 2340,
        plays: 89,
      },
      recentSessions: [
        {
          id: '1',
          gameName: 'Lucky Dice',
          gameIcon: '🎲',
          players: 8,
          duration: 45,
          totalBets: 1600,
          commission: 240,
          earnings: 240,
          startedAt: new Date(Date.now() - 3600000),
          endedAt: new Date(Date.now() - 900000),
          rating: 4.8,
          reviews: 6,
        },
        {
          id: '2',
          gameName: 'Coin Flip',
          gameIcon: '🪙',
          players: 5,
          duration: 20,
          totalBets: 800,
          commission: 120,
          earnings: 120,
          startedAt: new Date(Date.now() - 7200000),
          endedAt: new Date(Date.now() - 6000000),
          rating: 5.0,
          reviews: 4,
        },
        {
          id: '3',
          gameName: 'Spin Wheel',
          gameIcon: '🎡',
          players: 12,
          duration: 60,
          totalBets: 2400,
          commission: 360,
          earnings: 360,
          startedAt: new Date(Date.now() - 14400000),
          endedAt: new Date(Date.now() - 10800000),
          rating: 4.9,
          reviews: 10,
        },
      ],
      earningsHistory: [
        { date: 'Mon', earnings: 180, games: 8, players: 45 },
        { date: 'Tue', earnings: 220, games: 10, players: 58 },
        { date: 'Wed', earnings: 150, games: 6, players: 32 },
        { date: 'Thu', earnings: 280, games: 12, players: 67 },
        { date: 'Fri', earnings: 310, games: 14, players: 78 },
        { date: 'Sat', earnings: 420, games: 18, players: 98 },
        { date: 'Sun', earnings: 380, games: 16, players: 89 },
      ],
      playerDemographics: [
        { level: 'Beginners', count: 456, avgSpend: 85, color: 'bg-blue-500' },
        { level: 'Regular', count: 678, avgSpend: 150, color: 'bg-green-500' },
        { level: 'VIP', count: 289, avgSpend: 320, color: 'bg-purple-500' },
        { level: 'Whales', count: 120, avgSpend: 850, color: 'bg-yellow-500' },
      ],
    };

    setStats(mockStats);
    setLoading(false);
  };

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

  // Show game room - same as UserGamesProfile
  if (view === 'game' && currentGameRoom && currentGameType) {
    // Car Racing
    if (currentGameType === 'car_racing') {
      return (
        <CarRacingGame
          roomId={currentGameRoom.id}
          userId={agentId}
          userName="Influencer"
          userRole="agent"
          onBack={handleBackToLobby}
        />
      );
    }
    
    // Lucky Dice
    if (currentGameType === 'lucky_dice') {
      return (
        <EnhancedLuckyDiceGame
          room={currentGameRoom}
          userId={agentId}
          userName="Influencer"
          userRole="agent"
          onBack={handleBackToLobby}
        />
      );
    }
    
    // Plinko
    if (currentGameType === 'plinko') {
      return (
        <PlinkoGame
          roomId={currentGameRoom.id}
          userId={agentId}
        />
      );
    }
    
    // Fallback to regular Lucky Dice for other games
    return (
      <EnhancedLuckyDiceGame
        room={currentGameRoom}
        userId={agentId}
        userName="Influencer"
        userRole="agent"
        onBack={handleBackToLobby}
      />
    );
  }

  // Show game lobby - same as UserGamesProfile
  if (view === 'lobby') {
    return (
      <EnhancedGameLobby
        userId={agentId}
        userRole="agent"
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

  const currentTier = AGENT_GAME_TIERS.find(
    t => stats.totalGamesHosted >= t.minGames
  ) || AGENT_GAME_TIERS[AGENT_GAME_TIERS.length - 1];
  
  const nextTier = AGENT_GAME_TIERS.find(
    t => t.minGames > stats.totalGamesHosted
  );

  const tierProgress = nextTier 
    ? ((stats.totalGamesHosted - (currentTier?.minGames || 0)) / 
       (nextTier.minGames - (currentTier?.minGames || 0))) * 100
    : 100;

  return (
    <div className="space-y-6 p-6">
      {/* Add Play Games Section - Same categories as UserGamesProfile */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Gamepad2 className="w-6 h-6 text-blue-600" />
                Play Games & Earn Double
              </CardTitle>
              <CardDescription>
                As an influencer, you earn from both hosting games and participating in games
              </CardDescription>
            </div>
            <Badge className="bg-blue-500 text-lg px-4 py-2">
              <Sparkles className="w-4 h-4 mr-1" />
              Dual Income
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-gray-600 mb-4">
              As an influencer, you can earn from both <strong>hosting games</strong> and{' '}
              <strong>participating in games</strong>. Join live games and compete with users!
            </p>
            
            {/* Game Categories Grid - Same as UserGamesProfile */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Quick Play Games</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {GAME_CATEGORIES.map((game) => (
                  <Button
                    key={game.id}
                    variant="outline"
                    className="h-24 flex flex-col items-center justify-center gap-2 hover:scale-105 transition-transform"
                    onClick={() => setView('lobby')}
                  >
                    <span className="text-3xl">{game.icon}</span>
                    <span className="text-sm font-semibold">{game.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <Button 
              onClick={() => setView('lobby')}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
            >
              <Play className="w-4 h-4 mr-2" />
              View All Games
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Total Earnings</p>
                <p className="text-3xl font-bold mt-1">{stats.netEarnings}</p>
                <p className="text-xs opacity-75 mt-1">coins</p>
              </div>
              <DollarSign className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Games Hosted</p>
                <p className="text-3xl font-bold mt-1">{stats.totalGamesHosted}</p>
                <p className="text-xs opacity-75 mt-1">sessions</p>
              </div>
              <Gamepad2 className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Total Players</p>
                <p className="text-3xl font-bold mt-1">{stats.totalPlayers}</p>
                <p className="text-xs opacity-75 mt-1">served</p>
              </div>
              <Users className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">This Week</p>
                <p className="text-3xl font-bold mt-1">+{stats.earningsThisWeek}</p>
                <p className="text-xs opacity-75 mt-1">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  {stats.growthRate.toFixed(1)}% growth
                </p>
              </div>
              <Trophy className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Host Tier Progress */}
      <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">{currentTier.icon}</div>
              <div>
                <CardTitle className="text-purple-700">
                  {currentTier.name}
                </CardTitle>
                <CardDescription>
                  {currentTier.commission}% commission rate
                </CardDescription>
              </div>
            </div>
            {nextTier && (
              <Badge className="bg-purple-500">
                Next: {nextTier.icon} {nextTier.name}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {nextTier && (
            <>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress to {nextTier.name}</span>
                  <span className="font-semibold">
                    {stats.totalGamesHosted} / {nextTier.minGames} games
                  </span>
                </div>
                <Progress value={tierProgress} className="h-3" />
              </div>
              <p className="text-sm text-gray-600">
                Host {nextTier.minGames - stats.totalGamesHosted} more games to unlock{' '}
                <strong>{nextTier.commission}% commission</strong>
              </p>
            </>
          )}
          
          <div className="grid grid-cols-2 gap-2">
            {currentTier.benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-purple-700">
                <Sparkles className="w-4 h-4" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="earnings" className="space-y-4">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="earnings">
            <DollarSign className="w-4 h-4 mr-2" />
            Earnings
          </TabsTrigger>
          <TabsTrigger value="sessions">
            <Clock className="w-4 h-4 mr-2" />
            Sessions
          </TabsTrigger>
          <TabsTrigger value="analytics">
            <BarChart3 className="w-4 h-4 mr-2" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="players">
            <Users className="w-4 h-4 mr-2" />
            Players
          </TabsTrigger>
        </TabsList>

        {/* Earnings Tab */}
        <TabsContent value="earnings" className="space-y-4">
          {/* Earnings Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">This Week</p>
                  <Calendar className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-3xl font-bold text-blue-600">
                  {stats.earningsThisWeek}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {stats.gamesThisWeek} games hosted
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">This Month</p>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <p className="text-3xl font-bold text-green-600">
                  {stats.earningsThisMonth}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {stats.totalGamesHosted} total games
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">Commission Rate</p>
                  <Star className="w-4 h-4 text-yellow-500" />
                </div>
                <p className="text-3xl font-bold text-yellow-600">
                  {stats.commissionRate}%
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Current tier rate
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Earnings Chart */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Earnings Trend</CardTitle>
                  <CardDescription>Last 7 days performance</CardDescription>
                </div>
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value as any)}
                  className="px-3 py-2 border rounded-lg"
                >
                  <option value="week">Last Week</option>
                  <option value="month">Last Month</option>
                  <option value="year">Last Year</option>
                </select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.earningsHistory.map((day, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{day.date}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-gray-600">{day.games} games</span>
                        <span className="text-gray-600">{day.players} players</span>
                        <span className="font-bold text-green-600">+{day.earnings}</span>
                      </div>
                    </div>
                    <div className="relative h-8 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="absolute h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
                        style={{ width: `${(day.earnings / 500) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Earning Game */}
          <Card className="border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-amber-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-yellow-600" />
                Top Earning Game
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{stats.topEarningGame.name}</p>
                  <p className="text-gray-600 mt-1">
                    {stats.topEarningGame.plays} sessions hosted
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-yellow-600">
                    {stats.topEarningGame.earnings}
                  </p>
                  <p className="text-sm text-gray-600">total earnings</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sessions Tab */}
        <TabsContent value="sessions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Game Sessions</CardTitle>
              <CardDescription>Your latest hosted games</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recentSessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-3xl">{session.gameIcon}</div>
                      <div className="flex-1">
                        <p className="font-semibold">{session.gameName}</p>
                        <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {session.players} players
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {session.duration} min
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Coins className="w-3 h-3" />
                            {session.totalBets} bet
                          </span>
                        </div>
                        {session.rating && (
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${
                                    i < Math.floor(session.rating!)
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-gray-600">
                              ({session.reviews} reviews)
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">
                        +{session.earnings}
                      </p>
                      <p className="text-sm text-gray-600">earned</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">Avg Players/Game</p>
                  <Users className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-3xl font-bold">{stats.avgPlayersPerGame}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">Peak Players</p>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <p className="text-3xl font-bold">{stats.peakPlayers}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">Player Retention</p>
                  <Zap className="w-4 h-4 text-purple-500" />
                </div>
                <p className="text-3xl font-bold">{stats.playerRetention.toFixed(1)}%</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">Avg Bet Amount</p>
                  <Coins className="w-4 h-4 text-yellow-500" />
                </div>
                <p className="text-3xl font-bold">{stats.avgBetAmount}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Total Game Time</CardTitle>
              <CardDescription>Time spent hosting games</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-6">
                <p className="text-5xl font-bold text-blue-600">
                  {Math.floor(stats.totalGameTime / 60)}h {stats.totalGameTime % 60}m
                </p>
                <p className="text-gray-600 mt-2">
                  Across {stats.totalGamesHosted} game sessions
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Players Tab */}
        <TabsContent value="players" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Player Demographics</CardTitle>
              <CardDescription>Breakdown of your player base</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.playerDemographics.map((demo, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold">{demo.level}</p>
                        <p className="text-sm text-gray-600">
                          {demo.count} players • Avg: {demo.avgSpend} coins/game
                        </p>
                      </div>
                      <Badge className={demo.color}>
                        {((demo.count / stats.totalPlayers) * 100).toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`absolute h-full ${demo.color} rounded-full`}
                        style={{ width: `${(demo.count / stats.totalPlayers) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <Eye className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                <p className="text-3xl font-bold">{stats.totalPlayers}</p>
                <p className="text-sm text-gray-600 mt-1">Total Players</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <MessageSquare className="w-8 h-8 mx-auto mb-2 text-green-500" />
                <p className="text-3xl font-bold">{stats.playerRetention.toFixed(0)}%</p>
                <p className="text-sm text-gray-600 mt-1">Return Rate</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}