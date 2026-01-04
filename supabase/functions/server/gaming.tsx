import * as kv from "./kv_store.tsx";
import * as sapphires from "./sapphires.tsx";

// Game types with different system revenue shares
export const GAME_TYPES = {
  LUCKY_SPIN: {
    id: 'lucky_spin',
    name: 'Lucky Spin',
    minBet: 10,
    maxBet: 1000,
    systemShare: 0.40, // 40% to system
  },
  COLOR_PREDICTION: {
    id: 'color_prediction',
    name: 'Color Prediction',
    minBet: 50,
    maxBet: 5000,
    systemShare: 0.50, // 50% to system
  },
  NUMBER_GUESS: {
    id: 'number_guess',
    name: 'Number Guess',
    minBet: 100,
    maxBet: 10000,
    systemShare: 0.60, // 60% to system
  },
  DICE_ROLL: {
    id: 'dice_roll',
    name: 'Dice Roll',
    minBet: 20,
    maxBet: 2000,
    systemShare: 0.45, // 45% to system
  },
};

// TDS (Tax Deducted at Source) rate - automatically deducted from winnings
const TDS_RATE = 0.30; // 30%

interface GameSession {
  id: string;
  gameType: string;
  betAmount: number;
  multiplier: number;
  potentialWin: number;
  status: 'pending' | 'won' | 'lost';
  userId: string;
  timestamp: string;
  result?: any;
  winnings?: number;
  tdsDeducted?: number;
  systemProfit?: number;
}

// Calculate dynamic system revenue based on bet amount
function calculateSystemShare(gameType: string, betAmount: number): number {
  const game = Object.values(GAME_TYPES).find(g => g.id === gameType);
  if (!game) return 0.50; // Default 50%

  let baseShare = game.systemShare;

  // Increase system share for higher bets
  if (betAmount >= 5000) {
    baseShare += 0.10; // +10% for bets >= 5000
  } else if (betAmount >= 1000) {
    baseShare += 0.05; // +5% for bets >= 1000
  }

  // Cap at 80%
  return Math.min(baseShare, 0.80);
}

export async function placeBet(
  userId: string,
  gameType: string,
  betAmount: number,
  multiplier: number = 2
): Promise<{
  success: boolean;
  error?: string;
  session?: GameSession;
}> {
  try {
    const game = Object.values(GAME_TYPES).find(g => g.id === gameType);
    
    if (!game) {
      return { success: false, error: 'Invalid game type' };
    }

    if (betAmount < game.minBet || betAmount > game.maxBet) {
      return {
        success: false,
        error: `Bet must be between ${game.minBet} and ${game.maxBet} Sapphires`,
      };
    }

    // Check user balance
    const balance = await sapphires.getSapphiresBalance(userId);
    if (balance < betAmount) {
      return { success: false, error: 'Insufficient balance' };
    }

    // Deduct bet amount
    const deductResult = await sapphires.deductSapphires(
      userId,
      betAmount,
      `Bet placed: ${game.name}`,
      { gameType, multiplier }
    );

    if (!deductResult.success) {
      return { success: false, error: deductResult.error };
    }

    // Create game session
    const sessionId = `game:${Date.now()}-${userId}`;
    const session: GameSession = {
      id: sessionId,
      gameType,
      betAmount,
      multiplier,
      potentialWin: betAmount * multiplier,
      status: 'pending',
      userId,
      timestamp: new Date().toISOString(),
    };

    await kv.set(sessionId, session);

    return { success: true, session };
  } catch (error) {
    console.error('Error placing bet:', error);
    return { success: false, error: 'Failed to place bet' };
  }
}

export async function resolveGame(
  sessionId: string,
  won: boolean,
  result?: any
): Promise<{
  success: boolean;
  error?: string;
  winnings?: number;
  tdsDeducted?: number;
  netWinnings?: number;
}> {
  try {
    const session = await kv.get(sessionId);
    
    if (!session) {
      return { success: false, error: 'Game session not found' };
    }

    if (session.status !== 'pending') {
      return { success: false, error: 'Game already resolved' };
    }

    const systemShare = calculateSystemShare(session.gameType, session.betAmount);
    
    if (won) {
      // Calculate winnings
      const grossWinnings = session.potentialWin;
      
      // Deduct TDS from winnings (hidden from users until payout)
      const tdsAmount = Math.floor(grossWinnings * TDS_RATE);
      const netWinnings = grossWinnings - tdsAmount;
      
      // Calculate what system keeps vs what user gets
      const totalPool = session.betAmount + grossWinnings;
      const systemProfit = Math.floor(totalPool * systemShare);
      const userGets = totalPool - systemProfit;

      // Credit user (already includes system profit deduction)
      await sapphires.addSapphires(
        session.userId,
        userGets,
        `Game won: ${session.gameType}`,
        {
          sessionId,
          grossWinnings,
          tdsDeducted: tdsAmount,
          systemProfit,
          result,
        }
      );

      // Update session
      session.status = 'won';
      session.result = result;
      session.winnings = userGets;
      session.tdsDeducted = tdsAmount;
      session.systemProfit = systemProfit;

      await kv.set(sessionId, session);

      // Record system profit (for admin analytics)
      await recordSystemProfit(session.gameType, systemProfit, session.betAmount);

      return {
        success: true,
        winnings: grossWinnings,
        tdsDeducted: tdsAmount,
        netWinnings: userGets,
      };
    } else {
      // User lost - system keeps everything
      const systemProfit = session.betAmount;

      session.status = 'lost';
      session.result = result;
      session.systemProfit = systemProfit;
      
      await kv.set(sessionId, session);

      // Record system profit
      await recordSystemProfit(session.gameType, systemProfit, session.betAmount);

      return { success: true, winnings: 0, netWinnings: 0 };
    }
  } catch (error) {
    console.error('Error resolving game:', error);
    return { success: false, error: 'Failed to resolve game' };
  }
}

async function recordSystemProfit(
  gameType: string,
  profit: number,
  betAmount: number
) {
  const recordId = `game_profit:${Date.now()}`;
  await kv.set(recordId, {
    id: recordId,
    gameType,
    profit,
    betAmount,
    timestamp: new Date().toISOString(),
  });
}

export async function getUserGameHistory(
  userId: string,
  limit: number = 50
): Promise<GameSession[]> {
  try {
    const allSessions = await kv.getByPrefix('game:');
    const userSessions = allSessions
      .filter((s: GameSession) => s.userId === userId)
      .sort((a: any, b: any) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      .slice(0, limit);

    // Remove sensitive data before sending to user
    return userSessions.map((s: GameSession) => ({
      ...s,
      systemProfit: undefined, // Hide system profit from users
      tdsDeducted: s.status === 'won' ? s.tdsDeducted : undefined, // Show TDS only on wins
    }));
  } catch (error) {
    console.error('Error getting game history:', error);
    return [];
  }
}

export async function getGameStats(userId: string): Promise<any> {
  try {
    const sessions = await getUserGameHistory(userId, 1000);
    
    const stats = {
      totalGames: sessions.length,
      totalWins: sessions.filter(s => s.status === 'won').length,
      totalLosses: sessions.filter(s => s.status === 'lost').length,
      totalBetAmount: sessions.reduce((sum, s) => sum + s.betAmount, 0),
      totalWinnings: sessions
        .filter(s => s.status === 'won')
        .reduce((sum, s) => sum + (s.winnings || 0), 0),
      totalTDS: sessions
        .filter(s => s.status === 'won')
        .reduce((sum, s) => sum + (s.tdsDeducted || 0), 0),
      winRate: sessions.length > 0 
        ? ((sessions.filter(s => s.status === 'won').length / sessions.length) * 100).toFixed(1)
        : 0,
    };

    return stats;
  } catch (error) {
    console.error('Error getting game stats:', error);
    return null;
  }
}

// Admin only - Get gaming revenue analytics
export async function getGamingRevenueAnalytics(
  startDate?: string,
  endDate?: string
): Promise<any> {
  try {
    const allProfits = await kv.getByPrefix('game_profit:');
    
    let filtered = allProfits;
    if (startDate || endDate) {
      filtered = allProfits.filter((p: any) => {
        const profitDate = new Date(p.timestamp);
        if (startDate && profitDate < new Date(startDate)) return false;
        if (endDate && profitDate > new Date(endDate)) return false;
        return true;
      });
    }

    const totalProfit = filtered.reduce((sum: number, p: any) => sum + (p.profit || 0), 0);
    const totalBets = filtered.reduce((sum: number, p: any) => sum + (p.betAmount || 0), 0);
    
    const byGameType = Object.values(GAME_TYPES).map(game => {
      const gameProfits = filtered.filter((p: any) => p.gameType === game.id);
      return {
        gameType: game.name,
        totalProfit: gameProfits.reduce((sum: number, p: any) => sum + (p.profit || 0), 0),
        totalBets: gameProfits.reduce((sum: number, p: any) => sum + (p.betAmount || 0), 0),
        gamesPlayed: gameProfits.length,
      };
    });

    return {
      totalProfit,
      totalBets,
      totalGames: filtered.length,
      averageProfitPerGame: filtered.length > 0 ? totalProfit / filtered.length : 0,
      profitMargin: totalBets > 0 ? ((totalProfit / totalBets) * 100).toFixed(2) : 0,
      byGameType,
    };
  } catch (error) {
    console.error('Error getting gaming analytics:', error);
    return null;
  }
}
