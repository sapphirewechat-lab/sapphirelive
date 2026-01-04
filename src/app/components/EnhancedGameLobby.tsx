import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Progress } from './ui/progress';
import {
  Gamepad2, Users, Clock, Coins, Diamond, TrendingUp, Trophy, Play, Sparkles,
  Flame, Target, Zap, Star, ArrowRight, X, RotateCcw
} from 'lucide-react';
import { gameHostingService, GameRoom, GAME_CONFIGS, GameType } from '../services/gameHosting';
import {
  ColorPredictionGame,
  CoinFlipGame,
  Lucky7Game,
  DragonTigerGame,
  MinesGame,
  CardHiLoGame
} from './games/BettingGames';
import { LuckyDiceGame } from './games/LuckyDiceGame';
import { CarRacingGame } from './games/CarRacingGame';
import { PlinkoGame } from './games/PlinkoGame';
import { AviatorGame } from './games/AviatorGame';
import { WheelGame } from './games/WheelGame';
import { HiLoTowerGame } from './games/HiLoTowerGame';

interface EnhancedGameLobbyProps {
  userId: string;
  userRole: 'user' | 'agent';
  onJoinGame?: (room: GameRoom) => void;
}

export function EnhancedGameLobby({ userId, userRole, onJoinGame }: EnhancedGameLobbyProps) {
  const [activeRooms, setActiveRooms] = useState<GameRoom[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState<'coins' | 'sapphires'>('sapphires');
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedGame, setSelectedGame] = useState<GameType | null>(null);
  const [showGameDialog, setShowGameDialog] = useState(false);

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
      case 'waiting': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'betting': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'playing': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const handlePlayGame = (gameType: GameType) => {
    setSelectedGame(gameType);
    setShowGameDialog(true);
  };

  const handleBet = (amount: number, prediction: string) => {
    console.log(`Bet placed: ${amount} on ${prediction}`);
    // Handle bet logic here
  };

  // Quick Play Games (doesn't require room)
  const quickPlayGames: GameType[] = [
    'aviator',
    'wheel_fortune',
    'hilo_tower',
    'color_prediction',
    'coin_flip',
    'lucky_7',
    'dragon_tiger',
    'mines',
    'card_high_low',
    'plinko',
    'car_racing'
  ];

  // Room-based Games
  const roomGames = Object.keys(GAME_CONFIGS).filter(
    game => !quickPlayGames.includes(game as GameType)
  ) as GameType[];

  return (
    <div className="space-y-4">
      {/* Enhanced Header */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-purple-500/30 bg-gradient-to-br from-purple-900/50 via-pink-900/30 to-purple-900/50 p-4">
        {/* Animated Background */}
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              'linear-gradient(45deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
              'linear-gradient(225deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
              'linear-gradient(45deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
            ],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-black flex items-center gap-2 mb-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <Gamepad2 className="w-7 h-7 text-white" />
              </div>
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Game Lobby
              </span>
            </motion.h2>
            <p className="text-gray-400 text-sm ml-14">
              Play instant games or join live rooms • Win big with multipliers up to 11x
            </p>
          </div>
          
          <div className="flex flex-col gap-1.5">
            <Button
              variant={selectedCurrency === 'sapphires' ? 'default' : 'outline'}
              onClick={() => setSelectedCurrency('sapphires')}
              className="gap-1.5 h-8 text-xs"
              size="sm"
            >
              <Diamond className="w-3 h-3" />
              <span className="hidden md:inline">Sapphires</span>
            </Button>
            <Button
              variant={selectedCurrency === 'coins' ? 'default' : 'outline'}
              onClick={() => setSelectedCurrency('coins')}
              className="gap-1.5 h-8 text-xs hidden md:flex"
              size="sm"
            >
              <Coins className="w-3 h-3" />
              Coins
            </Button>
          </div>
        </div>
      </div>

      {/* Game Categories */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-400" />
            <h3 className="text-xl font-black text-white">Quick Play Games</h3>
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-xs h-5">
              <Sparkles className="w-2.5 h-2.5 mr-1" />
              Instant Play
            </Badge>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickPlayGames.map((gameType) => {
            const config = GAME_CONFIGS[gameType];
            return (
              <motion.div
                key={gameType}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card
                  className="cursor-pointer border-2 border-purple-500/30 bg-gradient-to-br from-gray-800/80 to-gray-900/80 hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/30 transition-all backdrop-blur-sm overflow-hidden group"
                  onClick={() => handlePlayGame(gameType)}
                >
                  <CardContent className="p-4 text-center relative">
                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/20 group-hover:to-pink-600/20 transition-all" />
                    
                    <div className="relative z-10">
                      <div className="text-4xl mb-2">{getGameIcon(gameType)}</div>
                      <p className="text-white font-bold mb-0.5 text-sm">{config.name}</p>
                      <p className="text-[10px] text-gray-400 mb-2 line-clamp-2">{config.description}</p>
                      <Button
                        size="sm"
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 h-7 text-xs"
                      >
                        <Play className="w-2.5 h-2.5 mr-1" />
                        Play Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Live Room Games */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" />
            <h3 className="text-xl font-black text-white">Live Room Games</h3>
            <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-xs h-5">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse mr-1" />
              Live
            </Badge>
          </div>
          <Button variant="outline" size="sm" onClick={loadActiveRooms} className="h-7 text-xs">
            <RotateCcw className="w-3 h-3 mr-1.5" />
            Refresh
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {activeRooms.filter(room => roomGames.includes(room.gameType)).map((room) => {
            const config = GAME_CONFIGS[room.gameType];
            const remainingTime = getRemainingTime(room);
            const timeProgress = getTimeProgress(room);
            const isLate = remainingTime === 0;

            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card
                  className={`hover:shadow-xl transition-all relative overflow-hidden border-2 ${
                    isLate
                      ? 'border-orange-500/50 bg-gradient-to-br from-orange-900/20 to-red-900/20'
                      : 'border-purple-500/30 bg-gradient-to-br from-gray-800/80 to-gray-900/80'
                  } backdrop-blur-sm`}
                >
                  {/* Status Badge */}
                  <div className="absolute top-2 right-2 z-10">
                    <Badge className={getStatusColor(room.status) + ' backdrop-blur-sm text-xs h-5'}>
                      {room.status}
                    </Badge>
                  </div>

                  {/* Late Bet Warning */}
                  {isLate && room.status === 'betting' && (
                    <motion.div
                      animate={{ opacity: [1, 0.7, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="absolute top-0 left-0 right-0 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] py-1 px-2 text-center font-bold"
                    >
                      ⚠️ Late Betting Phase - Higher House Edge
                    </motion.div>
                  )}

                  <CardHeader className={isLate ? 'pt-8 pb-2' : 'pt-4 pb-2'}>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-2xl shadow-lg">
                        {getGameIcon(room.gameType)}
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-sm text-white">{config.name}</CardTitle>
                        <CardDescription className="text-[10px] flex items-center gap-1 text-gray-400">
                          <span className="text-base">{room.hostBot.avatar}</span>
                          {room.hostBot.name}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3 px-4 pb-3">
                    {/* Timer - Hidden as per requirement but keeping progress bar */}
                    <div className="space-y-1.5">
                      <Progress value={timeProgress} className="h-1.5" />
                    </div>

                    {/* Players */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        Players
                      </span>
                      <span className="font-semibold text-white">
                        {room.players.length}/{room.maxPlayers}
                      </span>
                    </div>

                    {/* Prize Pool */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400 flex items-center gap-1">
                        <Trophy className="w-3 h-3" />
                        Prize Pool
                      </span>
                      <span className="font-bold text-green-400 flex items-center gap-1">
                        {room.totalBetAmount}
                        {room.currency === 'coins' ? (
                          <Coins className="w-3 h-3" />
                        ) : (
                          <Diamond className="w-3 h-3" />
                        )}
                      </span>
                    </div>

                    {/* Join Button */}
                    <Button
                      onClick={() => onJoinGame && onJoinGame(room)}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 font-bold h-8 text-xs"
                    >
                      <Play className="w-3 h-3 mr-1.5" />
                      Join Game
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {activeRooms.filter(room => roomGames.includes(room.gameType)).length === 0 && (
          <Card className="border-2 border-purple-500/30 bg-gray-800/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <Gamepad2 className="w-12 h-12 mx-auto mb-3 text-gray-600" />
              <p className="text-gray-400">No active rooms at the moment</p>
              <p className="text-gray-500 text-xs mt-1.5">Try our Quick Play games above!</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Game Dialog */}
      <Dialog open={showGameDialog} onOpenChange={setShowGameDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 border-2 border-purple-500/50">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-black flex items-center gap-2">
                <span className="text-4xl">{selectedGame && getGameIcon(selectedGame)}</span>
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {selectedGame && GAME_CONFIGS[selectedGame].name}
                </span>
              </DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowGameDialog(false)}
                className="rounded-full"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <DialogDescription className="text-gray-400 text-sm">
              {selectedGame && GAME_CONFIGS[selectedGame].description}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4">
            {selectedGame === 'color_prediction' && <ColorPredictionGame onBet={handleBet} />}
            {selectedGame === 'coin_flip' && <CoinFlipGame onBet={handleBet} />}
            {selectedGame === 'lucky_7' && <Lucky7Game onBet={handleBet} />}
            {selectedGame === 'dragon_tiger' && <DragonTigerGame onBet={handleBet} />}
            {selectedGame === 'mines' && <MinesGame onBet={handleBet} />}
            {selectedGame === 'card_high_low' && <CardHiLoGame onBet={handleBet} />}
            {selectedGame === 'lucky_dice' && <LuckyDiceGame />}
            {selectedGame === 'car_racing' && <CarRacingGame onBet={handleBet} userId={userId} />}
            {selectedGame === 'plinko' && <PlinkoGame onBet={handleBet} userId={userId} />}
            {selectedGame === 'aviator' && <AviatorGame onBet={handleBet} userId={userId} />}
            {selectedGame === 'wheel_fortune' && <WheelGame onBet={handleBet} userId={userId} />}
            {selectedGame === 'hilo_tower' && <HiLoTowerGame onBet={handleBet} userId={userId} />}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}