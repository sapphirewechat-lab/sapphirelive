import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CreditCard, 
  Sparkles, 
  Check, 
  TrendingUp,
  Zap,
  Crown,
  Star,
  X
} from 'lucide-react';
import { Button } from '../ui/button';
import { useSapphires } from '../../contexts/SapphiresContext';
import { toast } from 'sonner';

interface RechargePackage {
  id: string;
  sapphires: number;
  price: number;
  bonus: number;
  popular?: boolean;
  bestValue?: boolean;
  icon: any;
}

const RECHARGE_PACKAGES: RechargePackage[] = [
  {
    id: 'starter',
    sapphires: 100,
    price: 0.99,
    bonus: 0,
    icon: Sparkles
  },
  {
    id: 'basic',
    sapphires: 500,
    price: 4.99,
    bonus: 50,
    icon: Star
  },
  {
    id: 'popular',
    sapphires: 1000,
    price: 9.99,
    bonus: 150,
    popular: true,
    icon: TrendingUp
  },
  {
    id: 'premium',
    sapphires: 2500,
    price: 19.99,
    bonus: 500,
    bestValue: true,
    icon: Zap
  },
  {
    id: 'ultimate',
    sapphires: 5000,
    price: 39.99,
    bonus: 1500,
    icon: Crown
  },
  {
    id: 'mega',
    sapphires: 10000,
    price: 69.99,
    bonus: 3500,
    bestValue: true,
    icon: Crown
  }
];

interface SapphiresRechargeProps {
  onClose?: () => void;
}

export const SapphiresRecharge: React.FC<SapphiresRechargeProps> = ({ onClose }) => {
  const [selectedPackage, setSelectedPackage] = useState<RechargePackage | null>(null);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal'>('stripe');
  const { addSapphires, refreshBalance } = useSapphires();

  const handlePurchase = async () => {
    if (!selectedPackage) return;

    setProcessing(true);

    try {
      // In production, this would integrate with Stripe/PayPal
      // For demo, simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      const totalSapphires = selectedPackage.sapphires + selectedPackage.bonus;
      const paymentId = `demo_${Date.now()}`;

      const success = await addSapphires(
        totalSapphires,
        paymentMethod,
        paymentId
      );

      if (success) {
        toast.success(
          `🎉 Successfully added ${totalSapphires.toLocaleString()} Sapphires!`,
          {
            description: selectedPackage.bonus > 0 
              ? `Including ${selectedPackage.bonus} bonus Sapphires!` 
              : undefined
          }
        );
        await refreshBalance();
        onClose?.();
      } else {
        toast.error('Payment failed. Please try again.');
      }
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Sparkles className="w-10 h-10" />
                Recharge Sapphires
              </h2>
              <p className="text-purple-100 text-lg">
                Power up your experience with premium currency
              </p>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>

        <div className="p-8">
          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {RECHARGE_PACKAGES.map((pkg) => {
              const Icon = pkg.icon;
              const isSelected = selectedPackage?.id === pkg.id;
              const totalSapphires = pkg.sapphires + pkg.bonus;

              return (
                <motion.div
                  key={pkg.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPackage(pkg)}
                  className={`relative rounded-2xl p-6 cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-2xl'
                      : 'bg-gray-100 dark:bg-gray-700 hover:shadow-xl'
                  }`}
                >
                  {/* Badges */}
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                      POPULAR
                    </div>
                  )}
                  {pkg.bestValue && (
                    <div className="absolute -top-3 right-4 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                      BEST VALUE
                    </div>
                  )}

                  {/* Selected Check */}
                  {isSelected && (
                    <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-purple-600" />
                    </div>
                  )}

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
                    isSelected ? 'bg-white/20' : 'bg-purple-100 dark:bg-purple-900'
                  }`}>
                    <Icon className={`w-8 h-8 ${isSelected ? 'text-white' : 'text-purple-600'}`} />
                  </div>

                  {/* Sapphires Amount */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-4xl font-bold">{pkg.sapphires.toLocaleString()}</span>
                      <Sparkles className="w-6 h-6" />
                    </div>
                    {pkg.bonus > 0 && (
                      <div className={`text-sm font-semibold ${
                        isSelected ? 'text-white' : 'text-green-600 dark:text-green-400'
                      }`}>
                        + {pkg.bonus} Bonus = {totalSapphires.toLocaleString()} Total
                      </div>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-bold">${pkg.price}</span>
                    <span className={`text-sm ${isSelected ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'}`}>
                      USD
                    </span>
                  </div>

                  {/* Value */}
                  <div className={`text-sm ${isSelected ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'}`}>
                    ${(pkg.price / totalSapphires * 100).toFixed(2)} per 100 💎
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Payment Method Selection */}
          {selectedPackage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-100 dark:bg-gray-700 rounded-2xl p-6 mb-6"
            >
              <h3 className="text-xl font-bold mb-4">Select Payment Method</h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setPaymentMethod('stripe')}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    paymentMethod === 'stripe'
                      ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  <CreditCard className="w-8 h-8 mx-auto mb-2" />
                  <div className="font-semibold">Credit/Debit Card</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Stripe</div>
                </button>

                <button
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    paymentMethod === 'paypal'
                      ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  <div className="w-8 h-8 mx-auto mb-2 font-bold text-2xl">P</div>
                  <div className="font-semibold">PayPal</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Fast & Secure</div>
                </button>
              </div>
            </motion.div>
          )}

          {/* Purchase Summary */}
          {selectedPackage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 mb-6"
            >
              <h3 className="text-xl font-bold mb-4">Purchase Summary</h3>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Sapphires</span>
                  <span className="font-semibold">{selectedPackage.sapphires.toLocaleString()} 💎</span>
                </div>
                {selectedPackage.bonus > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-green-600 dark:text-green-400">Bonus</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      +{selectedPackage.bonus.toLocaleString()} 💎
                    </span>
                  </div>
                )}
                <div className="border-t border-gray-300 dark:border-gray-600 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-2xl text-purple-600">
                      {(selectedPackage.sapphires + selectedPackage.bonus).toLocaleString()} 💎
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handlePurchase}
                disabled={processing}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg font-semibold shadow-lg"
              >
                {processing ? (
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                    />
                    Processing Payment...
                  </div>
                ) : (
                  `Pay $${selectedPackage.price} USD`
                )}
              </Button>

              <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
                🔒 Secure payment powered by {paymentMethod === 'stripe' ? 'Stripe' : 'PayPal'}
              </p>
            </motion.div>
          )}

          {/* Info */}
          <div className="text-center text-sm text-gray-600 dark:text-gray-400">
            <p>💎 Sapphires never expire and can be used for calls, gifts, and premium features</p>
            <p className="mt-2">Need help? Contact support@sapphirelive.com</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
