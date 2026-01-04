/**
 * 💎 VIP SUBSCRIPTION SERVICE
 * 
 * Multi-tier subscription system with exclusive benefits
 * Similar to Chamet's VIP tiers
 * 
 * TIERS:
 * - Free (Default)
 * - Bronze
 * - Silver  
 * - Gold
 * - Platinum
 * - Diamond (Highest)
 * 
 * BENEFITS:
 * - Priority matching
 * - No ads
 * - Exclusive gifts
 * - Profile badges
 * - Discount on purchases
 * - Free diamonds monthly
 * - Priority support
 * - Advanced filters
 */

export type VIPTier = 'free' | 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';

export interface VIPBenefit {
  id: string;
  name: string;
  description: string;
  icon: string;
  availableFrom: VIPTier;
}

export interface VIPTierConfig {
  tier: VIPTier;
  name: string;
  displayName: string;
  icon: string;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  monthlyPrice: number; // In USD
  yearlyPrice: number; // In USD (with discount)
  yearlyDiscount: number; // Percentage
  benefits: VIPBenefit[];
  features: {
    priorityMatching: boolean;
    noAds: boolean;
    exclusiveGifts: boolean;
    profileBadge: string;
    purchaseDiscount: number; // Percentage
    monthlyDiamonds: number;
    prioritySupport: boolean;
    advancedFilters: boolean;
    maxFavorites: number;
    chatHistory: number; // Days
    videoQuality: 'SD' | 'HD' | 'FHD' | '4K';
    concurrentCalls: number;
    customThemes: boolean;
    invisibleMode: boolean;
    profileViews: boolean;
    whoLikedMe: boolean;
  };
  restrictions: {
    maxDailyMatches?: number;
    maxDailyMessages?: number;
  };
}

const VIP_BENEFITS: VIPBenefit[] = [
  {
    id: 'priority_matching',
    name: 'Priority Matching',
    description: 'Get matched with influencers faster',
    icon: '⚡',
    availableFrom: 'bronze',
  },
  {
    id: 'no_ads',
    name: 'Ad-Free Experience',
    description: 'Enjoy the app without any advertisements',
    icon: '🚫',
    availableFrom: 'bronze',
  },
  {
    id: 'exclusive_gifts',
    name: 'Exclusive Gifts',
    description: 'Send premium gifts only available to VIP',
    icon: '🎁',
    availableFrom: 'silver',
  },
  {
    id: 'profile_badge',
    name: 'VIP Badge',
    description: 'Show your VIP status on your profile',
    icon: '👑',
    availableFrom: 'bronze',
  },
  {
    id: 'purchase_discount',
    name: 'Diamond Discount',
    description: 'Get discounts on diamond purchases',
    icon: '💎',
    availableFrom: 'silver',
  },
  {
    id: 'monthly_diamonds',
    name: 'Monthly Diamonds',
    description: 'Receive free diamonds every month',
    icon: '💸',
    availableFrom: 'silver',
  },
  {
    id: 'priority_support',
    name: 'Priority Support',
    description: '24/7 dedicated customer support',
    icon: '🎧',
    availableFrom: 'gold',
  },
  {
    id: 'advanced_filters',
    name: 'Advanced Filters',
    description: 'Search with more filters and options',
    icon: '🔍',
    availableFrom: 'gold',
  },
  {
    id: 'custom_themes',
    name: 'Custom Themes',
    description: 'Personalize your app appearance',
    icon: '🎨',
    availableFrom: 'platinum',
  },
  {
    id: 'invisible_mode',
    name: 'Invisible Mode',
    description: 'Browse profiles without being seen',
    icon: '👻',
    availableFrom: 'platinum',
  },
  {
    id: 'profile_views',
    name: 'Who Viewed Me',
    description: 'See who viewed your profile',
    icon: '👀',
    availableFrom: 'gold',
  },
  {
    id: 'who_liked_me',
    name: 'Who Liked Me',
    description: 'See who liked your profile',
    icon: '❤️',
    availableFrom: 'silver',
  },
];

export const VIP_TIERS: Record<VIPTier, VIPTierConfig> = {
  free: {
    tier: 'free',
    name: 'Free',
    displayName: 'Free User',
    icon: '👤',
    color: '#9CA3AF',
    gradientFrom: '#6B7280',
    gradientTo: '#9CA3AF',
    monthlyPrice: 0,
    yearlyPrice: 0,
    yearlyDiscount: 0,
    benefits: [],
    features: {
      priorityMatching: false,
      noAds: false,
      exclusiveGifts: false,
      profileBadge: '',
      purchaseDiscount: 0,
      monthlyDiamonds: 0,
      prioritySupport: false,
      advancedFilters: false,
      maxFavorites: 10,
      chatHistory: 7,
      videoQuality: 'SD',
      concurrentCalls: 1,
      customThemes: false,
      invisibleMode: false,
      profileViews: false,
      whoLikedMe: false,
    },
    restrictions: {
      maxDailyMatches: 20,
      maxDailyMessages: 50,
    },
  },

  bronze: {
    tier: 'bronze',
    name: 'Bronze',
    displayName: 'Bronze VIP',
    icon: '🥉',
    color: '#CD7F32',
    gradientFrom: '#CD7F32',
    gradientTo: '#E09856',
    monthlyPrice: 4.99,
    yearlyPrice: 49.99,
    yearlyDiscount: 17,
    benefits: VIP_BENEFITS.filter(b => ['bronze', 'silver', 'gold', 'platinum', 'diamond'].includes(b.availableFrom)),
    features: {
      priorityMatching: true,
      noAds: true,
      exclusiveGifts: false,
      profileBadge: '🥉',
      purchaseDiscount: 5,
      monthlyDiamonds: 100,
      prioritySupport: false,
      advancedFilters: false,
      maxFavorites: 50,
      chatHistory: 30,
      videoQuality: 'HD',
      concurrentCalls: 1,
      customThemes: false,
      invisibleMode: false,
      profileViews: false,
      whoLikedMe: false,
    },
    restrictions: {
      maxDailyMatches: 50,
      maxDailyMessages: 150,
    },
  },

  silver: {
    tier: 'silver',
    name: 'Silver',
    displayName: 'Silver VIP',
    icon: '🥈',
    color: '#C0C0C0',
    gradientFrom: '#A8A8A8',
    gradientTo: '#D4D4D4',
    monthlyPrice: 9.99,
    yearlyPrice: 99.99,
    yearlyDiscount: 17,
    benefits: VIP_BENEFITS.filter(b => ['silver', 'gold', 'platinum', 'diamond'].includes(b.availableFrom)),
    features: {
      priorityMatching: true,
      noAds: true,
      exclusiveGifts: true,
      profileBadge: '🥈',
      purchaseDiscount: 10,
      monthlyDiamonds: 300,
      prioritySupport: false,
      advancedFilters: false,
      maxFavorites: 100,
      chatHistory: 60,
      videoQuality: 'HD',
      concurrentCalls: 2,
      customThemes: false,
      invisibleMode: false,
      profileViews: false,
      whoLikedMe: true,
    },
    restrictions: {
      maxDailyMatches: 100,
      maxDailyMessages: 300,
    },
  },

  gold: {
    tier: 'gold',
    name: 'Gold',
    displayName: 'Gold VIP',
    icon: '🥇',
    color: '#FFD700',
    gradientFrom: '#FFA500',
    gradientTo: '#FFD700',
    monthlyPrice: 19.99,
    yearlyPrice: 199.99,
    yearlyDiscount: 17,
    benefits: VIP_BENEFITS.filter(b => ['gold', 'platinum', 'diamond'].includes(b.availableFrom)),
    features: {
      priorityMatching: true,
      noAds: true,
      exclusiveGifts: true,
      profileBadge: '🥇',
      purchaseDiscount: 15,
      monthlyDiamonds: 700,
      prioritySupport: true,
      advancedFilters: true,
      maxFavorites: 200,
      chatHistory: 90,
      videoQuality: 'FHD',
      concurrentCalls: 3,
      customThemes: false,
      invisibleMode: false,
      profileViews: true,
      whoLikedMe: true,
    },
    restrictions: {},
  },

  platinum: {
    tier: 'platinum',
    name: 'Platinum',
    displayName: 'Platinum VIP',
    icon: '💿',
    color: '#E5E4E2',
    gradientFrom: '#B9B7BD',
    gradientTo: '#E5E4E2',
    monthlyPrice: 49.99,
    yearlyPrice: 499.99,
    yearlyDiscount: 17,
    benefits: VIP_BENEFITS.filter(b => ['platinum', 'diamond'].includes(b.availableFrom)),
    features: {
      priorityMatching: true,
      noAds: true,
      exclusiveGifts: true,
      profileBadge: '💿',
      purchaseDiscount: 20,
      monthlyDiamonds: 2000,
      prioritySupport: true,
      advancedFilters: true,
      maxFavorites: 500,
      chatHistory: 180,
      videoQuality: 'FHD',
      concurrentCalls: 5,
      customThemes: true,
      invisibleMode: true,
      profileViews: true,
      whoLikedMe: true,
    },
    restrictions: {},
  },

  diamond: {
    tier: 'diamond',
    name: 'Diamond',
    displayName: 'Diamond VIP',
    icon: '💎',
    color: '#B9F2FF',
    gradientFrom: '#4A90E2',
    gradientTo: '#B9F2FF',
    monthlyPrice: 99.99,
    yearlyPrice: 999.99,
    yearlyDiscount: 17,
    benefits: VIP_BENEFITS,
    features: {
      priorityMatching: true,
      noAds: true,
      exclusiveGifts: true,
      profileBadge: '💎',
      purchaseDiscount: 30,
      monthlyDiamonds: 5000,
      prioritySupport: true,
      advancedFilters: true,
      maxFavorites: -1, // Unlimited
      chatHistory: 365,
      videoQuality: '4K',
      concurrentCalls: 10,
      customThemes: true,
      invisibleMode: true,
      profileViews: true,
      whoLikedMe: true,
    },
    restrictions: {},
  },
};

export interface VIPSubscription {
  id: string;
  userId: string;
  tier: VIPTier;
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  billingCycle: 'monthly' | 'yearly';
  paymentMethod: string;
  status: 'active' | 'expired' | 'cancelled';
}

class VIPSubscriptionService {
  private subscriptions: Map<string, VIPSubscription> = new Map();

  // Get user's VIP tier
  getUserTier(userId: string): VIPTier {
    const sub = this.subscriptions.get(userId);
    if (!sub || sub.status !== 'active' || new Date() > new Date(sub.endDate)) {
      return 'free';
    }
    return sub.tier;
  }

  // Get tier configuration
  getTierConfig(tier: VIPTier): VIPTierConfig {
    return VIP_TIERS[tier];
  }

  // Get all tiers for comparison
  getAllTiers(): VIPTierConfig[] {
    return Object.values(VIP_TIERS);
  }

  // Check if user has specific feature
  hasFeature(userId: string, feature: keyof VIPTierConfig['features']): boolean {
    const tier = this.getUserTier(userId);
    const config = VIP_TIERS[tier];
    return config.features[feature] as boolean;
  }

  // Get feature value
  getFeatureValue<K extends keyof VIPTierConfig['features']>(
    userId: string, 
    feature: K
  ): VIPTierConfig['features'][K] {
    const tier = this.getUserTier(userId);
    const config = VIP_TIERS[tier];
    return config.features[feature];
  }

  // Subscribe user to VIP
  subscribe(
    userId: string,
    tier: VIPTier,
    billingCycle: 'monthly' | 'yearly',
    paymentMethod: string
  ): VIPSubscription {
    const config = VIP_TIERS[tier];
    const now = new Date();
    const endDate = new Date();
    
    if (billingCycle === 'monthly') {
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    const subscription: VIPSubscription = {
      id: `vip_${userId}_${Date.now()}`,
      userId,
      tier,
      startDate: now,
      endDate,
      autoRenew: true,
      billingCycle,
      paymentMethod,
      status: 'active',
    };

    this.subscriptions.set(userId, subscription);
    return subscription;
  }

  // Cancel subscription
  cancelSubscription(userId: string): void {
    const sub = this.subscriptions.get(userId);
    if (sub) {
      sub.autoRenew = false;
      sub.status = 'cancelled';
    }
  }

  // Renew subscription
  renewSubscription(userId: string): void {
    const sub = this.subscriptions.get(userId);
    if (sub) {
      const endDate = new Date(sub.endDate);
      if (sub.billingCycle === 'monthly') {
        endDate.setMonth(endDate.getMonth() + 1);
      } else {
        endDate.setFullYear(endDate.getFullYear() + 1);
      }
      sub.endDate = endDate;
      sub.status = 'active';
    }
  }

  // Get subscription details
  getSubscription(userId: string): VIPSubscription | null {
    return this.subscriptions.get(userId) || null;
  }

  // Calculate price with local currency
  calculateLocalPrice(tier: VIPTier, billingCycle: 'monthly' | 'yearly', conversionRate: number): number {
    const config = VIP_TIERS[tier];
    const usdPrice = billingCycle === 'monthly' ? config.monthlyPrice : config.yearlyPrice;
    return Math.round(usdPrice * conversionRate);
  }

  // Get monthly diamonds (awarded on subscription renewal)
  getMonthlyDiamonds(userId: string): number {
    const tier = this.getUserTier(userId);
    return VIP_TIERS[tier].features.monthlyDiamonds;
  }

  // Get purchase discount
  getPurchaseDiscount(userId: string): number {
    const tier = this.getUserTier(userId);
    return VIP_TIERS[tier].features.purchaseDiscount;
  }

  // Check if feature is available at tier
  isFeatureAvailableAtTier(feature: string, tier: VIPTier): boolean {
    const benefit = VIP_BENEFITS.find(b => b.id === feature);
    if (!benefit) return false;
    
    const tierOrder: VIPTier[] = ['free', 'bronze', 'silver', 'gold', 'platinum', 'diamond'];
    const featureTierIndex = tierOrder.indexOf(benefit.availableFrom);
    const userTierIndex = tierOrder.indexOf(tier);
    
    return userTierIndex >= featureTierIndex;
  }

  // Get days remaining
  getDaysRemaining(userId: string): number {
    const sub = this.subscriptions.get(userId);
    if (!sub || sub.status !== 'active') return 0;
    
    const now = new Date();
    const end = new Date(sub.endDate);
    const diff = end.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  // Get upgrade recommendations
  getUpgradeRecommendations(currentTier: VIPTier): VIPTierConfig[] {
    const tierOrder: VIPTier[] = ['free', 'bronze', 'silver', 'gold', 'platinum', 'diamond'];
    const currentIndex = tierOrder.indexOf(currentTier);
    
    return tierOrder
      .slice(currentIndex + 1)
      .map(tier => VIP_TIERS[tier]);
  }
}

export const vipSubscriptionService = new VIPSubscriptionService();
