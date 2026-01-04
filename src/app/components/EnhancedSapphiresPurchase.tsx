import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gem, 
  X, 
  CreditCard, 
  Smartphone, 
  Building, 
  Zap, 
  Crown, 
  Star, 
  Sparkles,
  Check,
  Shield,
  Lock,
  TrendingUp,
  Gift,
  ArrowRight,
  Percent,
  Clock
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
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
  color: string;
  savings?: number;
  pricePerSapphire?: number;
}

const SAPPHIRE_PLANS: SapphirePlan[] = [
  {
    id: 'starter',
    sapphires: 100,
    price: 4.99,
    currency: 'USD',
    bonus: 0,
    icon: Gem,
    color: 'from-gray-400 to-gray-600',
    pricePerSapphire: 0.0499,
  },
  {
    id: 'basic',
    sapphires: 500,
    price: 19.99,
    currency: 'USD',
    bonus: 50,
    icon: Star,
    color: 'from-blue-400 to-blue-600',
    pricePerSapphire: 0.0363,
    savings: 27,
  },
  {
    id: 'popular',
    sapphires: 1000,
    price: 34.99,
    currency: 'USD',
    bonus: 150,
    popular: true,
    icon: Sparkles,
    color: 'from-purple-400 to-pink-600',
    pricePerSapphire: 0.0304,
    savings: 39,
  },
  {
    id: 'premium',
    sapphires: 2500,
    price: 79.99,
    currency: 'USD',
    bonus: 500,
    bestValue: true,
    icon: Crown,
    color: 'from-yellow-400 to-orange-600',
    pricePerSapphire: 0.0267,
    savings: 47,
  },
  {
    id: 'vip',
    sapphires: 5000,
    price: 149.99,
    currency: 'USD',
    bonus: 1500,
    icon: Zap,
    color: 'from-pink-500 to-purple-600',
    pricePerSapphire: 0.0231,
    savings: 54,
  },
  {
    id: 'mega',
    sapphires: 10000,
    price: 249.99,
    currency: 'USD',
    bonus: 3000,
    bestValue: true,
    icon: Crown,
    color: 'from-indigo-500 to-purple-700',
    pricePerSapphire: 0.0192,
    savings: 62,
  },
];

const PAYMENT_METHODS = [
  { 
    id: 'instamojo', 
    name: 'Instamojo', 
    icon: CreditCard, 
    description: 'Cards, UPI, Wallets',
    popular: true,
    logo: '💳'
  },
  { 
    id: 'razorpay', 
    name: 'Razorpay', 
    icon: Smartphone, 
    description: 'UPI, Cards, NetBanking',
    logo: '💰'
  },
  { 
    id: 'paytm', 
    name: 'Paytm', 
    icon: Smartphone, 
    description: 'Wallet, UPI, Cards',
    logo: '📱'
  },
  { 
    id: 'stripe', 
    name: 'Stripe', 
    icon: CreditCard, 
    description: 'International Cards',
    logo: '🌐'
  },
];

interface EnhancedSapphiresPurchaseProps {
  onClose: () => void;
  userId: string;
}

export function EnhancedSapphiresPurchase({ onClose, userId }: EnhancedSapphiresPurchaseProps) {
  const [step, setStep] = useState<'select-plan' | 'payment-method' | 'processing'>('select-plan');
  const [selectedPlan, setSelectedPlan] = useState<SapphirePlan | null>(null);
  const [selectedPayment, setSelectedPayment] = useState('instamojo');
  const [processing, setProcessing] = useState(false);
  const { credits, addCredits } = useCredits();

  const handlePlanSelect = (plan: SapphirePlan) => {
    setSelectedPlan(plan);
    setStep('payment-method');
  };

  const handlePayment = async () => {
    if (!selectedPlan) return;

    setProcessing(true);
    setStep('processing');

    // Create transaction record
    const transactionId = `TXN${Date.now()}`;
    const totalSapphires = selectedPlan.sapphires + selectedPlan.bonus;

    const transaction = {
      id: transactionId,
      userId,
      type: 'sapphire_purchase',
      planId: selectedPlan.id,
      sapphires: selectedPlan.sapphires,
      bonus: selectedPlan.bonus,
      totalSapphires,
      amount: selectedPlan.price,
      currency: selectedPlan.currency,
      paymentMethod: selectedPayment,
      paymentGateway: selectedPayment,
      timestamp: new Date().toISOString(),
      status: 'pending',
      paymentUrl: null,
    };

    // Store pending transaction
    const transactions = JSON.parse(localStorage.getItem('sapphire_transactions') || '[]');
    transactions.unshift(transaction);
    localStorage.setItem('sapphire_transactions', JSON.stringify(transactions));

    // Notify admin about new purchase attempt
    const adminNotifications = JSON.parse(localStorage.getItem('admin_notifications') || '[]');
    adminNotifications.unshift({
      id: `notif_${Date.now()}`,
      type: 'payment_initiated',
      title: 'New Sapphire Purchase',
      message: `User initiated purchase of ${totalSapphires} Sapphires for $${selectedPlan.price}`,
      transactionId,
      userId,
      timestamp: new Date().toISOString(),
      read: false,
    });
    localStorage.setItem('admin_notifications', JSON.stringify(adminNotifications));

    toast.loading('Redirecting to payment gateway...', { id: 'payment-redirect' });

    // Simulate payment gateway redirect (In production, this would be actual gateway URL)
    setTimeout(() => {
      // Generate payment gateway URL
      const paymentUrl = generatePaymentGatewayUrl(transaction, selectedPayment);
      
      // Store payment URL
      transaction.paymentUrl = paymentUrl;
      localStorage.setItem('sapphire_transactions', JSON.stringify(transactions));

      toast.dismiss('payment-redirect');
      
      // Simulate payment gateway page
      simulatePaymentGateway(transaction);
    }, 2000);
  };

  const generatePaymentGatewayUrl = (transaction: any, gateway: string) => {
    // In production, this would call your backend to create payment link
    const baseUrls: Record<string, string> = {
      instamojo: 'https://www.instamojo.com/pay/',
      razorpay: 'https://razorpay.com/payment-link/',
      paytm: 'https://paytm.com/checkout/',
      stripe: 'https://checkout.stripe.com/',
    };

    return `${baseUrls[gateway]}${transaction.id}?amount=${transaction.amount}&purpose=Sapphires+Purchase`;
  };

  const simulatePaymentGateway = (transaction: any) => {
    // Open payment gateway simulation
    toast.success('Opening payment gateway...', { duration: 2000 });

    setTimeout(() => {
      // Simulate successful payment
      handlePaymentSuccess(transaction);
    }, 3000);
  };

  const handlePaymentSuccess = (transaction: any) => {
    // Update transaction status
    const transactions = JSON.parse(localStorage.getItem('sapphire_transactions') || '[]');
    const updatedTransactions = transactions.map((t: any) => 
      t.id === transaction.id ? { ...t, status: 'completed', completedAt: new Date().toISOString() } : t
    );
    localStorage.setItem('sapphire_transactions', JSON.stringify(updatedTransactions));

    // Credit sapphires
    addCredits(transaction.totalSapphires);

    // Notify user
    const userNotifications = JSON.parse(localStorage.getItem(`user_notifications_${userId}`) || '[]');
    userNotifications.unshift({
      id: `notif_${Date.now()}`,
      type: 'payment_success',
      title: 'Payment Successful! 🎉',
      message: `${transaction.totalSapphires.toLocaleString()} Sapphires have been credited to your account`,
      transactionId: transaction.id,
      timestamp: new Date().toISOString(),
      read: false,
    });
    localStorage.setItem(`user_notifications_${userId}`, JSON.stringify(userNotifications));

    // Notify admin
    const adminNotifications = JSON.parse(localStorage.getItem('admin_notifications') || '[]');
    adminNotifications.unshift({
      id: `notif_${Date.now()}`,
      type: 'payment_completed',
      title: 'Payment Completed',
      message: `User successfully purchased ${transaction.totalSapphires} Sapphires for $${transaction.amount}`,
      transactionId: transaction.id,
      userId,
      amount: transaction.amount,
      timestamp: new Date().toISOString(),
      read: false,
    });
    localStorage.setItem('admin_notifications', JSON.stringify(adminNotifications));

    // Show success
    toast.success('Payment Successful!', {
      description: `${transaction.totalSapphires.toLocaleString()} Sapphires credited to your account! 💎`,
      duration: 5000,
    });

    setProcessing(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 rounded-3xl w-full max-w-[65vw] md:max-w-[65vw] max-h-[85vh] border-2 border-purple-500/30 shadow-2xl overflow-hidden flex flex-col"
          style={{ maxWidth: '65vw' }}
        >
          {/* Header */}
          <div className="relative p-6 md:p-8 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 overflow-hidden flex-shrink-0">
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
                backgroundSize: '50px 50px',
              }}
            />
            
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all z-10"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="relative z-10">
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-3 mb-4">
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  >
                    <Gem className="w-16 h-16 text-yellow-300" />
                  </motion.div>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
                  Purchase Sapphires
                </h2>
                <p className="text-xl text-white/90 mb-4">
                  Power up your experience with Sapphires
                </p>
                
                {/* Current Balance */}
                <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                  <Gem className="w-6 h-6 text-yellow-300" />
                  <div className="text-left">
                    <p className="text-xs text-white/70">Current Balance</p>
                    <p className="text-2xl font-bold text-white">{credits.toLocaleString()}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar-slim flex-1">
            {/* Step Indicator */}
            <div className="mb-8">
              <div className="flex items-center justify-center gap-4">
                <div className={`flex items-center gap-2 ${step === 'select-plan' ? 'text-purple-400' : step === 'payment-method' || step === 'processing' ? 'text-green-400' : 'text-gray-500'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'select-plan' ? 'bg-purple-500' : step === 'payment-method' || step === 'processing' ? 'bg-green-500' : 'bg-gray-700'}`}>
                    {step === 'payment-method' || step === 'processing' ? <Check className="w-5 h-5 text-white" /> : '1'}
                  </div>
                  <span className="text-sm font-medium hidden md:block">Select Plan</span>
                </div>
                <div className="w-12 h-0.5 bg-gray-700"></div>
                <div className={`flex items-center gap-2 ${step === 'payment-method' ? 'text-purple-400' : step === 'processing' ? 'text-green-400' : 'text-gray-500'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'payment-method' ? 'bg-purple-500' : step === 'processing' ? 'bg-green-500' : 'bg-gray-700'}`}>
                    {step === 'processing' ? <Check className="w-5 h-5 text-white" /> : '2'}
                  </div>
                  <span className="text-sm font-medium hidden md:block">Payment Method</span>
                </div>
                <div className="w-12 h-0.5 bg-gray-700"></div>
                <div className={`flex items-center gap-2 ${step === 'processing' ? 'text-purple-400' : 'text-gray-500'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'processing' ? 'bg-purple-500' : 'bg-gray-700'}`}>
                    3
                  </div>
                  <span className="text-sm font-medium hidden md:block">Complete</span>
                </div>
              </div>
            </div>

            {/* Step 1: Select Plan */}
            {step === 'select-plan' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="mb-6 text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Choose Your Package</h3>
                  <p className="text-gray-400">Select the perfect Sapphire package for your needs</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {SAPPHIRE_PLANS.map((plan, index) => {
                    const Icon = plan.icon;
                    const totalSapphires = plan.sapphires + plan.bonus;

                    return (
                      <motion.div
                        key={plan.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="relative"
                      >
                        <Card
                          className={`relative overflow-hidden border-2 transition-all cursor-pointer ${
                            plan.popular
                              ? 'border-purple-500 shadow-2xl shadow-purple-500/50'
                              : plan.bestValue
                              ? 'border-yellow-500 shadow-2xl shadow-yellow-500/50'
                              : 'border-gray-700 hover:border-purple-500/50'
                          }`}
                          onClick={() => handlePlanSelect(plan)}
                        >
                          {/* Badge */}
                          {(plan.popular || plan.bestValue) && (
                            <div className="absolute top-0 right-0 z-10">
                              <div
                                className={`${
                                  plan.popular
                                    ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                                    : 'bg-gradient-to-r from-yellow-500 to-orange-500'
                                } text-white text-xs font-bold px-4 py-1 rounded-bl-lg rounded-tr-2xl`}
                              >
                                {plan.popular ? '🔥 POPULAR' : '⭐ BEST VALUE'}
                              </div>
                            </div>
                          )}

                          {/* Savings Badge */}
                          {plan.savings && (
                            <div className="absolute top-12 right-0 z-10">
                              <div className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-l-lg flex items-center gap-1">
                                <Percent className="w-3 h-3" />
                                Save {plan.savings}%
                              </div>
                            </div>
                          )}

                          <CardContent className="p-6">
                            {/* Icon */}
                            <div className="mb-4">
                              <div
                                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center shadow-lg mx-auto`}
                              >
                                <Icon className="w-8 h-8 text-white" />
                              </div>
                            </div>

                            {/* Sapphires */}
                            <div className="text-center mb-4">
                              <div className="flex items-baseline justify-center gap-2 mb-2">
                                <Gem className="w-5 h-5 text-yellow-400" />
                                <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                  {plan.sapphires.toLocaleString()}
                                </span>
                              </div>
                              {plan.bonus > 0 && (
                                <div className="flex items-center justify-center gap-2">
                                  <Gift className="w-4 h-4 text-green-400" />
                                  <Badge className="bg-green-500 text-white">
                                    +{plan.bonus} Bonus
                                  </Badge>
                                </div>
                              )}
                              <p className="text-sm text-gray-400 mt-2">
                                Total: {totalSapphires.toLocaleString()} Sapphires
                              </p>
                            </div>

                            {/* Price */}
                            <div className="text-center mb-4">
                              <div className="text-4xl font-bold text-white mb-1">
                                ${plan.price}
                              </div>
                              {plan.pricePerSapphire && (
                                <p className="text-xs text-gray-500">
                                  ${plan.pricePerSapphire.toFixed(4)} per Sapphire
                                </p>
                              )}
                            </div>

                            {/* Button */}
                            <Button
                              className={`w-full ${
                                plan.popular || plan.bestValue
                                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                                  : 'bg-gray-700 hover:bg-gray-600'
                              }`}
                              size="lg"
                            >
                              Select Package
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Trust Badges */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                    <Shield className="w-8 h-8 text-green-400" />
                    <div>
                      <p className="font-semibold text-white">Secure Payments</p>
                      <p className="text-xs text-gray-400">SSL Encrypted</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                    <Zap className="w-8 h-8 text-yellow-400" />
                    <div>
                      <p className="font-semibold text-white">Instant Delivery</p>
                      <p className="text-xs text-gray-400">Credits in seconds</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                    <Lock className="w-8 h-8 text-blue-400" />
                    <div>
                      <p className="font-semibold text-white">100% Safe</p>
                      <p className="text-xs text-gray-400">Trusted by thousands</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Payment Method */}
            {step === 'payment-method' && selectedPlan && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="mb-6">
                  <Button
                    variant="ghost"
                    onClick={() => setStep('select-plan')}
                    className="text-gray-400 hover:text-white mb-4"
                  >
                    ← Back to Plans
                  </Button>
                  <h3 className="text-2xl font-bold text-white mb-2">Select Payment Method</h3>
                  <p className="text-gray-400">Choose your preferred payment gateway</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Payment Methods */}
                  <div className="lg:col-span-2">
                    <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
                      <div className="space-y-4">
                        {PAYMENT_METHODS.map((method) => (
                          <motion.div
                            key={method.id}
                            whileHover={{ scale: 1.02 }}
                            className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${
                              selectedPayment === method.id
                                ? 'border-purple-500 bg-purple-500/10'
                                : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                            }`}
                            onClick={() => setSelectedPayment(method.id)}
                          >
                            <div className="flex items-center gap-4">
                              <RadioGroupItem value={method.id} id={method.id} />
                              <div className="text-4xl">{method.logo}</div>
                              <div className="flex-1">
                                <Label htmlFor={method.id} className="text-lg font-semibold text-white cursor-pointer">
                                  {method.name}
                                </Label>
                                <p className="text-sm text-gray-400">{method.description}</p>
                              </div>
                              {method.popular && (
                                <Badge className="bg-purple-500">Popular</Badge>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Order Summary */}
                  <div className="lg:col-span-1">
                    <Card className="border-2 border-purple-500/30 bg-gray-800/50 sticky top-4">
                      <CardContent className="p-6">
                        <h4 className="text-lg font-bold text-white mb-4">Order Summary</h4>
                        
                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between text-gray-300">
                            <span>Sapphires</span>
                            <span className="font-semibold">{selectedPlan.sapphires.toLocaleString()}</span>
                          </div>
                          {selectedPlan.bonus > 0 && (
                            <div className="flex items-center justify-between text-green-400">
                              <span className="flex items-center gap-1">
                                <Gift className="w-4 h-4" />
                                Bonus
                              </span>
                              <span className="font-semibold">+{selectedPlan.bonus.toLocaleString()}</span>
                            </div>
                          )}
                          <div className="h-px bg-gray-700"></div>
                          <div className="flex items-center justify-between text-white text-lg">
                            <span className="font-bold">Total Sapphires</span>
                            <div className="flex items-center gap-2">
                              <Gem className="w-5 h-5 text-yellow-400" />
                              <span className="font-bold">{(selectedPlan.sapphires + selectedPlan.bonus).toLocaleString()}</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-3 bg-purple-500/20 rounded-lg mb-4">
                          <div className="flex items-center justify-between text-white">
                            <span className="text-lg font-semibold">Amount to Pay</span>
                            <span className="text-2xl font-bold">${selectedPlan.price}</span>
                          </div>
                        </div>

                        <Button
                          onClick={handlePayment}
                          disabled={processing}
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                          size="lg"
                        >
                          {processing ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                              Processing...
                            </>
                          ) : (
                            <>
                              Proceed to Payment
                              <ArrowRight className="w-5 h-5 ml-2" />
                            </>
                          )}
                        </Button>

                        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                          <Lock className="w-3 h-3" />
                          <span>Secure SSL encrypted payment</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Processing */}
            {step === 'processing' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                >
                  <Gem className="w-12 h-12 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Processing Payment...</h3>
                <p className="text-gray-400 mb-6">Please wait while we process your transaction</p>
                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-5 h-5 text-purple-400 animate-pulse" />
                  <span className="text-purple-400">This may take a few moments</span>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}