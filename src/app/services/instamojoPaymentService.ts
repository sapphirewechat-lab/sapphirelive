/**
 * Instamojo Payment Gateway Integration Service
 * 
 * This service integrates Instamojo payment gateway for processing payments
 * across the platform for users, agents, and agencies.
 * 
 * Features:
 * - Payment request creation
 * - Payment verification
 * - Webhook handling
 * - Multi-currency support
 * - Payment notifications
 * - Transaction logging
 */

export interface InstamojoConfig {
  apiKey: string;
  authToken: string;
  endpoint: string; // 'sandbox' or 'production'
  webhookUrl?: string;
  redirectUrl?: string;
}

export interface PaymentRequest {
  id: string;
  amount: number;
  currency: string;
  purpose: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone?: string;
  redirectUrl: string;
  webhookUrl?: string;
  allowRepeatedPayments: boolean;
  sendEmail: boolean;
  sendSms: boolean;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  createdAt: Date;
  userId: string;
  userRole: 'user' | 'agent' | 'agency' | 'admin';
}

export interface PaymentResponse {
  paymentId: string;
  paymentRequestId: string;
  longUrl: string;
  status: string;
  amount: number;
  currency: string;
  buyerName: string;
  buyerEmail: string;
  mac: string; // Message Authentication Code for verification
}

export interface PaymentVerification {
  paymentId: string;
  status: 'success' | 'failed' | 'pending';
  amount: number;
  currency: string;
  buyerName: string;
  buyerEmail: string;
  fees: number;
  createdAt: Date;
  verifiedAt: Date;
}

export interface PaymentNotification {
  id: string;
  userId: string;
  userRole: 'user' | 'agent' | 'agency' | 'admin';
  type: 'payment_initiated' | 'payment_success' | 'payment_failed' | 'refund_processed';
  title: string;
  message: string;
  amount: number;
  currency: string;
  timestamp: Date;
  read: boolean;
  paymentId: string;
}

export interface TransactionRecord {
  id: string;
  paymentId: string;
  userId: string;
  userRole: 'user' | 'agent' | 'agency' | 'admin';
  amount: number;
  currency: string;
  purpose: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: 'instamojo' | 'razorpay' | 'stripe' | 'payu' | 'paypal';
  gatewayResponse: any;
  createdAt: Date;
  updatedAt: Date;
  metadata?: any;
}

class InstamojoPaymentService {
  private config: InstamojoConfig | null = null;
  private transactions: Map<string, TransactionRecord> = new Map();
  private notifications: Map<string, PaymentNotification[]> = new Map();
  private notificationListeners: Set<(notification: PaymentNotification) => void> = new Set();

  /**
   * Initialize Instamojo with configuration
   */
  initialize(config: InstamojoConfig): void {
    this.config = config;
    this.loadTransactions();
  }

  /**
   * Check if initialized
   */
  isInitialized(): boolean {
    return this.config !== null;
  }

  /**
   * Get configuration
   */
  getConfig(): InstamojoConfig | null {
    return this.config;
  }

  /**
   * Create payment request
   */
  async createPaymentRequest(
    userId: string,
    userRole: 'user' | 'agent' | 'agency' | 'admin',
    amount: number,
    currency: string,
    purpose: string,
    buyerInfo: {
      name: string;
      email: string;
      phone?: string;
    }
  ): Promise<PaymentResponse> {
    if (!this.config) {
      throw new Error('Instamojo not initialized. Please configure payment gateway in admin settings.');
    }

    // In production, this would make an API call to Instamojo
    // For demo purposes, we simulate the response
    
    const paymentRequestId = `PR_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const paymentId = `PAY_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const request: PaymentRequest = {
      id: paymentRequestId,
      amount,
      currency,
      purpose,
      buyerName: buyerInfo.name,
      buyerEmail: buyerInfo.email,
      buyerPhone: buyerInfo.phone,
      redirectUrl: this.config.redirectUrl || window.location.origin + '/payment/callback',
      webhookUrl: this.config.webhookUrl,
      allowRepeatedPayments: false,
      sendEmail: true,
      sendSms: true,
      status: 'pending',
      createdAt: new Date(),
      userId,
      userRole,
    };

    // Create transaction record
    const transaction: TransactionRecord = {
      id: `TXN_${Date.now()}`,
      paymentId,
      userId,
      userRole,
      amount,
      currency,
      purpose,
      status: 'pending',
      paymentMethod: 'instamojo',
      gatewayResponse: request,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.transactions.set(transaction.id, transaction);
    this.saveTransactions();

    // Send notification
    this.sendNotification({
      id: `NOTIF_${Date.now()}`,
      userId,
      userRole,
      type: 'payment_initiated',
      title: 'Payment Initiated',
      message: `Payment of ${currency} ${amount} for ${purpose} has been initiated.`,
      amount,
      currency,
      timestamp: new Date(),
      read: false,
      paymentId,
    });

    // In production, make actual API call:
    /*
    const response = await fetch(`${this.getEndpoint()}/payment-requests/`, {
      method: 'POST',
      headers: {
        'X-Api-Key': this.config.apiKey,
        'X-Auth-Token': this.config.authToken,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount,
        purpose,
        buyer_name: buyerInfo.name,
        email: buyerInfo.email,
        phone: buyerInfo.phone,
        redirect_url: request.redirectUrl,
        webhook: request.webhookUrl,
        send_email: true,
        send_sms: true,
        allow_repeated_payments: false,
      }),
    });
    
    const data = await response.json();
    */

    // Simulate response
    const response: PaymentResponse = {
      paymentId,
      paymentRequestId,
      longUrl: this.config.endpoint === 'sandbox' 
        ? `https://test.instamojo.com/@test/${paymentRequestId}`
        : `https://www.instamojo.com/@merchant/${paymentRequestId}`,
      status: 'Pending',
      amount,
      currency,
      buyerName: buyerInfo.name,
      buyerEmail: buyerInfo.email,
      mac: this.generateMAC(paymentId, amount.toString()),
    };

    return response;
  }

  /**
   * Verify payment
   */
  async verifyPayment(paymentId: string, paymentRequestId: string): Promise<PaymentVerification> {
    if (!this.config) {
      throw new Error('Instamojo not initialized');
    }

    // In production, make API call to verify:
    /*
    const response = await fetch(`${this.getEndpoint()}/payments/${paymentId}/`, {
      method: 'GET',
      headers: {
        'X-Api-Key': this.config.apiKey,
        'X-Auth-Token': this.config.authToken,
      },
    });
    
    const data = await response.json();
    */

    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 1000));

    const verification: PaymentVerification = {
      paymentId,
      status: 'success',
      amount: 100, // Would come from API
      currency: 'INR',
      buyerName: 'Test User',
      buyerEmail: 'test@example.com',
      fees: 2.36,
      createdAt: new Date(),
      verifiedAt: new Date(),
    };

    // Update transaction
    const transaction = Array.from(this.transactions.values()).find(t => t.paymentId === paymentId);
    if (transaction) {
      transaction.status = 'completed';
      transaction.updatedAt = new Date();
      this.transactions.set(transaction.id, transaction);
      this.saveTransactions();

      // Send success notification
      this.sendNotification({
        id: `NOTIF_${Date.now()}`,
        userId: transaction.userId,
        userRole: transaction.userRole,
        type: 'payment_success',
        title: 'Payment Successful',
        message: `Your payment of ${transaction.currency} ${transaction.amount} for ${transaction.purpose} was successful!`,
        amount: transaction.amount,
        currency: transaction.currency,
        timestamp: new Date(),
        read: false,
        paymentId,
      });
    }

    return verification;
  }

  /**
   * Handle webhook callback
   */
  async handleWebhook(webhookData: any): Promise<void> {
    // Verify webhook signature
    const isValid = this.verifyWebhookSignature(webhookData);
    if (!isValid) {
      throw new Error('Invalid webhook signature');
    }

    const paymentId = webhookData.payment_id;
    const status = webhookData.status;

    // Update transaction
    const transaction = Array.from(this.transactions.values()).find(t => t.paymentId === paymentId);
    if (transaction) {
      transaction.status = status === 'Credit' ? 'completed' : 'failed';
      transaction.updatedAt = new Date();
      transaction.gatewayResponse = webhookData;
      this.transactions.set(transaction.id, transaction);
      this.saveTransactions();

      // Send notification
      const notificationType = status === 'Credit' ? 'payment_success' : 'payment_failed';
      this.sendNotification({
        id: `NOTIF_${Date.now()}`,
        userId: transaction.userId,
        userRole: transaction.userRole,
        type: notificationType,
        title: status === 'Credit' ? 'Payment Successful' : 'Payment Failed',
        message: status === 'Credit' 
          ? `Your payment of ${transaction.currency} ${transaction.amount} was successful!`
          : `Your payment of ${transaction.currency} ${transaction.amount} failed. Please try again.`,
        amount: transaction.amount,
        currency: transaction.currency,
        timestamp: new Date(),
        read: false,
        paymentId,
      });
    }
  }

  /**
   * Get transaction by ID
   */
  getTransaction(transactionId: string): TransactionRecord | undefined {
    return this.transactions.get(transactionId);
  }

  /**
   * Get all transactions for a user
   */
  getUserTransactions(userId: string, userRole?: string): TransactionRecord[] {
    return Array.from(this.transactions.values())
      .filter(t => t.userId === userId && (!userRole || t.userRole === userRole))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  /**
   * Get all transactions (admin only)
   */
  getAllTransactions(): TransactionRecord[] {
    return Array.from(this.transactions.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  /**
   * Get notifications for user
   */
  getNotifications(userId: string): PaymentNotification[] {
    return (this.notifications.get(userId) || [])
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  /**
   * Mark notification as read
   */
  markNotificationAsRead(userId: string, notificationId: string): void {
    const userNotifications = this.notifications.get(userId) || [];
    const notification = userNotifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.saveNotifications(userId);
    }
  }

  /**
   * Subscribe to notifications
   */
  subscribeToNotifications(callback: (notification: PaymentNotification) => void): () => void {
    this.notificationListeners.add(callback);
    return () => this.notificationListeners.delete(callback);
  }

  /**
   * Send notification
   */
  private sendNotification(notification: PaymentNotification): void {
    const userNotifications = this.notifications.get(notification.userId) || [];
    userNotifications.push(notification);
    this.notifications.set(notification.userId, userNotifications);
    this.saveNotifications(notification.userId);

    // Notify listeners
    this.notificationListeners.forEach(callback => callback(notification));
  }

  /**
   * Generate MAC for security
   */
  private generateMAC(paymentId: string, amount: string): string {
    // In production, use proper HMAC
    return btoa(`${paymentId}:${amount}:${this.config?.apiKey || ''}`);
  }

  /**
   * Verify webhook signature
   */
  private verifyWebhookSignature(webhookData: any): boolean {
    // In production, verify the MAC sent by Instamojo
    return true;
  }

  /**
   * Get API endpoint
   */
  private getEndpoint(): string {
    if (!this.config) return '';
    return this.config.endpoint === 'sandbox'
      ? 'https://test.instamojo.com/api/1.1'
      : 'https://www.instamojo.com/api/1.1';
  }

  /**
   * Save transactions to localStorage
   */
  private saveTransactions(): void {
    const data = Array.from(this.transactions.entries());
    localStorage.setItem('payment_transactions', JSON.stringify(data));
  }

  /**
   * Load transactions from localStorage
   */
  private loadTransactions(): void {
    const saved = localStorage.getItem('payment_transactions');
    if (saved) {
      const data = JSON.parse(saved);
      this.transactions = new Map(data.map(([id, txn]: [string, any]) => [
        id,
        {
          ...txn,
          createdAt: new Date(txn.createdAt),
          updatedAt: new Date(txn.updatedAt),
        }
      ]));
    }
  }

  /**
   * Save notifications
   */
  private saveNotifications(userId: string): void {
    const notifications = this.notifications.get(userId) || [];
    localStorage.setItem(`payment_notifications_${userId}`, JSON.stringify(notifications));
  }

  /**
   * Load notifications
   */
  loadNotifications(userId: string): void {
    const saved = localStorage.getItem(`payment_notifications_${userId}`);
    if (saved) {
      const notifications = JSON.parse(saved).map((n: any) => ({
        ...n,
        timestamp: new Date(n.timestamp),
      }));
      this.notifications.set(userId, notifications);
    }
  }

  /**
   * Get payment statistics
   */
  getPaymentStats(userRole?: string): {
    totalTransactions: number;
    totalAmount: number;
    successfulPayments: number;
    failedPayments: number;
    pendingPayments: number;
  } {
    const transactions = userRole
      ? Array.from(this.transactions.values()).filter(t => t.userRole === userRole)
      : Array.from(this.transactions.values());

    return {
      totalTransactions: transactions.length,
      totalAmount: transactions
        .filter(t => t.status === 'completed')
        .reduce((sum, t) => sum + t.amount, 0),
      successfulPayments: transactions.filter(t => t.status === 'completed').length,
      failedPayments: transactions.filter(t => t.status === 'failed').length,
      pendingPayments: transactions.filter(t => t.status === 'pending').length,
    };
  }
}

export const instamojoPaymentService = new InstamojoPaymentService();
