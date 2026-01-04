// Coin Conversion & Withdrawal Service for Agents

export interface WithdrawalRequest {
  id: string;
  agentId: string;
  coins: number;
  currency: string;
  amount: number;
  conversionRate: number;
  method: WithdrawalMethod;
  status: 'pending' | 'processing' | 'completed' | 'cancelled' | 'failed';
  requestedAt: Date;
  processedAt?: Date;
  accountDetails: any;
  transactionId?: string;
}

export type WithdrawalMethod = 
  | 'bank_transfer'
  | 'paypal'
  | 'stripe'
  | 'upi'
  | 'crypto';

export interface PaymentAccount {
  id: string;
  agentId: string;
  method: WithdrawalMethod;
  details: BankDetails | PayPalDetails | UPIDetails | CryptoDetails;
  isDefault: boolean;
  verified: boolean;
  createdAt: Date;
}

export interface BankDetails {
  accountHolderName: string;
  accountNumber: string;
  bankName: string;
  ifscCode?: string; // India
  swiftCode?: string; // International
  routingNumber?: string; // USA
  iban?: string; // Europe
}

export interface PayPalDetails {
  email: string;
}

export interface UPIDetails {
  upiId: string;
  name: string;
}

export interface CryptoDetails {
  walletAddress: string;
  network: 'BTC' | 'ETH' | 'USDT';
}

export interface ConversionRate {
  currency: string;
  symbol: string;
  coinsPerUnit: number; // How many coins = 1 unit of currency
  minimumWithdrawal: number; // Minimum coins
  withdrawalFee: number; // Percentage (e.g., 2.5)
  processingTime: string;
}

// Conversion rates (coins to real currency)
export const CONVERSION_RATES: ConversionRate[] = [
  {
    currency: 'USD',
    symbol: '$',
    coinsPerUnit: 100, // 100 coins = $1
    minimumWithdrawal: 1000, // 1000 coins = $10 minimum
    withdrawalFee: 2.5,
    processingTime: '3-5 business days',
  },
  {
    currency: 'EUR',
    symbol: '€',
    coinsPerUnit: 110,
    minimumWithdrawal: 1100,
    withdrawalFee: 2.5,
    processingTime: '3-5 business days',
  },
  {
    currency: 'GBP',
    symbol: '£',
    coinsPerUnit: 130,
    minimumWithdrawal: 1300,
    withdrawalFee: 2.5,
    processingTime: '3-5 business days',
  },
  {
    currency: 'INR',
    symbol: '₹',
    coinsPerUnit: 1.2, // 1.2 coins = ₹1
    minimumWithdrawal: 1200, // ₹1000 minimum
    withdrawalFee: 1.5,
    processingTime: '1-2 business days',
  },
  {
    currency: 'AUD',
    symbol: 'A$',
    coinsPerUnit: 90,
    minimumWithdrawal: 900,
    withdrawalFee: 2.5,
    processingTime: '3-5 business days',
  },
  {
    currency: 'CAD',
    symbol: 'C$',
    coinsPerUnit: 85,
    minimumWithdrawal: 850,
    withdrawalFee: 2.5,
    processingTime: '3-5 business days',
  },
];

class CoinConversionService {
  // Get conversion rate for currency
  getConversionRate(currency: string): ConversionRate | null {
    return CONVERSION_RATES.find(rate => rate.currency === currency) || null;
  }

  // Calculate withdrawal amount
  calculateWithdrawal(coins: number, currency: string): {
    grossAmount: number;
    fee: number;
    netAmount: number;
    rate: ConversionRate;
  } | null {
    const rate = this.getConversionRate(currency);
    
    if (!rate) return null;

    const grossAmount = coins / rate.coinsPerUnit;
    const fee = grossAmount * (rate.withdrawalFee / 100);
    const netAmount = grossAmount - fee;

    return {
      grossAmount: parseFloat(grossAmount.toFixed(2)),
      fee: parseFloat(fee.toFixed(2)),
      netAmount: parseFloat(netAmount.toFixed(2)),
      rate,
    };
  }

  // Check if withdrawal is valid
  canWithdraw(coins: number, agentBalance: number, currency: string): {
    valid: boolean;
    reason?: string;
  } {
    const rate = this.getConversionRate(currency);
    
    if (!rate) {
      return { valid: false, reason: 'Invalid currency' };
    }

    if (coins < rate.minimumWithdrawal) {
      return { 
        valid: false, 
        reason: `Minimum withdrawal is ${rate.minimumWithdrawal} coins (${rate.symbol}${(rate.minimumWithdrawal / rate.coinsPerUnit).toFixed(2)})` 
      };
    }

    if (coins > agentBalance) {
      return { 
        valid: false, 
        reason: 'Insufficient balance' 
      };
    }

    return { valid: true };
  }

  // Create withdrawal request
  async createWithdrawalRequest(
    agentId: string,
    coins: number,
    currency: string,
    method: WithdrawalMethod,
    accountDetails: any
  ): Promise<WithdrawalRequest> {
    try {
      const calculation = this.calculateWithdrawal(coins, currency);
      
      if (!calculation) {
        throw new Error('Invalid currency or amount');
      }

      const request: WithdrawalRequest = {
        id: `wd_${Date.now()}`,
        agentId,
        coins,
        currency,
        amount: calculation.netAmount,
        conversionRate: calculation.rate.coinsPerUnit,
        method,
        status: 'pending',
        requestedAt: new Date(),
        accountDetails,
      };

      // In production, save to database
      const response = await fetch('/api/withdrawals/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        // Demo fallback
        console.log('Withdrawal request created (demo):', request);
        return request;
      }

      return await response.json();
    } catch (error) {
      console.error('Withdrawal request error:', error);
      throw error;
    }
  }

  // Get withdrawal history
  async getWithdrawalHistory(agentId: string): Promise<WithdrawalRequest[]> {
    try {
      const response = await fetch(`/api/withdrawals/history/${agentId}`);
      
      if (!response.ok) {
        // Demo data
        return this.getDemoWithdrawals(agentId);
      }

      return await response.json();
    } catch (error) {
      return this.getDemoWithdrawals(agentId);
    }
  }

  // Get pending withdrawals
  async getPendingWithdrawals(agentId: string): Promise<WithdrawalRequest[]> {
    const history = await this.getWithdrawalHistory(agentId);
    return history.filter(w => w.status === 'pending' || w.status === 'processing');
  }

  // Cancel withdrawal request
  async cancelWithdrawal(withdrawalId: string): Promise<void> {
    await fetch(`/api/withdrawals/${withdrawalId}/cancel`, {
      method: 'POST',
    });
  }

  // Save payment account
  async savePaymentAccount(account: Omit<PaymentAccount, 'id' | 'createdAt'>): Promise<PaymentAccount> {
    const newAccount: PaymentAccount = {
      ...account,
      id: `acc_${Date.now()}`,
      createdAt: new Date(),
    };

    await fetch('/api/payment-accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newAccount),
    });

    return newAccount;
  }

  // Get payment accounts
  async getPaymentAccounts(agentId: string): Promise<PaymentAccount[]> {
    try {
      const response = await fetch(`/api/payment-accounts/${agentId}`);
      
      if (!response.ok) {
        return [];
      }

      return await response.json();
    } catch (error) {
      return [];
    }
  }

  // Delete payment account
  async deletePaymentAccount(accountId: string): Promise<void> {
    await fetch(`/api/payment-accounts/${accountId}`, {
      method: 'DELETE',
    });
  }

  // Demo data
  private getDemoWithdrawals(agentId: string): WithdrawalRequest[] {
    return [
      {
        id: 'wd_1',
        agentId,
        coins: 5000,
        currency: 'USD',
        amount: 48.75,
        conversionRate: 100,
        method: 'paypal',
        status: 'completed',
        requestedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        processedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        accountDetails: { email: 'agent@paypal.com' },
        transactionId: 'TXN123456789',
      },
      {
        id: 'wd_2',
        agentId,
        coins: 3000,
        currency: 'USD',
        amount: 29.25,
        conversionRate: 100,
        method: 'bank_transfer',
        status: 'processing',
        requestedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        accountDetails: { accountNumber: '****1234', bankName: 'Demo Bank' },
      },
    ];
  }

  // Get total withdrawn amount
  async getTotalWithdrawn(agentId: string): Promise<number> {
    const history = await this.getWithdrawalHistory(agentId);
    const completed = history.filter(w => w.status === 'completed');
    return completed.reduce((total, w) => total + w.coins, 0);
  }

  // Get available balance after pending withdrawals
  async getAvailableBalance(agentId: string, totalBalance: number): Promise<number> {
    const pending = await this.getPendingWithdrawals(agentId);
    const pendingCoins = pending.reduce((total, w) => total + w.coins, 0);
    return Math.max(0, totalBalance - pendingCoins);
  }
}

export const coinConversionService = new CoinConversionService();
