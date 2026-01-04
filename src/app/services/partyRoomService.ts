// Party Room Service - Group Video/Voice Chat System

export interface PartyRoom {
  id: string;
  name: string;
  description?: string;
  hostId: string;
  hostName: string;
  hostAvatar?: string;
  type: 'video' | 'voice' | 'game';
  maxParticipants: number;
  currentParticipants: number;
  participants: Participant[];
  isPrivate: boolean;
  password?: string;
  theme: RoomTheme;
  settings: RoomSettings;
  status: 'waiting' | 'active' | 'ended';
  createdAt: Date;
  startedAt?: Date;
  endedAt?: Date;
  totalEarnings: number;
  liveStreamId?: string;
  gameSession?: GameSession;
}

export interface Participant {
  userId: string;
  userName: string;
  avatar?: string;
  role: 'host' | 'co-host' | 'guest' | 'viewer';
  joinedAt: Date;
  isMuted: boolean;
  isCameraOn: boolean;
  seatNumber?: number; // 1-5 for visual layout
  totalGifts: number;
  totalSpent: number;
  isVIP: boolean;
  isBanned: boolean;
}

export interface RoomTheme {
  name: string;
  background: string;
  accentColor: string;
  layout: 'grid' | 'spotlight' | 'theater';
}

export interface RoomSettings {
  allowGuests: boolean;
  requireApproval: boolean;
  allowGifts: boolean;
  allowGames: boolean;
  allowBetting: boolean;
  minBetAmount: number;
  maxBetAmount: number;
  voiceOnly: boolean;
  enableChat: boolean;
  enableEffects: boolean;
}

export interface GameSession {
  gameId: string;
  gameName: string;
  status: 'waiting' | 'playing' | 'finished';
  players: GamePlayer[];
  bettingPool: BettingPool;
  startedAt?: Date;
  finishedAt?: Date;
  winner?: string;
  rewards: GameReward[];
}

export interface GamePlayer {
  userId: string;
  userName: string;
  avatar?: string;
  betAmount: number;
  currentScore: number;
  position: number;
  hasWon?: boolean;
}

export interface BettingPool {
  totalAmount: number;
  participants: BettingParticipant[];
  odds: { [userId: string]: number };
  platformFee: number; // 10% of total pool
  winnerShare: number; // 70% of remaining pool
  hostShare: number; // 20% of remaining pool
}

export interface BettingParticipant {
  userId: string;
  userName: string;
  betOnUserId: string;
  betOnUserName: string;
  amount: number;
  potentialWin: number;
  status: 'pending' | 'won' | 'lost';
  placedAt: Date;
}

export interface GameReward {
  userId: string;
  type: 'winner' | 'participant' | 'host' | 'better';
  amount: number;
  currency: 'coins' | 'diamonds';
  reason: string;
}

export interface SocialMatchingFilter {
  location?: {
    country?: string;
    city?: string;
    radius?: number; // km
  };
  gender?: 'male' | 'female' | 'any';
  ageRange?: {
    min: number;
    max: number;
  };
  interests?: string[];
  language?: string;
  vipOnly?: boolean;
  minRating?: number;
  roomType?: 'video' | 'voice' | 'game';
  hasGame?: boolean;
  allowBetting?: boolean;
}

// Available Games (Chamet-style)
export const AVAILABLE_GAMES = [
  {
    id: 'car_racing',
    name: 'Speed Race',
    description: 'Race against others in a thrilling car race!',
    icon: '🏎️',
    minPlayers: 2,
    maxPlayers: 5,
    duration: 120, // seconds
    bettingEnabled: true,
    minBet: 50,
    maxBet: 5000,
    thumbnail: '/games/car-racing.png',
  },
  {
    id: 'ludo',
    name: 'Ludo King',
    description: 'Classic board game with friends',
    icon: '🎲',
    minPlayers: 2,
    maxPlayers: 4,
    duration: 300,
    bettingEnabled: true,
    minBet: 100,
    maxBet: 10000,
    thumbnail: '/games/ludo.png',
  },
  {
    id: 'poker',
    name: 'Poker Party',
    description: 'Texas Hold\'em poker game',
    icon: '🃏',
    minPlayers: 2,
    maxPlayers: 5,
    duration: 600,
    bettingEnabled: true,
    minBet: 200,
    maxBet: 20000,
    thumbnail: '/games/poker.png',
  },
  {
    id: 'fruit_slice',
    name: 'Fruit Ninja',
    description: 'Slice fruits and compete for highest score',
    icon: '🍉',
    minPlayers: 2,
    maxPlayers: 5,
    duration: 90,
    bettingEnabled: true,
    minBet: 50,
    maxBet: 3000,
    thumbnail: '/games/fruit-slice.png',
  },
  {
    id: 'spin_wheel',
    name: 'Lucky Wheel',
    description: 'Spin the wheel and win big!',
    icon: '🎡',
    minPlayers: 1,
    maxPlayers: 5,
    duration: 60,
    bettingEnabled: true,
    minBet: 100,
    maxBet: 10000,
    thumbnail: '/games/spin-wheel.png',
  },
  {
    id: 'trivia',
    name: 'Quiz Master',
    description: 'Answer questions faster than others',
    icon: '🧠',
    minPlayers: 2,
    maxPlayers: 5,
    duration: 180,
    bettingEnabled: true,
    minBet: 50,
    maxBet: 5000,
    thumbnail: '/games/trivia.png',
  },
];

// Room Themes
export const ROOM_THEMES = [
  {
    name: 'Sapphire Luxury',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    accentColor: '#667eea',
    layout: 'grid' as const,
  },
  {
    name: 'Neon Nights',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    accentColor: '#f5576c',
    layout: 'spotlight' as const,
  },
  {
    name: 'Gaming Arena',
    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    accentColor: '#4facfe',
    layout: 'theater' as const,
  },
  {
    name: 'Royal Gold',
    background: 'linear-gradient(135deg, #ffd89b 0%, #19547b 100%)',
    accentColor: '#ffd89b',
    layout: 'grid' as const,
  },
];

class PartyRoomService {
  private activeRooms: Map<string, PartyRoom> = new Map();

  // Create Party Room
  async createRoom(hostId: string, config: {
    name: string;
    description?: string;
    type: 'video' | 'voice' | 'game';
    maxParticipants?: number;
    isPrivate?: boolean;
    password?: string;
    theme?: RoomTheme;
    settings?: Partial<RoomSettings>;
  }): Promise<PartyRoom> {
    const room: PartyRoom = {
      id: `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: config.name,
      description: config.description,
      hostId,
      hostName: '', // Fetch from DB
      type: config.type,
      maxParticipants: config.maxParticipants || 5,
      currentParticipants: 1,
      participants: [],
      isPrivate: config.isPrivate || false,
      password: config.password,
      theme: config.theme || ROOM_THEMES[0],
      settings: {
        allowGuests: true,
        requireApproval: config.isPrivate || false,
        allowGifts: true,
        allowGames: config.type === 'game',
        allowBetting: config.type === 'game',
        minBetAmount: 50,
        maxBetAmount: 10000,
        voiceOnly: config.type === 'voice',
        enableChat: true,
        enableEffects: true,
        ...config.settings,
      },
      status: 'waiting',
      createdAt: new Date(),
      totalEarnings: 0,
    };

    // Add host as first participant
    room.participants.push({
      userId: hostId,
      userName: '', // Fetch from DB
      role: 'host',
      joinedAt: new Date(),
      isMuted: false,
      isCameraOn: config.type === 'video',
      seatNumber: 1,
      totalGifts: 0,
      totalSpent: 0,
      isVIP: false,
      isBanned: false,
    });

    this.activeRooms.set(room.id, room);

    // In production, save to database
    await this.saveRoomToDB(room);

    return room;
  }

  // Join Party Room
  async joinRoom(
    roomId: string,
    userId: string,
    password?: string
  ): Promise<{ success: boolean; room?: PartyRoom; error?: string }> {
    const room = this.activeRooms.get(roomId);

    if (!room) {
      return { success: false, error: 'Room not found' };
    }

    // Check if room is full
    if (room.currentParticipants >= room.maxParticipants) {
      return { success: false, error: 'Room is full' };
    }

    // Check password for private rooms
    if (room.isPrivate && room.password !== password) {
      return { success: false, error: 'Invalid password' };
    }

    // Check if user is already in room
    const existing = room.participants.find(p => p.userId === userId);
    if (existing) {
      return { success: true, room };
    }

    // Find available seat
    const occupiedSeats = room.participants.map(p => p.seatNumber).filter(Boolean);
    const availableSeat = [1, 2, 3, 4, 5].find(s => !occupiedSeats.includes(s));

    // Add participant
    const participant: Participant = {
      userId,
      userName: '', // Fetch from DB
      role: 'guest',
      joinedAt: new Date(),
      isMuted: false,
      isCameraOn: room.type === 'video',
      seatNumber: availableSeat,
      totalGifts: 0,
      totalSpent: 0,
      isVIP: false,
      isBanned: false,
    };

    room.participants.push(participant);
    room.currentParticipants++;

    // If this is the first join after host, start the room
    if (room.status === 'waiting' && room.currentParticipants >= 2) {
      room.status = 'active';
      room.startedAt = new Date();
    }

    await this.updateRoomInDB(room);

    return { success: true, room };
  }

  // Leave Room
  async leaveRoom(roomId: string, userId: string): Promise<void> {
    const room = this.activeRooms.get(roomId);
    if (!room) return;

    const participant = room.participants.find(p => p.userId === userId);
    if (!participant) return;

    // If host is leaving, assign new host or end room
    if (participant.role === 'host') {
      if (room.participants.length > 1) {
        // Assign co-host or longest participant as new host
        const coHost = room.participants.find(p => p.role === 'co-host');
        if (coHost) {
          coHost.role = 'host';
          room.hostId = coHost.userId;
        } else {
          const oldest = room.participants
            .filter(p => p.userId !== userId)
            .sort((a, b) => a.joinedAt.getTime() - b.joinedAt.getTime())[0];
          oldest.role = 'host';
          room.hostId = oldest.userId;
        }
      } else {
        // End room if host is the only one
        await this.endRoom(roomId);
        return;
      }
    }

    // Remove participant
    room.participants = room.participants.filter(p => p.userId !== userId);
    room.currentParticipants--;

    await this.updateRoomInDB(room);
  }

  // Start Game in Room
  async startGame(
    roomId: string,
    gameId: string,
    bettingEnabled: boolean = true
  ): Promise<{ success: boolean; error?: string }> {
    const room = this.activeRooms.get(roomId);
    if (!room) {
      return { success: false, error: 'Room not found' };
    }

    if (!room.settings.allowGames) {
      return { success: false, error: 'Games not allowed in this room' };
    }

    const game = AVAILABLE_GAMES.find(g => g.id === gameId);
    if (!game) {
      return { success: false, error: 'Game not found' };
    }

    if (room.participants.length < game.minPlayers) {
      return { success: false, error: `Need at least ${game.minPlayers} players` };
    }

    // Create game session
    room.gameSession = {
      gameId,
      gameName: game.name,
      status: 'waiting',
      players: room.participants.map((p, index) => ({
        userId: p.userId,
        userName: p.userName,
        avatar: p.avatar,
        betAmount: 0,
        currentScore: 0,
        position: index + 1,
      })),
      bettingPool: {
        totalAmount: 0,
        participants: [],
        odds: {},
        platformFee: 0,
        winnerShare: 0,
        hostShare: 0,
      },
      rewards: [],
    };

    await this.updateRoomInDB(room);

    return { success: true };
  }

  // Place Bet
  async placeBet(
    roomId: string,
    betterId: string,
    betOnUserId: string,
    amount: number
  ): Promise<{ success: boolean; error?: string }> {
    const room = this.activeRooms.get(roomId);
    if (!room || !room.gameSession) {
      return { success: false, error: 'No active game' };
    }

    if (room.gameSession.status !== 'waiting') {
      return { success: false, error: 'Betting is closed' };
    }

    if (amount < room.settings.minBetAmount || amount > room.settings.maxBetAmount) {
      return {
        success: false,
        error: `Bet must be between ${room.settings.minBetAmount} and ${room.settings.maxBetAmount} coins`,
      };
    }

    // Check if user has enough coins
    // In production, verify balance from database

    const player = room.gameSession.players.find(p => p.userId === betOnUserId);
    if (!player) {
      return { success: false, error: 'Player not found' };
    }

    // Add to betting pool
    const bet: BettingParticipant = {
      userId: betterId,
      userName: '', // Fetch from DB
      betOnUserId,
      betOnUserName: player.userName,
      amount,
      potentialWin: 0, // Calculate based on odds
      status: 'pending',
      placedAt: new Date(),
    };

    room.gameSession.bettingPool.participants.push(bet);
    room.gameSession.bettingPool.totalAmount += amount;

    // Update odds
    this.calculateOdds(room.gameSession);

    await this.updateRoomInDB(room);

    return { success: true };
  }

  // Calculate Odds
  private calculateOdds(gameSession: GameSession): void {
    const pool = gameSession.bettingPool;
    const totalBets = pool.totalAmount;

    // Calculate odds for each player
    gameSession.players.forEach(player => {
      const betsOnPlayer = pool.participants
        .filter(b => b.betOnUserId === player.userId)
        .reduce((sum, b) => sum + b.amount, 0);

      // Odds = Total Pool / Bets on Player
      pool.odds[player.userId] = betsOnPlayer > 0 ? totalBets / betsOnPlayer : 0;
    });

    // Update potential winnings
    pool.participants.forEach(bet => {
      const odds = pool.odds[bet.betOnUserId];
      const platformFeeAmount = totalBets * 0.1;
      const remainingPool = totalBets - platformFeeAmount;
      
      bet.potentialWin = bet.amount * odds * 0.7; // 70% to winners
    });

    pool.platformFee = totalBets * 0.1;
    pool.winnerShare = (totalBets - pool.platformFee) * 0.7;
    pool.hostShare = (totalBets - pool.platformFee) * 0.2;
  }

  // Finish Game and Distribute Rewards
  async finishGame(
    roomId: string,
    winnerId: string,
    scores: { userId: string; score: number }[]
  ): Promise<GameReward[]> {
    const room = this.activeRooms.get(roomId);
    if (!room || !room.gameSession) {
      return [];
    }

    room.gameSession.status = 'finished';
    room.gameSession.finishedAt = new Date();
    room.gameSession.winner = winnerId;

    // Update scores
    scores.forEach(({ userId, score }) => {
      const player = room.gameSession!.players.find(p => p.userId === userId);
      if (player) {
        player.currentScore = score;
      }
    });

    // Sort by score
    room.gameSession.players.sort((a, b) => b.currentScore - a.currentScore);
    room.gameSession.players.forEach((player, index) => {
      player.position = index + 1;
      player.hasWon = player.userId === winnerId;
    });

    // Distribute rewards
    const rewards = this.distributeGameRewards(room);

    room.gameSession.rewards = rewards;
    await this.updateRoomInDB(room);

    return rewards;
  }

  // Distribute Game Rewards (Chamet Model)
  private distributeGameRewards(room: PartyRoom): GameReward[] {
    const rewards: GameReward[] = [];
    const pool = room.gameSession!.bettingPool;
    const winner = room.gameSession!.players.find(p => p.hasWon);

    if (!winner) return rewards;

    // 1. Platform Fee (10%)
    const platformFee = pool.totalAmount * 0.1;

    // 2. Winner Prize (70% of remaining)
    const remainingAfterFee = pool.totalAmount - platformFee;
    const winnerPrize = remainingAfterFee * 0.7;

    rewards.push({
      userId: winner.userId,
      type: 'winner',
      amount: winnerPrize,
      currency: 'coins',
      reason: 'Game winner',
    });

    // 3. Host Share (20% of remaining)
    const hostShare = remainingAfterFee * 0.2;
    rewards.push({
      userId: room.hostId,
      type: 'host',
      amount: hostShare,
      currency: 'coins',
      reason: 'Room host commission',
    });

    // 4. Participation Rewards (10% of remaining, split among non-winners)
    const participationPool = remainingAfterFee * 0.1;
    const nonWinners = room.gameSession!.players.filter(p => !p.hasWon);
    
    if (nonWinners.length > 0) {
      const participationReward = participationPool / nonWinners.length;
      nonWinners.forEach(player => {
        rewards.push({
          userId: player.userId,
          type: 'participant',
          amount: participationReward,
          currency: 'coins',
          reason: 'Participation reward',
        });
      });
    }

    // 5. Betting Winners
    const winningBets = pool.participants.filter(b => b.betOnUserId === winner.userId);
    winningBets.forEach(bet => {
      bet.status = 'won';
      rewards.push({
        userId: bet.userId,
        type: 'better',
        amount: bet.potentialWin,
        currency: 'coins',
        reason: `Won bet on ${winner.userName}`,
      });
    });

    // Mark losing bets
    pool.participants.forEach(bet => {
      if (bet.betOnUserId !== winner.userId) {
        bet.status = 'lost';
      }
    });

    return rewards;
  }

  // Find Rooms with Filters
  async findRooms(filters: SocialMatchingFilter): Promise<PartyRoom[]> {
    let rooms = Array.from(this.activeRooms.values());

    // Apply filters
    if (filters.roomType) {
      rooms = rooms.filter(r => r.type === filters.roomType);
    }

    if (filters.hasGame !== undefined) {
      rooms = rooms.filter(r => filters.hasGame ? r.gameSession !== undefined : r.gameSession === undefined);
    }

    if (filters.allowBetting !== undefined) {
      rooms = rooms.filter(r => r.settings.allowBetting === filters.allowBetting);
    }

    if (filters.vipOnly) {
      rooms = rooms.filter(r => r.participants.some(p => p.isVIP));
    }

    // Sort by popularity
    rooms.sort((a, b) => b.currentParticipants - a.currentParticipants);

    return rooms;
  }

  // End Room
  async endRoom(roomId: string): Promise<void> {
    const room = this.activeRooms.get(roomId);
    if (!room) return;

    room.status = 'ended';
    room.endedAt = new Date();

    await this.updateRoomInDB(room);
    this.activeRooms.delete(roomId);
  }

  // Send Gift in Room
  async sendGift(
    roomId: string,
    senderId: string,
    receiverId: string,
    giftId: string,
    amount: number
  ): Promise<void> {
    const room = this.activeRooms.get(roomId);
    if (!room) return;

    const sender = room.participants.find(p => p.userId === senderId);
    const receiver = room.participants.find(p => p.userId === receiverId);

    if (sender && receiver) {
      sender.totalSpent += amount;
      receiver.totalGifts += amount;
      room.totalEarnings += amount;

      // Host gets 20% of gifts sent to others
      if (receiverId !== room.hostId) {
        const hostParticipant = room.participants.find(p => p.userId === room.hostId);
        if (hostParticipant) {
          hostParticipant.totalGifts += amount * 0.2;
        }
      }

      await this.updateRoomInDB(room);
    }
  }

  // Private helper methods
  private async saveRoomToDB(room: PartyRoom): Promise<void> {
    // In production, save to Supabase
    console.log('Saving room to DB:', room.id);
  }

  private async updateRoomInDB(room: PartyRoom): Promise<void> {
    // In production, update in Supabase
    console.log('Updating room in DB:', room.id);
  }

  // Get Room by ID
  getRoom(roomId: string): PartyRoom | undefined {
    return this.activeRooms.get(roomId);
  }

  // Get Active Rooms
  getActiveRooms(): PartyRoom[] {
    return Array.from(this.activeRooms.values());
  }
}

export const partyRoomService = new PartyRoomService();
