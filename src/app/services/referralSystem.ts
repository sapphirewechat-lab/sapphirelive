// Referral/Invite System for Users and Agents

export interface ReferralCode {
  code: string;
  userId: string;
  userType: 'user' | 'agent';
  createdAt: Date;
  uses: number;
  maxUses?: number;
  expiresAt?: Date;
}

export interface ReferralReward {
  referrer: UserReferralReward | AgentReferralReward;
  referee: UserReferralReward | AgentReferralReward;
}

export interface UserReferralReward {
  type: 'user';
  coins: number;
  bonusMultiplier?: number;
}

export interface AgentReferralReward {
  type: 'agent';
  coins: number;
  cashValue: number; // Exchangeable to real money
  bonusMultiplier?: number;
}

export interface ReferralStats {
  totalReferrals: number;
  activeReferrals: number;
  totalRewards: number;
  pendingRewards: number;
  tier: ReferralTier;
}

export type ReferralTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface ReferralTierConfig {
  tier: ReferralTier;
  minReferrals: number;
  bonusMultiplier: number;
  description: string;
  color: string;
}

// Referral reward configurations
export const USER_REFERRAL_REWARDS = {
  referrer: { coins: 500, description: 'You get 500 coins for each friend who signs up' },
  referee: { coins: 300, description: 'Your friend gets 300 welcome coins' },
  firstPurchaseBonus: { coins: 200, description: 'Extra 200 coins when they make first purchase' },
};

export const AGENT_REFERRAL_REWARDS = {
  referrer: { 
    coins: 1000, 
    cashValue: 10, 
    description: 'You get 1000 coins ($10 value) for each agent referral' 
  },
  referee: { 
    coins: 500, 
    cashValue: 5, 
    description: 'New agent gets 500 coins ($5 value) to start' 
  },
  firstEarningBonus: { 
    coins: 300, 
    cashValue: 3, 
    description: 'Extra when they make their first $50' 
  },
};

export const USER_INVITES_AGENT_REWARDS = {
  user: { 
    coins: 800, 
    description: 'Get 800 coins when your invited agent completes 10 calls' 
  },
  agent: { 
    coins: 600, 
    cashValue: 6, 
    description: 'Agent gets 600 coins ($6 value) + 5% bonus for first month' 
  },
};

// Referral tier system
export const REFERRAL_TIERS: ReferralTierConfig[] = [
  {
    tier: 'Bronze',
    minReferrals: 0,
    bonusMultiplier: 1.0,
    description: 'Standard rewards',
    color: '#CD7F32',
  },
  {
    tier: 'Silver',
    minReferrals: 5,
    bonusMultiplier: 1.2,
    description: '20% bonus on referral rewards',
    color: '#C0C0C0',
  },
  {
    tier: 'Gold',
    minReferrals: 15,
    bonusMultiplier: 1.5,
    description: '50% bonus on referral rewards',
    color: '#FFD700',
  },
  {
    tier: 'Platinum',
    minReferrals: 30,
    bonusMultiplier: 1.75,
    description: '75% bonus on referral rewards',
    color: '#E5E4E2',
  },
  {
    tier: 'Diamond',
    minReferrals: 50,
    bonusMultiplier: 2.0,
    description: '100% bonus (2x rewards)',
    color: '#B9F2FF',
  },
];

class ReferralSystemService {
  // Generate unique referral code
  generateReferralCode(userId: string, userType: 'user' | 'agent'): string {
    const prefix = userType === 'user' ? 'SC' : 'SA';
    const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}${randomPart}`;
  }

  // Create referral code
  async createReferralCode(
    userId: string,
    userType: 'user' | 'agent'
  ): Promise<ReferralCode> {
    const code = this.generateReferralCode(userId, userType);
    
    const referralCode: ReferralCode = {
      code,
      userId,
      userType,
      createdAt: new Date(),
      uses: 0,
    };

    // In production, save to database
    console.log('Referral code created:', referralCode);
    
    return referralCode;
  }

  // Validate referral code
  async validateReferralCode(code: string): Promise<{
    valid: boolean;
    referralCode?: ReferralCode;
    error?: string;
  }> {
    // In production, fetch from database
    // Demo validation
    if (code.length < 6) {
      return { valid: false, error: 'Invalid referral code format' };
    }

    // Demo: simulate valid code
    const mockCode: ReferralCode = {
      code,
      userId: 'mock_user',
      userType: code.startsWith('SA') ? 'agent' : 'user',
      createdAt: new Date(),
      uses: 0,
    };

    return { valid: true, referralCode: mockCode };
  }

  // Apply referral code and grant rewards
  async applyReferral(
    code: string,
    newUserId: string,
    newUserType: 'user' | 'agent'
  ): Promise<{
    success: boolean;
    referrerReward?: number;
    refereeReward?: number;
    error?: string;
  }> {
    const validation = await this.validateReferralCode(code);
    
    if (!validation.valid || !validation.referralCode) {
      return { success: false, error: validation.error };
    }

    const referralCode = validation.referralCode;
    
    // Determine rewards based on user types
    let referrerReward = 0;
    let refereeReward = 0;

    if (referralCode.userType === 'user' && newUserType === 'user') {
      // User invites user
      referrerReward = USER_REFERRAL_REWARDS.referrer.coins;
      refereeReward = USER_REFERRAL_REWARDS.referee.coins;
    } else if (referralCode.userType === 'agent' && newUserType === 'agent') {
      // Agent invites agent
      referrerReward = AGENT_REFERRAL_REWARDS.referrer.coins;
      refereeReward = AGENT_REFERRAL_REWARDS.referee.coins;
    } else if (referralCode.userType === 'user' && newUserType === 'agent') {
      // User invites agent
      referrerReward = USER_INVITES_AGENT_REWARDS.user.coins;
      refereeReward = USER_INVITES_AGENT_REWARDS.agent.coins;
    } else {
      // Agent invites user (use user rewards)
      referrerReward = USER_REFERRAL_REWARDS.referrer.coins;
      refereeReward = USER_REFERRAL_REWARDS.referee.coins;
    }

    // Apply tier bonus
    const referrerStats = await this.getReferralStats(referralCode.userId);
    const tierConfig = this.getTierForReferrals(referrerStats.totalReferrals);
    referrerReward = Math.floor(referrerReward * tierConfig.bonusMultiplier);

    // In production: Update database, credit coins, etc.
    console.log('Referral applied:', {
      referrer: referralCode.userId,
      referee: newUserId,
      referrerReward,
      refereeReward,
    });

    return {
      success: true,
      referrerReward,
      refereeReward,
    };
  }

  // Get referral statistics
  async getReferralStats(userId: string): Promise<ReferralStats> {
    // In production, fetch from database
    // Demo data
    const totalReferrals = 12;
    const activeReferrals = 8;
    const totalRewards = 6800;
    const pendingRewards = 1200;
    const tier = this.getTierForReferrals(totalReferrals);

    return {
      totalReferrals,
      activeReferrals,
      totalRewards,
      pendingRewards,
      tier: tier.tier,
    };
  }

  // Get tier based on referral count
  getTierForReferrals(referralCount: number): ReferralTierConfig {
    for (let i = REFERRAL_TIERS.length - 1; i >= 0; i--) {
      if (referralCount >= REFERRAL_TIERS[i].minReferrals) {
        return REFERRAL_TIERS[i];
      }
    }
    return REFERRAL_TIERS[0];
  }

  // Get next tier information
  getNextTierInfo(currentReferrals: number): {
    currentTier: ReferralTierConfig;
    nextTier: ReferralTierConfig | null;
    referralsNeeded: number;
  } {
    const currentTier = this.getTierForReferrals(currentReferrals);
    const currentIndex = REFERRAL_TIERS.findIndex(t => t.tier === currentTier.tier);
    const nextTier = currentIndex < REFERRAL_TIERS.length - 1 
      ? REFERRAL_TIERS[currentIndex + 1] 
      : null;
    
    const referralsNeeded = nextTier 
      ? nextTier.minReferrals - currentReferrals 
      : 0;

    return {
      currentTier,
      nextTier,
      referralsNeeded,
    };
  }

  // Get referral leaderboard
  async getReferralLeaderboard(limit: number = 10): Promise<{
    userId: string;
    userName: string;
    totalReferrals: number;
    totalRewards: number;
    tier: ReferralTier;
  }[]> {
    // In production, fetch from database
    // Demo data
    return [
      { userId: '1', userName: 'Sarah Johnson', totalReferrals: 67, totalRewards: 45800, tier: 'Diamond' },
      { userId: '2', userName: 'Mike Chen', totalReferrals: 52, totalRewards: 38200, tier: 'Diamond' },
      { userId: '3', userName: 'Emma Wilson', totalReferrals: 38, totalRewards: 28500, tier: 'Platinum' },
      { userId: '4', userName: 'James Lee', totalReferrals: 29, totalRewards: 21700, tier: 'Gold' },
      { userId: '5', userName: 'Sofia Garcia', totalReferrals: 24, totalRewards: 18900, tier: 'Gold' },
    ];
  }

  // Track referral conversion (when referee makes first purchase/earning)
  async trackReferralConversion(
    referrerId: string,
    refereeId: string,
    conversionType: 'first_purchase' | 'first_earning'
  ): Promise<number> {
    let bonusCoins = 0;

    if (conversionType === 'first_purchase') {
      bonusCoins = USER_REFERRAL_REWARDS.firstPurchaseBonus.coins;
    } else if (conversionType === 'first_earning') {
      bonusCoins = AGENT_REFERRAL_REWARDS.firstEarningBonus.coins;
    }

    // In production: Credit bonus coins to referrer
    console.log(`Conversion bonus: ${bonusCoins} coins to user ${referrerId}`);

    return bonusCoins;
  }

  // Generate shareable referral link
  generateReferralLink(referralCode: string): string {
    return `https://sapphirechat.app/signup?ref=${referralCode}`;
  }

  // Generate social media share text
  generateShareText(referralCode: string, userType: 'user' | 'agent'): {
    default: string;
    whatsapp: string;
    twitter: string;
    facebook: string;
  } {
    const link = this.generateReferralLink(referralCode);
    
    if (userType === 'user') {
      return {
        default: `Join me on Sapphire Chat and get 300 free coins! Use my referral code: ${referralCode}\n${link}`,
        whatsapp: `🎁 Join me on Sapphire Chat and get 300 free coins! Use code: ${referralCode}\n\n${link}`,
        twitter: `Join Sapphire Chat with my referral code ${referralCode} and get 300 free coins! 🎁 ${link}`,
        facebook: `I'm loving Sapphire Chat! Join with my code ${referralCode} and get 300 free coins to start! ${link}`,
      };
    } else {
      return {
        default: `Become an agent on Sapphire Chat and start earning! Use my referral code: ${referralCode}\n${link}`,
        whatsapp: `💰 Become an agent on Sapphire Chat and earn money! Use code: ${referralCode}\n\n${link}`,
        twitter: `Join Sapphire Chat as an agent with code ${referralCode} and start earning! 💰 ${link}`,
        facebook: `Want to earn as a video chat agent? Join Sapphire Chat with my code ${referralCode}! ${link}`,
      };
    }
  }
}

export const referralSystemService = new ReferralSystemService();
