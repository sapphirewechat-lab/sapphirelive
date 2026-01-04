/**
 * 🏆 ACHIEVEMENTS & BADGES SYSTEM
 * 
 * Gamification system to increase engagement and retention
 * 
 * CATEGORIES:
 * - Calling (call duration, calls made)
 * - Social (friends, likes, followers)
 * - Gaming (games won, bets placed)
 * - Spending (diamonds purchased)
 * - Streaming (minutes streamed, viewers)
 * - Special (rare achievements)
 */

export type AchievementCategory = 
  | 'calling'
  | 'social'
  | 'gaming'
  | 'spending'
  | 'streaming'
  | 'special'
  | 'daily'
  | 'weekly';

export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  rarity: AchievementRarity;
  requirement: {
    type: 'count' | 'cumulative' | 'streak' | 'single';
    target: number;
    metric: string;
  };
  rewards: {
    diamonds?: number;
    badge?: string;
    title?: string;
    xp?: number;
  };
  hidden?: boolean; // Secret achievements
  repeatable?: boolean;
}

export interface UserAchievement {
  achievementId: string;
  userId: string;
  unlockedAt: Date;
  progress: number;
  completed: boolean;
}

export interface UserStats {
  // Calling
  totalCalls: number;
  totalCallMinutes: number;
  longestCallMinutes: number;
  
  // Social
  totalFriends: number;
  totalFollowers: number;
  totalLikes: number;
  profileViews: number;
  
  // Gaming
  totalGamesPlayed: number;
  totalGamesWon: number;
  totalBetAmount: number;
  biggestWin: number;
  
  // Spending
  totalDiamondsPurchased: number;
  totalDiamondsSpent: number;
  
  // Streaming
  totalStreamMinutes: number;
  maxConcurrentViewers: number;
  totalGiftsReceived: number;
  
  // Daily/Streaks
  currentLoginStreak: number;
  longestLoginStreak: number;
  dailyCheckIns: number;
  
  // Level
  level: number;
  xp: number;
  xpToNextLevel: number;
}

const ACHIEVEMENTS: Achievement[] = [
  // ===== CALLING ACHIEVEMENTS =====
  {
    id: 'first_call',
    name: 'First Connection',
    description: 'Make your first video call',
    icon: '📞',
    category: 'calling',
    rarity: 'common',
    requirement: {
      type: 'count',
      target: 1,
      metric: 'totalCalls',
    },
    rewards: {
      diamonds: 50,
      badge: '📞',
      xp: 100,
    },
  },
  {
    id: 'call_100',
    name: 'Social Butterfly',
    description: 'Complete 100 video calls',
    icon: '🦋',
    category: 'calling',
    rarity: 'rare',
    requirement: {
      type: 'count',
      target: 100,
      metric: 'totalCalls',
    },
    rewards: {
      diamonds: 500,
      badge: '🦋',
      title: 'Social Butterfly',
      xp: 1000,
    },
  },
  {
    id: 'marathon_caller',
    name: 'Marathon Caller',
    description: 'Talk for 60 minutes in a single call',
    icon: '🏃',
    category: 'calling',
    rarity: 'epic',
    requirement: {
      type: 'single',
      target: 60,
      metric: 'longestCallMinutes',
    },
    rewards: {
      diamonds: 300,
      badge: '🏃',
      xp: 500,
    },
  },
  {
    id: 'call_master',
    name: 'Call Master',
    description: 'Complete 1,000 video calls',
    icon: '👑',
    category: 'calling',
    rarity: 'legendary',
    requirement: {
      type: 'count',
      target: 1000,
      metric: 'totalCalls',
    },
    rewards: {
      diamonds: 2000,
      badge: '👑',
      title: 'Call Master',
      xp: 5000,
    },
  },

  // ===== SOCIAL ACHIEVEMENTS =====
  {
    id: 'popular_10',
    name: 'Getting Popular',
    description: 'Gain 10 followers',
    icon: '⭐',
    category: 'social',
    rarity: 'common',
    requirement: {
      type: 'count',
      target: 10,
      metric: 'totalFollowers',
    },
    rewards: {
      diamonds: 100,
      xp: 200,
    },
  },
  {
    id: 'influencer',
    name: 'Rising Influencer',
    description: 'Gain 100 followers',
    icon: '🌟',
    category: 'social',
    rarity: 'rare',
    requirement: {
      type: 'count',
      target: 100,
      metric: 'totalFollowers',
    },
    rewards: {
      diamonds: 500,
      badge: '🌟',
      title: 'Rising Star',
      xp: 1000,
    },
  },
  {
    id: 'celebrity',
    name: 'Celebrity Status',
    description: 'Gain 1,000 followers',
    icon: '💫',
    category: 'social',
    rarity: 'epic',
    requirement: {
      type: 'count',
      target: 1000,
      metric: 'totalFollowers',
    },
    rewards: {
      diamonds: 2000,
      badge: '💫',
      title: 'Celebrity',
      xp: 3000,
    },
  },
  {
    id: 'mega_star',
    name: 'Mega Star',
    description: 'Gain 10,000 followers',
    icon: '🌠',
    category: 'social',
    rarity: 'legendary',
    requirement: {
      type: 'count',
      target: 10000,
      metric: 'totalFollowers',
    },
    rewards: {
      diamonds: 10000,
      badge: '🌠',
      title: 'Mega Star',
      xp: 10000,
    },
  },

  // ===== GAMING ACHIEVEMENTS =====
  {
    id: 'lucky_first',
    name: 'Lucky Start',
    description: 'Win your first game',
    icon: '🍀',
    category: 'gaming',
    rarity: 'common',
    requirement: {
      type: 'count',
      target: 1,
      metric: 'totalGamesWon',
    },
    rewards: {
      diamonds: 50,
      xp: 100,
    },
  },
  {
    id: 'gambler',
    name: 'Gambler',
    description: 'Place 100 bets',
    icon: '🎰',
    category: 'gaming',
    rarity: 'rare',
    requirement: {
      type: 'count',
      target: 100,
      metric: 'totalGamesPlayed',
    },
    rewards: {
      diamonds: 300,
      badge: '🎰',
      xp: 500,
    },
  },
  {
    id: 'jackpot',
    name: 'Jackpot!',
    description: 'Win 10,000 diamonds in a single game',
    icon: '💰',
    category: 'gaming',
    rarity: 'epic',
    requirement: {
      type: 'single',
      target: 10000,
      metric: 'biggestWin',
    },
    rewards: {
      diamonds: 1000,
      badge: '💰',
      title: 'Jackpot Winner',
      xp: 2000,
    },
  },
  {
    id: 'game_legend',
    name: 'Gaming Legend',
    description: 'Win 1,000 games',
    icon: '🏆',
    category: 'gaming',
    rarity: 'legendary',
    requirement: {
      type: 'count',
      target: 1000,
      metric: 'totalGamesWon',
    },
    rewards: {
      diamonds: 5000,
      badge: '🏆',
      title: 'Gaming Legend',
      xp: 8000,
    },
  },

  // ===== SPENDING ACHIEVEMENTS =====
  {
    id: 'first_purchase',
    name: 'First Purchase',
    description: 'Buy your first diamond package',
    icon: '💎',
    category: 'spending',
    rarity: 'common',
    requirement: {
      type: 'count',
      target: 1,
      metric: 'totalDiamondsPurchased',
    },
    rewards: {
      diamonds: 100,
      xp: 100,
    },
  },
  {
    id: 'generous',
    name: 'Generous Spender',
    description: 'Spend 10,000 diamonds',
    icon: '💸',
    category: 'spending',
    rarity: 'rare',
    requirement: {
      type: 'cumulative',
      target: 10000,
      metric: 'totalDiamondsSpent',
    },
    rewards: {
      diamonds: 500,
      badge: '💸',
      xp: 1000,
    },
  },
  {
    id: 'whale',
    name: 'Diamond Whale',
    description: 'Purchase 100,000 diamonds',
    icon: '🐋',
    category: 'spending',
    rarity: 'epic',
    requirement: {
      type: 'cumulative',
      target: 100000,
      metric: 'totalDiamondsPurchased',
    },
    rewards: {
      diamonds: 5000,
      badge: '🐋',
      title: 'Diamond Whale',
      xp: 5000,
    },
  },

  // ===== STREAMING ACHIEVEMENTS =====
  {
    id: 'first_stream',
    name: 'Going Live',
    description: 'Start your first live stream',
    icon: '📺',
    category: 'streaming',
    rarity: 'common',
    requirement: {
      type: 'count',
      target: 1,
      metric: 'totalStreamMinutes',
    },
    rewards: {
      diamonds: 100,
      badge: '📺',
      xp: 200,
    },
  },
  {
    id: 'broadcaster',
    name: 'Broadcaster',
    description: 'Stream for 100 hours',
    icon: '📡',
    category: 'streaming',
    rarity: 'rare',
    requirement: {
      type: 'cumulative',
      target: 6000,
      metric: 'totalStreamMinutes',
    },
    rewards: {
      diamonds: 1000,
      badge: '📡',
      title: 'Broadcaster',
      xp: 2000,
    },
  },
  {
    id: 'viral',
    name: 'Viral Stream',
    description: 'Have 1,000 concurrent viewers',
    icon: '🔥',
    category: 'streaming',
    rarity: 'epic',
    requirement: {
      type: 'single',
      target: 1000,
      metric: 'maxConcurrentViewers',
    },
    rewards: {
      diamonds: 2000,
      badge: '🔥',
      title: 'Viral Streamer',
      xp: 3000,
    },
  },

  // ===== DAILY/STREAK ACHIEVEMENTS =====
  {
    id: 'dedication_7',
    name: 'Dedicated',
    description: 'Login for 7 days in a row',
    icon: '📅',
    category: 'daily',
    rarity: 'common',
    requirement: {
      type: 'streak',
      target: 7,
      metric: 'currentLoginStreak',
    },
    rewards: {
      diamonds: 200,
      xp: 300,
    },
    repeatable: true,
  },
  {
    id: 'dedication_30',
    name: 'Committed',
    description: 'Login for 30 days in a row',
    icon: '🗓️',
    category: 'daily',
    rarity: 'rare',
    requirement: {
      type: 'streak',
      target: 30,
      metric: 'currentLoginStreak',
    },
    rewards: {
      diamonds: 1000,
      badge: '🗓️',
      title: 'Committed User',
      xp: 1500,
    },
    repeatable: true,
  },
  {
    id: 'dedication_365',
    name: 'Ultimate Dedication',
    description: 'Login for 365 days in a row',
    icon: '🎖️',
    category: 'daily',
    rarity: 'legendary',
    requirement: {
      type: 'streak',
      target: 365,
      metric: 'currentLoginStreak',
    },
    rewards: {
      diamonds: 10000,
      badge: '🎖️',
      title: 'Ultimate Dedication',
      xp: 20000,
    },
    repeatable: true,
  },

  // ===== SPECIAL/HIDDEN ACHIEVEMENTS =====
  {
    id: 'night_owl',
    name: 'Night Owl',
    description: 'Make a call between 2 AM and 5 AM',
    icon: '🦉',
    category: 'special',
    rarity: 'rare',
    requirement: {
      type: 'count',
      target: 1,
      metric: 'nightCalls',
    },
    rewards: {
      diamonds: 200,
      badge: '🦉',
      xp: 300,
    },
    hidden: true,
  },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Win a game in under 10 seconds',
    icon: '⚡',
    category: 'special',
    rarity: 'epic',
    requirement: {
      type: 'count',
      target: 1,
      metric: 'fastWin',
    },
    rewards: {
      diamonds: 500,
      badge: '⚡',
      xp: 500,
    },
    hidden: true,
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Win 10 games in a row',
    icon: '💯',
    category: 'special',
    rarity: 'mythic',
    requirement: {
      type: 'streak',
      target: 10,
      metric: 'winStreak',
    },
    rewards: {
      diamonds: 3000,
      badge: '💯',
      title: 'Perfectionist',
      xp: 5000,
    },
    hidden: true,
  },
];

class AchievementsService {
  private userAchievements: Map<string, UserAchievement[]> = new Map();
  private userStats: Map<string, UserStats> = new Map();

  // Get all achievements
  getAllAchievements(includeHidden: boolean = false): Achievement[] {
    return includeHidden ? ACHIEVEMENTS : ACHIEVEMENTS.filter(a => !a.hidden);
  }

  // Get achievements by category
  getAchievementsByCategory(category: AchievementCategory): Achievement[] {
    return ACHIEVEMENTS.filter(a => a.category === category);
  }

  // Get achievements by rarity
  getAchievementsByRarity(rarity: AchievementRarity): Achievement[] {
    return ACHIEVEMENTS.filter(a => a.rarity === rarity);
  }

  // Get user's achievements
  getUserAchievements(userId: string): UserAchievement[] {
    return this.userAchievements.get(userId) || [];
  }

  // Get user's stats
  getUserStats(userId: string): UserStats {
    const defaultStats: UserStats = {
      totalCalls: 0,
      totalCallMinutes: 0,
      longestCallMinutes: 0,
      totalFriends: 0,
      totalFollowers: 0,
      totalLikes: 0,
      profileViews: 0,
      totalGamesPlayed: 0,
      totalGamesWon: 0,
      totalBetAmount: 0,
      biggestWin: 0,
      totalDiamondsPurchased: 0,
      totalDiamondsSpent: 0,
      totalStreamMinutes: 0,
      maxConcurrentViewers: 0,
      totalGiftsReceived: 0,
      currentLoginStreak: 0,
      longestLoginStreak: 0,
      dailyCheckIns: 0,
      level: 1,
      xp: 0,
      xpToNextLevel: 1000,
    };

    return this.userStats.get(userId) || defaultStats;
  }

  // Update user stat
  updateStat(userId: string, metric: keyof UserStats, value: number): void {
    const stats = this.getUserStats(userId);
    (stats as any)[metric] = value;
    this.userStats.set(userId, stats);

    // Check for achievement unlocks
    this.checkAchievements(userId);
  }

  // Increment user stat
  incrementStat(userId: string, metric: keyof UserStats, amount: number = 1): void {
    const stats = this.getUserStats(userId);
    (stats as any)[metric] = ((stats as any)[metric] || 0) + amount;
    this.userStats.set(userId, stats);

    // Check for achievement unlocks
    this.checkAchievements(userId);
  }

  // Check and unlock achievements
  checkAchievements(userId: string): Achievement[] {
    const stats = this.getUserStats(userId);
    const userAchievements = this.getUserAchievements(userId);
    const unlockedAchievements: Achievement[] = [];

    for (const achievement of ACHIEVEMENTS) {
      // Skip if already unlocked (unless repeatable)
      const existing = userAchievements.find(ua => ua.achievementId === achievement.id);
      if (existing && existing.completed && !achievement.repeatable) {
        continue;
      }

      // Check requirement
      const metricValue = (stats as any)[achievement.requirement.metric] || 0;
      const isComplete = metricValue >= achievement.requirement.target;

      if (isComplete) {
        // Unlock achievement
        const userAchievement: UserAchievement = {
          achievementId: achievement.id,
          userId,
          unlockedAt: new Date(),
          progress: achievement.requirement.target,
          completed: true,
        };

        // Add to user's achievements
        const currentAchievements = this.getUserAchievements(userId);
        if (!existing) {
          currentAchievements.push(userAchievement);
          this.userAchievements.set(userId, currentAchievements);
        }

        // Award rewards
        this.awardRewards(userId, achievement.rewards);

        unlockedAchievements.push(achievement);
      } else {
        // Update progress
        if (existing) {
          existing.progress = metricValue;
        }
      }
    }

    return unlockedAchievements;
  }

  // Award rewards
  private awardRewards(userId: string, rewards: Achievement['rewards']): void {
    const stats = this.getUserStats(userId);

    if (rewards.diamonds) {
      // Award diamonds (implement diamond service integration)
      console.log(`Awarded ${rewards.diamonds} diamonds to user ${userId}`);
    }

    if (rewards.xp) {
      stats.xp += rewards.xp;
      
      // Check for level up
      while (stats.xp >= stats.xpToNextLevel) {
        stats.level++;
        stats.xp -= stats.xpToNextLevel;
        stats.xpToNextLevel = this.calculateXPForNextLevel(stats.level);
        console.log(`User ${userId} leveled up to level ${stats.level}`);
      }
    }

    this.userStats.set(userId, stats);
  }

  // Calculate XP required for next level
  private calculateXPForNextLevel(currentLevel: number): number {
    // Exponential curve: 1000 * (1.5 ^ level)
    return Math.floor(1000 * Math.pow(1.5, currentLevel - 1));
  }

  // Get achievement progress
  getAchievementProgress(userId: string, achievementId: string): number {
    const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
    if (!achievement) return 0;

    const stats = this.getUserStats(userId);
    const metricValue = (stats as any)[achievement.requirement.metric] || 0;
    
    return Math.min(100, (metricValue / achievement.requirement.target) * 100);
  }

  // Get completion percentage
  getCompletionPercentage(userId: string): number {
    const allAchievements = ACHIEVEMENTS.filter(a => !a.hidden && !a.repeatable);
    const userAchievements = this.getUserAchievements(userId);
    const completed = userAchievements.filter(ua => ua.completed).length;
    
    return (completed / allAchievements.length) * 100;
  }

  // Get recent unlocks
  getRecentUnlocks(userId: string, limit: number = 5): Achievement[] {
    const userAchievements = this.getUserAchievements(userId);
    const recent = userAchievements
      .filter(ua => ua.completed)
      .sort((a, b) => new Date(b.unlockedAt).getTime() - new Date(a.unlockedAt).getTime())
      .slice(0, limit);

    return recent.map(ua => ACHIEVEMENTS.find(a => a.id === ua.achievementId)!).filter(Boolean);
  }

  // Get badges
  getUserBadges(userId: string): string[] {
    const userAchievements = this.getUserAchievements(userId);
    const badges: string[] = [];

    for (const ua of userAchievements) {
      if (ua.completed) {
        const achievement = ACHIEVEMENTS.find(a => a.id === ua.achievementId);
        if (achievement?.rewards.badge) {
          badges.push(achievement.rewards.badge);
        }
      }
    }

    return badges;
  }

  // Get titles
  getUserTitles(userId: string): string[] {
    const userAchievements = this.getUserAchievements(userId);
    const titles: string[] = [];

    for (const ua of userAchievements) {
      if (ua.completed) {
        const achievement = ACHIEVEMENTS.find(a => a.id === ua.achievementId);
        if (achievement?.rewards.title) {
          titles.push(achievement.rewards.title);
        }
      }
    }

    return titles;
  }
}

export const achievementsService = new AchievementsService();
