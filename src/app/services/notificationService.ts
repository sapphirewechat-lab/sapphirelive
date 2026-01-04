/**
 * 🔔 NOTIFICATION SERVICE
 * 
 * Real-time notification system for all platform events
 * 
 * FEATURES:
 * - In-app notifications
 * - Push notifications
 * - Email notifications
 * - Notification preferences
 * - Read/unread tracking
 * - Notification history
 * - Action buttons
 */

export type NotificationType = 
  | 'match'
  | 'message'
  | 'call_incoming'
  | 'call_missed'
  | 'gift_received'
  | 'like_received'
  | 'follower_new'
  | 'achievement_unlocked'
  | 'level_up'
  | 'vip_renewal'
  | 'referral_joined'
  | 'referral_reward'
  | 'game_win'
  | 'settlement_ready'
  | 'influencer_approved'
  | 'payment_received'
  | 'system'
  | 'promo';

export type NotificationPriority = 'low' | 'normal' | 'high' | 'urgent';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  icon?: string;
  imageUrl?: string;
  
  // Action
  actionType?: 'navigate' | 'open_dialog' | 'external_link';
  actionData?: {
    route?: string;
    dialogId?: string;
    url?: string;
    [key: string]: any;
  };
  
  // Metadata
  metadata?: {
    senderId?: string;
    senderName?: string;
    senderAvatar?: string;
    amount?: number;
    achievementId?: string;
    [key: string]: any;
  };
  
  // Status
  read: boolean;
  readAt?: Date;
  dismissed: boolean;
  
  // Timestamps
  createdAt: Date;
  expiresAt?: Date;
}

export interface NotificationPreferences {
  userId: string;
  
  // In-app
  inApp: {
    enabled: boolean;
    sound: boolean;
    vibration: boolean;
  };
  
  // Push
  push: {
    enabled: boolean;
    matches: boolean;
    messages: boolean;
    calls: boolean;
    gifts: boolean;
    social: boolean;
    achievements: boolean;
    payments: boolean;
    marketing: boolean;
  };
  
  // Email
  email: {
    enabled: boolean;
    dailyDigest: boolean;
    weeklyReport: boolean;
    marketing: boolean;
  };
  
  // Quiet hours
  quietHours: {
    enabled: boolean;
    startTime: string; // HH:MM
    endTime: string; // HH:MM
  };
}

const DEFAULT_PREFERENCES: NotificationPreferences = {
  userId: '',
  inApp: {
    enabled: true,
    sound: true,
    vibration: true,
  },
  push: {
    enabled: true,
    matches: true,
    messages: true,
    calls: true,
    gifts: true,
    social: true,
    achievements: true,
    payments: true,
    marketing: false,
  },
  email: {
    enabled: true,
    dailyDigest: false,
    weeklyReport: true,
    marketing: false,
  },
  quietHours: {
    enabled: false,
    startTime: '22:00',
    endTime: '08:00',
  },
};

class NotificationService {
  private notifications: Map<string, Notification[]> = new Map();
  private preferences: Map<string, NotificationPreferences> = new Map();

  // ============================================
  // SEND NOTIFICATIONS
  // ============================================

  // Send notification
  send(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    options?: {
      priority?: NotificationPriority;
      icon?: string;
      imageUrl?: string;
      actionType?: Notification['actionType'];
      actionData?: Notification['actionData'];
      metadata?: Notification['metadata'];
      expiresIn?: number; // Hours
    }
  ): Notification {
    // Check if user allows this type
    if (!this.shouldSendNotification(userId, type)) {
      console.log(`Notification blocked by user preferences: ${type}`);
      return null as any;
    }

    // Create notification
    const notification: Notification = {
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      type,
      priority: options?.priority || 'normal',
      title,
      message,
      icon: options?.icon,
      imageUrl: options?.imageUrl,
      actionType: options?.actionType,
      actionData: options?.actionData,
      metadata: options?.metadata,
      read: false,
      dismissed: false,
      createdAt: new Date(),
      expiresAt: options?.expiresIn 
        ? new Date(Date.now() + options.expiresIn * 60 * 60 * 1000)
        : undefined,
    };

    // Store notification
    const userNotifications = this.notifications.get(userId) || [];
    userNotifications.unshift(notification);
    this.notifications.set(userId, userNotifications);

    // Send push notification if enabled
    this.sendPushNotification(userId, notification);

    return notification;
  }

  // Send to multiple users
  sendBulk(
    userIds: string[],
    type: NotificationType,
    title: string,
    message: string,
    options?: Parameters<typeof this.send>[3]
  ): void {
    userIds.forEach(userId => {
      this.send(userId, type, title, message, options);
    });
  }

  // ============================================
  // SPECIFIC NOTIFICATION TYPES
  // ============================================

  // New match
  notifyMatch(userId: string, matchedUserId: string, matchedUserName: string, avatar: string): void {
    this.send(
      userId,
      'match',
      '💖 New Match!',
      `You matched with ${matchedUserName}`,
      {
        priority: 'high',
        icon: '💖',
        imageUrl: avatar,
        actionType: 'navigate',
        actionData: { route: `/profile/${matchedUserId}` },
        metadata: { senderId: matchedUserId, senderName: matchedUserName, senderAvatar: avatar },
      }
    );
  }

  // Incoming call
  notifyIncomingCall(userId: string, callerId: string, callerName: string, avatar: string): void {
    this.send(
      userId,
      'call_incoming',
      '📞 Incoming Call',
      `${callerName} is calling you`,
      {
        priority: 'urgent',
        icon: '📞',
        imageUrl: avatar,
        actionType: 'open_dialog',
        actionData: { dialogId: 'incoming_call', callerId },
        metadata: { senderId: callerId, senderName: callerName, senderAvatar: avatar },
      }
    );
  }

  // Gift received
  notifyGiftReceived(userId: string, senderId: string, senderName: string, giftName: string, amount: number): void {
    this.send(
      userId,
      'gift_received',
      '🎁 Gift Received!',
      `${senderName} sent you ${giftName}`,
      {
        priority: 'high',
        icon: '🎁',
        actionType: 'navigate',
        actionData: { route: `/profile/${senderId}` },
        metadata: { senderId, senderName, amount },
      }
    );
  }

  // New follower
  notifyNewFollower(userId: string, followerId: string, followerName: string, avatar: string): void {
    this.send(
      userId,
      'follower_new',
      '👤 New Follower',
      `${followerName} started following you`,
      {
        priority: 'normal',
        icon: '👤',
        imageUrl: avatar,
        actionType: 'navigate',
        actionData: { route: `/profile/${followerId}` },
        metadata: { senderId: followerId, senderName: followerName, senderAvatar: avatar },
      }
    );
  }

  // Achievement unlocked
  notifyAchievement(userId: string, achievementName: string, achievementIcon: string, reward: number): void {
    this.send(
      userId,
      'achievement_unlocked',
      '🏆 Achievement Unlocked!',
      `You earned "${achievementName}"`,
      {
        priority: 'high',
        icon: achievementIcon,
        actionType: 'navigate',
        actionData: { route: '/achievements' },
        metadata: { amount: reward },
      }
    );
  }

  // Level up
  notifyLevelUp(userId: string, newLevel: number, reward: number): void {
    this.send(
      userId,
      'level_up',
      '⬆️ Level Up!',
      `Congratulations! You reached Level ${newLevel}`,
      {
        priority: 'high',
        icon: '⬆️',
        actionType: 'navigate',
        actionData: { route: '/profile' },
        metadata: { amount: reward },
      }
    );
  }

  // Referral joined
  notifyReferralJoined(userId: string, refereeName: string, reward: number): void {
    this.send(
      userId,
      'referral_joined',
      '🎉 Friend Joined!',
      `${refereeName} joined using your referral code`,
      {
        priority: 'normal',
        icon: '🎉',
        actionType: 'navigate',
        actionData: { route: '/referrals' },
        metadata: { amount: reward },
      }
    );
  }

  // Game win
  notifyGameWin(userId: string, gameName: string, amount: number): void {
    this.send(
      userId,
      'game_win',
      '🎰 You Won!',
      `Congratulations! You won ${amount} diamonds in ${gameName}`,
      {
        priority: 'high',
        icon: '🎰',
        actionType: 'navigate',
        actionData: { route: '/games' },
        metadata: { amount },
      }
    );
  }

  // Payment received
  notifyPaymentReceived(userId: string, amount: number, method: string): void {
    this.send(
      userId,
      'payment_received',
      '💰 Payment Received',
      `You received ${amount} via ${method}`,
      {
        priority: 'high',
        icon: '💰',
        actionType: 'navigate',
        actionData: { route: '/wallet' },
        metadata: { amount },
      }
    );
  }

  // System notification
  notifySystem(userId: string, title: string, message: string): void {
    this.send(
      userId,
      'system',
      title,
      message,
      {
        priority: 'normal',
        icon: 'ℹ️',
      }
    );
  }

  // ============================================
  // MANAGE NOTIFICATIONS
  // ============================================

  // Get user notifications
  getNotifications(
    userId: string,
    filters?: {
      unreadOnly?: boolean;
      type?: NotificationType;
      limit?: number;
    }
  ): Notification[] {
    let notifications = this.notifications.get(userId) || [];

    // Filter expired
    const now = new Date();
    notifications = notifications.filter(n => 
      !n.expiresAt || n.expiresAt > now
    );

    // Apply filters
    if (filters?.unreadOnly) {
      notifications = notifications.filter(n => !n.read);
    }
    if (filters?.type) {
      notifications = notifications.filter(n => n.type === filters.type);
    }

    // Apply limit
    if (filters?.limit) {
      notifications = notifications.slice(0, filters.limit);
    }

    return notifications;
  }

  // Get unread count
  getUnreadCount(userId: string): number {
    return this.getNotifications(userId, { unreadOnly: true }).length;
  }

  // Mark as read
  markAsRead(notificationId: string, userId: string): void {
    const userNotifications = this.notifications.get(userId) || [];
    const notification = userNotifications.find(n => n.id === notificationId);
    
    if (notification && !notification.read) {
      notification.read = true;
      notification.readAt = new Date();
    }
  }

  // Mark all as read
  markAllAsRead(userId: string): void {
    const userNotifications = this.notifications.get(userId) || [];
    const now = new Date();
    
    userNotifications.forEach(n => {
      if (!n.read) {
        n.read = true;
        n.readAt = now;
      }
    });
  }

  // Dismiss notification
  dismiss(notificationId: string, userId: string): void {
    const userNotifications = this.notifications.get(userId) || [];
    const notification = userNotifications.find(n => n.id === notificationId);
    
    if (notification) {
      notification.dismissed = true;
    }
  }

  // Clear all notifications
  clearAll(userId: string): void {
    this.notifications.set(userId, []);
  }

  // ============================================
  // PREFERENCES
  // ============================================

  // Get preferences
  getPreferences(userId: string): NotificationPreferences {
    if (!this.preferences.has(userId)) {
      const prefs = { ...DEFAULT_PREFERENCES, userId };
      this.preferences.set(userId, prefs);
    }
    return this.preferences.get(userId)!;
  }

  // Update preferences
  updatePreferences(
    userId: string,
    updates: Partial<NotificationPreferences>
  ): void {
    const current = this.getPreferences(userId);
    const updated = { ...current, ...updates, userId };
    this.preferences.set(userId, updated);
  }

  // Check if notification should be sent
  private shouldSendNotification(userId: string, type: NotificationType): boolean {
    const prefs = this.getPreferences(userId);

    // Check quiet hours
    if (prefs.quietHours.enabled) {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      if (currentTime >= prefs.quietHours.startTime || currentTime <= prefs.quietHours.endTime) {
        // Only allow urgent notifications during quiet hours
        return type === 'call_incoming';
      }
    }

    // Check type-specific preferences
    const typeMap: Record<string, boolean> = {
      match: prefs.push.matches,
      message: prefs.push.messages,
      call_incoming: prefs.push.calls,
      call_missed: prefs.push.calls,
      gift_received: prefs.push.gifts,
      like_received: prefs.push.social,
      follower_new: prefs.push.social,
      achievement_unlocked: prefs.push.achievements,
      level_up: prefs.push.achievements,
      payment_received: prefs.push.payments,
      settlement_ready: prefs.push.payments,
      promo: prefs.push.marketing,
    };

    return typeMap[type] !== false;
  }

  // Send push notification (stub - integrate with FCM/APNS)
  private sendPushNotification(userId: string, notification: Notification): void {
    const prefs = this.getPreferences(userId);
    
    if (!prefs.push.enabled) {
      return;
    }

    // In production, integrate with Firebase Cloud Messaging or Apple Push Notification Service
    console.log(`[PUSH] Sending to ${userId}:`, notification.title);
  }

  // ============================================
  // STATISTICS
  // ============================================

  // Get notification statistics
  getStats(userId: string): {
    total: number;
    unread: number;
    byType: Record<NotificationType, number>;
    todayCount: number;
  } {
    const notifications = this.notifications.get(userId) || [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const stats = {
      total: notifications.length,
      unread: notifications.filter(n => !n.read).length,
      byType: {} as Record<NotificationType, number>,
      todayCount: notifications.filter(n => n.createdAt >= today).length,
    };

    notifications.forEach(n => {
      stats.byType[n.type] = (stats.byType[n.type] || 0) + 1;
    });

    return stats;
  }
}

export const notificationService = new NotificationService();
