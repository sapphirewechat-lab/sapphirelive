import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import {
  Users,
  Video,
  Mic,
  MicOff,
  VideoOff,
  Gift,
  Gamepad2,
  Crown,
  Settings,
  Lock,
  Unlock,
  UserPlus,
  LogOut,
  MessageCircle,
  Share2,
  TrendingUp,
  DollarSign,
  Trophy,
  Target,
  Zap,
  Play,
  Timer,
  Star,
  Coins,
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { partyRoomService, PartyRoom, Participant, AVAILABLE_GAMES, ROOM_THEMES } from '../services/partyRoomService';

interface PartyRoomInterfaceProps {
  room: PartyRoom;
  currentUserId: string;
  onLeave: () => void;
}

export function PartyRoomInterface({ room, currentUserId, onLeave }: PartyRoomInterfaceProps) {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [showBettingModal, setShowBettingModal] = useState(false);
  const [betAmount, setBetAmount] = useState(100);
  const [betOnPlayer, setBetOnPlayer] = useState<string>('');
  const [messages, setMessages] = useState<any[]>([]);
  const [messageInput, setMessageInput] = useState('');

  const currentParticipant = room.participants.find(p => p.userId === currentUserId);
  const isHost = currentParticipant?.role === 'host';
  const isCoHost = currentParticipant?.role === 'co-host';

  const handleStartGame = async (gameId: string) => {
    const result = await partyRoomService.startGame(room.id, gameId, room.settings.allowBetting);
    if (result.success) {
      toast.success('Game started!', {
        description: 'Players can now place their bets',
      });
    } else {
      toast.error('Failed to start game', {
        description: result.error,
      });
    }
  };

  const handlePlaceBet = async () => {
    if (!betOnPlayer) {
      toast.error('Please select a player to bet on');
      return;
    }

    const result = await partyRoomService.placeBet(room.id, currentUserId, betOnPlayer, betAmount);
    if (result.success) {
      toast.success('Bet placed!', {
        description: `${betAmount} coins on ${betOnPlayer}`,
      });
      setShowBettingModal(false);
    } else {
      toast.error('Failed to place bet', {
        description: result.error,
      });
    }
  };

  const handleSendGift = async (receiverId: string, giftId: string, amount: number) => {
    await partyRoomService.sendGift(room.id, currentUserId, receiverId, giftId, amount);
    toast.success('Gift sent! 🎁');
  };

  const handleLeaveRoom = async () => {
    await partyRoomService.leaveRoom(room.id, currentUserId);
    onLeave();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Header */}
        <Card className="bg-black/30 backdrop-blur-lg border-white/20 text-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  {room.type === 'video' && <Video className="w-6 h-6" />}
                  {room.type === 'voice' && <Mic className="w-6 h-6" />}
                  {room.type === 'game' && <Gamepad2 className="w-6 h-6" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-2xl">{room.name}</CardTitle>
                    {room.isPrivate && <Lock className="w-4 h-4" />}
                  </div>
                  <CardDescription className="text-gray-300">
                    Hosted by {room.hostName} • {room.currentParticipants}/{room.maxParticipants} participants
                  </CardDescription>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge className="bg-green-500">
                  <Users className="w-3 h-3 mr-1" />
                  {room.currentParticipants} Live
                </Badge>
                <Badge className="bg-yellow-500">
                  <Coins className="w-3 h-3 mr-1" />
                  {room.totalEarnings} earned
                </Badge>
                <Button variant="destructive" onClick={handleLeaveRoom}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Leave
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Area - Participants/Game */}
          <div className="lg:col-span-2 space-y-4">
            {/* Participants Grid */}
            <Card className="bg-black/30 backdrop-blur-lg border-white/20 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Participants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`grid gap-4 ${
                  room.currentParticipants <= 2 ? 'grid-cols-2' : 
                  room.currentParticipants <= 4 ? 'grid-cols-2' : 
                  'grid-cols-3'
                }`}>
                  {room.participants.map((participant) => (
                    <motion.div
                      key={participant.userId}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="relative"
                    >
                      <div className="aspect-video bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg overflow-hidden relative">
                        {/* Video/Audio Placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          {participant.isCameraOn ? (
                            <div className="text-center">
                              <Avatar className="w-20 h-20 mx-auto mb-2">
                                <AvatarImage src={participant.avatar} />
                                <AvatarFallback>{participant.userName[0]}</AvatarFallback>
                              </Avatar>
                              <div className="text-xs">Camera Active</div>
                            </div>
                          ) : (
                            <div className="text-center">
                              <Avatar className="w-20 h-20 mx-auto mb-2">
                                <AvatarImage src={participant.avatar} />
                                <AvatarFallback>{participant.userName[0]}</AvatarFallback>
                              </Avatar>
                            </div>
                          )}
                        </div>

                        {/* Participant Info */}
                        <div className="absolute bottom-0 inset-x-0 bg-black/50 p-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {participant.role === 'host' && <Crown className="w-4 h-4 text-yellow-500" />}
                              <span className="text-sm font-semibold">{participant.userName}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {participant.isMuted && <MicOff className="w-4 h-4 text-red-500" />}
                              {!participant.isCameraOn && room.type === 'video' && (
                                <VideoOff className="w-4 h-4 text-red-500" />
                              )}
                              {participant.isVIP && <Star className="w-4 h-4 text-yellow-500" />}
                            </div>
                          </div>
                        </div>

                        {/* Seat Number */}
                        <div className="absolute top-2 left-2 w-8 h-8 bg-black/70 rounded-full flex items-center justify-center text-sm font-bold">
                          {participant.seatNumber}
                        </div>
                      </div>

                      {/* Quick Actions */}
                      {participant.userId !== currentUserId && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full mt-2"
                          onClick={() => handleSendGift(participant.userId, 'rose', 100)}
                        >
                          <Gift className="w-4 h-4 mr-2" />
                          Send Gift
                        </Button>
                      )}
                    </motion.div>
                  ))}

                  {/* Empty Seats */}
                  {Array.from({ length: room.maxParticipants - room.currentParticipants }).map((_, i) => (
                    <div
                      key={`empty-${i}`}
                      className="aspect-video border-2 border-dashed border-white/30 rounded-lg flex items-center justify-center"
                    >
                      <div className="text-center text-white/50">
                        <UserPlus className="w-8 h-8 mx-auto mb-2" />
                        <div className="text-xs">Empty Seat</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Game Area */}
            {room.settings.allowGames && (
              <Card className="bg-black/30 backdrop-blur-lg border-white/20 text-white">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Gamepad2 className="w-5 h-5" />
                      Games
                    </CardTitle>
                    {(isHost || isCoHost) && !room.gameSession && (
                      <Button
                        onClick={() => setSelectedGame(AVAILABLE_GAMES[0].id)}
                        className="bg-gradient-to-r from-purple-600 to-blue-600"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Start Game
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {room.gameSession ? (
                    <div className="space-y-4">
                      {/* Active Game */}
                      <div className="p-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <div className="text-3xl">
                              {AVAILABLE_GAMES.find(g => g.id === room.gameSession?.gameId)?.icon}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold">{room.gameSession.gameName}</h3>
                              <Badge className={`${
                                room.gameSession.status === 'waiting' ? 'bg-yellow-500' :
                                room.gameSession.status === 'playing' ? 'bg-green-500' :
                                'bg-gray-500'
                              }`}>
                                {room.gameSession.status}
                              </Badge>
                            </div>
                          </div>
                          {room.settings.allowBetting && room.gameSession.status === 'waiting' && (
                            <Button
                              onClick={() => setShowBettingModal(true)}
                              className="bg-yellow-500 hover:bg-yellow-600"
                            >
                              <Target className="w-4 h-4 mr-2" />
                              Place Bet
                            </Button>
                          )}
                        </div>

                        {/* Betting Pool */}
                        {room.settings.allowBetting && (
                          <div className="bg-black/30 p-3 rounded-lg mb-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm">Total Betting Pool</span>
                              <span className="text-lg font-bold">
                                {room.gameSession.bettingPool.totalAmount} coins
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs">
                              <div>
                                <div className="text-gray-300">Platform Fee (10%)</div>
                                <div className="font-semibold">{room.gameSession.bettingPool.platformFee}</div>
                              </div>
                              <div>
                                <div className="text-gray-300">Winner Share (70%)</div>
                                <div className="font-semibold">{room.gameSession.bettingPool.winnerShare}</div>
                              </div>
                              <div>
                                <div className="text-gray-300">Host Share (20%)</div>
                                <div className="font-semibold">{room.gameSession.bettingPool.hostShare}</div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Players Leaderboard */}
                        <div className="space-y-2">
                          {room.gameSession.players.map((player, index) => (
                            <div
                              key={player.userId}
                              className="flex items-center justify-between p-2 bg-black/30 rounded-lg"
                            >
                              <div className="flex items-center gap-2">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                  index === 0 ? 'bg-yellow-500' :
                                  index === 1 ? 'bg-gray-400' :
                                  index === 2 ? 'bg-orange-600' :
                                  'bg-gray-600'
                                }`}>
                                  {index + 1}
                                </div>
                                <Avatar className="w-8 h-8">
                                  <AvatarImage src={player.avatar} />
                                  <AvatarFallback>{player.userName[0]}</AvatarFallback>
                                </Avatar>
                                <span className="font-semibold">{player.userName}</span>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="text-right">
                                  <div className="text-xs text-gray-300">Score</div>
                                  <div className="font-bold">{player.currentScore}</div>
                                </div>
                                {player.betAmount > 0 && (
                                  <Badge className="bg-yellow-500">
                                    Bet: {player.betAmount}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Game Selection */
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {AVAILABLE_GAMES.map((game) => (
                        <div
                          key={game.id}
                          className="p-4 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg cursor-pointer hover:scale-105 transition-transform"
                          onClick={() => (isHost || isCoHost) && handleStartGame(game.id)}
                        >
                          <div className="text-4xl mb-2 text-center">{game.icon}</div>
                          <div className="text-center">
                            <div className="font-bold mb-1">{game.name}</div>
                            <div className="text-xs text-gray-200 mb-2">{game.description}</div>
                            <div className="flex items-center justify-center gap-2 text-xs">
                              <Badge className="bg-black/30">
                                {game.minPlayers}-{game.maxPlayers} players
                              </Badge>
                              <Badge className="bg-yellow-500">
                                {game.minBet}-{game.maxBet}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Chat & Info */}
          <div className="space-y-4">
            {/* Room Stats */}
            <Card className="bg-black/30 backdrop-blur-lg border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-lg">Room Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Total Earnings</span>
                  <Badge className="bg-green-500">{room.totalEarnings} coins</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Duration</span>
                  <span className="text-sm">
                    {room.startedAt ? Math.floor((Date.now() - room.startedAt.getTime()) / 60000) : 0} min
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Room Type</span>
                  <Badge>{room.type}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Chat */}
            <Card className="bg-black/30 backdrop-blur-lg border-white/20 text-white h-96">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Chat
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col h-full">
                <div className="flex-1 overflow-y-auto space-y-2 mb-4">
                  {messages.map((msg, i) => (
                    <div key={i} className="p-2 bg-black/30 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback>{msg.userName[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-semibold">{msg.userName}</span>
                      </div>
                      <div className="text-sm">{msg.message}</div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Type a message..."
                    className="bg-black/30 border-white/20 text-white"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        // Send message
                        setMessageInput('');
                      }
                    }}
                  />
                  <Button size="icon">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Betting Modal */}
      <Dialog open={showBettingModal} onOpenChange={setShowBettingModal}>
        <DialogContent className="bg-gradient-to-br from-purple-900 to-blue-900 text-white border-white/20">
          <DialogHeader>
            <DialogTitle className="text-2xl">Place Your Bet</DialogTitle>
            <DialogDescription className="text-gray-300">
              Choose a player and bet amount
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Player Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Bet on Player</label>
              <div className="space-y-2">
                {room.gameSession?.players.map((player) => (
                  <div
                    key={player.userId}
                    onClick={() => setBetOnPlayer(player.userId)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      betOnPlayer === player.userId
                        ? 'bg-yellow-500 ring-2 ring-yellow-300'
                        : 'bg-black/30 hover:bg-black/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={player.avatar} />
                          <AvatarFallback>{player.userName[0]}</AvatarFallback>
                        </Avatar>
                        <span className="font-semibold">{player.userName}</span>
                      </div>
                      {room.gameSession?.bettingPool.odds[player.userId] && (
                        <Badge className="bg-green-500">
                          Odds: {room.gameSession.bettingPool.odds[player.userId].toFixed(2)}x
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bet Amount */}
            <div>
              <label className="block text-sm font-medium mb-2">Bet Amount</label>
              <Input
                type="number"
                value={betAmount}
                onChange={(e) => setBetAmount(Number(e.target.value))}
                min={room.settings.minBetAmount}
                max={room.settings.maxBetAmount}
                className="bg-black/30 border-white/20 text-white"
              />
              <div className="flex gap-2 mt-2">
                {[100, 500, 1000, 5000].map((amount) => (
                  <Button
                    key={amount}
                    size="sm"
                    variant="outline"
                    onClick={() => setBetAmount(amount)}
                    className="flex-1"
                  >
                    {amount}
                  </Button>
                ))}
              </div>
            </div>

            {/* Potential Winnings */}
            {betOnPlayer && room.gameSession?.bettingPool.odds[betOnPlayer] && (
              <div className="p-4 bg-green-500/20 rounded-lg border border-green-500/50">
                <div className="text-sm text-gray-300 mb-1">Potential Winnings</div>
                <div className="text-2xl font-bold">
                  {(betAmount * room.gameSession.bettingPool.odds[betOnPlayer] * 0.7).toFixed(0)} coins
                </div>
              </div>
            )}

            <Button
              onClick={handlePlaceBet}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
            >
              <Target className="w-4 h-4 mr-2" />
              Place Bet
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
