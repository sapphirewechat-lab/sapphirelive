// Admin Payment Tariff Management - Complete Pricing & Offers System

export interface PaymentTariff {
  id: string;
  name: string;
  type: 'video_call' | 'voice_call' | 'chat' | 'gift' | 'subscription' | 'coins_package';
  basePrice: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'INR';
  agentCommission: number; // percentage
  platformFee: number; // percentage
  taxRate: number; // percentage
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  regionalPricing: RegionalPricing[];
}

export interface RegionalPricing {
  country: string;
  currency: string;
  price: number;
  taxRate: number;
}

export interface CoinsPackage {
  id: string;
  name: string;
  coins: number;
  price: number;
  currency: 'USD';
  bonus: number; // extra coins
  discount: number; // percentage
  isPopular: boolean;
  isBestValue: boolean;
  icon: string;
  description: string;
  isActive: boolean;
}

export interface Offer {
  id: string;
  name: string;
  description: string;
  type: 'discount' | 'bonus' | 'bundle' | 'cashback';
  targetType: 'all' | 'new_users' | 'returning_users' | 'vip' | 'specific_users';
  targetUserIds?: string[];
  discount: number; // percentage or fixed amount
  isPercentage: boolean;
  minPurchase?: number;
  maxDiscount?: number;
  applicableTo: ('coins' | 'subscription' | 'gifts' | 'calls')[];
  startDate: Date;
  endDate: Date;
  usageLimit?: number;
  perUserLimit?: number;
  totalUsed: number;
  isActive: boolean;
  createdAt: Date;
  promoCode?: string;
  bannerImage?: string;
}

export interface FestivalOffer extends Offer {
  festivalName: string;
  festivalIcon: string;
  specialGifts?: string[]; // gift IDs
  specialRewards?: FestivalReward[];
  leaderboard?: boolean;
  prizes?: FestivalPrize[];
}

export interface FestivalReward {
  type: 'coins' | 'diamonds' | 'vip_days' | 'exclusive_gift';
  amount: number;
  requirement: string;
}

export interface FestivalPrize {
  rank: number;
  prize: string;
  amount: number;
}

export interface SignupReward {
  id: string;
  name: string;
  description: string;
  rewardType: 'coins' | 'diamonds' | 'vip_days' | 'gift_pack';
  amount: number;
  conditions: SignupCondition[];
  expiryDays: number; // days until reward expires
  isActive: boolean;
  totalClaimed: number;
  createdAt: Date;
}

export interface SignupCondition {
  type: 'email_verify' | 'phone_verify' | 'profile_complete' | 'first_call' | 'referral';
  required: boolean;
  bonus?: number; // extra reward for completing this condition
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  tier: 'basic' | 'premium' | 'vip' | 'elite';
  price: number;
  billingCycle: 'monthly' | 'quarterly' | 'yearly';
  features: string[];
  coinMonthly: number;
  diamondMonthly: number;
  discountOnCalls: number; // percentage
  prioritySupport: boolean;
  exclusiveGifts: boolean;
  badge: string;
  color: string;
  isPopular: boolean;
  discount?: number; // percentage off
  savings?: number; // amount saved
  isActive: boolean;
}

// Default Coin Packages
export const DEFAULT_COIN_PACKAGES: CoinsPackage[] = [
  {
    id: 'coins_100',
    name: 'Starter Pack',
    coins: 100,
    price: 0.99,
    currency: 'USD',
    bonus: 0,
    discount: 0,
    isPopular: false,
    isBestValue: false,
    icon: '🪙',
    description: 'Perfect to get started',
    isActive: true,
  },
  {
    id: 'coins_500',
    name: 'Popular Pack',
    coins: 500,
    price: 4.99,
    currency: 'USD',
    bonus: 50,
    discount: 0,
    isPopular: true,
    isBestValue: false,
    icon: '💰',
    description: 'Most popular choice',
    isActive: true,
  },
  {
    id: 'coins_1000',
    name: 'Value Pack',
    coins: 1000,
    price: 9.99,
    currency: 'USD',
    bonus: 150,
    discount: 0,
    isPopular: false,
    isBestValue: true,
    icon: '💎',
    description: 'Best value for money',
    isActive: true,
  },
  {
    id: 'coins_2500',
    name: 'Premium Pack',
    coins: 2500,
    price: 24.99,
    currency: 'USD',
    bonus: 500,
    discount: 0,
    isPopular: false,
    isBestValue: false,
    icon: '👑',
    description: 'For power users',
    isActive: true,
  },
  {
    id: 'coins_5000',
    name: 'Elite Pack',
    coins: 5000,
    price: 49.99,
    currency: 'USD',
    bonus: 1500,
    discount: 0,
    isPopular: false,
    isBestValue: false,
    icon: '🏆',
    description: 'Ultimate package',
    isActive: true,
  },
];

// Default Subscription Plans
export const DEFAULT_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'sub_basic_monthly',
    name: 'Basic VIP',
    tier: 'basic',
    price: 9.99,
    billingCycle: 'monthly',
    features: [
      '100 coins/month',
      '5% discount on calls',
      'VIP badge',
      'Basic filters',
    ],
    coinMonthly: 100,
    diamondMonthly: 0,
    discountOnCalls: 5,
    prioritySupport: false,
    exclusiveGifts: false,
    badge: '⭐',
    color: 'bg-blue-500',
    isPopular: false,
    isActive: true,
  },
  {
    id: 'sub_premium_monthly',
    name: 'Premium VIP',
    tier: 'premium',
    price: 29.99,
    billingCycle: 'monthly',
    features: [
      '500 coins/month',
      '50 diamonds/month',
      '15% discount on calls',
      'VIP badge',
      'All filters',
      'Priority support',
      '3 exclusive gifts',
    ],
    coinMonthly: 500,
    diamondMonthly: 50,
    discountOnCalls: 15,
    prioritySupport: true,
    exclusiveGifts: true,
    badge: '💎',
    color: 'bg-purple-500',
    isPopular: true,
    isActive: true,
  },
  {
    id: 'sub_elite_monthly',
    name: 'Elite VIP',
    tier: 'elite',
    price: 99.99,
    billingCycle: 'monthly',
    features: [
      '2000 coins/month',
      '200 diamonds/month',
      '30% discount on calls',
      'Elite badge',
      'All premium features',
      'Dedicated support',
      '10 exclusive gifts',
      'Early access to new features',
      'Custom profile theme',
    ],
    coinMonthly: 2000,
    diamondMonthly: 200,
    discountOnCalls: 30,
    prioritySupport: true,
    exclusiveGifts: true,
    badge: '👑',
    color: 'bg-yellow-500',
    isPopular: false,
    isActive: true,
  },
];

// Default Signup Rewards
export const DEFAULT_SIGNUP_REWARDS: SignupReward[] = [
  {
    id: 'welcome_bonus',
    name: 'Welcome Bonus',
    description: 'Get started with free coins!',
    rewardType: 'coins',
    amount: 100,
    conditions: [
      { type: 'email_verify', required: true, bonus: 50 },
      { type: 'profile_complete', required: false, bonus: 50 },
    ],
    expiryDays: 7,
    isActive: true,
    totalClaimed: 0,
    createdAt: new Date(),
  },
  {
    id: 'first_call_bonus',
    name: 'First Call Bonus',
    description: 'Complete your first call and get rewarded!',
    rewardType: 'coins',
    amount: 50,
    conditions: [
      { type: 'first_call', required: true },
    ],
    expiryDays: 30,
    isActive: true,
    totalClaimed: 0,
    createdAt: new Date(),
  },
  {
    id: 'referral_bonus',
    name: 'Referral Bonus',
    description: 'Invite friends and earn together!',
    rewardType: 'coins',
    amount: 200,
    conditions: [
      { type: 'referral', required: true },
    ],
    expiryDays: 365,
    isActive: true,
    totalClaimed: 0,
    createdAt: new Date(),
  },
];

class AdminPaymentTariffService {
  private tariffs: Map<string, PaymentTariff> = new Map();
  private coinPackages: Map<string, CoinsPackage> = new Map();
  private offers: Map<string, Offer> = new Map();
  private festivalOffers: Map<string, FestivalOffer> = new Map();
  private signupRewards: Map<string, SignupReward> = new Map();
  private subscriptionPlans: Map<string, SubscriptionPlan> = new Map();

  constructor() {
    // Initialize default packages
    DEFAULT_COIN_PACKAGES.forEach(pkg => {
      this.coinPackages.set(pkg.id, pkg);
    });

    // Initialize default subscriptions
    DEFAULT_SUBSCRIPTION_PLANS.forEach(plan => {
      this.subscriptionPlans.set(plan.id, plan);
    });

    // Initialize default signup rewards
    DEFAULT_SIGNUP_REWARDS.forEach(reward => {
      this.signupRewards.set(reward.id, reward);
    });
  }

  // ===== TARIFF MANAGEMENT =====

  async createTariff(tariff: Omit<PaymentTariff, 'id' | 'createdAt' | 'updatedAt'>): Promise<PaymentTariff> {
    const newTariff: PaymentTariff = {
      ...tariff,
      id: `tariff_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.tariffs.set(newTariff.id, newTariff);
    await this.saveTariffToDB(newTariff);

    return newTariff;
  }

  async updateTariff(id: string, updates: Partial<PaymentTariff>): Promise<void> {
    const tariff = this.tariffs.get(id);
    if (!tariff) throw new Error('Tariff not found');

    Object.assign(tariff, updates, { updatedAt: new Date() });
    await this.saveTariffToDB(tariff);
  }

  async deleteTariff(id: string): Promise<void> {
    this.tariffs.delete(id);
    await this.deleteTariffFromDB(id);
  }

  getAllTariffs(): PaymentTariff[] {
    return Array.from(this.tariffs.values());
  }

  // ===== COIN PACKAGES MANAGEMENT =====

  async createCoinPackage(pkg: Omit<CoinsPackage, 'id'>): Promise<CoinsPackage> {
    const newPackage: CoinsPackage = {
      ...pkg,
      id: `coins_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };

    this.coinPackages.set(newPackage.id, newPackage);
    await this.saveCoinPackageToDB(newPackage);

    return newPackage;
  }

  async updateCoinPackage(id: string, updates: Partial<CoinsPackage>): Promise<void> {
    const pkg = this.coinPackages.get(id);
    if (!pkg) throw new Error('Package not found');

    Object.assign(pkg, updates);
    await this.saveCoinPackageToDB(pkg);
  }

  async deleteCoinPackage(id: string): Promise<void> {
    this.coinPackages.delete(id);
    await this.deleteCoinPackageFromDB(id);
  }

  getAllCoinPackages(): CoinsPackage[] {
    return Array.from(this.coinPackages.values()).filter(p => p.isActive);
  }

  // ===== OFFERS MANAGEMENT =====

  async createOffer(offer: Omit<Offer, 'id' | 'totalUsed' | 'createdAt'>): Promise<Offer> {
    const newOffer: Offer = {
      ...offer,
      id: `offer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      totalUsed: 0,
      createdAt: new Date(),
    };

    this.offers.set(newOffer.id, newOffer);
    await this.saveOfferToDB(newOffer);

    return newOffer;
  }

  async updateOffer(id: string, updates: Partial<Offer>): Promise<void> {
    const offer = this.offers.get(id);
    if (!offer) throw new Error('Offer not found');

    Object.assign(offer, updates);
    await this.saveOfferToDB(offer);
  }

  async deleteOffer(id: string): Promise<void> {
    this.offers.delete(id);
    await this.deleteOfferFromDB(id);
  }

  getActiveOffers(): Offer[] {
    const now = new Date();
    return Array.from(this.offers.values()).filter(
      o => o.isActive && o.startDate <= now && o.endDate >= now
    );
  }

  // ===== FESTIVAL OFFERS MANAGEMENT =====

  async createFestivalOffer(offer: Omit<FestivalOffer, 'id' | 'totalUsed' | 'createdAt'>): Promise<FestivalOffer> {
    const newOffer: FestivalOffer = {
      ...offer,
      id: `festival_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      totalUsed: 0,
      createdAt: new Date(),
    };

    this.festivalOffers.set(newOffer.id, newOffer);
    await this.saveFestivalOfferToDB(newOffer);

    return newOffer;
  }

  async updateFestivalOffer(id: string, updates: Partial<FestivalOffer>): Promise<void> {
    const offer = this.festivalOffers.get(id);
    if (!offer) throw new Error('Festival offer not found');

    Object.assign(offer, updates);
    await this.saveFestivalOfferToDB(offer);
  }

  getActiveFestivalOffers(): FestivalOffer[] {
    const now = new Date();
    return Array.from(this.festivalOffers.values()).filter(
      o => o.isActive && o.startDate <= now && o.endDate >= now
    );
  }

  // ===== SIGNUP REWARDS MANAGEMENT =====

  async createSignupReward(reward: Omit<SignupReward, 'id' | 'totalClaimed' | 'createdAt'>): Promise<SignupReward> {
    const newReward: SignupReward = {
      ...reward,
      id: `reward_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      totalClaimed: 0,
      createdAt: new Date(),
    };

    this.signupRewards.set(newReward.id, newReward);
    await this.saveSignupRewardToDB(newReward);

    return newReward;
  }

  async updateSignupReward(id: string, updates: Partial<SignupReward>): Promise<void> {
    const reward = this.signupRewards.get(id);
    if (!reward) throw new Error('Signup reward not found');

    Object.assign(reward, updates);
    await this.saveSignupRewardToDB(reward);
  }

  async deleteSignupReward(id: string): Promise<void> {
    this.signupRewards.delete(id);
    await this.deleteSignupRewardFromDB(id);
  }

  getActiveSignupRewards(): SignupReward[] {
    return Array.from(this.signupRewards.values()).filter(r => r.isActive);
  }

  // ===== SUBSCRIPTION PLANS MANAGEMENT =====

  async createSubscriptionPlan(plan: Omit<SubscriptionPlan, 'id'>): Promise<SubscriptionPlan> {
    const newPlan: SubscriptionPlan = {
      ...plan,
      id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };

    this.subscriptionPlans.set(newPlan.id, newPlan);
    await this.saveSubscriptionPlanToDB(newPlan);

    return newPlan;
  }

  async updateSubscriptionPlan(id: string, updates: Partial<SubscriptionPlan>): Promise<void> {
    const plan = this.subscriptionPlans.get(id);
    if (!plan) throw new Error('Subscription plan not found');

    Object.assign(plan, updates);
    await this.saveSubscriptionPlanToDB(plan);
  }

  async deleteSubscriptionPlan(id: string): Promise<void> {
    this.subscriptionPlans.delete(id);
    await this.deleteSubscriptionPlanFromDB(id);
  }

  getAllSubscriptionPlans(): SubscriptionPlan[] {
    return Array.from(this.subscriptionPlans.values()).filter(p => p.isActive);
  }

  // ===== APPLY OFFER TO PURCHASE =====

  async applyOffer(offerId: string, userId: string, purchaseAmount: number): Promise<{
    valid: boolean;
    discountAmount: number;
    finalAmount: number;
    error?: string;
  }> {
    const offer = this.offers.get(offerId);
    if (!offer) {
      return { valid: false, discountAmount: 0, finalAmount: purchaseAmount, error: 'Offer not found' };
    }

    // Check if offer is active
    const now = new Date();
    if (!offer.isActive || offer.startDate > now || offer.endDate < now) {
      return { valid: false, discountAmount: 0, finalAmount: purchaseAmount, error: 'Offer expired or inactive' };
    }

    // Check usage limits
    if (offer.usageLimit && offer.totalUsed >= offer.usageLimit) {
      return { valid: false, discountAmount: 0, finalAmount: purchaseAmount, error: 'Offer usage limit reached' };
    }

    // Check minimum purchase
    if (offer.minPurchase && purchaseAmount < offer.minPurchase) {
      return { 
        valid: false, 
        discountAmount: 0, 
        finalAmount: purchaseAmount, 
        error: `Minimum purchase of ${offer.minPurchase} required` 
      };
    }

    // Calculate discount
    let discountAmount = 0;
    if (offer.isPercentage) {
      discountAmount = (purchaseAmount * offer.discount) / 100;
      if (offer.maxDiscount) {
        discountAmount = Math.min(discountAmount, offer.maxDiscount);
      }
    } else {
      discountAmount = offer.discount;
    }

    const finalAmount = Math.max(0, purchaseAmount - discountAmount);

    // Update usage
    offer.totalUsed++;
    await this.saveOfferToDB(offer);

    return {
      valid: true,
      discountAmount,
      finalAmount,
    };
  }

  // Private helper methods
  private async saveTariffToDB(tariff: PaymentTariff): Promise<void> {
    console.log('Saving tariff:', tariff.id);
  }

  private async deleteTariffFromDB(id: string): Promise<void> {
    console.log('Deleting tariff:', id);
  }

  private async saveCoinPackageToDB(pkg: CoinsPackage): Promise<void> {
    console.log('Saving coin package:', pkg.id);
  }

  private async deleteCoinPackageFromDB(id: string): Promise<void> {
    console.log('Deleting coin package:', id);
  }

  private async saveOfferToDB(offer: Offer): Promise<void> {
    console.log('Saving offer:', offer.id);
  }

  private async deleteOfferFromDB(id: string): Promise<void> {
    console.log('Deleting offer:', id);
  }

  private async saveFestivalOfferToDB(offer: FestivalOffer): Promise<void> {
    console.log('Saving festival offer:', offer.id);
  }

  private async saveSignupRewardToDB(reward: SignupReward): Promise<void> {
    console.log('Saving signup reward:', reward.id);
  }

  private async deleteSignupRewardFromDB(id: string): Promise<void> {
    console.log('Deleting signup reward:', id);
  }

  private async saveSubscriptionPlanToDB(plan: SubscriptionPlan): Promise<void> {
    console.log('Saving subscription plan:', plan.id);
  }

  private async deleteSubscriptionPlanFromDB(id: string): Promise<void> {
    console.log('Deleting subscription plan:', id);
  }
}

export const adminPaymentTariffService = new AdminPaymentTariffService();
