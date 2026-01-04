import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  conversionRate: number; // Rate to USD
}

interface PaymentMethod {
  id: string;
  name: string;
  type: 'card' | 'upi' | 'wallet' | 'bank';
  icon: string;
  countries: string[];
}

interface CurrencyContextType {
  currency: Currency;
  currencies: Currency[];
  setCurrency: (currency: Currency) => void;
  convertPrice: (amountUSD: number) => number;
  formatPrice: (amountUSD: number) => string;
  paymentMethods: PaymentMethod[];
  getAvailablePaymentMethods: () => PaymentMethod[];
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸', conversionRate: 1 },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺', conversionRate: 0.92 },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧', conversionRate: 0.79 },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳', conversionRate: 83.12 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵', conversionRate: 149.50 },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳', conversionRate: 7.24 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺', conversionRate: 1.52 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦', conversionRate: 1.35 },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬', conversionRate: 1.34 },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', flag: '🇰🇷', conversionRate: 1305.50 },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷', conversionRate: 4.97 },
  { code: 'MXN', name: 'Mexican Peso', symbol: 'Mex$', flag: '🇲🇽', conversionRate: 17.08 },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦', conversionRate: 18.45 },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', flag: '🇦🇪', conversionRate: 3.67 },
  { code: 'SAR', name: 'Saudi Riyal', symbol: 'ر.س', flag: '🇸🇦', conversionRate: 3.75 },
  { code: 'THB', name: 'Thai Baht', symbol: '฿', flag: '🇹🇭', conversionRate: 34.50 },
  { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', flag: '🇮🇩', conversionRate: 15625 },
  { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', flag: '🇲🇾', conversionRate: 4.48 },
  { code: 'PHP', name: 'Philippine Peso', symbol: '₱', flag: '🇵🇭', conversionRate: 56.30 },
  { code: 'VND', name: 'Vietnamese Dong', symbol: '₫', flag: '🇻🇳', conversionRate: 24350 },
];

const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'upi', name: 'UPI', type: 'upi', icon: '💳', countries: ['IN'] },
  { id: 'paytm', name: 'Paytm', type: 'wallet', icon: '💰', countries: ['IN'] },
  { id: 'phonepe', name: 'PhonePe', type: 'upi', icon: '📱', countries: ['IN'] },
  { id: 'gpay', name: 'Google Pay', type: 'upi', icon: 'G', countries: ['IN', 'US', 'SG'] },
  { id: 'stripe', name: 'Credit/Debit Card', type: 'card', icon: '💳', countries: ['*'] },
  { id: 'paypal', name: 'PayPal', type: 'wallet', icon: 'P', countries: ['*'] },
  { id: 'visa', name: 'Visa', type: 'card', icon: '💳', countries: ['*'] },
  { id: 'mastercard', name: 'Mastercard', type: 'card', icon: '💳', countries: ['*'] },
  { id: 'alipay', name: 'Alipay', type: 'wallet', icon: '支', countries: ['CN', 'HK'] },
  { id: 'wechat', name: 'WeChat Pay', type: 'wallet', icon: '微', countries: ['CN'] },
  { id: 'grabpay', name: 'GrabPay', type: 'wallet', icon: 'G', countries: ['SG', 'MY', 'TH', 'ID', 'PH', 'VN'] },
  { id: 'kakao', name: 'Kakao Pay', type: 'wallet', icon: 'K', countries: ['KR'] },
  { id: 'line', name: 'LINE Pay', type: 'wallet', icon: 'L', countries: ['JP', 'TH', 'TW'] },
  { id: 'mercado', name: 'Mercado Pago', type: 'wallet', icon: 'M', countries: ['BR', 'AR', 'MX'] },
  { id: 'pix', name: 'PIX', type: 'bank', icon: '🏦', countries: ['BR'] },
];

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]); // Default to USD

  // Auto-detect user currency based on location
  useEffect(() => {
    const detectCurrency = async () => {
      try {
        // In production, use geolocation API or IP-based detection
        // const response = await fetch('https://ipapi.co/json/');
        // const data = await response.json();
        // const userCurrency = CURRENCIES.find(c => c.code === data.currency);
        
        // For demo, detect from browser locale
        const locale = navigator.language;
        const currencyMap: { [key: string]: string } = {
          'en-US': 'USD',
          'en-GB': 'GBP',
          'en-IN': 'INR',
          'ja-JP': 'JPY',
          'zh-CN': 'CNY',
          'ko-KR': 'KRW',
          'pt-BR': 'BRL',
          'es-MX': 'MXN',
          'th-TH': 'THB',
          'vi-VN': 'VND',
          'id-ID': 'IDR',
        };
        
        const detectedCode = currencyMap[locale] || 'USD';
        const detectedCurrency = CURRENCIES.find(c => c.code === detectedCode);
        if (detectedCurrency) {
          setCurrency(detectedCurrency);
        }
      } catch (error) {
        console.error('Failed to detect currency:', error);
      }
    };

    detectCurrency();
  }, []);

  const convertPrice = (amountUSD: number): number => {
    return amountUSD * currency.conversionRate;
  };

  const formatPrice = (amountUSD: number): string => {
    const converted = convertPrice(amountUSD);
    
    // Format based on currency
    const formatted = new Intl.NumberFormat(undefined, {
      minimumFractionDigits: currency.code === 'JPY' || currency.code === 'KRW' ? 0 : 2,
      maximumFractionDigits: currency.code === 'JPY' || currency.code === 'KRW' ? 0 : 2,
    }).format(converted);

    return `${currency.symbol}${formatted}`;
  };

  const getAvailablePaymentMethods = (): PaymentMethod[] => {
    // Get country code from currency
    const countryMap: { [key: string]: string } = {
      'INR': 'IN',
      'CNY': 'CN',
      'KRW': 'KR',
      'JPY': 'JP',
      'BRL': 'BR',
      'SGD': 'SG',
      'THB': 'TH',
      'IDR': 'ID',
      'PHP': 'PH',
      'VND': 'VN',
      'MYR': 'MY',
    };

    const userCountry = countryMap[currency.code] || 'US';

    return PAYMENT_METHODS.filter(method => 
      method.countries.includes('*') || method.countries.includes(userCountry)
    );
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        currencies: CURRENCIES,
        setCurrency,
        convertPrice,
        formatPrice,
        paymentMethods: PAYMENT_METHODS,
        getAvailablePaymentMethods,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return context;
}
