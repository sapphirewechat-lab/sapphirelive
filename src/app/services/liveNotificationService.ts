/**
 * Live Notification Service
 * Handles real-time notifications for gifts and wins in live streams and games
 */

export interface GiftNotification {
  id: string;
  type: 'gift';
  senderName: string;
  senderAvatar: string;
  recipientName: string;
  giftName: string;
  giftIcon: string;
  giftValue: number;
  currency: 'sapphires' | 'coins';
  timestamp: Date;
  streamId?: string;
}

export interface WinNotification {
  id: string;
  type: 'win';
  winnerName: string;
  winnerAvatar: string;
  gameType: string;
  gameIcon: string;
  amount: number;
  multiplier?: number;
  currency: 'sapphires' | 'coins';
  timestamp: Date;
  gameId?: string;
  isBigWin: boolean; // > 1000 sapphires
  isJackpot: boolean; // > 10000 sapphires
}

export type LiveNotification = GiftNotification | WinNotification;

class LiveNotificationService {
  private notifications: LiveNotification[] = [];
  private listeners: Map<string, Set<(notification: LiveNotification) => void>> = new Map();
  private notificationQueue: LiveNotification[] = [];
  private isProcessing = false;
  private maxNotifications = 50; // Keep last 50 notifications
  private displayDuration = 5000; // 5 seconds default display
  private bigWinDuration = 10000; // 10 seconds for big wins

  /**
   * Subscribe to notifications for a specific context (stream or game)
   */
  subscribe(contextId: string, callback: (notification: LiveNotification) => void): () => void {
    if (!this.listeners.has(contextId)) {
      this.listeners.set(contextId, new Set());
    }
    
    this.listeners.get(contextId)!.add(callback);
    
    // Return unsubscribe function
    return () => {
      const listeners = this.listeners.get(contextId);
      if (listeners) {
        listeners.delete(callback);
        if (listeners.size === 0) {
          this.listeners.delete(contextId);
        }
      }
    };
  }

  /**
   * Subscribe to all notifications (for global feed)
   */
  subscribeGlobal(callback: (notification: LiveNotification) => void): () => void {
    return this.subscribe('global', callback);
  }

  /**
   * Send a gift notification
   */
  sendGiftNotification(gift: Omit<GiftNotification, 'id' | 'type' | 'timestamp'>): void {
    const notification: GiftNotification = {
      ...gift,
      id: this.generateId(),
      type: 'gift',
      timestamp: new Date(),
    };

    this.addNotification(notification);
    this.notifyListeners(notification, gift.streamId);
  }

  /**
   * Send a win notification
   */
  sendWinNotification(win: Omit<WinNotification, 'id' | 'type' | 'timestamp' | 'isBigWin' | 'isJackpot'>): void {
    const isBigWin = win.amount >= 1000;
    const isJackpot = win.amount >= 10000;

    const notification: WinNotification = {
      ...win,
      id: this.generateId(),
      type: 'win',
      timestamp: new Date(),
      isBigWin,
      isJackpot,
    };

    this.addNotification(notification);
    this.notifyListeners(notification, win.gameId);
    
    // Also notify global if it's a big win
    if (isBigWin) {
      this.notifyListeners(notification, 'global');
    }
  }

  /**
   * Get recent notifications
   */
  getRecentNotifications(limit: number = 20): LiveNotification[] {
    return this.notifications.slice(-limit).reverse();
  }

  /**
   * Get notifications by context
   */
  getNotificationsByContext(contextId: string, limit: number = 20): LiveNotification[] {
    return this.notifications
      .filter(n => {
        if (n.type === 'gift') {
          return n.streamId === contextId;
        } else {
          return n.gameId === contextId;
        }
      })
      .slice(-limit)
      .reverse();
  }

  /**
   * Get top gifters for a stream
   */
  getTopGifters(streamId: string, limit: number = 10): { name: string; avatar: string; total: number }[] {
    const gifters = new Map<string, { name: string; avatar: string; total: number }>();

    this.notifications
      .filter(n => n.type === 'gift' && (n as GiftNotification).streamId === streamId)
      .forEach(n => {
        const gift = n as GiftNotification;
        const existing = gifters.get(gift.senderName);
        if (existing) {
          existing.total += gift.giftValue;
        } else {
          gifters.set(gift.senderName, {
            name: gift.senderName,
            avatar: gift.senderAvatar,
            total: gift.giftValue,
          });
        }
      });

    return Array.from(gifters.values())
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);
  }

  /**
   * Get biggest wins today
   */
  getBiggestWinsToday(limit: number = 10): WinNotification[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return this.notifications
      .filter(n => {
        if (n.type !== 'win') return false;
        const winTime = new Date(n.timestamp);
        return winTime >= today;
      })
      .sort((a, b) => {
        const amountA = (a as WinNotification).amount;
        const amountB = (b as WinNotification).amount;
        return amountB - amountA;
      })
      .slice(0, limit) as WinNotification[];
  }

  /**
   * Get win statistics
   */
  getWinStats(): {
    totalWins: number;
    totalAmount: number;
    biggestWin: number;
    averageWin: number;
    bigWinCount: number;
    jackpotCount: number;
  } {
    const wins = this.notifications.filter(n => n.type === 'win') as WinNotification[];
    
    const totalWins = wins.length;
    const totalAmount = wins.reduce((sum, w) => sum + w.amount, 0);
    const biggestWin = wins.length > 0 ? Math.max(...wins.map(w => w.amount)) : 0;
    const averageWin = totalWins > 0 ? totalAmount / totalWins : 0;
    const bigWinCount = wins.filter(w => w.isBigWin).length;
    const jackpotCount = wins.filter(w => w.isJackpot).length;

    return {
      totalWins,
      totalAmount,
      biggestWin,
      averageWin,
      bigWinCount,
      jackpotCount,
    };
  }

  /**
   * Clear old notifications
   */
  clearOldNotifications(): void {
    if (this.notifications.length > this.maxNotifications) {
      this.notifications = this.notifications.slice(-this.maxNotifications);
    }
  }

  /**
   * Private: Add notification to queue
   */
  private addNotification(notification: LiveNotification): void {
    this.notifications.push(notification);
    this.clearOldNotifications();
    
    // Add to queue for sequential display
    this.notificationQueue.push(notification);
    this.processQueue();
  }

  /**
   * Private: Process notification queue
   */
  private async processQueue(): Promise<void> {
    if (this.isProcessing || this.notificationQueue.length === 0) {
      return;
    }

    this.isProcessing = true;

    while (this.notificationQueue.length > 0) {
      const notification = this.notificationQueue.shift()!;
      
      // Determine display duration
      const duration = notification.type === 'win' && (notification as WinNotification).isBigWin
        ? this.bigWinDuration
        : this.displayDuration;

      // Wait for display duration before processing next
      await new Promise(resolve => setTimeout(resolve, duration));
    }

    this.isProcessing = false;
  }

  /**
   * Private: Notify listeners
   */
  private notifyListeners(notification: LiveNotification, contextId?: string): void {
    // Notify global listeners
    const globalListeners = this.listeners.get('global');
    if (globalListeners) {
      globalListeners.forEach(callback => callback(notification));
    }

    // Notify context-specific listeners
    if (contextId) {
      const contextListeners = this.listeners.get(contextId);
      if (contextListeners) {
        contextListeners.forEach(callback => callback(notification));
      }
    }
  }

  /**
   * Private: Generate unique ID
   */
  private generateId(): string {
    return `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Simulate gift notification (for demo)
   */
  simulateGift(streamId: string): void {
    const gifts = [
      { name: 'Rose', icon: '🌹', value: 10 },
      { name: 'Heart', icon: '❤️', value: 20 },
      { name: 'Diamond', icon: '💎', value: 50 },
      { name: 'Crown', icon: '👑', value: 100 },
      { name: 'Rocket', icon: '🚀', value: 200 },
      { name: 'Castle', icon: '🏰', value: 500 },
    ];

    const users = [
      { name: 'John', avatar: '👨' },
      { name: 'Emma', avatar: '👩' },
      { name: 'Mike', avatar: '👨‍💼' },
      { name: 'Sarah', avatar: '👩‍💼' },
      { name: 'Alex', avatar: '👨‍🎤' },
      { name: 'Lisa', avatar: '👩‍🎤' },
    ];

    const gift = gifts[Math.floor(Math.random() * gifts.length)];
    const sender = users[Math.floor(Math.random() * users.length)];

    this.sendGiftNotification({
      senderName: sender.name,
      senderAvatar: sender.avatar,
      recipientName: 'Host',
      giftName: gift.name,
      giftIcon: gift.icon,
      giftValue: gift.value,
      currency: 'sapphires',
      streamId,
    });
  }

  /**
   * Simulate win notification (for demo)
   */
  simulateWin(gameId: string): void {
    const games = [
      { type: 'Color Prediction', icon: '🎨' },
      { type: 'Lucky Dice', icon: '🎲' },
      { type: 'Dragon Tiger', icon: '🐲' },
      { type: 'Coin Flip', icon: '🪙' },
      { type: 'Lucky 7', icon: '🎰' },
      { type: 'Mines', icon: '💣' },
    ];

    const users = [
      { name: 'Winner123', avatar: '👨' },
      { name: 'LuckyPlayer', avatar: '👩' },
      { name: 'ProGamer', avatar: '👨‍💼' },
      { name: 'DiamondHand', avatar: '👩‍💼' },
      { name: 'BetMaster', avatar: '👨‍🎤' },
      { name: 'CoinKing', avatar: '👑' },
    ];

    const game = games[Math.floor(Math.random() * games.length)];
    const winner = users[Math.floor(Math.random() * users.length)];
    
    // Random win amount with bias towards smaller wins
    const random = Math.random();
    let amount: number;
    let multiplier: number;

    if (random < 0.7) {
      // 70% small wins (10-500)
      amount = Math.floor(Math.random() * 490) + 10;
      multiplier = Math.floor(Math.random() * 5) + 2;
    } else if (random < 0.95) {
      // 25% medium wins (500-5000)
      amount = Math.floor(Math.random() * 4500) + 500;
      multiplier = Math.floor(Math.random() * 10) + 5;
    } else {
      // 5% big wins (5000-50000)
      amount = Math.floor(Math.random() * 45000) + 5000;
      multiplier = Math.floor(Math.random() * 90) + 10;
    }

    this.sendWinNotification({
      winnerName: winner.name,
      winnerAvatar: winner.avatar,
      gameType: game.type,
      gameIcon: game.icon,
      amount,
      multiplier,
      currency: 'sapphires',
      gameId,
    });
  }
}

export const liveNotificationService = new LiveNotificationService();
