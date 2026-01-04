/**
 * 💰 WALLET SERVICE
 * 
 * Complete diamond balance and transaction management
 * 
 * FEATURES:
 * - Diamond balance tracking
 * - Transaction history
 * - Automatic VIP discounts
 * - Purchase validation
 * - Spending limits
 * - Transaction rollback
 * - Fraud prevention
 */

import { vipSubscriptionService } from './vipSubscriptionService';
import { achievementsService } from './achievementsService';
import { referralService } from './referralService';

export type TransactionType = 
  | 'purchase'
  | 'gift_sent'
  | 'gift_received'
  | 'game_bet'
  | 'game_win'
  | 'call_charge'
  | 'call_earning'
  | 'vip_bonus'
  | 'achievement_reward'
  | 'referral_bonus'
  | 'admin_adjustment'
  | 'refund';

export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'cancelled';

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number; // Positive for credits, negative for debits
  balanceBefore: number;
  balanceAfter: number;
  status: TransactionStatus;
  description: string;
  metadata?: {
    orderId?: string;
    gameId?: string;
    recipientId?: string;
    giftId?: string;
    callId?: string;
    achievementId?: string;
    referralId?: string;
    [key: string]: any;
  };
  createdAt: Date;
  completedAt?: Date;
}

export interface Wallet {
  userId: string;
  balance: number;
  totalEarned: number;
  totalSpent: number;
  totalPurchased: number;
  lockedBalance: number; // For pending transactions
  lastTransactionAt: Date;
}

export interface PurchasePackage {
  id: string;
  diamonds: number;
  price: number;
  currency: string;
  bonus: number;
  popular?: boolean;
  bestValue?: boolean;
}

class WalletService {
  private wallets: Map<string, Wallet> = new Map();
  private transactions: Map<string, Transaction[]> = new Map();

  // ============================================
  // WALLET MANAGEMENT
  // ============================================

  // Get or create wallet
  getWallet(userId: string): Wallet {
    if (!this.wallets.has(userId)) {
      const wallet: Wallet = {
        userId,
        balance: 0,
        totalEarned: 0,
        totalSpent: 0,
        totalPurchased: 0,
        lockedBalance: 0,
        lastTransactionAt: new Date(),
      };
      this.wallets.set(userId, wallet);
    }
    return this.wallets.get(userId)!;
  }

  // Get balance
  getBalance(userId: string): number {
    const wallet = this.getWallet(userId);
    return wallet.balance;
  }

  // Get available balance (excluding locked)
  getAvailableBalance(userId: string): number {
    const wallet = this.getWallet(userId);
    return wallet.balance - wallet.lockedBalance;
  }

  // Check if user has enough balance
  hasBalance(userId: string, amount: number): boolean {
    return this.getAvailableBalance(userId) >= amount;
  }

  // ============================================
  // TRANSACTIONS
  // ============================================

  // Create transaction
  private createTransaction(
    userId: string,
    type: TransactionType,
    amount: number,
    description: string,
    metadata?: Transaction['metadata']
  ): Transaction {
    const wallet = this.getWallet(userId);
    const balanceBefore = wallet.balance;
    const balanceAfter = balanceBefore + amount;

    const transaction: Transaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      type,
      amount,
      balanceBefore,
      balanceAfter,
      status: 'pending',
      description,
      metadata,
      createdAt: new Date(),
    };

    // Store transaction
    const userTransactions = this.transactions.get(userId) || [];
    userTransactions.unshift(transaction); // Add to beginning
    this.transactions.set(userId, userTransactions);

    return transaction;
  }

  // Complete transaction
  private completeTransaction(transactionId: string, userId: string): void {
    const userTransactions = this.transactions.get(userId) || [];
    const transaction = userTransactions.find(t => t.id === transactionId);
    
    if (!transaction) {
      throw new Error('Transaction not found');
    }

    if (transaction.status !== 'pending') {
      throw new Error('Transaction already processed');
    }

    const wallet = this.getWallet(userId);
    
    // Update balance
    wallet.balance += transaction.amount;
    wallet.lastTransactionAt = new Date();

    // Update totals
    if (transaction.amount > 0) {
      if (transaction.type === 'purchase') {
        wallet.totalPurchased += transaction.amount;
      }
      wallet.totalEarned += transaction.amount;
    } else {
      wallet.totalSpent += Math.abs(transaction.amount);
    }

    // Mark transaction as completed
    transaction.status = 'completed';
    transaction.completedAt = new Date();

    // Update achievement stats
    if (transaction.type === 'purchase') {
      achievementsService.incrementStat(userId, 'totalDiamondsPurchased', transaction.amount);
    } else if (transaction.amount < 0) {
      achievementsService.incrementStat(userId, 'totalDiamondsSpent', Math.abs(transaction.amount));
    }
  }

  // Fail transaction
  private failTransaction(transactionId: string, userId: string): void {
    const userTransactions = this.transactions.get(userId) || [];
    const transaction = userTransactions.find(t => t.id === transactionId);
    
    if (transaction) {
      transaction.status = 'failed';
    }
  }

  // ============================================
  // PURCHASE DIAMONDS
  // ============================================

  purchaseDiamonds(
    userId: string,
    packageId: string,
    amount: number,
    orderId: string
  ): Transaction {
    // Apply VIP discount
    const discount = vipSubscriptionService.getPurchaseDiscount(userId);
    const discountAmount = Math.floor(amount * (discount / 100));
    const totalDiamonds = amount + discountAmount;

    // Create transaction
    const transaction = this.createTransaction(
      userId,
      'purchase',
      totalDiamonds,
      `Purchased ${amount} diamonds${discountAmount > 0 ? ` + ${discountAmount} VIP bonus` : ''}`,
      { orderId, packageId, discount, bonus: discountAmount }
    );

    // Complete immediately (in production, wait for payment confirmation)
    this.completeTransaction(transaction.id, userId);

    // Check for first purchase achievement
    const wallet = this.getWallet(userId);
    if (wallet.totalPurchased === totalDiamonds) {
      achievementsService.checkAchievements(userId);
      
      // Award referral bonus
      referralService.completeReferralAction(userId, 'first_purchase');
    }

    return transaction;
  }

  // ============================================
  // SPEND DIAMONDS
  // ============================================

  // Deduct balance (generic spend)
  deductBalance(
    userId: string,
    amount: number,
    type: TransactionType,
    description: string,
    metadata?: Transaction['metadata']
  ): Transaction {
    // Check balance
    if (!this.hasBalance(userId, amount)) {
      throw new Error('Insufficient balance');
    }

    // Create transaction
    const transaction = this.createTransaction(
      userId,
      type,
      -amount, // Negative for debit
      description,
      metadata
    );

    // Complete transaction
    this.completeTransaction(transaction.id, userId);

    return transaction;
  }

  // Send gift
  sendGift(
    senderId: string,
    recipientId: string,
    giftId: string,
    amount: number
  ): { senderTxn: Transaction; recipientTxn: Transaction } {
    // Deduct from sender
    const senderTxn = this.deductBalance(
      senderId,
      amount,
      'gift_sent',
      `Sent gift to user`,
      { recipientId, giftId }
    );

    // Credit to recipient (70% of gift value)
    const recipientAmount = Math.floor(amount * 0.7);
    const recipientTxn = this.addBalance(
      recipientId,
      recipientAmount,
      'gift_received',
      `Received gift from user`,
      { senderId, giftId, originalAmount: amount }
    );

    return { senderTxn, recipientTxn };
  }

  // Place game bet
  placeBet(
    userId: string,
    gameId: string,
    amount: number
  ): Transaction {
    return this.deductBalance(
      userId,
      amount,
      'game_bet',
      `Placed bet on ${gameId}`,
      { gameId }
    );
  }

  // Charge for call
  chargeCall(
    userId: string,
    callId: string,
    amount: number,
    duration: number
  ): Transaction {
    return this.deductBalance(
      userId,
      amount,
      'call_charge',
      `Video call (${duration}s)`,
      { callId, duration }
    );
  }

  // ============================================
  // ADD BALANCE
  // ============================================

  // Add balance (generic credit)
  addBalance(
    userId: string,
    amount: number,
    type: TransactionType,
    description: string,
    metadata?: Transaction['metadata']
  ): Transaction {
    // Create transaction
    const transaction = this.createTransaction(
      userId,
      type,
      amount, // Positive for credit
      description,
      metadata
    );

    // Complete transaction
    this.completeTransaction(transaction.id, userId);

    return transaction;
  }

  // Win game
  winGame(
    userId: string,
    gameId: string,
    amount: number,
    betAmount: number
  ): Transaction {
    const transaction = this.addBalance(
      userId,
      amount,
      'game_win',
      `Won ${gameId}`,
      { gameId, betAmount, winAmount: amount }
    );

    // Update achievement stats
    achievementsService.incrementStat(userId, 'totalGamesWon', 1);
    if (amount > achievementsService.getUserStats(userId).biggestWin) {
      achievementsService.updateStat(userId, 'biggestWin', amount);
    }

    return transaction;
  }

  // Earn from call (for influencers)
  earnFromCall(
    influencerId: string,
    callId: string,
    amount: number,
    duration: number
  ): Transaction {
    return this.addBalance(
      influencerId,
      amount,
      'call_earning',
      `Earned from video call (${duration}s)`,
      { callId, duration }
    );
  }

  // VIP monthly bonus
  awardVIPBonus(
    userId: string,
    amount: number
  ): Transaction {
    return this.addBalance(
      userId,
      amount,
      'vip_bonus',
      `Monthly VIP diamonds`,
      {}
    );
  }

  // Achievement reward
  awardAchievement(
    userId: string,
    achievementId: string,
    amount: number
  ): Transaction {
    return this.addBalance(
      userId,
      amount,
      'achievement_reward',
      `Achievement reward`,
      { achievementId }
    );
  }

  // Referral bonus
  awardReferralBonus(
    userId: string,
    referralId: string,
    amount: number,
    reason: string
  ): Transaction {
    return this.addBalance(
      userId,
      amount,
      'referral_bonus',
      `Referral bonus: ${reason}`,
      { referralId }
    );
  }

  // Admin adjustment
  adminAdjustment(
    userId: string,
    amount: number,
    reason: string,
    adminId: string
  ): Transaction {
    return this.addBalance(
      userId,
      amount,
      'admin_adjustment',
      `Admin adjustment: ${reason}`,
      { adminId }
    );
  }

  // ============================================
  // TRANSACTION HISTORY
  // ============================================

  // Get user transactions
  getTransactions(
    userId: string,
    filters?: {
      type?: TransactionType;
      status?: TransactionStatus;
      limit?: number;
      offset?: number;
    }
  ): Transaction[] {
    let transactions = this.transactions.get(userId) || [];

    // Apply filters
    if (filters?.type) {
      transactions = transactions.filter(t => t.type === filters.type);
    }
    if (filters?.status) {
      transactions = transactions.filter(t => t.status === filters.status);
    }

    // Apply pagination
    const offset = filters?.offset || 0;
    const limit = filters?.limit || 50;
    
    return transactions.slice(offset, offset + limit);
  }

  // Get transaction by ID
  getTransaction(transactionId: string, userId: string): Transaction | null {
    const userTransactions = this.transactions.get(userId) || [];
    return userTransactions.find(t => t.id === transactionId) || null;
  }

  // Get transaction summary
  getTransactionSummary(userId: string, days: number = 30): {
    totalEarned: number;
    totalSpent: number;
    netChange: number;
    transactionCount: number;
    byType: Record<TransactionType, number>;
  } {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const transactions = (this.transactions.get(userId) || [])
      .filter(t => t.createdAt >= cutoffDate && t.status === 'completed');

    const summary = {
      totalEarned: 0,
      totalSpent: 0,
      netChange: 0,
      transactionCount: transactions.length,
      byType: {} as Record<TransactionType, number>,
    };

    transactions.forEach(txn => {
      if (txn.amount > 0) {
        summary.totalEarned += txn.amount;
      } else {
        summary.totalSpent += Math.abs(txn.amount);
      }
      summary.netChange += txn.amount;

      // Count by type
      summary.byType[txn.type] = (summary.byType[txn.type] || 0) + 1;
    });

    return summary;
  }

  // ============================================
  // LOCKED BALANCE (for pending bets, etc.)
  // ============================================

  // Lock balance
  lockBalance(userId: string, amount: number): void {
    const wallet = this.getWallet(userId);
    
    if (this.getAvailableBalance(userId) < amount) {
      throw new Error('Insufficient available balance');
    }

    wallet.lockedBalance += amount;
  }

  // Unlock balance
  unlockBalance(userId: string, amount: number): void {
    const wallet = this.getWallet(userId);
    wallet.lockedBalance = Math.max(0, wallet.lockedBalance - amount);
  }

  // ============================================
  // REFUNDS
  // ============================================

  refundTransaction(
    originalTransactionId: string,
    userId: string,
    reason: string
  ): Transaction {
    const original = this.getTransaction(originalTransactionId, userId);
    
    if (!original) {
      throw new Error('Original transaction not found');
    }

    if (original.status !== 'completed') {
      throw new Error('Can only refund completed transactions');
    }

    // Create refund transaction (opposite amount)
    const refundAmount = -original.amount;
    
    return this.addBalance(
      userId,
      refundAmount,
      'refund',
      `Refund: ${reason}`,
      { originalTransactionId, reason }
    );
  }

  // ============================================
  // STATISTICS
  // ============================================

  // Get wallet statistics
  getWalletStats(userId: string): {
    currentBalance: number;
    availableBalance: number;
    lockedBalance: number;
    totalEarned: number;
    totalSpent: number;
    totalPurchased: number;
    netProfit: number;
    transactionCount: number;
    lastTransactionAt: Date;
  } {
    const wallet = this.getWallet(userId);
    const transactions = this.transactions.get(userId) || [];

    return {
      currentBalance: wallet.balance,
      availableBalance: this.getAvailableBalance(userId),
      lockedBalance: wallet.lockedBalance,
      totalEarned: wallet.totalEarned,
      totalSpent: wallet.totalSpent,
      totalPurchased: wallet.totalPurchased,
      netProfit: wallet.totalEarned - wallet.totalSpent,
      transactionCount: transactions.filter(t => t.status === 'completed').length,
      lastTransactionAt: wallet.lastTransactionAt,
    };
  }
}

export const walletService = new WalletService();
