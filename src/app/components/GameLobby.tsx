import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  Gamepad2,
  Users,
  Clock,
  Coins,
  Diamond,
  TrendingUp,
  Trophy,
  Play,
  Sparkles,
  Flame,
  Target,
  Zap,
} from 'lucide-react';
import { gameHostingService, GameRoom, GAME_CONFIGS, GameType } from '../services/gameHosting';

interface GameLobbyProps {
  userId: string;
  userRole: 'user' | 'agent';
  onJoinGame: (room: GameRoom) => void;
}

export function GameLobby({ userId, userRole, onJoinGame }: GameLobbyProps) {
  const [activeRooms, setActiveRooms] = useState<GameRoom[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState<'coins' | 'sapphires'>('coins');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    loadActiveRooms();
    
    // Refresh every 2 seconds
    const interval = setInterval(() => {
      loadActiveRooms();
      setRefreshKey(prev => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const loadActiveRooms = () => {
    const rooms = gameHostingService.getActiveRooms();
    setActiveRooms(rooms);
  };

  const getRemainingTime = (room: GameRoom): number => {
    const now = new Date().getTime();
    const end = new Date(room.bettingEndTime).getTime();
    return Math.max(0, Math.floor((end - now) / 1000));
  };

  const getTimeProgress = (room: GameRoom): number => {
    const now = new Date().getTime();
    const start = new Date(room.bettingStartTime).getTime();
    const end = new Date(room.bettingEndTime).getTime();
    const elapsed = now - start;
    const total = end - start;
    return Math.min(100, (elapsed / total) * 100);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getGameIcon = (gameType: GameType) => {
    return GAME_CONFIGS[gameType].icon;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'betting': return 'bg-green-100 text-green-700 border-green-300';
      case 'playing': return 'bg-blue-100 text-blue-700 border-blue-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Gamepad2 className="w-8 h-8 text-purple-600" />
            Game Lobby
          </h2>
          <p className="text-gray-600 mt-1">
            Live games hosted by system bots • Win coins & diamonds
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant={selectedCurrency === 'coins' ? 'default' : 'outline'}
            onClick={() => setSelectedCurrency('coins')}
            className="gap-2"
          >
            <Coins className="w-4 h-4" />
            Coins
          </Button>
          <Button
            variant={selectedCurrency === 'sapphires' ? 'default' : 'outline'}
            onClick={() => setSelectedCurrency('sapphires')}
            className="gap-2"
          >
            <Diamond className="w-4 h-4" />
            Sapphires
          </Button>
        </div>
      </div>

      {/* Revenue Info Banner */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Time Slot Betting</p>
                <p className="font-semibold text-purple-900">Lower Commission</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Late Bets</p>
                <p className="font-semibold text-orange-900">100% House Edge</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Commission Rate</p>
                <p className="font-semibold text-green-900">30-80% Based on Players</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Game Rooms */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeRooms.map(room => {
          const config = GAME_CONFIGS[room.gameType];
          const remainingTime = getRemainingTime(room);
          const timeProgress = getTimeProgress(room);
          const isLate = remainingTime === 0;

          return (
            <Card 
              key={room.id} 
              className={`hover:shadow-lg transition-shadow relative overflow-hidden ${
                isLate ? 'border-orange-300 bg-orange-50' : 'border-purple-200'
              }`}
            >
              {/* Status Badge */}
              <div className="absolute top-3 right-3">
                <Badge className={getStatusColor(room.status)}>
                  {room.status}
                </Badge>
              </div>

              {/* Late Bet Warning */}
              {isLate && room.status === 'betting' && (
                <div className="absolute top-0 left-0 right-0 bg-orange-500 text-white text-xs py-1 px-3 text-center font-semibold">
                  ⚠️ Late Betting - 100% to House
                </div>
              )}

              <CardHeader className={isLate ? 'pt-8' : ''}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-2xl">
                    {getGameIcon(room.gameType)}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{config.name}</CardTitle>
                    <CardDescription className="text-xs">
                      Hosted by {room.hostBot.name} {room.hostBot.avatar}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Timer */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Time Remaining
                    </span>
                    <span className={`font-bold ${
                      remainingTime <= 5 ? 'text-red-600 animate-pulse' : 'text-gray-900'
                    }`}>
                      {formatTime(remainingTime)}
                    </span>
                  </div>
                  <Progress value={timeProgress} className="h-2" />
                </div>

                {/* Players */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    Players
                  </span>
                  <span className="font-semibold">
                    {room.players.length}/{room.maxPlayers}
                  </span>
                </div>

                {/* Prize Pool */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    Prize Pool
                  </span>
                  <span className="font-bold text-green-600 flex items-center gap-1">
                    {room.totalBetAmount}
                    {room.currency === 'coins' ? (
                      <Coins className="w-4 h-4" />
                    ) : (
                      <Diamond className="w-4 h-4" />
                    )}
                  </span>
                </div>

                {/* Commission Rate */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center gap-1">
                    <Target className="w-4 h-4" />
                    House Edge
                  </span>
                  <span className="font-semibold text-purple-600">
                    {(room.systemCommission * 100).toFixed(0)}%
                  </span>
                </div>

                {/* Bet Range */}
                <div className="p-2 bg-gray-50 rounded-lg text-xs text-center">
                  <span className="text-gray-600">Bet Range: </span>
                  <span className="font-semibold">
                    {config.minBet} - {config.maxBet} {room.currency}
                  </span>
                </div>

                {/* Join Button */}
                <Button
                  onClick={() => onJoinGame(room)}
                  disabled={room.status === 'playing' || room.status === 'ended'}
                  className={`w-full ${
                    isLate 
                      ? 'bg-orange-600 hover:bg-orange-700' 
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700'
                  }`}
                >
                  <Play className="w-4 h-4 mr-2" />
                  {isLate ? 'Late Bet (100% House)' : 'Join Game'}
                </Button>

                {/* Quick Stats */}
                <div className="flex gap-2 text-xs">
                  <div className="flex-1 text-center p-2 bg-blue-50 rounded">
                    <p className="text-gray-600">Round</p>
                    <p className="font-bold text-blue-600">#{room.currentRound}</p>
                  </div>
                  <div className="flex-1 text-center p-2 bg-green-50 rounded">
                    <p className="text-gray-600">Min Players</p>
                    <p className="font-bold text-green-600">{room.minPlayers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {activeRooms.length === 0 && (
        <Card className="py-12">
          <CardContent className="text-center text-gray-500">
            <Gamepad2 className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-semibold mb-2">No Active Games</p>
            <p className="text-sm">Check back soon for new game rooms!</p>
          </CardContent>
        </Card>
      )}

      {/* Commission Breakdown Info */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            How Commission Works
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
            <div className="p-3 bg-white rounded-lg border border-indigo-200">
              <p className="text-gray-600 mb-1">2-5 Players</p>
              <p className="text-2xl font-bold text-indigo-600">30%</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-indigo-200">
              <p className="text-gray-600 mb-1">6-10 Players</p>
              <p className="text-2xl font-bold text-indigo-600">40%</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-indigo-200">
              <p className="text-gray-600 mb-1">11-20 Players</p>
              <p className="text-2xl font-bold text-indigo-600">50%</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-indigo-200">
              <p className="text-gray-600 mb-1">21-30 Players</p>
              <p className="text-2xl font-bold text-indigo-600">60%</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-indigo-200">
              <p className="text-gray-600 mb-1">31-50 Players</p>
              <p className="text-2xl font-bold text-indigo-600">70%</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-indigo-200">
              <p className="text-gray-600 mb-1">50+ Players</p>
              <p className="text-2xl font-bold text-indigo-600">80%</p>
            </div>
          </div>
          
          <div className="p-4 bg-orange-100 border border-orange-300 rounded-lg">
            <p className="text-sm font-semibold text-orange-900 flex items-center gap-2">
              <Flame className="w-4 h-4" />
              Late Bets (After Time Slot): 100% to System
            </p>
            <p className="text-xs text-orange-700 mt-1">
              Bets placed after the time slot ends go entirely to the house with no payouts.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}