import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gem, Plus, X, Check, CreditCard, Smartphone, Building, Zap, Crown, Star, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { useCredits } from '../contexts/CreditsContext';
import { toast } from 'sonner';

interface SapphirePlan {
  id: string;
  sapphires: number;
  price: number;
  currency: string;
  bonus: number;
  popular?: boolean;
  bestValue?: boolean;
  icon: any;
}

const SAPPHIRE_PLANS: SapphirePlan[] = [
  {
    id: 'starter',
    sapphires: 100,
    price: 4.99,
    currency: 'USD',
    bonus: 0,
    icon: Gem,
  },
  {
    id: 'basic',
    sapphires: 500,
    price: 19.99,
    currency: 'USD',
    bonus: 50,
    icon: Star,
  },
  {
    id: 'popular',
    sapphires: 1000,
    price: 34.99,
    currency: 'USD',
    bonus: 150,
    popular: true,
    icon: Sparkles,
  },
  {
    id: 'premium',
    sapphires: 2500,
    price: 79.99,
    currency: 'USD',
    bonus: 500,
    bestValue: true,
    icon: Crown,
  },
  {
    id: 'vip',
    sapphires: 5000,
    price: 149.99,
    currency: 'USD',
    bonus: 1500,
    icon: Zap,
  },
  {
    id: 'mega',
    sapphires: 10000,
    price: 249.99,
    currency: 'USD',
    bonus: 3000,
    bestValue: true,
    icon: Crown,
  },
];

const PAYMENT_METHODS = [
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, popular: true },
  { id: 'upi', name: 'UPI / PhonePe / Google Pay', icon: Smartphone },
  { id: 'netbanking', name: 'Net Banking', icon: Building },
];

export function SapphiresBalance() {
  const [showPurchase, setShowPurchase] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SapphirePlan | null>(null);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [processing, setProcessing] = useState(false);
  const { credits, addCredits } = useCredits();

  const handlePurchase = async () => {
    if (!selectedPlan) return;

    setProcessing(true);

    // Simulate payment processing (2-5 seconds)
    const processingTime = Math.random() * 3000 + 2000; // 2-5 seconds

    toast.loading('Processing payment...', { id: 'payment-processing' });

    setTimeout(() => {
      // Calculate total sapphires (base + bonus)
      const totalSapphires = selectedPlan.sapphires + selectedPlan.bonus;

      // Add credits
      addCredits(totalSapphires);

      // Store transaction
      const transaction = {
        id: `txn_${Date.now()}`,
        type: 'purchase',
        sapphires: totalSapphires,
        amount: selectedPlan.price,
        currency: selectedPlan.currency,
        paymentMethod: selectedPayment,
        timestamp: new Date().toISOString(),
        status: 'completed',
      };

      const transactions = JSON.parse(localStorage.getItem('sapphire_transactions') || '[]');
      transactions.unshift(transaction);
      localStorage.setItem('sapphire_transactions', JSON.stringify(transactions));

      // Success notification
      toast.success('Payment Successful!', {
        id: 'payment-processing',
        description: `${totalSapphires.toLocaleString()} Sapphires credited to your account! 💎`,
        duration: 5000,
      });

      // Show success animation
      setProcessing(false);
      setShowPurchase(false);
      setSelectedPlan(null);
    }, processingTime);
  };

  return (
    <>
      {/* Sapphires Balance Display */}
      <motion.button
        onClick={() => setShowPurchase(true)}
        className="fixed top-4 right-4 z-30 flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full shadow-xl hover:shadow-2xl transition-all group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Animated Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />

        {/* Content */}
        <div className="relative flex items-center gap-2">
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            <Gem className="w-5 h-5 text-yellow-300" />
          </motion.div>
          <span className="font-bold text-lg">{credits.toLocaleString()}</span>
          <motion.div
            className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center"
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.2 }}
          >
            <Plus className="w-4 h-4" />
          </motion.div>
        </div>
      </motion.button>

      {/* Purchase Modal */}
      <AnimatePresence>
        {showPurchase && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              className="bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto relative"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setShowPurchase(false);
                  setSelectedPlan(null);
                }}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="p-8 border-b border-purple-500/30">
                <div className="text-center">
                  <motion.div
                    className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4"
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  >
                    <Gem className="w-10 h-10 text-white" />
                  </motion.div>
                  <h2 className="text-4xl font-bold text-white mb-2">Purchase Sapphires</h2>
                  <p className="text-gray-300">Choose your plan and unlock unlimited experiences</p>
                  <div className="mt-4 inline-flex items-center gap-2 bg-purple-500/20 px-4 py-2 rounded-full border border-purple-500/30">
                    <Gem className="w-5 h-5 text-yellow-300" />
                    <span className="text-white font-semibold">Current Balance: {credits.toLocaleString()} Sapphires</span>
                  </div>
                </div>
              </div>

              {/* Plans Grid */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {SAPPHIRE_PLANS.map((plan) => {
                    const Icon = plan.icon;
                    const isSelected = selectedPlan?.id === plan.id;
                    const totalSapphires = plan.sapphires + plan.bonus;

                    return (
                      <motion.div
                        key={plan.id}
                        whileHover={{ scale: 1.03, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Card
                          className={`relative cursor-pointer transition-all overflow-hidden ${
                            isSelected
                              ? 'bg-gradient-to-br from-purple-600 to-pink-600 border-purple-400 shadow-2xl shadow-purple-500/50'
                              : 'bg-gray-800/50 backdrop-blur border-purple-500/30 hover:border-purple-500/50'
                          }`}
                          onClick={() => setSelectedPlan(plan)}
                        >
                          {/* Badges */}
                          {plan.popular && (
                            <div className="absolute top-3 right-3 z-10">
                              <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold">
                                🔥 POPULAR
                              </Badge>
                            </div>
                          )}
                          {plan.bestValue && (
                            <div className="absolute top-3 right-3 z-10">
                              <Badge className="bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold">
                                💰 BEST VALUE
                              </Badge>
                            </div>
                          )}

                          <CardContent className="p-6">
                            {/* Icon */}
                            <motion.div
                              className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                                isSelected
                                  ? 'bg-white/20'
                                  : 'bg-gradient-to-br from-purple-500 to-pink-500'
                              }`}
                              animate={isSelected ? {
                                rotate: [0, 360],
                                scale: [1, 1.1, 1],
                              } : {}}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                              }}
                            >
                              <Icon className="w-8 h-8 text-white" />
                            </motion.div>

                            {/* Sapphires Amount */}
                            <div className="mb-2">
                              <p className={`text-4xl font-bold ${isSelected ? 'text-white' : 'text-white'}`}>
                                {totalSapphires.toLocaleString()}
                              </p>
                              <p className={`text-sm ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>
                                Sapphires
                              </p>
                            </div>

                            {/* Bonus */}
                            {plan.bonus > 0 && (
                              <div className={`mb-3 inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                                isSelected ? 'bg-yellow-400 text-yellow-900' : 'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                <Sparkles className="w-3 h-3" />
                                +{plan.bonus} Bonus
                              </div>
                            )}

                            {/* Price */}
                            <div className="pt-3 border-t border-white/10">
                              <p className={`text-3xl font-bold ${isSelected ? 'text-white' : 'text-purple-400'}`}>
                                ${plan.price}
                              </p>
                              <p className={`text-sm ${isSelected ? 'text-white/70' : 'text-gray-500'}`}>
                                {plan.currency}
                              </p>
                            </div>

                            {/* Selected Indicator */}
                            {isSelected && (
                              <motion.div
                                className="absolute top-3 left-3 w-8 h-8 bg-white rounded-full flex items-center justify-center"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                              >
                                <Check className="w-5 h-5 text-purple-600" />
                              </motion.div>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Payment Method Selection */}
                {selectedPlan && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6"
                  >
                    <h3 className="text-xl font-bold text-white mb-4">Select Payment Method</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {PAYMENT_METHODS.map((method) => {
                        const Icon = method.icon;
                        const isSelected = selectedPayment === method.id;

                        return (
                          <motion.div
                            key={method.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Card
                              className={`cursor-pointer transition-all ${
                                isSelected
                                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 border-purple-400'
                                  : 'bg-gray-800/50 backdrop-blur border-purple-500/30 hover:border-purple-500/50'
                              }`}
                              onClick={() => setSelectedPayment(method.id)}
                            >
                              <CardContent className="p-4 flex items-center gap-3">
                                <Icon className="w-6 h-6 text-white" />
                                <span className="font-medium text-white flex-1">{method.name}</span>
                                {method.popular && !isSelected && (
                                  <Badge className="bg-green-500 text-white text-xs">Popular</Badge>
                                )}
                                {isSelected && (
                                  <Check className="w-5 h-5 text-white" />
                                )}
                              </CardContent>
                            </Card>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Purchase Button */}
                {selectedPlan && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Button
                      onClick={handlePurchase}
                      disabled={processing}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg font-bold rounded-xl shadow-2xl shadow-purple-500/50"
                    >
                      {processing ? (
                        <span className="flex items-center gap-2">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          >
                            <Zap className="w-5 h-5" />
                          </motion.div>
                          Processing Payment...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <CreditCard className="w-5 h-5" />
                          Purchase {(selectedPlan.sapphires + selectedPlan.bonus).toLocaleString()} Sapphires for ${selectedPlan.price}
                        </span>
                      )}
                    </Button>

                    {/* Security Notice */}
                    <p className="text-center text-gray-400 text-sm mt-4 flex items-center justify-center gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      Secure payment • Instant delivery • 100% safe
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}