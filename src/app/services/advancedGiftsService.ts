// Advanced Gifts Marketplace - Chamet-style Complete System

export interface Gift {
  id: string;
  name: string;
  description: string;
  icon: string; // URL or emoji
  animation?: string; // Lottie/SVG animation
  category: GiftCategory;
  price: number; // in coins
  diamondValue: number; // conversion to diamonds for receiver
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'exclusive';
  effects: GiftEffect[];
  isLimited: boolean;
  limitedEndDate?: Date;
  isFestival: boolean;
  festivalName?: string;
  isNew: boolean;
  popularity: number;
  totalSent: number;
  unlockLevel?: number; // min level to send
  vipOnly: boolean;
  comboAvailable: boolean;
  comboMultiplier?: number;
  soundEffect?: string;
  displayDuration: number; // seconds
  tags: string[];
}

export type GiftCategory = 
  | 'roses'
  | 'luxury'
  | 'vehicles'
  | 'animals'
  | 'food'
  | 'drinks'
  | 'emotions'
  | 'celebrations'
  | 'romantic'
  | 'funny'
  | 'festival'
  | 'exclusive'
  | 'combo';

export interface GiftEffect {
  type: 'fullscreen' | 'badge' | 'sound' | 'confetti' | 'fireworks' | 'spotlight';
  duration: number;
  intensity: number;
}

export interface GiftCombo {
  userId: string;
  giftId: string;
  count: number;
  multiplier: number;
  startTime: Date;
  expiryTime: Date;
}

export interface GiftTransaction {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  giftId: string;
  giftName: string;
  quantity: number;
  totalCost: number;
  diamondsEarned: number;
  timestamp: Date;
  context: 'stream' | 'call' | 'chat' | 'profile';
  contextId?: string;
  isCombo: boolean;
  comboCount?: number;
}

export interface GiftLeaderboard {
  timeframe: 'daily' | 'weekly' | 'monthly' | 'alltime';
  category: 'senders' | 'receivers';
  entries: LeaderboardEntry[];
  lastUpdated: Date;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  avatar?: string;
  level: number;
  totalAmount: number;
  change: number; // rank change from previous period
  badge?: string;
  isVIP: boolean;
}

// Complete Chamet-style Gift Catalog
export const GIFT_CATALOG: Gift[] = [
  // ROSES & FLOWERS (Common - 1-50 coins)
  {
    id: 'rose_single',
    name: 'Rose',
    description: 'A beautiful red rose',
    icon: '🌹',
    category: 'roses',
    price: 1,
    diamondValue: 0.7,
    rarity: 'common',
    effects: [{ type: 'badge', duration: 3, intensity: 1 }],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 10000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 1.5,
    displayDuration: 3,
    tags: ['romantic', 'flowers'],
  },
  {
    id: 'bouquet',
    name: 'Bouquet',
    description: 'A dozen roses',
    icon: '💐',
    category: 'roses',
    price: 10,
    diamondValue: 7,
    rarity: 'common',
    effects: [{ type: 'badge', duration: 5, intensity: 2 }],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 8000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 1.5,
    displayDuration: 5,
    tags: ['romantic', 'flowers'],
  },
  {
    id: 'tulip',
    name: 'Tulip',
    description: 'Elegant tulip flower',
    icon: '🌷',
    category: 'roses',
    price: 5,
    diamondValue: 3.5,
    rarity: 'common',
    effects: [{ type: 'badge', duration: 3, intensity: 1 }],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 5000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    displayDuration: 3,
    tags: ['romantic', 'flowers'],
  },

  // LUXURY ITEMS (Rare - 50-500 coins)
  {
    id: 'perfume',
    name: 'Luxury Perfume',
    description: 'Expensive fragrance',
    icon: '💎',
    category: 'luxury',
    price: 99,
    diamondValue: 69,
    rarity: 'rare',
    effects: [
      { type: 'badge', duration: 10, intensity: 3 },
      { type: 'confetti', duration: 5, intensity: 2 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 3000,
    totalSent: 0,
    unlockLevel: 10,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 2,
    displayDuration: 10,
    tags: ['luxury', 'expensive'],
  },
  {
    id: 'diamond_ring',
    name: 'Diamond Ring',
    description: 'Proposal worthy',
    icon: '💍',
    category: 'luxury',
    price: 199,
    diamondValue: 139,
    rarity: 'rare',
    effects: [
      { type: 'fullscreen', duration: 8, intensity: 4 },
      { type: 'confetti', duration: 8, intensity: 3 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 2000,
    totalSent: 0,
    unlockLevel: 15,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 2.5,
    displayDuration: 10,
    tags: ['luxury', 'romantic', 'proposal'],
  },
  {
    id: 'crown',
    name: 'Royal Crown',
    description: 'You are royalty',
    icon: '👑',
    category: 'luxury',
    price: 299,
    diamondValue: 209,
    rarity: 'epic',
    effects: [
      { type: 'fullscreen', duration: 10, intensity: 5 },
      { type: 'spotlight', duration: 10, intensity: 4 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 1500,
    totalSent: 0,
    unlockLevel: 20,
    vipOnly: true,
    comboAvailable: true,
    comboMultiplier: 3,
    displayDuration: 12,
    tags: ['luxury', 'vip', 'royalty'],
  },

  // VEHICLES (Epic - 500-5000 coins)
  {
    id: 'sports_car',
    name: 'Sports Car',
    description: 'Fast and luxurious',
    icon: '🏎️',
    category: 'vehicles',
    price: 999,
    diamondValue: 699,
    rarity: 'epic',
    effects: [
      { type: 'fullscreen', duration: 15, intensity: 5 },
      { type: 'sound', duration: 15, intensity: 5 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 1000,
    totalSent: 0,
    unlockLevel: 25,
    vipOnly: true,
    comboAvailable: false,
    displayDuration: 15,
    tags: ['luxury', 'vehicles', 'impressive'],
  },
  {
    id: 'yacht',
    name: 'Luxury Yacht',
    description: 'Sail away together',
    icon: '🛥️',
    category: 'vehicles',
    price: 1999,
    diamondValue: 1399,
    rarity: 'epic',
    effects: [
      { type: 'fullscreen', duration: 20, intensity: 5 },
      { type: 'sound', duration: 20, intensity: 5 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 800,
    totalSent: 0,
    unlockLevel: 30,
    vipOnly: true,
    comboAvailable: false,
    displayDuration: 20,
    tags: ['luxury', 'vehicles', 'expensive'],
  },
  {
    id: 'private_jet',
    name: 'Private Jet',
    description: 'Fly high together',
    icon: '✈️',
    category: 'vehicles',
    price: 4999,
    diamondValue: 3499,
    rarity: 'legendary',
    effects: [
      { type: 'fullscreen', duration: 25, intensity: 5 },
      { type: 'fireworks', duration: 25, intensity: 5 },
      { type: 'sound', duration: 25, intensity: 5 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 500,
    totalSent: 0,
    unlockLevel: 40,
    vipOnly: true,
    comboAvailable: false,
    displayDuration: 25,
    tags: ['legendary', 'vehicles', 'ultra-expensive'],
  },

  // ANIMALS (Rare - 20-200 coins)
  {
    id: 'teddy_bear',
    name: 'Teddy Bear',
    description: 'Cute and cuddly',
    icon: '🧸',
    category: 'animals',
    price: 20,
    diamondValue: 14,
    rarity: 'common',
    effects: [{ type: 'badge', duration: 5, intensity: 2 }],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 6000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 1.5,
    displayDuration: 5,
    tags: ['cute', 'animals'],
  },
  {
    id: 'unicorn',
    name: 'Unicorn',
    description: 'Magical creature',
    icon: '🦄',
    category: 'animals',
    price: 199,
    diamondValue: 139,
    rarity: 'rare',
    effects: [
      { type: 'fullscreen', duration: 10, intensity: 4 },
      { type: 'confetti', duration: 10, intensity: 3 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 2500,
    totalSent: 0,
    unlockLevel: 15,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 2,
    displayDuration: 10,
    tags: ['magical', 'animals', 'rare'],
  },

  // FOOD & DRINKS (Common - 5-100 coins)
  {
    id: 'coffee',
    name: 'Coffee',
    description: 'Morning energy',
    icon: '☕',
    category: 'drinks',
    price: 5,
    diamondValue: 3.5,
    rarity: 'common',
    effects: [{ type: 'badge', duration: 3, intensity: 1 }],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 7000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    displayDuration: 3,
    tags: ['food', 'drinks', 'casual'],
  },
  {
    id: 'champagne',
    name: 'Champagne',
    description: 'Celebrate in style',
    icon: '🍾',
    category: 'drinks',
    price: 99,
    diamondValue: 69,
    rarity: 'rare',
    effects: [
      { type: 'badge', duration: 8, intensity: 3 },
      { type: 'confetti', duration: 8, intensity: 2 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 3500,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 2,
    displayDuration: 8,
    tags: ['celebration', 'drinks', 'luxury'],
  },
  {
    id: 'cake',
    name: 'Birthday Cake',
    description: 'Celebrate special moments',
    icon: '🎂',
    category: 'food',
    price: 50,
    diamondValue: 35,
    rarity: 'common',
    effects: [
      { type: 'badge', duration: 8, intensity: 2 },
      { type: 'confetti', duration: 5, intensity: 2 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 4000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    displayDuration: 8,
    tags: ['celebration', 'food', 'birthday'],
  },

  // EMOTIONS (Common - 1-50 coins)
  {
    id: 'heart',
    name: 'Heart',
    description: 'Send love',
    icon: '❤️',
    category: 'emotions',
    price: 1,
    diamondValue: 0.7,
    rarity: 'common',
    effects: [{ type: 'badge', duration: 3, intensity: 1 }],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 15000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 1.5,
    displayDuration: 3,
    tags: ['romantic', 'emotions', 'love'],
  },
  {
    id: 'kiss',
    name: 'Kiss',
    description: 'Blow a kiss',
    icon: '💋',
    category: 'emotions',
    price: 10,
    diamondValue: 7,
    rarity: 'common',
    effects: [{ type: 'badge', duration: 5, intensity: 2 }],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 8000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 1.5,
    displayDuration: 5,
    tags: ['romantic', 'emotions'],
  },
  {
    id: 'fire',
    name: 'Fire',
    description: 'You\'re hot!',
    icon: '🔥',
    category: 'emotions',
    price: 20,
    diamondValue: 14,
    rarity: 'common',
    effects: [{ type: 'badge', duration: 5, intensity: 2 }],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 9000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 2,
    displayDuration: 5,
    tags: ['compliment', 'emotions'],
  },

  // CELEBRATIONS (Rare - 50-500 coins)
  {
    id: 'fireworks',
    name: 'Fireworks',
    description: 'Grand celebration',
    icon: '🎆',
    category: 'celebrations',
    price: 199,
    diamondValue: 139,
    rarity: 'rare',
    effects: [
      { type: 'fullscreen', duration: 10, intensity: 5 },
      { type: 'fireworks', duration: 10, intensity: 5 },
      { type: 'sound', duration: 10, intensity: 4 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 2000,
    totalSent: 0,
    unlockLevel: 15,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 2.5,
    displayDuration: 10,
    tags: ['celebration', 'impressive'],
  },
  {
    id: 'trophy',
    name: 'Trophy',
    description: 'You\'re a winner!',
    icon: '🏆',
    category: 'celebrations',
    price: 99,
    diamondValue: 69,
    rarity: 'rare',
    effects: [
      { type: 'fullscreen', duration: 8, intensity: 3 },
      { type: 'confetti', duration: 8, intensity: 3 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 3000,
    totalSent: 0,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 2,
    displayDuration: 8,
    tags: ['celebration', 'achievement'],
  },

  // FESTIVAL/EXCLUSIVE (Legendary - 1000+ coins)
  {
    id: 'christmas_tree',
    name: 'Christmas Tree',
    description: 'Merry Christmas!',
    icon: '🎄',
    category: 'festival',
    price: 299,
    diamondValue: 209,
    rarity: 'epic',
    effects: [
      { type: 'fullscreen', duration: 15, intensity: 5 },
      { type: 'confetti', duration: 15, intensity: 4 },
    ],
    isLimited: true,
    limitedEndDate: new Date('2024-12-31'),
    isFestival: true,
    festivalName: 'Christmas',
    isNew: false,
    popularity: 1000,
    totalSent: 0,
    unlockLevel: 20,
    vipOnly: false,
    comboAvailable: true,
    comboMultiplier: 3,
    displayDuration: 15,
    tags: ['festival', 'christmas', 'limited'],
  },
  {
    id: 'golden_dragon',
    name: 'Golden Dragon',
    description: 'Lunar New Year',
    icon: '🐉',
    category: 'festival',
    price: 999,
    diamondValue: 699,
    rarity: 'legendary',
    effects: [
      { type: 'fullscreen', duration: 20, intensity: 5 },
      { type: 'fireworks', duration: 20, intensity: 5 },
      { type: 'sound', duration: 20, intensity: 5 },
    ],
    isLimited: true,
    limitedEndDate: new Date('2025-02-28'),
    isFestival: true,
    festivalName: 'Lunar New Year',
    isNew: false,
    popularity: 500,
    totalSent: 0,
    unlockLevel: 30,
    vipOnly: true,
    comboAvailable: true,
    comboMultiplier: 4,
    displayDuration: 20,
    tags: ['festival', 'lunar', 'legendary', 'limited'],
  },
  {
    id: 'palace',
    name: 'Crystal Palace',
    description: 'Ultimate luxury',
    icon: '🏰',
    category: 'exclusive',
    price: 9999,
    diamondValue: 6999,
    rarity: 'exclusive',
    effects: [
      { type: 'fullscreen', duration: 30, intensity: 5 },
      { type: 'fireworks', duration: 30, intensity: 5 },
      { type: 'spotlight', duration: 30, intensity: 5 },
      { type: 'sound', duration: 30, intensity: 5 },
    ],
    isLimited: false,
    isFestival: false,
    isNew: false,
    popularity: 100,
    totalSent: 0,
    unlockLevel: 50,
    vipOnly: true,
    comboAvailable: false,
    displayDuration: 30,
    tags: ['exclusive', 'legendary', 'ultra-expensive'],
  },
];

class AdvancedGiftsService {
  private activeCompos: Map<string, GiftCombo> = new Map();

  // Get All Gifts
  getAllGifts(): Gift[] {
    return GIFT_CATALOG;
  }

  // Get Gifts by Category
  getGiftsByCategory(category: GiftCategory): Gift[] {
    return GIFT_CATALOG.filter(g => g.category === category);
  }

  // Get Gifts by Rarity
  getGiftsByRarity(rarity: string): Gift[] {
    return GIFT_CATALOG.filter(g => g.rarity === rarity);
  }

  // Get Trending Gifts
  getTrendingGifts(limit: number = 10): Gift[] {
    return [...GIFT_CATALOG]
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, limit);
  }

  // Get New Gifts
  getNewGifts(): Gift[] {
    return GIFT_CATALOG.filter(g => g.isNew);
  }

  // Get Festival Gifts
  getFestivalGifts(): Gift[] {
    return GIFT_CATALOG.filter(g => g.isFestival);
  }

  // Get VIP Gifts
  getVIPGifts(): Gift[] {
    return GIFT_CATALOG.filter(g => g.vipOnly);
  }

  // Send Gift
  async sendGift(transaction: {
    senderId: string;
    receiverId: string;
    giftId: string;
    quantity: number;
    context: 'stream' | 'call' | 'chat' | 'profile';
    contextId?: string;
  }): Promise<GiftTransaction> {
    const gift = GIFT_CATALOG.find(g => g.id === transaction.giftId);
    if (!gift) {
      throw new Error('Gift not found');
    }

    // Check if combo
    const comboKey = `${transaction.senderId}_${transaction.giftId}`;
    let combo = this.activeCompos.get(comboKey);
    let isCombo = false;
    let comboCount = 1;

    if (gift.comboAvailable) {
      if (combo && Date.now() < combo.expiryTime.getTime()) {
        // Extend combo
        combo.count += transaction.quantity;
        combo.multiplier = 1 + (combo.count * 0.1); // 10% increase per gift
        combo.expiryTime = new Date(Date.now() + 10000); // 10 seconds
        isCombo = true;
        comboCount = combo.count;
      } else {
        // Start new combo
        combo = {
          userId: transaction.senderId,
          giftId: transaction.giftId,
          count: transaction.quantity,
          multiplier: 1,
          startTime: new Date(),
          expiryTime: new Date(Date.now() + 10000),
        };
        this.activeCompos.set(comboKey, combo);
      }
    }

    const totalCost = gift.price * transaction.quantity;
    const multiplier = combo?.multiplier || 1;
    const diamondsEarned = gift.diamondValue * transaction.quantity * multiplier;

    const giftTransaction: GiftTransaction = {
      id: `gift_tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      senderId: transaction.senderId,
      senderName: '',
      receiverId: transaction.receiverId,
      receiverName: '',
      giftId: transaction.giftId,
      giftName: gift.name,
      quantity: transaction.quantity,
      totalCost,
      diamondsEarned,
      timestamp: new Date(),
      context: transaction.context,
      contextId: transaction.contextId,
      isCombo,
      comboCount,
    };

    // Save to DB
    await this.saveTransactionToDB(giftTransaction);

    // Update gift stats
    gift.totalSent += transaction.quantity;
    gift.popularity += transaction.quantity;

    return giftTransaction;
  }

  // Get Leaderboard
  async getLeaderboard(timeframe: 'daily' | 'weekly' | 'monthly' | 'alltime', category: 'senders' | 'receivers'): Promise<GiftLeaderboard> {
    // Fetch from DB
    return {
      timeframe,
      category,
      entries: [],
      lastUpdated: new Date(),
    };
  }

  // Get User Gift History
  async getUserGiftHistory(userId: string, type: 'sent' | 'received'): Promise<GiftTransaction[]> {
    // Fetch from DB
    return [];
  }

  // Private helpers
  private async saveTransactionToDB(transaction: GiftTransaction): Promise<void> {
    console.log('Saving gift transaction:', transaction.id);
  }
}

export const advancedGiftsService = new AdvancedGiftsService();
