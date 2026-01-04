/**
 * Skin Marketplace Service
 * Handles skin purchases, ownership tracking, and real-time synchronization
 */

export interface Skin {
  id: string;
  name: string;
  thumbnail: string;
  price: number;
  category: 'face' | 'background' | 'effect' | 'filter' | 'frame';
  isPremium: boolean;
  isNew: boolean;
  isTrending: boolean;
  isFree: boolean;
  isLimited: boolean;
  description: string;
  previewUrl?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  tags: string[];
  releaseDate: Date;
  expiryDate?: Date;
}

export interface UserSkin {
  skinId: string;
  userId: string;
  purchaseDate: Date;
  purchasePrice: number;
  isFree: boolean;
  isActive: boolean;
}

export interface SkinPurchaseNotification {
  id: string;
  userId: string;
  skinId: string;
  skinName: string;
  timestamp: Date;
  type: 'purchase' | 'free_claim' | 'gift';
  message: string;
}

class SkinMarketplaceService {
  private ownedSkins: Map<string, UserSkin[]> = new Map();
  private activeSkins: Map<string, Map<string, string>> = new Map(); // userId -> category -> skinId
  private listeners: Map<string, Set<(skins: UserSkin[]) => void>> = new Map();
  private notificationListeners: Set<(notification: SkinPurchaseNotification) => void> = new Set();

  /**
   * Get all skins owned by a user
   */
  getOwnedSkins(userId: string): UserSkin[] {
    return this.ownedSkins.get(userId) || [];
  }

  /**
   * Check if user owns a specific skin
   */
  ownsSkin(userId: string, skinId: string): boolean {
    const userSkins = this.ownedSkins.get(userId) || [];
    return userSkins.some(skin => skin.skinId === skinId);
  }

  /**
   * Purchase a skin
   */
  async purchaseSkin(userId: string, skin: Skin, paymentMethod: string): Promise<UserSkin> {
    if (this.ownsSkin(userId, skin.id)) {
      throw new Error('You already own this skin');
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const userSkin: UserSkin = {
      skinId: skin.id,
      userId,
      purchaseDate: new Date(),
      purchasePrice: skin.price,
      isFree: skin.isFree,
      isActive: false,
    };

    const userSkins = this.ownedSkins.get(userId) || [];
    userSkins.push(userSkin);
    this.ownedSkins.set(userId, userSkins);

    // Store in localStorage for persistence
    this.saveSkins(userId);

    // Notify listeners
    this.notifyListeners(userId);

    // Send notification
    this.sendNotification({
      id: `notif_${Date.now()}`,
      userId,
      skinId: skin.id,
      skinName: skin.name,
      timestamp: new Date(),
      type: skin.isFree ? 'free_claim' : 'purchase',
      message: skin.isFree 
        ? `You claimed the free skin: ${skin.name}!`
        : `You purchased ${skin.name} for ${skin.price} Sapphires!`,
    });

    return userSkin;
  }

  /**
   * Claim a free skin
   */
  async claimFreeSkin(userId: string, skin: Skin): Promise<UserSkin> {
    if (!skin.isFree) {
      throw new Error('This skin is not free');
    }

    return this.purchaseSkin(userId, skin, 'free');
  }

  /**
   * Set active skin for a category
   */
  setActiveSkin(userId: string, category: string, skinId: string): void {
    if (!this.ownsSkin(userId, skinId)) {
      throw new Error('You do not own this skin');
    }

    let userActiveSkins = this.activeSkins.get(userId);
    if (!userActiveSkins) {
      userActiveSkins = new Map();
      this.activeSkins.set(userId, userActiveSkins);
    }

    userActiveSkins.set(category, skinId);

    // Update isActive flag
    const userSkins = this.ownedSkins.get(userId) || [];
    userSkins.forEach(skin => {
      if (skin.skinId === skinId) {
        skin.isActive = true;
      }
    });

    // Save to localStorage
    localStorage.setItem(`activeSkins_${userId}`, JSON.stringify(Array.from(userActiveSkins.entries())));
    this.notifyListeners(userId);
  }

  /**
   * Get active skin for a category
   */
  getActiveSkin(userId: string, category: string): string | null {
    const userActiveSkins = this.activeSkins.get(userId);
    return userActiveSkins?.get(category) || null;
  }

  /**
   * Subscribe to skin updates
   */
  subscribe(userId: string, callback: (skins: UserSkin[]) => void): () => void {
    let listeners = this.listeners.get(userId);
    if (!listeners) {
      listeners = new Set();
      this.listeners.set(userId, listeners);
    }
    listeners.add(callback);

    // Load initial data
    this.loadSkins(userId);
    callback(this.getOwnedSkins(userId));

    // Return unsubscribe function
    return () => {
      listeners?.delete(callback);
    };
  }

  /**
   * Subscribe to notifications
   */
  subscribeToNotifications(callback: (notification: SkinPurchaseNotification) => void): () => void {
    this.notificationListeners.add(callback);

    return () => {
      this.notificationListeners.delete(callback);
    };
  }

  /**
   * Notify all listeners
   */
  private notifyListeners(userId: string): void {
    const listeners = this.listeners.get(userId);
    const skins = this.getOwnedSkins(userId);
    
    listeners?.forEach(callback => {
      callback(skins);
    });
  }

  /**
   * Send notification
   */
  private sendNotification(notification: SkinPurchaseNotification): void {
    this.notificationListeners.forEach(callback => {
      callback(notification);
    });
  }

  /**
   * Save skins to localStorage
   */
  private saveSkins(userId: string): void {
    const skins = this.ownedSkins.get(userId) || [];
    localStorage.setItem(`ownedSkins_${userId}`, JSON.stringify(skins));
  }

  /**
   * Load skins from localStorage
   */
  private loadSkins(userId: string): void {
    const saved = localStorage.getItem(`ownedSkins_${userId}`);
    if (saved) {
      const skins = JSON.parse(saved);
      this.ownedSkins.set(userId, skins.map((skin: any) => ({
        ...skin,
        purchaseDate: new Date(skin.purchaseDate),
      })));
    }

    // Load active skins
    const activeSaved = localStorage.getItem(`activeSkins_${userId}`);
    if (activeSaved) {
      const activeMap = new Map(JSON.parse(activeSaved));
      this.activeSkins.set(userId, activeMap);
    }
  }

  /**
   * Get trending skins
   */
  getTrendingSkins(skins: Skin[]): Skin[] {
    return skins.filter(skin => skin.isTrending).sort((a, b) => b.price - a.price);
  }

  /**
   * Get new skins
   */
  getNewSkins(skins: Skin[]): Skin[] {
    return skins.filter(skin => skin.isNew).sort((a, b) => 
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
    );
  }

  /**
   * Get free skins
   */
  getFreeSkins(skins: Skin[]): Skin[] {
    return skins.filter(skin => skin.isFree);
  }

  /**
   * Get premium skins
   */
  getPremiumSkins(skins: Skin[]): Skin[] {
    return skins.filter(skin => skin.isPremium);
  }

  /**
   * Filter by category
   */
  filterByCategory(skins: Skin[], category: string): Skin[] {
    if (category === 'all') return skins;
    return skins.filter(skin => skin.category === category);
  }

  /**
   * Filter by rarity
   */
  filterByRarity(skins: Skin[], rarity: string): Skin[] {
    if (rarity === 'all') return skins;
    return skins.filter(skin => skin.rarity === rarity);
  }

  /**
   * Search skins
   */
  searchSkins(skins: Skin[], query: string): Skin[] {
    const lowerQuery = query.toLowerCase();
    return skins.filter(skin => 
      skin.name.toLowerCase().includes(lowerQuery) ||
      skin.description.toLowerCase().includes(lowerQuery) ||
      skin.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }

  /**
   * Get recommended skins for user
   */
  getRecommendedSkins(userId: string, allSkins: Skin[]): Skin[] {
    const ownedSkins = this.getOwnedSkins(userId);
    const ownedCategories = new Set(
      ownedSkins.map(s => allSkins.find(as => as.id === s.skinId)?.category).filter(Boolean)
    );

    // Recommend skins from categories user has shown interest in
    return allSkins
      .filter(skin => 
        !this.ownsSkin(userId, skin.id) && 
        (ownedCategories.has(skin.category) || skin.isTrending)
      )
      .slice(0, 6);
  }
}

export const skinMarketplaceService = new SkinMarketplaceService();
