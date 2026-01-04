// System Bot Game Hosting Service
// Manages automated game rooms with 3-minute match cycles

export type GameType = 
  | 'lucky_dice' 
  | 'coin_flip' 
  | 'roulette' 
  | 'number_guess' 
  | 'card_high_low'
  | 'color_prediction'
  | 'wheel_spin'
  | 'crash_game'
  | 'dragon_tiger'
  | 'baccarat'
  | 'andar_bahar'
  | 'teen_patti'
  | 'lucky_7'
  | 'mines'
  | 'plinko'
  | 'car_racing'
  | 'aviator'
  | 'wheel_fortune'
  | 'hilo_tower'
  | 'limbo'
  | 'keno';

export type BetCurrency = 'coins' | 'sapphires';

export interface SystemBot {
  id: string;
  name: string;
  avatar: string;
  level: number;
  gamesHosted: number;
  totalPlayers: number;
  trustScore: number;
}

export interface GameRoom {
  id: string;
  gameType: GameType;
  hostBot: SystemBot;
  status: 'betting' | 'playing' | 'ended' | 'results';
  currentRound: number;
  
  // 3-minute match timer
  matchStartTime: Date;
  matchEndTime: Date;
  bettingPhaseEndTime: Date; // 2.5 mins for betting, 30 secs for results
  timeSlotDuration: number; // For compatibility
  
  // Participants
  players: GamePlayer[];
  userBets: Map<string, GameBet[]>; // userId -> their bets for this round
  bets: GameBet[]; // Flat array of all bets for easy access
  maxPlayers: number;
  minPlayers: number;
  
  // Currency
  currency: BetCurrency;
  totalBetAmount: number; // Total bets placed in this round
  
  // Results
  result?: GameResult;
  winners: GameWinner[];
  payouts: Array<{ userId: string; amount: number }>; // Payouts for winners
  systemCommission: number; // House edge (0.3-0.8)
  
  createdAt: Date;
  endedAt?: Date;
  
  // Timing properties for compatibility
  bettingStartTime: Date;
  bettingEndTime: Date;
}

export interface GamePlayer {
  userId: string;
  userName: string;
  avatar?: string;
  role: 'user' | 'agent';
  joinedAt: Date;
  totalBetThisRound: number;
  totalWinningsThisRound: number;
}

export interface GameBet {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  currency: BetCurrency;
  prediction: any;
  placedAt: Date;
  status: 'pending' | 'won' | 'lost';
  winAmount?: number;
}

export interface GameResult {
  gameType: GameType;
  outcome: any;
  timestamp: Date;
  roundNumber: number;
}

export interface GameWinner {
  userId: string;
  userName: string;
  totalBet: number;
  totalWon: number;
  netProfit: number;
  tdsDeducted?: number; // TDS deducted if applicable
}

// System bots that host games
export const SYSTEM_BOTS: SystemBot[] = [
  {
    id: 'bot_lucky_lina',
    name: 'Lucky Lina',
    avatar: '🎰',
    level: 99,
    gamesHosted: 15234,
    totalPlayers: 89456,
    trustScore: 98.5,
  },
  {
    id: 'bot_dice_master',
    name: 'Dice Master',
    avatar: '',
    level: 95,
    gamesHosted: 12890,
    totalPlayers: 67234,
    trustScore: 97.8,
  },
  {
    id: 'bot_fortune_felix',
    name: 'Fortune Felix',
    avatar: '🍀',
    level: 88,
    gamesHosted: 9876,
    totalPlayers: 54321,
    trustScore: 96.2,
  },
  {
    id: 'bot_golden_ace',
    name: 'Golden Ace',
    avatar: '🃏',
    level: 92,
    gamesHosted: 11234,
    totalPlayers: 62345,
    trustScore: 97.1,
  },
  {
    id: 'bot_spin_queen',
    name: 'Spin Queen',
    avatar: '👑',
    level: 90,
    gamesHosted: 10567,
    totalPlayers: 58901,
    trustScore: 96.8,
  },
];

// Game configurations
export const GAME_CONFIGS = {
  lucky_dice: {
    name: 'Lucky Dice',
    icon: '🎲',
    description: 'Predict the dice roll result',
    minBet: 10,
    maxBet: 10000,
    timeSlot: 30, // seconds
    maxPlayers: 50,
    minPlayers: 2,
  },
  coin_flip: {
    name: 'Coin Flip',
    icon: '🪙',
    description: 'Heads or Tails',
    minBet: 5,
    maxBet: 5000,
    timeSlot: 20,
    maxPlayers: 100,
    minPlayers: 2,
  },
  roulette: {
    name: 'Roulette',
    icon: '🎯',
    description: 'Classic roulette wheel',
    minBet: 20,
    maxBet: 20000,
    timeSlot: 45,
    maxPlayers: 100,
    minPlayers: 3,
  },
  number_guess: {
    name: 'Number Guess',
    icon: '🔢',
    description: 'Guess the lucky number (1-100)',
    minBet: 10,
    maxBet: 8000,
    timeSlot: 25,
    maxPlayers: 50,
    minPlayers: 2,
  },
  card_high_low: {
    name: 'Card High/Low',
    icon: '🃏',
    description: 'Will the next card be higher or lower?',
    minBet: 15,
    maxBet: 10000,
    timeSlot: 20,
    maxPlayers: 50,
    minPlayers: 2,
  },
  color_prediction: {
    name: 'Color Prediction',
    icon: '🌈',
    description: 'Predict the winning color',
    minBet: 10,
    maxBet: 5000,
    timeSlot: 25,
    maxPlayers: 100,
    minPlayers: 3,
  },
  wheel_spin: {
    name: 'Wheel Spin',
    icon: '🎡',
    description: 'Fortune wheel with multipliers',
    minBet: 20,
    maxBet: 15000,
    timeSlot: 30,
    maxPlayers: 50,
    minPlayers: 2,
  },
  crash_game: {
    name: 'Crash',
    icon: '📈',
    description: 'Cash out before the crash!',
    minBet: 10,
    maxBet: 10000,
    timeSlot: 40,
    maxPlayers: 100,
    minPlayers: 2,
  },
  dragon_tiger: {
    name: 'Dragon Tiger',
    icon: '🐉',
    description: 'Dragon vs Tiger - Predict the winner',
    minBet: 20,
    maxBet: 15000,
    timeSlot: 30,
    maxPlayers: 100,
    minPlayers: 2,
  },
  baccarat: {
    name: 'Baccarat',
    icon: '💎',
    description: 'Classic Baccarat - Player or Banker',
    minBet: 50,
    maxBet: 25000,
    timeSlot: 40,
    maxPlayers: 50,
    minPlayers: 2,
  },
  andar_bahar: {
    name: 'Andar Bahar',
    icon: '🎴',
    description: 'Traditional Indian card game',
    minBet: 15,
    maxBet: 12000,
    timeSlot: 35,
    maxPlayers: 100,
    minPlayers: 3,
  },
  teen_patti: {
    name: 'Teen Patti',
    icon: '♠️',
    description: 'Indian Poker - 3 Card Game',
    minBet: 25,
    maxBet: 15000,
    timeSlot: 45,
    maxPlayers: 50,
    minPlayers: 3,
  },
  lucky_7: {
    name: 'Lucky 7',
    icon: '7️⃣',
    description: 'Bet on 7 Up, 7 Down, or Lucky 7',
    minBet: 10,
    maxBet: 8000,
    timeSlot: 25,
    maxPlayers: 100,
    minPlayers: 2,
  },
  mines: {
    name: 'Mines',
    icon: '💣',
    description: 'Avoid the mines and collect gems',
    minBet: 5,
    maxBet: 5000,
    timeSlot: 60,
    maxPlayers: 1,
    minPlayers: 1,
  },
  plinko: {
    name: 'Plinko',
    icon: '📍',
    description: 'Drop the ball and win big',
    minBet: 10,
    maxBet: 10000,
    timeSlot: 20,
    maxPlayers: 50,
    minPlayers: 1,
  },
  car_racing: {
    name: 'Car Racing',
    icon: '🏎️',
    description: 'Bet on your favorite car and watch the race!',
    minBet: 50,
    maxBet: 20000,
    timeSlot: 45,
    maxPlayers: 100,
    minPlayers: 2,
  },
  aviator: {
    name: 'Aviator',
    icon: '✈️',
    description: 'Fly high and cash out in time',
    minBet: 10,
    maxBet: 15000,
    timeSlot: 30,
    maxPlayers: 100,
    minPlayers: 2,
  },
  wheel_fortune: {
    name: 'Wheel Fortune',
    icon: '🎡',
    description: 'Spin the wheel and win big',
    minBet: 10,
    maxBet: 10000,
    timeSlot: 30,
    maxPlayers: 50,
    minPlayers: 2,
  },
  hilo_tower: {
    name: 'Hi-Lo Tower',
    icon: '쌓기',
    description: 'Predict the next card in the tower',
    minBet: 10,
    maxBet: 10000,
    timeSlot: 30,
    maxPlayers: 50,
    minPlayers: 2,
  },
  limbo: {
    name: 'Limbo',
    icon: '🚀',
    description: 'Predict the multiplier target',
    minBet: 10,
    maxBet: 10000,
    timeSlot: 25,
    maxPlayers: 100,
    minPlayers: 2,
  },
  keno: {
    name: 'Keno',
    icon: '🎱',
    description: 'Pick numbers and match them',
    minBet: 10,
    maxBet: 8000,
    timeSlot: 35,
    maxPlayers: 100,
    minPlayers: 2,
  },
};

class GameHostingService {
  private activeRooms: Map<string, GameRoom> = new Map();
  private gameHistory: GameRoom[] = [];

  // Create a new game room
  createGameRoom(
    gameType: GameType,
    currency: BetCurrency = 'coins',
    timeSlotDuration?: number
  ): GameRoom {
    const config = GAME_CONFIGS[gameType];
    const bot = SYSTEM_BOTS[Math.floor(Math.random() * SYSTEM_BOTS.length)];
    const now = new Date();
    
    const room: GameRoom = {
      id: `game_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      gameType,
      hostBot: bot,
      status: 'betting',
      currentRound: 1,
      matchStartTime: now,
      matchEndTime: new Date(now.getTime() + 180000), // 3 minutes
      bettingPhaseEndTime: new Date(now.getTime() + 150000), // 2.5 minutes
      timeSlotDuration: timeSlotDuration || config.timeSlot,
      players: [],
      userBets: new Map(),
      bets: [],
      maxPlayers: config.maxPlayers,
      minPlayers: config.minPlayers,
      currency,
      totalBetAmount: 0,
      winners: [],
      payouts: [],
      systemCommission: Math.random() * 0.5 + 0.3, // Random commission between 0.3 and 0.8
      createdAt: now,
      bettingStartTime: now,
      bettingEndTime: new Date(now.getTime() + 150000), // 2.5 minutes
    };

    this.activeRooms.set(room.id, room);
    return room;
  }

  // Place a bet in a game room
  placeBet(
    roomId: string,
    userId: string,
    userName: string,
    userRole: 'user' | 'agent',
    amount: number,
    prediction: any,
    avatar?: string
  ): { success: boolean; message: string; bet?: GameBet } {
    const room = this.activeRooms.get(roomId);
    if (!room) {
      return { success: false, message: 'Game room not found' };
    }

    const config = GAME_CONFIGS[room.gameType];
    const now = new Date();

    // Check bet limits
    if (amount < config.minBet) {
      return { success: false, message: `Minimum bet is ${config.minBet} ${room.currency}` };
    }
    if (amount > config.maxBet) {
      return { success: false, message: `Maximum bet is ${config.maxBet} ${room.currency}` };
    }

    // Check if game is full
    if (room.players.length >= room.maxPlayers) {
      return { success: false, message: 'Game room is full' };
    }

    const bet: GameBet = {
      id: `bet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      userName,
      amount,
      currency: room.currency,
      prediction,
      placedAt: now,
      status: 'pending',
    };

    // Add or update player
    const existingPlayer = room.players.find(p => p.userId === userId);
    if (!existingPlayer) {
      room.players.push({
        userId,
        userName,
        avatar,
        role: userRole,
        joinedAt: now,
        totalBetThisRound: amount,
        totalWinningsThisRound: 0,
      });
    } else {
      existingPlayer.totalBetThisRound += amount;
    }

    // Add bet to user's bet map
    if (!room.userBets.has(userId)) {
      room.userBets.set(userId, []);
    }
    room.userBets.get(userId)!.push(bet);

    // Add bet to flat array for easy access
    room.bets.push(bet);

    // Update total bet amount
    room.totalBetAmount += amount;

    return { success: true, message: 'Bet placed successfully', bet };
  }

  // Execute game and calculate results
  async executeGame(roomId: string): Promise<GameResult | null> {
    const room = this.activeRooms.get(roomId);
    if (!room) return null;

    // Check minimum players
    if (room.players.length < room.minPlayers) {
      room.status = 'ended';
      return null;
    }

    room.status = 'playing';

    // Generate game outcome based on game type
    const outcome = this.generateGameOutcome(room.gameType);

    const result: GameResult = {
      gameType: room.gameType,
      outcome,
      timestamp: new Date(),
      roundNumber: room.currentRound,
    };

    room.result = result;
    room.status = 'ended';
    room.endedAt = new Date();

    // Calculate winners
    room.winners = this.calculateWinners(room, result);

    // Calculate payouts
    room.payouts = room.winners.map(winner => ({
      userId: winner.userId,
      amount: winner.totalWon,
    }));

    // Move to history
    this.gameHistory.push(room);
    this.activeRooms.delete(roomId);

    return result;
  }

  // Generate random outcome for game type
  private generateGameOutcome(gameType: GameType): any {
    switch (gameType) {
      case 'lucky_dice':
        return {
          dice1: Math.floor(Math.random() * 6) + 1,
          dice2: Math.floor(Math.random() * 6) + 1,
        };
      
      case 'coin_flip':
        return Math.random() < 0.5 ? 'heads' : 'tails';
      
      case 'roulette':
        return Math.floor(Math.random() * 37); // 0-36
      
      case 'number_guess':
        return Math.floor(Math.random() * 100) + 1;
      
      case 'card_high_low':
        return Math.floor(Math.random() * 13) + 1; // 1-13 (Ace to King)
      
      case 'color_prediction':
        const colors = ['red', 'green', 'blue'];
        const weights = [0.45, 0.1, 0.45];
        const rand = Math.random();
        if (rand < weights[0]) return 'red';
        if (rand < weights[0] + weights[1]) return 'green';
        return 'blue';
      
      case 'wheel_spin':
        const multipliers = ['2x', '2x', '2x', '5x', '5x', '10x', '50x'];
        return multipliers[Math.floor(Math.random() * multipliers.length)];
      
      case 'crash_game':
        const crash = Math.pow(Math.E, Math.random() * Math.log(100));
        return Math.max(1.0, Math.min(100, crash));
      
      case 'dragon_tiger':
        const dragonCard = Math.floor(Math.random() * 13) + 1;
        const tigerCard = Math.floor(Math.random() * 13) + 1;
        return { 
          dragon: dragonCard, 
          tiger: tigerCard, 
          winner: dragonCard > tigerCard ? 'dragon' : dragonCard < tigerCard ? 'tiger' : 'tie' 
        };
      
      case 'baccarat':
        const playerTotal = (Math.floor(Math.random() * 9) + 1);
        const bankerTotal = (Math.floor(Math.random() * 9) + 1);
        return { 
          player: playerTotal, 
          banker: bankerTotal, 
          winner: playerTotal > bankerTotal ? 'player' : bankerTotal > playerTotal ? 'banker' : 'tie' 
        };
      
      case 'andar_bahar':
        return Math.random() < 0.5 ? 'andar' : 'bahar';
      
      case 'teen_patti':
        return {
          hand: Math.floor(Math.random() * 7), // 0-6 (High Card to Trail)
          cards: [Math.floor(Math.random() * 13) + 1, Math.floor(Math.random() * 13) + 1, Math.floor(Math.random() * 13) + 1]
        };
      
      case 'lucky_7':
        const sum = Math.floor(Math.random() * 13) + 2; // 2-14
        return { 
          value: sum, 
          result: sum > 7 ? '7up' : sum < 7 ? '7down' : 'lucky7' 
        };
      
      case 'mines':
        const grid = Array(25).fill(false);
        const mineCount = 5;
        for (let i = 0; i < mineCount; i++) {
          let pos;
          do {
            pos = Math.floor(Math.random() * 25);
          } while (grid[pos]);
          grid[pos] = true;
        }
        return { mines: grid };
      
      case 'plinko':
        const rows = 16;
        let position = 0;
        for (let i = 0; i < rows; i++) {
          position += Math.random() < 0.5 ? 0 : 1;
        }
        const plinkoMultipliers = [110, 41, 10, 5, 3, 1.5, 1, 0.5, 0.5, 1, 1.5, 3, 5, 10, 41, 110];
        return { 
          position, 
          multiplier: plinkoMultipliers[position] || 1 
        };
      
      case 'car_racing':
        // Generate race result with 5 cars
        const cars = [
          { id: 1, name: 'Lightning Bolt', speed: Math.random() * 100 + 80 },
          { id: 2, name: 'Thunder Strike', speed: Math.random() * 100 + 75 },
          { id: 3, name: 'Speed Demon', speed: Math.random() * 100 + 70 },
          { id: 4, name: 'Turbo Racer', speed: Math.random() * 100 + 65 },
          { id: 5, name: 'Velocity King', speed: Math.random() * 100 + 60 },
        ];
        // Sort by speed descending to get winner
        cars.sort((a, b) => b.speed - a.speed);
        return {
          winner: cars[0].id,
          winnerName: cars[0].name,
          positions: cars.map(c => ({ id: c.id, name: c.name, speed: c.speed.toFixed(2) }))
        };
      
      case 'aviator':
        const aviatorCrash = 1 + Math.random() * 99;
        return Math.max(1.0, aviatorCrash).toFixed(2);
      
      case 'wheel_fortune':
        const wheelMultipliers = ['2x', '2x', '2x', '5x', '5x', '10x', '50x'];
        return wheelMultipliers[Math.floor(Math.random() * wheelMultipliers.length)];
      
      case 'hilo_tower':
        const hiloCard = Math.floor(Math.random() * 13) + 1; // 1-13 (Ace to King)
        return { 
          card: hiloCard, 
          result: hiloCard > 7 ? 'high' : hiloCard < 7 ? 'low' : 'seven' 
        };
      
      case 'limbo':
        const limboValue = Math.random() * 1000;
        return Math.max(1, limboValue).toFixed(2);
      
      case 'keno':
        const drawnNumbers = [];
        while (drawnNumbers.length < 20) {
          const num = Math.floor(Math.random() * 80) + 1;
          if (!drawnNumbers.includes(num)) drawnNumbers.push(num);
        }
        return drawnNumbers.sort((a, b) => a - b);
      
      default:
        return null;
    }
  }

  // Calculate winners based on game result
  private calculateWinners(room: GameRoom, result: GameResult): GameWinner[] {
    const winners: GameWinner[] = [];

    room.userBets.forEach((bets, userId) => {
      const player = room.players.find(p => p.userId === userId);
      if (!player) return;

      let totalBet = 0;
      let totalWon = 0;

      bets.forEach(bet => {
        totalBet += bet.amount;
        if (bet.status === 'won') {
          totalWon += bet.winAmount!;
        }
      });

      const netProfit = totalWon - totalBet;
      const tdsDeducted = netProfit > 0 ? Math.floor(netProfit * 0.1) : 0; // 10% TDS

      winners.push({
        userId,
        userName: player.userName,
        totalBet,
        totalWon,
        netProfit: netProfit - tdsDeducted,
        tdsDeducted,
      });

      player.totalWinningsThisRound = totalWon;
    });

    return winners;
  }

  // Get active game rooms
  getActiveRooms(gameType?: GameType): GameRoom[] {
    const rooms = Array.from(this.activeRooms.values());
    if (gameType) {
      return rooms.filter(r => r.gameType === gameType);
    }
    return rooms;
  }

  // Get game room by ID
  getRoom(roomId: string): GameRoom | undefined {
    return this.activeRooms.get(roomId);
  }

  // Get game history
  getGameHistory(userId?: string, limit: number = 50): GameRoom[] {
    let history = [...this.gameHistory].reverse();
    
    if (userId) {
      history = history.filter(room => 
        room.players.some(p => p.userId === userId)
      );
    }
    
    return history.slice(0, limit);
  }

  // Auto-start games (call this periodically)
  autoStartGames() {
    const now = new Date();
    
    this.activeRooms.forEach(room => {
      if (room.status === 'betting' && now >= room.bettingPhaseEndTime) {
        this.executeGame(room.id);
      }
    });
  }

  // Create continuous game rooms (one per game type always available)
  initializeContinuousGames() {
    Object.keys(GAME_CONFIGS).forEach(gameType => {
      this.createGameRoom(gameType as GameType);
    });
  }
}

export const gameHostingService = new GameHostingService();

// Auto-initialize continuous games
gameHostingService.initializeContinuousGames();

// Auto-start games every 5 seconds
setInterval(() => {
  gameHostingService.autoStartGames();
}, 5000);