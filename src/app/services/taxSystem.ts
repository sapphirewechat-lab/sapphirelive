// Tax System for Withdrawals and Recharges

export interface TaxConfig {
  region: string;
  withdrawalTaxRate: number; // Percentage
  rechargeTaxRate: number; // Percentage (GST/VAT/Sales Tax)
  description: string;
}

// Regional tax configurations
export const TAX_CONFIGS: TaxConfig[] = [
  {
    region: 'India',
    withdrawalTaxRate: 10, // TDS
    rechargeTaxRate: 18, // GST
    description: 'India (GST 18% + TDS 10%)',
  },
  {
    region: 'USA',
    withdrawalTaxRate: 15,
    rechargeTaxRate: 8, // Average sales tax
    description: 'USA (Sales Tax ~8% + Withholding 15%)',
  },
  {
    region: 'UK',
    withdrawalTaxRate: 20,
    rechargeTaxRate: 20, // VAT
    description: 'UK (VAT 20% + Withholding 20%)',
  },
  {
    region: 'Europe',
    withdrawalTaxRate: 15,
    rechargeTaxRate: 20, // EU VAT
    description: 'Europe (VAT 20% + Withholding 15%)',
  },
  {
    region: 'Canada',
    withdrawalTaxRate: 15,
    rechargeTaxRate: 13, // HST
    description: 'Canada (HST 13% + Withholding 15%)',
  },
  {
    region: 'Australia',
    withdrawalTaxRate: 15,
    rechargeTaxRate: 10, // GST
    description: 'Australia (GST 10% + Withholding 15%)',
  },
  {
    region: 'Other',
    withdrawalTaxRate: 10,
    rechargeTaxRate: 10,
    description: 'Other Regions (Default 10%)',
  },
];

export interface WithdrawalCalculation {
  grossAmount: number;
  platformFee: number;
  taxAmount: number;
  netAmount: number;
  taxRate: number;
  feeRate: number;
}

export interface RechargeCalculation {
  baseAmount: number;
  taxAmount: number;
  totalAmount: number;
  taxRate: number;
  coins: number;
}

class TaxSystemService {
  // Get tax config for user's region
  getTaxConfig(region: string): TaxConfig {
    return TAX_CONFIGS.find(config => config.region === region) || TAX_CONFIGS[TAX_CONFIGS.length - 1];
  }

  // Calculate withdrawal with tax deduction
  calculateWithdrawal(
    coins: number,
    coinsPerUnit: number,
    platformFeeRate: number,
    region: string
  ): WithdrawalCalculation {
    const taxConfig = this.getTaxConfig(region);
    
    // Convert coins to currency
    const grossAmount = coins / coinsPerUnit;
    
    // Calculate platform fee
    const platformFee = grossAmount * (platformFeeRate / 100);
    const amountAfterFee = grossAmount - platformFee;
    
    // Calculate tax on amount after platform fee
    const taxAmount = amountAfterFee * (taxConfig.withdrawalTaxRate / 100);
    
    // Net amount after both fee and tax
    const netAmount = amountAfterFee - taxAmount;

    return {
      grossAmount: parseFloat(grossAmount.toFixed(2)),
      platformFee: parseFloat(platformFee.toFixed(2)),
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      netAmount: parseFloat(netAmount.toFixed(2)),
      taxRate: taxConfig.withdrawalTaxRate,
      feeRate: platformFeeRate,
    };
  }

  // Calculate recharge with tax addition
  calculateRecharge(
    coins: number,
    coinsPerUnit: number,
    region: string
  ): RechargeCalculation {
    const taxConfig = this.getTaxConfig(region);
    
    // Base amount for coins
    const baseAmount = coins / coinsPerUnit;
    
    // Tax added on top
    const taxAmount = baseAmount * (taxConfig.rechargeTaxRate / 100);
    
    // Total amount user pays
    const totalAmount = baseAmount + taxAmount;

    return {
      baseAmount: parseFloat(baseAmount.toFixed(2)),
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      taxRate: taxConfig.rechargeTaxRate,
      coins,
    };
  }

  // Calculate VIP subscription with tax
  calculateVIPSubscription(
    planPrice: number,
    region: string
  ): {
    basePrice: number;
    taxAmount: number;
    totalPrice: number;
    taxRate: number;
  } {
    const taxConfig = this.getTaxConfig(region);
    
    const taxAmount = planPrice * (taxConfig.rechargeTaxRate / 100);
    const totalPrice = planPrice + taxAmount;

    return {
      basePrice: parseFloat(planPrice.toFixed(2)),
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      totalPrice: parseFloat(totalPrice.toFixed(2)),
      taxRate: taxConfig.rechargeTaxRate,
    };
  }

  // Get user region from location or IP (demo)
  async detectUserRegion(userLocation?: string): Promise<string> {
    // In production, use IP geolocation service
    if (userLocation) {
      if (userLocation.includes('India') || userLocation.includes('Mumbai') || userLocation.includes('Delhi')) {
        return 'India';
      }
      if (userLocation.includes('USA') || userLocation.includes('America') || userLocation.includes('New York')) {
        return 'USA';
      }
      if (userLocation.includes('UK') || userLocation.includes('London')) {
        return 'UK';
      }
      if (userLocation.includes('Europe') || userLocation.includes('Germany') || userLocation.includes('France')) {
        return 'Europe';
      }
      if (userLocation.includes('Canada')) {
        return 'Canada';
      }
      if (userLocation.includes('Australia')) {
        return 'Australia';
      }
    }
    
    return 'Other';
  }

  // Generate tax invoice/receipt
  generateTaxReceipt(
    transactionId: string,
    type: 'withdrawal' | 'recharge' | 'vip',
    calculation: any,
    userDetails: {
      name: string;
      email: string;
      region: string;
    }
  ): string {
    const date = new Date().toLocaleDateString();
    const taxConfig = this.getTaxConfig(userDetails.region);
    
    let receipt = `
╔════════════════════════════════════════╗
║         SAPPHIRE CHAT - TAX RECEIPT        ║
╚════════════════════════════════════════╝

Transaction ID: ${transactionId}
Date: ${date}
Type: ${type.toUpperCase()}

Customer Details:
Name: ${userDetails.name}
Email: ${userDetails.email}
Region: ${userDetails.region}
Tax Rate: ${type === 'withdrawal' ? taxConfig.withdrawalTaxRate : taxConfig.rechargeTaxRate}%

`;

    if (type === 'withdrawal') {
      receipt += `
Amount Details:
Gross Amount:     $${calculation.grossAmount}
Platform Fee:     -$${calculation.platformFee} (${calculation.feeRate}%)
Tax Deducted:     -$${calculation.taxAmount} (${calculation.taxRate}%)
────────────────────────────
Net Payment:      $${calculation.netAmount}
`;
    } else {
      receipt += `
Amount Details:
Base Amount:      $${calculation.baseAmount}
Tax Added:        +$${calculation.taxAmount} (${calculation.taxRate}%)
────────────────────────────
Total Paid:       $${calculation.totalAmount}
${type === 'recharge' ? `Coins Received:   ${calculation.coins}` : ''}
`;
    }

    receipt += `

Thank you for using Sapphire Chat!
`;

    return receipt;
  }
}

export const taxSystemService = new TaxSystemService();
