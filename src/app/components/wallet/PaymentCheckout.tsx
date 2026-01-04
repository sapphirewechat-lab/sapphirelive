import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CreditCard,
  Smartphone,
  Check,
  AlertCircle,
  Sparkles,
  Gift,
  TrendingUp,
  Star,
  Crown
} from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../../lib/supabase';
import { useSapphires } from '../../contexts/SapphiresContext';

interface Package {
  id: string;
  sapphires: number;
  bonus: number;
  price: number;
  currency: string;
  popular?: boolean;
  recommended?: boolean;
}

const PACKAGES: Package[] = [
  {
    id: 'starter',
    sapphires: 100,
    bonus: 0,
    price: 0.99,
    currency: 'USD'
  },
  {
    id: 'basic',
    sapphires: 500,
    bonus: 50,
    price: 4.99,
    currency: 'USD'
  },
  {
    id: 'popular',
    sapphires: 1000,
    bonus: 150,
    price: 9.99,
    currency: 'USD',
    popular: true
  },
  {
    id: 'premium',
    sapphires: 2500,
    bonus: 500,
    price: 19.99,
    currency: 'USD',
    recommended: true
  },
  {
    id: 'ultimate',
    sapphires: 5000,
    bonus: 1500,
    price: 39.99,
    currency: 'USD'
  },
  {
    id: 'mega',
    sapphires: 10000,
    bonus: 3500,
    price: 69.99,
    currency: 'USD'
  }
];

interface PaymentCheckoutProps {
  onClose: () => void;
  onSuccess?: () => void;
}

export const PaymentCheckout: React.FC<PaymentCheckoutProps> = ({ onClose, onSuccess }) => {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(PACKAGES[2]); // Default to popular
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal'>('stripe');
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState<'select' | 'payment' | 'success'>('select');
  const { refreshBalance } = useSapphires();

  const handlePurchase = async () => {
    if (!selectedPackage) {
      toast.error('Please select a package');
      return;
    }

    setProcessing(true);

    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');

      if (paymentMethod === 'stripe') {
        // Create Stripe payment intent
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/payments/stripe/create-intent`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${session.access_token || publicAnonKey}`
            },
            body: JSON.stringify({
              userId: user.id,
              packageId: selectedPackage.id
            })
          }
        );

        const data = await response.json();

        if (data.success) {
          // In production, you would use Stripe.js to handle payment
          // For demo, simulate successful payment
          await simulatePayment();
        } else {
          throw new Error(data.error || 'Payment failed');
        }
      } else {
        // Create PayPal order
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/payments/paypal/create-order`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${session.access_token || publicAnonKey}`
            },
            body: JSON.stringify({
              userId: user.id,
              packageId: selectedPackage.id
            })
          }
        );

        const data = await response.json();

        if (data.success) {
          // In production, redirect to PayPal approval URL
          // For demo, simulate successful payment
          await simulatePayment();
        } else {
          throw new Error(data.error || 'Payment failed');
        }
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  const simulatePayment = async () => {
    if (!selectedPackage) return;

    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Add sapphires directly (in production, this would be triggered by webhook)
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');
      
      const totalSapphires = selectedPackage.sapphires + selectedPackage.bonus;
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/sapphires/add`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({
            userId: user.id,
            amount: totalSapphires,
            paymentMethod: paymentMethod,
            paymentId: `demo_${Date.now()}`
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        setStep('success');
        await refreshBalance();
        
        setTimeout(() => {
          if (onSuccess) onSuccess();
          onClose();
        }, 3000);
      } else {
        throw new Error('Failed to credit sapphires');
      }
    } catch (error) {
      console.error('Error crediting sapphires:', error);
      toast.error('Payment processed but failed to credit sapphires. Please contact support.');
    } finally {
      setProcessing(false);
    }
  };

  const getPackageIcon = (pkg: Package) => {
    if (pkg.sapphires >= 10000) return <Crown className="w-8 h-8 text-yellow-400" />;
    if (pkg.sapphires >= 5000) return <Star className="w-8 h-8 text-purple-400" />;
    if (pkg.sapphires >= 1000) return <TrendingUp className="w-8 h-8 text-blue-400" />;
    if (pkg.sapphires >= 500) return <Gift className="w-8 h-8 text-pink-400" />;
    return <Sparkles className="w-8 h-8 text-green-400" />;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
      >
        <AnimatePresence mode="wait">
          {step === 'select' && (
            <motion.div
              key="select"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                    Recharge Sapphires
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Select a package and payment method
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              {/* Packages Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {PACKAGES.map((pkg, index) => (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`relative cursor-pointer rounded-2xl p-6 border-2 transition-all ${
                      selectedPackage?.id === pkg.id
                        ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20 shadow-xl scale-105'
                        : 'border-gray-200 dark:border-gray-700 hover:border-purple-400 hover:shadow-lg'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                          MOST POPULAR
                        </div>
                      </div>
                    )}
                    {pkg.recommended && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                          BEST VALUE
                        </div>
                      </div>
                    )}

                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 flex items-center justify-center">
                        {getPackageIcon(pkg)}
                      </div>

                      <div className="text-3xl font-bold mb-2">
                        {(pkg.sapphires + pkg.bonus).toLocaleString()} 💎
                      </div>

                      {pkg.bonus > 0 && (
                        <div className="text-sm text-green-600 font-semibold mb-3">
                          +{pkg.bonus} Bonus 💎
                        </div>
                      )}

                      <div className="text-2xl font-bold text-purple-600 mb-2">
                        ${pkg.price.toFixed(2)}
                      </div>

                      <div className="text-xs text-gray-500">
                        ${(pkg.price / (pkg.sapphires + pkg.bonus) * 100).toFixed(3)} per 100 💎
                      </div>
                    </div>

                    {selectedPackage?.id === pkg.id && (
                      <div className="absolute top-4 right-4 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Payment Method */}
              {selectedPackage && (
                <div className="mb-8">
                  <h3 className="text-lg font-bold mb-4">Select Payment Method</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setPaymentMethod('stripe')}
                      className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        paymentMethod === 'stripe'
                          ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-purple-400'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                          <CreditCard className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold">Credit/Debit Card</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Stripe powered
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setPaymentMethod('paypal')}
                      className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        paymentMethod === 'paypal'
                          ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-purple-400'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                          <Smartphone className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold">PayPal</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Fast & secure
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              )}

              {/* Summary */}
              {selectedPackage && (
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-gray-600 dark:text-gray-400">
                      Package
                    </span>
                    <span className="font-bold">
                      {selectedPackage.sapphires.toLocaleString()} 💎
                      {selectedPackage.bonus > 0 && ` + ${selectedPackage.bonus} bonus`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-gray-600 dark:text-gray-400">
                      Payment Method
                    </span>
                    <span className="font-bold capitalize">{paymentMethod}</span>
                  </div>
                  <div className="border-t border-purple-200 dark:border-purple-800 pt-4 mt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">Total</span>
                      <span className="text-3xl font-bold text-purple-600">
                        ${selectedPackage.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="flex-1 py-6 text-lg"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handlePurchase}
                  disabled={!selectedPackage || processing}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-6 text-lg font-bold shadow-xl"
                >
                  {processing ? (
                    <div className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Processing...
                    </div>
                  ) : (
                    `Pay $${selectedPackage?.price.toFixed(2) || '0.00'}`
                  )}
                </Button>
              </div>

              {/* Note */}
              <div className="mt-6 flex items-start gap-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <p className="font-semibold mb-1">Demo Mode</p>
                  <p>
                    In production, you'll need to add your Stripe/PayPal API keys. This demo will
                    simulate a successful payment and credit your account immediately.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.6 }}
                className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center"
              >
                <Check className="w-16 h-16 text-white" />
              </motion.div>

              <h2 className="text-4xl font-bold mb-4">Payment Successful!</h2>
              
              <div className="text-6xl font-bold text-purple-600 mb-2">
                +{(selectedPackage!.sapphires + selectedPackage!.bonus).toLocaleString()} 💎
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Your Sapphires have been credited to your account
              </p>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 mb-6">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Transaction ID
                </div>
                <div className="font-mono text-sm">
                  demo_{Date.now()}
                </div>
              </div>

              <p className="text-sm text-gray-500">
                Closing automatically...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};