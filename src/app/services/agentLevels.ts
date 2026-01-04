// Agent Level System Based on Performance

export interface AgentLevel {
  id: number;
  name: string;
  minRating: number;
  minCallsCompleted: number;
  minEarnings: number;
  baseRate: number; // Credits per minute
  maxRate: number;
  benefits: string[];
  badge: string;
  color: string;
  gradient: string;
  autoAcceptRequired: number; // NEW: Mandatory auto-accept calls
  autoAcceptEnabled: boolean; // NEW: Auto-accept feature enabled
}

export const AGENT_LEVELS: AgentLevel[] = [
  {
    id: 1,
    name: 'Rookie',
    minRating: 0,
    minCallsCompleted: 0,
    minEarnings: 0,
    baseRate: 10,
    maxRate: 20,
    benefits: ['Basic features', 'Standard support', 'Must auto-accept 10 calls'],
    badge: '🌱',
    color: 'gray',
    gradient: 'from-gray-400 to-gray-600',
    autoAcceptRequired: 10,
    autoAcceptEnabled: true,
  },
  {
    id: 2,
    name: 'Rising Star',
    minRating: 4.0,
    minCallsCompleted: 50,
    minEarnings: 5000,
    baseRate: 15,
    maxRate: 30,
    benefits: ['Priority listing', 'Basic analytics', 'Profile badge', 'Must auto-accept 5 calls'],
    badge: '⭐',
    color: 'blue',
    gradient: 'from-blue-400 to-blue-600',
    autoAcceptRequired: 5,
    autoAcceptEnabled: true,
  },
  {
    id: 3,
    name: 'Professional',
    minRating: 4.3,
    minCallsCompleted: 150,
    minEarnings: 15000,
    baseRate: 20,
    maxRate: 45,
    benefits: ['Featured placement', 'Advanced analytics', 'Custom profile', 'Lower commission', 'Auto-accept optional'],
    badge: '💎',
    color: 'purple',
    gradient: 'from-purple-400 to-purple-600',
    autoAcceptRequired: 0,
    autoAcceptEnabled: false,
  },
  {
    id: 4,
    name: 'Elite',
    minRating: 4.5,
    minCallsCompleted: 300,
    minEarnings: 35000,
    baseRate: 30,
    maxRate: 60,
    benefits: ['Top placement', 'Premium analytics', 'Dedicated support', '15% commission reduction', 'Manual call control'],
    badge: '👑',
    color: 'yellow',
    gradient: 'from-yellow-400 to-yellow-600',
    autoAcceptRequired: 0,
    autoAcceptEnabled: false,
  },
  {
    id: 5,
    name: 'Legend',
    minRating: 4.7,
    minCallsCompleted: 500,
    minEarnings: 75000,
    baseRate: 40,
    maxRate: 100,
    benefits: ['Exclusive placement', 'Full analytics suite', 'VIP support', '20% commission reduction', 'Marketing support'],
    badge: '🏆',
    color: 'red',
    gradient: 'from-red-400 to-red-600',
    autoAcceptRequired: 0,
    autoAcceptEnabled: false,
  },
  {
    id: 6,
    name: 'Platinum',
    minRating: 4.9,
    minCallsCompleted: 1000,
    minEarnings: 150000,
    baseRate: 50,
    maxRate: 150,
    benefits: ['Homepage feature', 'Custom branding', 'Dedicated manager', '25% commission reduction', 'Promotional campaigns'],
    badge: '💫',
    color: 'indigo',
    gradient: 'from-indigo-400 to-indigo-600',
    autoAcceptRequired: 0,
    autoAcceptEnabled: false,
  },
];

export interface AgentPerformanceMetrics {
  totalCalls: number;
  completedCalls: number;
  averageRating: number;
  totalEarnings: number;
  averageCallDuration: number;
  repeatCustomers: number;
  giftsReceived: number;
  responseTime: number;
  onlineHours: number;
  cancellationRate: number;
  popularityScore: number; // 0-100
}

export class AgentLevelService {
  // Calculate agent level based on performance
  static calculateLevel(metrics: AgentPerformanceMetrics): AgentLevel {
    for (let i = AGENT_LEVELS.length - 1; i >= 0; i--) {
      const level = AGENT_LEVELS[i];
      if (
        metrics.averageRating >= level.minRating &&
        metrics.completedCalls >= level.minCallsCompleted &&
        metrics.totalEarnings >= level.minEarnings
      ) {
        return level;
      }
    }
    return AGENT_LEVELS[0]; // Default to Rookie
  }

  // Calculate dynamic rate based on popularity
  static calculateDynamicRate(
    level: AgentLevel,
    popularityScore: number
  ): number {
    const { baseRate, maxRate } = level;
    
    // Popularity score 0-100 maps to baseRate-maxRate
    const dynamicRate = baseRate + ((maxRate - baseRate) * popularityScore) / 100;
    
    return Math.round(dynamicRate);
  }

  // Calculate popularity score (0-100)
  static calculatePopularityScore(metrics: AgentPerformanceMetrics): number {
    const factors = {
      rating: (metrics.averageRating / 5) * 25, // Max 25 points
      repeatCustomers: Math.min((metrics.repeatCustomers / 50) * 20, 20), // Max 20 points
      gifts: Math.min((metrics.giftsReceived / 100) * 15, 15), // Max 15 points
      completionRate: ((metrics.completedCalls / Math.max(metrics.totalCalls, 1)) * 15), // Max 15 points
      onlineHours: Math.min((metrics.onlineHours / 100) * 15, 15), // Max 15 points
      lowCancellation: (1 - metrics.cancellationRate) * 10, // Max 10 points
    };

    const totalScore = Object.values(factors).reduce((sum, score) => sum + score, 0);
    return Math.min(Math.round(totalScore), 100);
  }

  // Calculate next level requirements
  static getNextLevelRequirements(currentLevel: AgentLevel): {
    nextLevel: AgentLevel | null;
    requirements: {
      ratingNeeded: number;
      callsNeeded: number;
      earningsNeeded: number;
    } | null;
  } {
    const currentIndex = AGENT_LEVELS.findIndex(l => l.id === currentLevel.id);
    
    if (currentIndex === AGENT_LEVELS.length - 1) {
      return { nextLevel: null, requirements: null }; // Already at max level
    }

    const nextLevel = AGENT_LEVELS[currentIndex + 1];
    
    return {
      nextLevel,
      requirements: {
        ratingNeeded: nextLevel.minRating,
        callsNeeded: nextLevel.minCallsCompleted,
        earningsNeeded: nextLevel.minEarnings,
      },
    };
  }

  // Calculate commission rate based on level
  static getCommissionRate(level: AgentLevel): number {
    const baseCommission = 30; // 30% base commission
    
    const reductions: { [key: number]: number } = {
      1: 0,   // Rookie: 30%
      2: 0,   // Rising Star: 30%
      3: 5,   // Professional: 25%
      4: 15,  // Elite: 15%
      5: 20,  // Legend: 10%
      6: 25,  // Platinum: 5%
    };

    return baseCommission - (reductions[level.id] || 0);
  }
}