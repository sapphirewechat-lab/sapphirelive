// Revenue Sharing System - 40%-60% split based on agent ranking

import { AgentLevel } from './agentLevels';

export interface RevenueShare {
  agentShare: number; // Percentage
  platformShare: number; // Percentage
  description: string;
  bonusPeriod?: string;
}

export interface EarningsBreakdown {
  totalRevenue: number;
  agentEarnings: number;
  platformFee: number;
  agentSharePercentage: number;
  platformSharePercentage: number;
  bonusActive: boolean;
}

// Revenue share tiers based on agent level
export const REVENUE_SHARE_TIERS: Record<AgentLevel, RevenueShare> = {
  'Newcomer': {
    agentShare: 40,
    platformShare: 60,
    description: 'Newcomer agents earn 40% of revenue',
  },
  'Rising Star': {
    agentShare: 45,
    platformShare: 55,
    description: 'Rising Star agents earn 45% of revenue',
  },
  'Professional': {
    agentShare: 50,
    platformShare: 50,
    description: 'Professional agents earn 50% of revenue',
  },
  'Expert': {
    agentShare: 55,
    platformShare: 45,
    description: 'Expert agents earn 55% of revenue',
  },
  'Elite': {
    agentShare: 58,
    platformShare: 42,
    description: 'Elite agents earn 58% of revenue',
  },
  'Legend': {
    agentShare: 60,
    platformShare: 40,
    description: 'Legend agents earn maximum 60% of revenue',
  },
};

export interface BonusPromotion {
  id: string;
  name: string;
  description: string;
  bonusPercentage: number; // Additional percentage
  startDate: Date;
  endDate: Date;
  eligibleLevels: AgentLevel[];
  active: boolean;
}

class RevenueSharingService {
  private activeBonuses: BonusPromotion[] = [];

  // Get revenue share for agent level
  getRevenueShare(agentLevel: AgentLevel): RevenueShare {
    return REVENUE_SHARE_TIERS[agentLevel];
  }

  // Calculate earnings with revenue share
  calculateEarnings(
    totalRevenue: number,
    agentLevel: AgentLevel,
    agentId?: string
  ): EarningsBreakdown {
    const baseShare = this.getRevenueShare(agentLevel);
    let agentSharePercentage = baseShare.agentShare;
    let bonusActive = false;

    // Check for active bonuses
    const activeBonus = this.getActiveBonus(agentLevel);
    if (activeBonus) {
      agentSharePercentage += activeBonus.bonusPercentage;
      bonusActive = true;
    }

    // Cap at 60% maximum
    agentSharePercentage = Math.min(agentSharePercentage, 60);
    const platformSharePercentage = 100 - agentSharePercentage;

    const agentEarnings = totalRevenue * (agentSharePercentage / 100);
    const platformFee = totalRevenue * (platformSharePercentage / 100);

    return {
      totalRevenue,
      agentEarnings: parseFloat(agentEarnings.toFixed(2)),
      platformFee: parseFloat(platformFee.toFixed(2)),
      agentSharePercentage,
      platformSharePercentage,
      bonusActive,
    };
  }

  // Check for active bonus promotions
  getActiveBonus(agentLevel: AgentLevel): BonusPromotion | null {
    const now = new Date();
    const activeBonus = this.activeBonuses.find(
      bonus =>
        bonus.active &&
        bonus.startDate <= now &&
        bonus.endDate >= now &&
        bonus.eligibleLevels.includes(agentLevel)
    );
    return activeBonus || null;
  }

  // Create limited-time bonus promotion
  createBonusPromotion(
    name: string,
    description: string,
    bonusPercentage: number,
    durationDays: number,
    eligibleLevels: AgentLevel[]
  ): BonusPromotion {
    const now = new Date();
    const endDate = new Date(now.getTime() + durationDays * 24 * 60 * 60 * 1000);

    const promotion: BonusPromotion = {
      id: `bonus_${Date.now()}`,
      name,
      description,
      bonusPercentage,
      startDate: now,
      endDate,
      eligibleLevels,
      active: true,
    };

    this.activeBonuses.push(promotion);
    return promotion;
  }

  // Get all active promotions for agent
  getActivePromotions(agentLevel: AgentLevel): BonusPromotion[] {
    const now = new Date();
    return this.activeBonuses.filter(
      bonus =>
        bonus.active &&
        bonus.startDate <= now &&
        bonus.endDate >= now &&
        bonus.eligibleLevels.includes(agentLevel)
    );
  }

  // Simulate earning progression
  simulateEarningProgression(monthlyRevenue: number): {
    level: AgentLevel;
    earnings: number;
    sharePercentage: number;
  }[] {
    const levels: AgentLevel[] = ['Newcomer', 'Rising Star', 'Professional', 'Expert', 'Elite', 'Legend'];
    
    return levels.map(level => {
      const breakdown = this.calculateEarnings(monthlyRevenue, level);
      return {
        level,
        earnings: breakdown.agentEarnings,
        sharePercentage: breakdown.agentSharePercentage,
      };
    });
  }

  // Calculate potential earnings with level upgrade
  calculateUpgradePotential(
    currentLevel: AgentLevel,
    currentMonthlyRevenue: number
  ): {
    currentEarnings: number;
    nextLevel: AgentLevel | null;
    potentialEarnings: number;
    additionalIncome: number;
    percentageIncrease: number;
  } {
    const levels: AgentLevel[] = ['Newcomer', 'Rising Star', 'Professional', 'Expert', 'Elite', 'Legend'];
    const currentIndex = levels.indexOf(currentLevel);
    const nextLevel = currentIndex < levels.length - 1 ? levels[currentIndex + 1] : null;

    const currentBreakdown = this.calculateEarnings(currentMonthlyRevenue, currentLevel);
    const currentEarnings = currentBreakdown.agentEarnings;

    if (!nextLevel) {
      return {
        currentEarnings,
        nextLevel: null,
        potentialEarnings: currentEarnings,
        additionalIncome: 0,
        percentageIncrease: 0,
      };
    }

    const nextBreakdown = this.calculateEarnings(currentMonthlyRevenue, nextLevel);
    const potentialEarnings = nextBreakdown.agentEarnings;
    const additionalIncome = potentialEarnings - currentEarnings;
    const percentageIncrease = (additionalIncome / currentEarnings) * 100;

    return {
      currentEarnings,
      nextLevel,
      potentialEarnings,
      additionalIncome: parseFloat(additionalIncome.toFixed(2)),
      percentageIncrease: parseFloat(percentageIncrease.toFixed(1)),
    };
  }

  // Demo: Create sample promotions
  initializeDemoPromotions(): void {
    // Holiday bonus for Elite and Legend agents
    this.createBonusPromotion(
      'Holiday Mega Bonus',
      'Elite and Legend agents earn extra 5% during holiday season!',
      5,
      30, // 30 days
      ['Elite', 'Legend']
    );

    // New year promotion for all levels
    this.createBonusPromotion(
      'New Year Boost',
      'All agents earn extra 2% to kick off the new year!',
      2,
      15, // 15 days
      ['Newcomer', 'Rising Star', 'Professional', 'Expert', 'Elite', 'Legend']
    );
  }
}

export const revenueSharingService = new RevenueSharingService();
