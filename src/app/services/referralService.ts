/**
 * 🎁 REFERRAL PROGRAM SERVICE
 * 
 * Viral growth system with rewards for both referrer and referee
 * 
 * REWARDS:
 * - Referrer: Diamonds when friend completes action
 * - Referee: Bonus diamonds on signup
 * - Milestone bonuses for referring multiple friends
 * - Leaderboard for top referrers
 */

export interface ReferralCode {
  code: string;
  userId: string;
  createdAt: Date;
  expiresAt?: Date;
  maxUses?: number;
  usesCount: number;
  active: boolean;
}

export interface ReferralReward {
  id: string;
  action: 'signup' | 'first_purchase' | 'first_call' | 'milestone';
  referrerReward: number; // Diamonds for referrer
  refereeReward: number; // Diamonds for referee
  description: string;
}

export interface Referral {
  id: string;
  referrerId: string;
  refereeId: string;
  referralCode: string;
  signupDate: Date;
  status: 'pending' | 'active' | 'rewarded';
  rewardsClaimed: string[]; // Array of reward IDs claimed
}

export interface ReferralStats {
  userId: string;
  totalReferrals: number;
  activeReferrals: number;
  totalEarned: number; // Total diamonds earned
  rank: number;
  referralCodes: ReferralCode[];
}

export interface ReferralMilestone {
  id: string;
  referralsRequired: number;
  reward: number;
  badge?: string;
  title?: string;
  description: string;
}

const REFERRAL_REWARDS: ReferralReward[] = [
  {
    id: 'signup',
    action: 'signup',
    referrerReward: 100,
    refereeReward: 200,
    description: 'Friend signs up and verifies account',
  },
  {
    id: 'first_purchase',
    action: 'first_purchase',
    referrerReward: 500,
    refereeReward: 300,
    description: 'Friend makes their first diamond purchase',
  },
  {
    id: 'first_call',
    action: 'first_call',
    referrerReward: 200,
    refereeReward: 100,
    description: 'Friend completes their first video call',
  },
];

const REFERRAL_MILESTONES: ReferralMilestone[] = [
  {
    id: 'milestone_5',
    referralsRequired: 5,
    reward: 500,
    badge: '⭐',
    description: 'Refer 5 friends',
  },
  {
    id: 'milestone_10',
    referralsRequired: 10,
    reward: 1500,
    badge: '🌟',
    title: 'Referral Star',
    description: 'Refer 10 friends',
  },
  {
    id: 'milestone_25',
    referralsRequired: 25,
    reward: 5000,
    badge: '💫',
    title: 'Referral Champion',
    description: 'Refer 25 friends',
  },
  {
    id: 'milestone_50',
    referralsRequired: 50,
    reward: 15000,
    badge: '🌠',
    title: 'Referral Legend',
    description: 'Refer 50 friends',
  },
  {
    id: 'milestone_100',
    referralsRequired: 100,
    reward: 50000,
    badge: '👑',
    title: 'Referral King',
    description: 'Refer 100 friends',
  },
];

class ReferralService {
  private referralCodes: Map<string, ReferralCode> = new Map();
  private referrals: Map<string, Referral[]> = new Map();
  private stats: Map<string, ReferralStats> = new Map();

  // Generate unique referral code
  generateReferralCode(userId: string): ReferralCode {
    // Generate code based on username + random
    const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
    const code = `SAPP-${randomPart}`;

    const referralCode: ReferralCode = {
      code,
      userId,
      createdAt: new Date(),
      usesCount: 0,
      active: true,
    };

    this.referralCodes.set(code, referralCode);
    
    // Add to user's codes
    const userStats = this.getUserStats(userId);
    userStats.referralCodes.push(referralCode);
    this.stats.set(userId, userStats);

    return referralCode;
  }

  // Get user's primary referral code
  getUserReferralCode(userId: string): ReferralCode | null {
    const stats = this.getUserStats(userId);
    
    if (stats.referralCodes.length === 0) {
      return this.generateReferralCode(userId);
    }

    return stats.referralCodes[0];
  }

  // Validate referral code
  validateCode(code: string): { valid: boolean; reason?: string } {
    const referralCode = this.referralCodes.get(code);

    if (!referralCode) {
      return { valid: false, reason: 'Invalid referral code' };
    }

    if (!referralCode.active) {
      return { valid: false, reason: 'Referral code is inactive' };
    }

    if (referralCode.expiresAt && new Date() > referralCode.expiresAt) {
      return { valid: false, reason: 'Referral code has expired' };
    }

    if (referralCode.maxUses && referralCode.usesCount >= referralCode.maxUses) {
      return { valid: false, reason: 'Referral code has reached maximum uses' };
    }

    return { valid: true };
  }

  // Apply referral code (when new user signs up)
  applyReferralCode(refereeId: string, code: string): boolean {
    const validation = this.validateCode(code);
    
    if (!validation.valid) {
      console.error(validation.reason);
      return false;
    }

    const referralCode = this.referralCodes.get(code)!;
    
    // Prevent self-referral
    if (referralCode.userId === refereeId) {
      console.error('Cannot use your own referral code');
      return false;
    }

    // Create referral
    const referral: Referral = {
      id: `ref_${Date.now()}`,
      referrerId: referralCode.userId,
      refereeId,
      referralCode: code,
      signupDate: new Date(),
      status: 'pending',
      rewardsClaimed: [],
    };

    // Store referral
    const referrerReferrals = this.referrals.get(referralCode.userId) || [];
    referrerReferrals.push(referral);
    this.referrals.set(referralCode.userId, referrerReferrals);

    // Increment code uses
    referralCode.usesCount++;

    // Update stats
    const stats = this.getUserStats(referralCode.userId);
    stats.totalReferrals++;
    this.stats.set(referralCode.userId, stats);

    return true;
  }

  // Complete referral action and award rewards
  completeReferralAction(
    refereeId: string, 
    action: ReferralReward['action']
  ): { referrerReward: number; refereeReward: number } | null {
    // Find referral
    let referral: Referral | null = null;
    let referrerId: string | null = null;

    for (const [userId, userReferrals] of this.referrals.entries()) {
      const found = userReferrals.find(r => r.refereeId === refereeId);
      if (found) {
        referral = found;
        referrerId = userId;
        break;
      }
    }

    if (!referral || !referrerId) {
      return null;
    }

    // Get reward details
    const rewardConfig = REFERRAL_REWARDS.find(r => r.action === action);
    if (!rewardConfig) {
      return null;
    }

    // Check if already claimed
    if (referral.rewardsClaimed.includes(rewardConfig.id)) {
      return null;
    }

    // Mark as claimed
    referral.rewardsClaimed.push(rewardConfig.id);
    if (action === 'signup') {
      referral.status = 'active';
    }

    // Update stats
    const stats = this.getUserStats(referrerId);
    stats.totalEarned += rewardConfig.referrerReward;
    if (action === 'signup') {
      stats.activeReferrals++;
    }
    this.stats.set(referrerId, stats);

    // Check milestones
    this.checkMilestones(referrerId);

    return {
      referrerReward: rewardConfig.referrerReward,
      refereeReward: rewardConfig.refereeReward,
    };
  }

  // Check and award milestone bonuses
  private checkMilestones(userId: string): void {
    const stats = this.getUserStats(userId);
    
    for (const milestone of REFERRAL_MILESTONES) {
      if (stats.totalReferrals >= milestone.referralsRequired) {
        // Check if already claimed
        const alreadyClaimed = this.hasMilestoneClaimed(userId, milestone.id);
        
        if (!alreadyClaimed) {
          // Award milestone reward
          stats.totalEarned += milestone.reward;
          this.stats.set(userId, stats);
          
          // Mark as claimed (could store in separate structure)
          console.log(`User ${userId} reached milestone: ${milestone.description}`);
          console.log(`Awarded: ${milestone.reward} diamonds`);
        }
      }
    }
  }

  // Check if milestone already claimed
  private hasMilestoneClaimed(userId: string, milestoneId: string): boolean {
    // In production, store claimed milestones separately
    // For now, return false to allow claiming
    return false;
  }

  // Get user's referral stats
  getUserStats(userId: string): ReferralStats {
    const defaultStats: ReferralStats = {
      userId,
      totalReferrals: 0,
      activeReferrals: 0,
      totalEarned: 0,
      rank: 0,
      referralCodes: [],
    };

    return this.stats.get(userId) || defaultStats;
  }

  // Get user's referrals
  getUserReferrals(userId: string): Referral[] {
    return this.referrals.get(userId) || [];
  }

  // Get referral leaderboard
  getLeaderboard(limit: number = 10): Array<{
    userId: string;
    totalReferrals: number;
    totalEarned: number;
    rank: number;
  }> {
    const allStats = Array.from(this.stats.values());
    
    // Sort by total referrals
    allStats.sort((a, b) => b.totalReferrals - a.totalReferrals);
    
    // Assign ranks
    return allStats.slice(0, limit).map((stat, index) => ({
      userId: stat.userId,
      totalReferrals: stat.totalReferrals,
      totalEarned: stat.totalEarned,
      rank: index + 1,
    }));
  }

  // Get next milestone
  getNextMilestone(userId: string): ReferralMilestone | null {
    const stats = this.getUserStats(userId);
    
    for (const milestone of REFERRAL_MILESTONES) {
      if (stats.totalReferrals < milestone.referralsRequired) {
        return milestone;
      }
    }
    
    return null;
  }

  // Get progress to next milestone
  getMilestoneProgress(userId: string): {
    current: number;
    target: number;
    percentage: number;
    nextMilestone: ReferralMilestone | null;
  } {
    const stats = this.getUserStats(userId);
    const nextMilestone = this.getNextMilestone(userId);
    
    if (!nextMilestone) {
      return {
        current: stats.totalReferrals,
        target: stats.totalReferrals,
        percentage: 100,
        nextMilestone: null,
      };
    }
    
    return {
      current: stats.totalReferrals,
      target: nextMilestone.referralsRequired,
      percentage: (stats.totalReferrals / nextMilestone.referralsRequired) * 100,
      nextMilestone,
    };
  }

  // Get all milestones
  getAllMilestones(): ReferralMilestone[] {
    return REFERRAL_MILESTONES;
  }

  // Get all rewards
  getAllRewards(): ReferralReward[] {
    return REFERRAL_REWARDS;
  }

  // Generate shareable link
  generateShareableLink(code: string, platform?: 'whatsapp' | 'telegram' | 'facebook' | 'twitter'): string {
    const baseUrl = 'https://sapphirelive.app';
    const referralUrl = `${baseUrl}?ref=${code}`;
    
    if (!platform) {
      return referralUrl;
    }
    
    const message = encodeURIComponent(`Join Sapphire Live and get 200 free diamonds! Use my code: ${code}`);
    
    switch (platform) {
      case 'whatsapp':
        return `https://wa.me/?text=${message}%20${encodeURIComponent(referralUrl)}`;
      case 'telegram':
        return `https://t.me/share/url?url=${encodeURIComponent(referralUrl)}&text=${message}`;
      case 'facebook':
        return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralUrl)}`;
      case 'twitter':
        return `https://twitter.com/intent/tweet?text=${message}&url=${encodeURIComponent(referralUrl)}`;
      default:
        return referralUrl;
    }
  }

  // Track referral conversion
  trackConversion(refereeId: string, eventType: string): void {
    console.log(`Referral conversion tracked: ${refereeId} - ${eventType}`);
    // In production, send to analytics
  }
}

export const referralService = new ReferralService();
