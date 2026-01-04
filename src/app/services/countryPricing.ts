/**
 * 🌍 COUNTRY-SPECIFIC PRICING & PAYOUT SYSTEM
 * 
 * Adapts diamond prices and payout options based on user's country
 * Similar to Chamet's international pricing strategy
 * 
 * FEATURES:
 * - Region-specific diamond packages
 * - Local currency pricing
 * - Country-specific payment gateways
 * - Regional payout/withdrawal methods
 * - Currency conversion
 * - Tax compliance per region
 */

export interface Country {
  code: string;
  name: string;
  currency: string;
  currencySymbol: string;
  flag: string;
  region: 'asia' | 'europe' | 'north_america' | 'south_america' | 'middle_east' | 'africa' | 'oceania';
  taxRate: number; // VAT/GST percentage
  enabled: boolean;
}

export interface DiamondPackage {
  id: string;
  diamonds: number;
  bonusDiamonds: number;
  price: number; // In local currency
  originalPrice?: number; // Show discount
  popular?: boolean;
  bestValue?: boolean;
  firstTimeBonusMultiplier?: number; // e.g., 2x for first purchase
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'card' | 'wallet' | 'bank' | 'upi' | 'carrier' | 'crypto' | 'cash';
  icon: string;
  enabled: boolean;
  processingFee: number; // Percentage
  minAmount?: number;
  maxAmount?: number;
  processingTime: string; // e.g., "Instant", "1-3 days"
  popular?: boolean;
}

export interface PayoutMethod {
  id: string;
  name: string;
  type: 'bank' | 'paypal' | 'wise' | 'crypto' | 'mobile_money' | 'cash';
  icon: string;
  enabled: boolean;
  withdrawalFee: number; // Percentage
  minWithdrawal: number; // In local currency
  maxWithdrawal: number;
  processingTime: string;
  requiredInfo: string[]; // e.g., ["Bank Account", "IFSC Code"]
}

export interface CountryConfig {
  country: Country;
  diamondPackages: DiamondPackage[];
  paymentMethods: PaymentMethod[];
  payoutMethods: PayoutMethod[];
  conversionRate: number; // 1 USD = X local currency
  influencerPayoutRate: number; // Percentage of earnings (60-70%)
}

// ============================================
// COUNTRY CONFIGURATIONS
// ============================================

const COUNTRIES: Country[] = [
  // ASIA
  {
    code: 'IN',
    name: 'India',
    currency: 'INR',
    currencySymbol: '₹',
    flag: '🇮🇳',
    region: 'asia',
    taxRate: 18, // GST
    enabled: true,
  },
  {
    code: 'PK',
    name: 'Pakistan',
    currency: 'PKR',
    currencySymbol: 'Rs',
    flag: '🇵🇰',
    region: 'asia',
    taxRate: 17,
    enabled: true,
  },
  {
    code: 'BD',
    name: 'Bangladesh',
    currency: 'BDT',
    currencySymbol: '৳',
    flag: '🇧🇩',
    region: 'asia',
    taxRate: 15,
    enabled: true,
  },
  {
    code: 'ID',
    name: 'Indonesia',
    currency: 'IDR',
    currencySymbol: 'Rp',
    flag: '🇮🇩',
    region: 'asia',
    taxRate: 11,
    enabled: true,
  },
  {
    code: 'PH',
    name: 'Philippines',
    currency: 'PHP',
    currencySymbol: '₱',
    flag: '🇵🇭',
    region: 'asia',
    taxRate: 12,
    enabled: true,
  },
  {
    code: 'VN',
    name: 'Vietnam',
    currency: 'VND',
    currencySymbol: '₫',
    flag: '🇻🇳',
    region: 'asia',
    taxRate: 10,
    enabled: true,
  },
  {
    code: 'TH',
    name: 'Thailand',
    currency: 'THB',
    currencySymbol: '฿',
    flag: '🇹🇭',
    region: 'asia',
    taxRate: 7,
    enabled: true,
  },
  {
    code: 'MY',
    name: 'Malaysia',
    currency: 'MYR',
    currencySymbol: 'RM',
    flag: '🇲🇾',
    region: 'asia',
    taxRate: 10,
    enabled: true,
  },
  {
    code: 'SG',
    name: 'Singapore',
    currency: 'SGD',
    currencySymbol: 'S$',
    flag: '🇸🇬',
    region: 'asia',
    taxRate: 8,
    enabled: true,
  },
  {
    code: 'JP',
    name: 'Japan',
    currency: 'JPY',
    currencySymbol: '¥',
    flag: '🇯🇵',
    region: 'asia',
    taxRate: 10,
    enabled: true,
  },
  {
    code: 'KR',
    name: 'South Korea',
    currency: 'KRW',
    currencySymbol: '₩',
    flag: '🇰🇷',
    region: 'asia',
    taxRate: 10,
    enabled: true,
  },
  {
    code: 'CN',
    name: 'China',
    currency: 'CNY',
    currencySymbol: '¥',
    flag: '🇨🇳',
    region: 'asia',
    taxRate: 13,
    enabled: true,
  },

  // MIDDLE EAST
  {
    code: 'SA',
    name: 'Saudi Arabia',
    currency: 'SAR',
    currencySymbol: 'SR',
    flag: '🇸🇦',
    region: 'middle_east',
    taxRate: 15,
    enabled: true,
  },
  {
    code: 'AE',
    name: 'UAE',
    currency: 'AED',
    currencySymbol: 'د.إ',
    flag: '🇦🇪',
    region: 'middle_east',
    taxRate: 5,
    enabled: true,
  },
  {
    code: 'EG',
    name: 'Egypt',
    currency: 'EGP',
    currencySymbol: 'E£',
    flag: '🇪🇬',
    region: 'middle_east',
    taxRate: 14,
    enabled: true,
  },
  {
    code: 'TR',
    name: 'Turkey',
    currency: 'TRY',
    currencySymbol: '₺',
    flag: '🇹🇷',
    region: 'middle_east',
    taxRate: 18,
    enabled: true,
  },

  // EUROPE
  {
    code: 'GB',
    name: 'United Kingdom',
    currency: 'GBP',
    currencySymbol: '£',
    flag: '🇬🇧',
    region: 'europe',
    taxRate: 20,
    enabled: true,
  },
  {
    code: 'DE',
    name: 'Germany',
    currency: 'EUR',
    currencySymbol: '€',
    flag: '🇩🇪',
    region: 'europe',
    taxRate: 19,
    enabled: true,
  },
  {
    code: 'FR',
    name: 'France',
    currency: 'EUR',
    currencySymbol: '€',
    flag: '🇫🇷',
    region: 'europe',
    taxRate: 20,
    enabled: true,
  },
  {
    code: 'ES',
    name: 'Spain',
    currency: 'EUR',
    currencySymbol: '€',
    flag: '🇪🇸',
    region: 'europe',
    taxRate: 21,
    enabled: true,
  },
  {
    code: 'IT',
    name: 'Italy',
    currency: 'EUR',
    currencySymbol: '€',
    flag: '🇮🇹',
    region: 'europe',
    taxRate: 22,
    enabled: true,
  },
  {
    code: 'RU',
    name: 'Russia',
    currency: 'RUB',
    currencySymbol: '₽',
    flag: '🇷🇺',
    region: 'europe',
    taxRate: 20,
    enabled: true,
  },

  // NORTH AMERICA
  {
    code: 'US',
    name: 'United States',
    currency: 'USD',
    currencySymbol: '$',
    flag: '🇺🇸',
    region: 'north_america',
    taxRate: 8, // Average state tax
    enabled: true,
  },
  {
    code: 'CA',
    name: 'Canada',
    currency: 'CAD',
    currencySymbol: 'C$',
    flag: '🇨🇦',
    region: 'north_america',
    taxRate: 13, // HST
    enabled: true,
  },
  {
    code: 'MX',
    name: 'Mexico',
    currency: 'MXN',
    currencySymbol: 'Mex$',
    flag: '🇲🇽',
    region: 'north_america',
    taxRate: 16,
    enabled: true,
  },

  // SOUTH AMERICA
  {
    code: 'BR',
    name: 'Brazil',
    currency: 'BRL',
    currencySymbol: 'R$',
    flag: '🇧🇷',
    region: 'south_america',
    taxRate: 17,
    enabled: true,
  },
  {
    code: 'AR',
    name: 'Argentina',
    currency: 'ARS',
    currencySymbol: 'AR$',
    flag: '🇦🇷',
    region: 'south_america',
    taxRate: 21,
    enabled: true,
  },
  {
    code: 'CO',
    name: 'Colombia',
    currency: 'COP',
    currencySymbol: 'COL$',
    flag: '🇨🇴',
    region: 'south_america',
    taxRate: 19,
    enabled: true,
  },

  // AFRICA
  {
    code: 'NG',
    name: 'Nigeria',
    currency: 'NGN',
    currencySymbol: '₦',
    flag: '🇳🇬',
    region: 'africa',
    taxRate: 7.5,
    enabled: true,
  },
  {
    code: 'ZA',
    name: 'South Africa',
    currency: 'ZAR',
    currencySymbol: 'R',
    flag: '🇿🇦',
    region: 'africa',
    taxRate: 15,
    enabled: true,
  },
  {
    code: 'KE',
    name: 'Kenya',
    currency: 'KES',
    currencySymbol: 'KSh',
    flag: '🇰🇪',
    region: 'africa',
    taxRate: 16,
    enabled: true,
  },

  // OCEANIA
  {
    code: 'AU',
    name: 'Australia',
    currency: 'AUD',
    currencySymbol: 'A$',
    flag: '🇦🇺',
    region: 'oceania',
    taxRate: 10,
    enabled: true,
  },
  {
    code: 'NZ',
    name: 'New Zealand',
    currency: 'NZD',
    currencySymbol: 'NZ$',
    flag: '🇳🇿',
    region: 'oceania',
    taxRate: 15,
    enabled: true,
  },
];

// Currency conversion rates (1 USD = X local currency)
// In production, fetch from real-time API like exchangerate-api.com
const CONVERSION_RATES: Record<string, number> = {
  USD: 1.00,
  INR: 83.12,
  PKR: 278.50,
  BDT: 109.75,
  IDR: 15420.00,
  PHP: 55.85,
  VND: 24315.00,
  THB: 35.20,
  MYR: 4.72,
  SGD: 1.34,
  JPY: 149.50,
  KRW: 1320.00,
  CNY: 7.24,
  SAR: 3.75,
  AED: 3.67,
  EGP: 30.90,
  TRY: 32.15,
  GBP: 0.79,
  EUR: 0.92,
  RUB: 92.50,
  CAD: 1.36,
  MXN: 17.05,
  BRL: 4.95,
  ARS: 350.00,
  COP: 3925.00,
  NGN: 1470.00,
  ZAR: 18.65,
  KES: 129.50,
  AUD: 1.53,
  NZD: 1.64,
};

// ============================================
// DIAMOND PACKAGES BY REGION
// ============================================

const createDiamondPackages = (countryCode: string, rate: number): DiamondPackage[] => {
  const basePackages = [
    { diamonds: 60, price: 0.99, bonusDiamonds: 0 },
    { diamonds: 330, price: 4.99, bonusDiamonds: 30 },
    { diamonds: 660, price: 9.99, bonusDiamonds: 90, popular: true },
    { diamonds: 1320, price: 19.99, bonusDiamonds: 200 },
    { diamonds: 3300, price: 49.99, bonusDiamonds: 700, bestValue: true },
    { diamonds: 6600, price: 99.99, bonusDiamonds: 1600 },
    { diamonds: 16500, price: 249.99, bonusDiamonds: 4500 },
    { diamonds: 33000, price: 499.99, bonusDiamonds: 10000 },
  ];

  return basePackages.map((pkg, idx) => {
    const localPrice = Math.round(pkg.price * rate);
    const discount = idx >= 2 ? 1.1 : 1.0; // 10% discount shown for larger packages
    
    return {
      id: `${countryCode}_pkg_${idx}`,
      diamonds: pkg.diamonds,
      bonusDiamonds: pkg.bonusDiamonds,
      price: localPrice,
      originalPrice: discount > 1 ? Math.round(localPrice * discount) : undefined,
      popular: pkg.popular,
      bestValue: pkg.bestValue,
      firstTimeBonusMultiplier: idx >= 2 ? 2 : 1.5, // 2x bonus for first purchase on larger packages
    };
  });
};

// ============================================
// PAYMENT METHODS BY COUNTRY
// ============================================

const PAYMENT_METHODS_BY_COUNTRY: Record<string, PaymentMethod[]> = {
  // India - UPI, Cards, Wallets
  IN: [
    {
      id: 'upi',
      name: 'UPI (PhonePe, GPay, Paytm)',
      type: 'upi',
      icon: '📱',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'paytm',
      name: 'Paytm Wallet',
      type: 'wallet',
      icon: '💳',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'cards_in',
      name: 'Credit/Debit Card',
      type: 'card',
      icon: '💳',
      enabled: true,
      processingFee: 2,
      processingTime: 'Instant',
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      type: 'bank',
      icon: '🏦',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
    },
  ],

  // Pakistan - JazzCash, Easypaisa
  PK: [
    {
      id: 'jazzcash',
      name: 'JazzCash',
      type: 'wallet',
      icon: '📱',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'easypaisa',
      name: 'Easypaisa',
      type: 'wallet',
      icon: '💳',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'cards_pk',
      name: 'Credit/Debit Card',
      type: 'card',
      icon: '💳',
      enabled: true,
      processingFee: 2.5,
      processingTime: 'Instant',
    },
  ],

  // Bangladesh - bKash, Rocket
  BD: [
    {
      id: 'bkash',
      name: 'bKash',
      type: 'wallet',
      icon: '📱',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'rocket',
      name: 'Rocket',
      type: 'wallet',
      icon: '🚀',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'nagad',
      name: 'Nagad',
      type: 'wallet',
      icon: '💳',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
    },
  ],

  // Indonesia - GoPay, OVO, Dana
  ID: [
    {
      id: 'gopay',
      name: 'GoPay',
      type: 'wallet',
      icon: '🏍️',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'ovo',
      name: 'OVO',
      type: 'wallet',
      icon: '💳',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'dana',
      name: 'DANA',
      type: 'wallet',
      icon: '📱',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
    },
  ],

  // Philippines - GCash, PayMaya
  PH: [
    {
      id: 'gcash',
      name: 'GCash',
      type: 'wallet',
      icon: '💙',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'paymaya',
      name: 'PayMaya',
      type: 'wallet',
      icon: '💚',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'carrier_ph',
      name: 'Mobile Carrier Billing',
      type: 'carrier',
      icon: '📱',
      enabled: true,
      processingFee: 5,
      processingTime: 'Instant',
    },
  ],

  // USA - Cards, PayPal, Apple Pay, Google Pay
  US: [
    {
      id: 'cards_us',
      name: 'Credit/Debit Card',
      type: 'card',
      icon: '💳',
      enabled: true,
      processingFee: 2.9,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'paypal',
      name: 'PayPal',
      type: 'wallet',
      icon: '🅿️',
      enabled: true,
      processingFee: 3.5,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'apple_pay',
      name: 'Apple Pay',
      type: 'wallet',
      icon: '🍎',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
    },
    {
      id: 'google_pay_us',
      name: 'Google Pay',
      type: 'wallet',
      icon: '🔵',
      enabled: true,
      processingFee: 0,
      processingTime: 'Instant',
    },
  ],

  // Default for other countries
  DEFAULT: [
    {
      id: 'cards_default',
      name: 'Credit/Debit Card',
      type: 'card',
      icon: '💳',
      enabled: true,
      processingFee: 2.9,
      processingTime: 'Instant',
      popular: true,
    },
    {
      id: 'paypal_default',
      name: 'PayPal',
      type: 'wallet',
      icon: '🅿️',
      enabled: true,
      processingFee: 3.5,
      processingTime: 'Instant',
    },
  ],
};

// ============================================
// PAYOUT METHODS BY COUNTRY
// ============================================

const PAYOUT_METHODS_BY_COUNTRY: Record<string, PayoutMethod[]> = {
  // India
  IN: [
    {
      id: 'bank_in',
      name: 'Bank Transfer (NEFT/IMPS)',
      type: 'bank',
      icon: '🏦',
      enabled: true,
      withdrawalFee: 2,
      minWithdrawal: 1000,
      maxWithdrawal: 500000,
      processingTime: '1-2 business days',
      requiredInfo: ['Bank Account Number', 'IFSC Code', 'Account Holder Name', 'PAN Card'],
    },
    {
      id: 'upi_payout',
      name: 'UPI',
      type: 'bank',
      icon: '📱',
      enabled: true,
      withdrawalFee: 1,
      minWithdrawal: 500,
      maxWithdrawal: 100000,
      processingTime: 'Instant',
      requiredInfo: ['UPI ID', 'PAN Card'],
    },
    {
      id: 'paytm_payout',
      name: 'Paytm',
      type: 'mobile_money',
      icon: '💳',
      enabled: true,
      withdrawalFee: 2,
      minWithdrawal: 500,
      maxWithdrawal: 50000,
      processingTime: 'Instant',
      requiredInfo: ['Paytm Number', 'PAN Card'],
    },
  ],

  // Pakistan
  PK: [
    {
      id: 'bank_pk',
      name: 'Bank Transfer',
      type: 'bank',
      icon: '🏦',
      enabled: true,
      withdrawalFee: 2.5,
      minWithdrawal: 5000,
      maxWithdrawal: 1000000,
      processingTime: '2-3 business days',
      requiredInfo: ['IBAN', 'Account Holder Name', 'CNIC'],
    },
    {
      id: 'jazzcash_payout',
      name: 'JazzCash',
      type: 'mobile_money',
      icon: '📱',
      enabled: true,
      withdrawalFee: 2,
      minWithdrawal: 2000,
      maxWithdrawal: 500000,
      processingTime: 'Instant',
      requiredInfo: ['JazzCash Number', 'CNIC'],
    },
    {
      id: 'easypaisa_payout',
      name: 'Easypaisa',
      type: 'mobile_money',
      icon: '💳',
      enabled: true,
      withdrawalFee: 2,
      minWithdrawal: 2000,
      maxWithdrawal: 500000,
      processingTime: 'Instant',
      requiredInfo: ['Easypaisa Number', 'CNIC'],
    },
  ],

  // Bangladesh
  BD: [
    {
      id: 'bank_bd',
      name: 'Bank Transfer',
      type: 'bank',
      icon: '🏦',
      enabled: true,
      withdrawalFee: 2,
      minWithdrawal: 2000,
      maxWithdrawal: 500000,
      processingTime: '2-3 business days',
      requiredInfo: ['Bank Account Number', 'Routing Number', 'NID'],
    },
    {
      id: 'bkash_payout',
      name: 'bKash',
      type: 'mobile_money',
      icon: '📱',
      enabled: true,
      withdrawalFee: 1.5,
      minWithdrawal: 1000,
      maxWithdrawal: 250000,
      processingTime: 'Instant',
      requiredInfo: ['bKash Number', 'NID'],
    },
  ],

  // USA
  US: [
    {
      id: 'bank_us',
      name: 'ACH Bank Transfer',
      type: 'bank',
      icon: '🏦',
      enabled: true,
      withdrawalFee: 1,
      minWithdrawal: 50,
      maxWithdrawal: 50000,
      processingTime: '3-5 business days',
      requiredInfo: ['Bank Account Number', 'Routing Number', 'SSN/EIN'],
    },
    {
      id: 'paypal_payout',
      name: 'PayPal',
      type: 'paypal',
      icon: '🅿️',
      enabled: true,
      withdrawalFee: 2,
      minWithdrawal: 20,
      maxWithdrawal: 10000,
      processingTime: 'Instant',
      requiredInfo: ['PayPal Email', 'SSN/EIN'],
    },
    {
      id: 'wise_us',
      name: 'Wise (TransferWise)',
      type: 'wise',
      icon: '🌍',
      enabled: true,
      withdrawalFee: 1.5,
      minWithdrawal: 30,
      maxWithdrawal: 20000,
      processingTime: '1-2 business days',
      requiredInfo: ['Wise Email', 'SSN/EIN'],
    },
  ],

  // Default
  DEFAULT: [
    {
      id: 'bank_default',
      name: 'Bank Transfer',
      type: 'bank',
      icon: '🏦',
      enabled: true,
      withdrawalFee: 3,
      minWithdrawal: 100,
      maxWithdrawal: 50000,
      processingTime: '3-5 business days',
      requiredInfo: ['Bank Account Details', 'Tax ID'],
    },
    {
      id: 'paypal_default',
      name: 'PayPal',
      type: 'paypal',
      icon: '🅿️',
      enabled: true,
      withdrawalFee: 3,
      minWithdrawal: 50,
      maxWithdrawal: 10000,
      processingTime: '1-2 business days',
      requiredInfo: ['PayPal Email'],
    },
  ],
};

// ============================================
// SERVICE CLASS
// ============================================

class CountryPricingService {
  private currentCountry: Country;
  private config: CountryConfig | null = null;

  constructor() {
    // Default to US
    this.currentCountry = COUNTRIES.find(c => c.code === 'US')!;
    this.loadConfig();
  }

  // Detect country from IP (in production, use IP geolocation API)
  async detectCountry(): Promise<Country> {
    try {
      // In production: const response = await fetch('https://ipapi.co/json/');
      // For now, return default or stored country
      const stored = localStorage.getItem('sapphire_country');
      if (stored) {
        const country = COUNTRIES.find(c => c.code === stored);
        if (country) return country;
      }
    } catch (error) {
      console.error('Failed to detect country:', error);
    }
    return this.currentCountry;
  }

  // Set country manually
  setCountry(countryCode: string) {
    const country = COUNTRIES.find(c => c.code === countryCode);
    if (country) {
      this.currentCountry = country;
      localStorage.setItem('sapphire_country', countryCode);
      this.loadConfig();
    }
  }

  // Get current country
  getCurrentCountry(): Country {
    return this.currentCountry;
  }

  // Get all available countries
  getAllCountries(): Country[] {
    return COUNTRIES.filter(c => c.enabled);
  }

  // Get countries by region
  getCountriesByRegion(region: Country['region']): Country[] {
    return COUNTRIES.filter(c => c.region === region && c.enabled);
  }

  // Load country configuration
  private loadConfig() {
    const country = this.currentCountry;
    const conversionRate = CONVERSION_RATES[country.currency] || 1;
    
    const diamondPackages = createDiamondPackages(country.code, conversionRate);
    
    const paymentMethods = PAYMENT_METHODS_BY_COUNTRY[country.code] || PAYMENT_METHODS_BY_COUNTRY.DEFAULT;
    const payoutMethods = PAYOUT_METHODS_BY_COUNTRY[country.code] || PAYOUT_METHODS_BY_COUNTRY.DEFAULT;

    // Influencer payout rate varies by region
    let influencerPayoutRate = 70; // Default 70%
    if (['US', 'GB', 'CA', 'AU'].includes(country.code)) {
      influencerPayoutRate = 65; // Lower in high-income countries
    } else if (['IN', 'PK', 'BD', 'NG'].includes(country.code)) {
      influencerPayoutRate = 75; // Higher in developing countries
    }

    this.config = {
      country,
      diamondPackages,
      paymentMethods,
      payoutMethods,
      conversionRate,
      influencerPayoutRate,
    };
  }

  // Get current configuration
  getConfig(): CountryConfig {
    if (!this.config) {
      this.loadConfig();
    }
    return this.config!;
  }

  // Convert USD to local currency
  convertToLocal(usdAmount: number): number {
    return Math.round(usdAmount * this.config!.conversionRate);
  }

  // Convert local currency to USD
  convertToUSD(localAmount: number): number {
    return localAmount / this.config!.conversionRate;
  }

  // Format price with currency symbol
  formatPrice(amount: number): string {
    const { currencySymbol } = this.currentCountry;
    
    // Format based on currency
    if (this.currentCountry.currency === 'JPY' || 
        this.currentCountry.currency === 'KRW' ||
        this.currentCountry.currency === 'IDR' ||
        this.currentCountry.currency === 'VND') {
      // No decimal for these currencies
      return `${currencySymbol}${Math.round(amount).toLocaleString()}`;
    }
    
    return `${currencySymbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  // Calculate tax
  calculateTax(amount: number): number {
    return amount * (this.currentCountry.taxRate / 100);
  }

  // Calculate total with tax
  calculateTotalWithTax(amount: number): number {
    return amount + this.calculateTax(amount);
  }

  // Get payment methods
  getPaymentMethods(): PaymentMethod[] {
    return this.config!.paymentMethods;
  }

  // Get payout methods
  getPayoutMethods(): PayoutMethod[] {
    return this.config!.payoutMethods;
  }

  // Calculate influencer payout
  calculateInfluencerPayout(earnings: number): {
    gross: number;
    platformFee: number;
    tax: number;
    net: number;
  } {
    const platformFeePercentage = 100 - this.config!.influencerPayoutRate;
    const platformFee = earnings * (platformFeePercentage / 100);
    const gross = earnings - platformFee;
    const tax = this.calculateTax(gross);
    const net = gross - tax;

    return { gross, platformFee, tax, net };
  }
}

// Export singleton instance
export const countryPricingService = new CountryPricingService();
export { COUNTRIES, CONVERSION_RATES };
