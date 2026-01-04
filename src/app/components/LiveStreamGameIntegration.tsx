import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Gamepad2,
  Users,
  Clock,
  Play,
  Trophy,
  Zap,
  Globe,
} from 'lucide-react';
import { GameRoom, gameHostingService, GAME_CONFIGS, GameType } from '../services/gameHosting';

interface LiveStreamGameIntegrationProps {
  streamId: string;
  isStreamer?: boolean;
  onJoinGame: (room: GameRoom) => void;
}

export function LiveStreamGameIntegration({
  streamId,
  isStreamer = false,
  onJoinGame,
}: LiveStreamGameIntegrationProps) {
  const [activeGames, setActiveGames] = useState<GameRoom[]>([]);
  const [selectedGame, setSelectedGame] = useState<GameRoom | null>(null);

  useEffect(() => {
    loadGames();
    
    const interval = setInterval(loadGames, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadGames = () => {
    const games = gameHostingService.getActiveRooms();
    setActiveGames(games);
  };

  const createGameForStream = (gameType: GameType) => {
    const room = gameHostingService.createGameRoom(gameType, 'diamonds');
    setSelectedGame(room);
    onJoinGame(room);
  };

  const formatTime = (room: GameRoom): string => {
    const now = new Date().getTime();
    const end = new Date(room.matchEndTime).getTime();
    const left = Math.max(0, Math.floor((end - now) / 1000));
    const mins = Math.floor(left / 60);
    const secs = left % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur border-t border-purple-500/30">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-purple-400" />
            <h3 className="font-bold text-white">Live Games</h3>
            <Badge className="bg-green-600 text-white">
              <Globe className="w-3 h-3 mr-1" />
              Global
            </Badge>
          </div>
          <Badge className="bg-purple-600 text-white">
            {activeGames.length} Active
          </Badge>
        </div>

        {/* Game Quick Access */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(GAME_CONFIGS).map(([gameType, config]) => {
            const activeRoom = activeGames.find(r => r.gameType === gameType);
            
            return (
              <Card
                key={gameType}
                className="bg-gray-800 border-purple-500/30 hover:border-purple-400 transition-all cursor-pointer group"
                onClick={() => activeRoom && onJoinGame(activeRoom)}
              >
                <CardContent className="p-3">
                  <div className="text-center">
                    <div className="text-3xl mb-2">{config.icon}</div>
                    <p className="text-white text-xs font-semibold mb-1 line-clamp-1">
                      {config.name}
                    </p>
                    
                    {activeRoom ? (
                      <>
                        <div className="flex items-center justify-center gap-1 text-xs text-gray-400 mb-2">
                          <Clock className="w-3 h-3" />
                          <span>{formatTime(activeRoom)}</span>
                        </div>
                        <Badge className="w-full bg-green-600 text-white text-xs">
                          <Users className="w-3 h-3 mr-1" />
                          {activeRoom.players.length}
                        </Badge>
                      </>
                    ) : (
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isStreamer) createGameForStream(gameType as GameType);
                        }}
                        size="sm"
                        className="w-full mt-2 bg-purple-600 hover:bg-purple-700 text-xs h-7"
                        disabled={!isStreamer}
                      >
                        <Play className="w-3 h-3 mr-1" />
                        Start
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Info Banner */}
        <div className="mt-4 bg-purple-900/30 rounded-lg p-3 border border-purple-500/30">
          <div className="flex items-center gap-2 text-xs text-purple-300">
            <Zap className="w-4 h-4" />
            <p>
              {isStreamer
                ? 'Start a game to play with your viewers worldwide!'
                : 'Join any live game and compete with players globally!'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
