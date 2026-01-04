/**
 * 🔗 INTEGRATION SERVICE
 * 
 * Connects all platform services together
 * Handles cross-service events and workflows
 */

import { walletService } from './walletService';
import { notificationService } from './notificationService';
import { achievementsService } from './achievementsService';
import { referralService } from './referralService';
import { vipSubscriptionService } from './vipSubscriptionService';
import { agencyManagementService } from './agencyManagementService';
import { verificationService } from './verificationService';

class IntegrationService {
  // ============================================
  // USER REGISTRATION
  // ============================================

  registerUser(userId: string, referralCode?: string): void {
    // Initialize wallet
    walletService.getWallet(userId);

    // Initialize achievements
    achievementsService.getUserStats(userId);

    // Apply referral code
    if (referralCode) {
      const success = referralService.applyReferralCode(userId, referralCode);
      if (success) {
        // Award signup bonus to both users
        const rewards = referralService.completeReferralAction(userId, 'signup');
        if (rewards) {
          // Credit referee
          walletService.awardReferralBonus(
            userId,
            'signup',
            rewards.refereeReward,
            'Signup bonus'
          );

          // Notify referee
          notificationService.send(
            userId,
            'referral_reward',
            '🎁 Welcome Bonus!',
            `You received ${rewards.refereeReward} diamonds for joining`,
            {
              priority: 'high',
              metadata: { amount: rewards.refereeReward },
            }
          );

          // Get referrer info and credit them
          const referralCodeData = referralService.getUserReferralCode(userId);
          // In production, get referrer from code
        }
      }
    }

    // Welcome notification
    notificationService.send(
      userId,
      'system',
      '🎉 Welcome to Sapphire Live!',
      'Complete your profile and start connecting with people worldwide',
      { priority: 'high' }
    );

    // Send verification emails
    // verificationService.sendEmailVerification(userId, email);
  }

  // ============================================
  // DIAMOND PURCHASE
  // ============================================

  processDiamondPurchase(
    userId: string,
    packageId: string,
    amount: number,
    orderId: string
  ): void {
    // Process purchase with wallet
    const transaction = walletService.purchaseDiamonds(userId, packageId, amount, orderId);

    // Notify user
    notificationService.send(
      userId,
      'payment_received',
      '💎 Diamonds Added!',
      `${transaction.amount} diamonds added to your wallet`,
      {
        priority: 'high',
        metadata: { amount: transaction.amount },
        actionType: 'navigate',
        actionData: { route: '/wallet' },
      }
    );

    // Check for achievements
    achievementsService.checkAchievements(userId);

    // Award referral bonus
    referralService.completeReferralAction(userId, 'first_purchase');
  }

  // ============================================
  // VIDEO CALL
  // ============================================

  startVideoCall(
    callerId: string,
    receiverId: string,
    callId: string
  ): void {
    // Notify receiver
    notificationService.notifyIncomingCall(
      receiverId,
      callerId,
      'User', // Get from user service
      '' // Get avatar
    );

    // Update stats
    achievementsService.incrementStat(callerId, 'totalCalls', 1);
  }

  completeVideoCall(
    callerId: string,
    receiverId: string,
    callId: string,
    duration: number, // seconds
    isInfluencer: boolean
  ): void {
    // Update stats
    achievementsService.incrementStat(callerId, 'totalCalls', 1);
    achievementsService.incrementStat(callerId, 'totalCallMinutes', Math.floor(duration / 60));

    // Update longest call
    const stats = achievementsService.getUserStats(callerId);
    if (duration / 60 > stats.longestCallMinutes) {
      achievementsService.updateStat(callerId, 'longestCallMinutes', Math.floor(duration / 60));
    }

    // Calculate charges (if applicable)
    if (isInfluencer) {
      const rate = 10; // 10 diamonds per minute
      const cost = Math.ceil(duration / 60) * rate;

      if (cost > 0) {
        // Charge caller
        try {
          walletService.chargeCall(callerId, callId, cost, duration);

          // Pay influencer (70% revenue share)
          const earning = Math.floor(cost * 0.7);
          walletService.earnFromCall(receiverId, callId, earning, duration);

          // Record agency revenue
          // agencyManagementService.recordRevenue({
          //   influencerId: receiverId,
          //   type: 'call',
          //   amount: cost,
          //   transactionId: callId,
          // });

          // Notify influencer
          notificationService.send(
            receiverId,
            'payment_received',
            '💰 Earning Added',
            `You earned ${earning} diamonds from a call`,
            {
              priority: 'normal',
              metadata: { amount: earning },
            }
          );
        } catch (error) {
          console.error('Failed to charge call:', error);
        }
      }
    }

    // Check achievements
    achievementsService.checkAchievements(callerId);
    if (isInfluencer) {
      achievementsService.checkAchievements(receiverId);
    }

    // Award first call referral bonus
    referralService.completeReferralAction(callerId, 'first_call');
  }

  // ============================================
  // GIFTS
  // ============================================

  sendGift(
    senderId: string,
    receiverId: string,
    giftId: string,
    giftName: string,
    amount: number
  ): void {
    try {
      // Process gift transaction
      const { senderTxn, recipientTxn } = walletService.sendGift(
        senderId,
        receiverId,
        giftId,
        amount
      );

      // Notify recipient
      notificationService.notifyGiftReceived(
        receiverId,
        senderId,
        'User', // Get from user service
        giftName,
        amount
      );

      // Update stats
      achievementsService.incrementStat(receiverId, 'totalGiftsReceived', 1);

      // Record agency revenue
      // agencyManagementService.recordRevenue({
      //   influencerId: receiverId,
      //   type: 'gift',
      //   amount,
      //   transactionId: senderTxn.id,
      // });

      // Check achievements
      achievementsService.checkAchievements(senderId);
      achievementsService.checkAchievements(receiverId);
    } catch (error) {
      notificationService.send(
        senderId,
        'system',
        '⚠️ Gift Failed',
        'Insufficient balance to send gift',
        { priority: 'high' }
      );
      throw error;
    }
  }

  // ============================================
  // GAMING
  // ============================================

  placeBet(
    userId: string,
    gameId: string,
    amount: number
  ): string {
    try {
      // Deduct bet amount
      const transaction = walletService.placeBet(userId, gameId, amount);

      // Update stats
      achievementsService.incrementStat(userId, 'totalGamesPlayed', 1);
      achievementsService.incrementStat(userId, 'totalBetAmount', amount);

      return transaction.id;
    } catch (error) {
      notificationService.send(
        userId,
        'system',
        '⚠️ Bet Failed',
        'Insufficient balance to place bet',
        { priority: 'high' }
      );
      throw error;
    }
  }

  awardGameWin(
    userId: string,
    gameId: string,
    gameName: string,
    winAmount: number,
    betAmount: number
  ): void {
    // Credit winnings
    const transaction = walletService.winGame(userId, gameId, winAmount, betAmount);

    // Notify user
    notificationService.notifyGameWin(userId, gameName, winAmount);

    // Update stats (handled in walletService.winGame)

    // Check achievements
    const newAchievements = achievementsService.checkAchievements(userId);
    
    // Notify about new achievements
    newAchievements.forEach(achievement => {
      if (achievement.rewards.diamonds) {
        walletService.awardAchievement(
          userId,
          achievement.id,
          achievement.rewards.diamonds
        );
      }
      
      notificationService.notifyAchievement(
        userId,
        achievement.name,
        achievement.icon,
        achievement.rewards.diamonds || 0
      );
    });
  }

  // ============================================
  // VIP SUBSCRIPTION
  // ============================================

  subscribeToVIP(
    userId: string,
    tier: any,
    billingCycle: 'monthly' | 'yearly',
    paymentMethod: string
  ): void {
    // Process subscription
    vipSubscriptionService.subscribe(userId, tier, billingCycle, paymentMethod);

    // Award monthly diamonds
    const monthlyDiamonds = vipSubscriptionService.getMonthlyDiamonds(userId);
    if (monthlyDiamonds > 0) {
      walletService.awardVIPBonus(userId, monthlyDiamonds);
    }

    // Notify user
    notificationService.send(
      userId,
      'vip_renewal',
      '👑 VIP Activated!',
      `Welcome to ${tier.toUpperCase()} VIP! You received ${monthlyDiamonds} bonus diamonds`,
      {
        priority: 'high',
        metadata: { amount: monthlyDiamonds },
      }
    );
  }

  renewVIPSubscription(userId: string): void {
    // Renew subscription
    vipSubscriptionService.renewSubscription(userId);

    // Award monthly diamonds
    const monthlyDiamonds = vipSubscriptionService.getMonthlyDiamonds(userId);
    if (monthlyDiamonds > 0) {
      walletService.awardVIPBonus(userId, monthlyDiamonds);
    }

    // Notify user
    notificationService.send(
      userId,
      'vip_renewal',
      '👑 VIP Renewed',
      `Your VIP subscription renewed! ${monthlyDiamonds} diamonds added`,
      {
        priority: 'normal',
        metadata: { amount: monthlyDiamonds },
      }
    );
  }

  // ============================================
  // ACHIEVEMENTS
  // ============================================

  unlockAchievement(userId: string, achievementId: string): void {
    const achievements = achievementsService.getAllAchievements(true);
    const achievement = achievements.find(a => a.id === achievementId);
    
    if (!achievement) return;

    // Award diamonds
    if (achievement.rewards.diamonds) {
      walletService.awardAchievement(
        userId,
        achievementId,
        achievement.rewards.diamonds
      );
    }

    // Notify user
    notificationService.notifyAchievement(
      userId,
      achievement.name,
      achievement.icon,
      achievement.rewards.diamonds || 0
    );
  }

  // ============================================
  // SOCIAL ACTIONS
  // ============================================

  followUser(followerId: string, followedId: string): void {
    // Update stats
    achievementsService.incrementStat(followedId, 'totalFollowers', 1);

    // Notify followed user
    notificationService.notifyNewFollower(
      followedId,
      followerId,
      'User', // Get from user service
      '' // Avatar
    );

    // Check achievements
    achievementsService.checkAchievements(followedId);
  }

  likeProfile(likerId: string, likedId: string): void {
    // Update stats
    achievementsService.incrementStat(likedId, 'totalLikes', 1);

    // Notify liked user
    notificationService.send(
      likedId,
      'like_received',
      '❤️ Someone Liked You',
      'Someone liked your profile',
      {
        priority: 'normal',
        actionType: 'navigate',
        actionData: { route: '/likes' },
      }
    );

    // Check achievements
    achievementsService.checkAchievements(likedId);
  }

  viewProfile(viewerId: string, viewedId: string): void {
    // Update stats
    achievementsService.incrementStat(viewedId, 'profileViews', 1);

    // Notify if user has VIP
    if (vipSubscriptionService.hasFeature(viewedId, 'profileViews')) {
      notificationService.send(
        viewedId,
        'system',
        '👀 Profile View',
        'Someone viewed your profile',
        { priority: 'low' }
      );
    }
  }

  // ============================================
  // VERIFICATION
  // ============================================

  approveVerification(
    userId: string,
    type: any,
    adminId: string
  ): void {
    // Approve verification
    verificationService.approveVerification(userId, type, adminId);

    // Notify user
    notificationService.send(
      userId,
      'system',
      '✅ Verification Approved',
      `Your ${type.replace('_', ' ')} verification has been approved`,
      {
        priority: 'high',
        actionType: 'navigate',
        actionData: { route: '/settings/verification' },
      }
    );

    // Check if now fully verified
    const verification = verificationService.getUserVerification(userId);
    if (verification.isVerified) {
      // Award bonus
      const bonus = 500;
      walletService.adminAdjustment(
        userId,
        bonus,
        'Verification bonus',
        adminId
      );

      notificationService.send(
        userId,
        'achievement_unlocked',
        '🎉 Profile Verified!',
        `Your profile is now verified! You received ${bonus} bonus diamonds`,
        {
          priority: 'high',
          metadata: { amount: bonus },
        }
      );
    }
  }

  // ============================================
  // INFLUENCER APPROVAL
  // ============================================

  approveInfluencer(influencerId: string, agencyId: string): void {
    // Update influencer status in agency service
    // agencyManagementService.approveInfluencer(influencerId);

    // Notify influencer
    notificationService.send(
      influencerId,
      'influencer_approved',
      '🎉 You\'re Approved!',
      'Congratulations! You can now start streaming and earning',
      {
        priority: 'high',
        actionType: 'navigate',
        actionData: { route: '/influencer/dashboard' },
      }
    );

    // Welcome bonus
    const bonus = 1000;
    walletService.adminAdjustment(
      influencerId,
      bonus,
      'Influencer welcome bonus',
      'system'
    );
  }

  // ============================================
  // DAILY CHECK-IN
  // ============================================

  dailyCheckIn(userId: string): void {
    // Update streak
    const stats = achievementsService.getUserStats(userId);
    achievementsService.incrementStat(userId, 'currentLoginStreak', 1);
    achievementsService.incrementStat(userId, 'dailyCheckIns', 1);

    // Update longest streak
    if (stats.currentLoginStreak > stats.longestLoginStreak) {
      achievementsService.updateStat(
        userId,
        'longestLoginStreak',
        stats.currentLoginStreak
      );
    }

    // Award daily bonus
    const bonus = 50;
    walletService.adminAdjustment(userId, bonus, 'Daily check-in bonus', 'system');

    // Notify user
    notificationService.send(
      userId,
      'system',
      '📅 Daily Bonus',
      `Day ${stats.currentLoginStreak} streak! You received ${bonus} diamonds`,
      {
        priority: 'normal',
        metadata: { amount: bonus },
      }
    );

    // Check achievements
    achievementsService.checkAchievements(userId);
  }
}

export const integrationService = new IntegrationService();
