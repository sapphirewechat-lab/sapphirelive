import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Check, 
  Crown, 
  Star, 
  Zap, 
  Sparkles,
  Video,
  MessageCircle,
  Gift,
  Users,
  TrendingUp,
  Shield
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { toast } from 'sonner';

export interface TariffPlan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  currency: string;
  duration: 'monthly' | 'yearly';
  features: string[];
  popular?: boolean;
  bestValue?: boolean;
  icon: any;
  color: string;
  discount?: number;
}

interface TariffPlansModalProps {
  onClose: () => void;
  plans?: TariffPlan[];
}

const DEFAULT_TARIFF_PLANS: TariffPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    currency: 'USD',
    duration: 'monthly',
    features: [
      '5 video calls per day',
      'Basic filters',
      'Standard support',
      'Limited messaging',
    ],
    icon: Star,
    color: 'from-gray-400 to-gray-600',
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 9.99,
    currency: 'USD',
    duration: 'monthly',
    features: [
      'Unlimited video calls',
      'HD video quality',
      'All filters & effects',
      'Priority matching',
      'Ad-free experience',
      '100 Sapphires/month',
    ],
    icon: Sparkles,
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 19.99,
    currency: 'USD',
    duration: 'monthly',
    popular: true,
    features: [
      'Everything in Basic',
      'Ultra HD video quality',
      'Premium filters & skins',
      'Top-tier agent access',
      'Advanced matching algorithm',
      '300 Sapphires/month',
      'Exclusive gifts',
      'Profile boost',
    ],
    icon: Crown,
    color: 'from-purple-400 to-pink-600',
  },
  {
    id: 'vip',
    name: 'VIP',
    price: 49.99,
    originalPrice: 59.99,
    currency: 'USD',
    duration: 'monthly',
    bestValue: true,
    discount: 17,
    features: [
      'Everything in Premium',
      '4K video quality',
      'VIP badge & profile frame',
      'Unlimited messaging',
      'Private room hosting',
      '1000 Sapphires/month',
      'Exclusive VIP events',
      'Dedicated support',
      'Custom username',
      'No waiting time',
    ],
    icon: Zap,
    color: 'from-yellow-400 to-orange-600',
  },
];

export function TariffPlansModal({ onClose, plans = DEFAULT_TARIFF_PLANS }: TariffPlansModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<TariffPlan | null>(null);
  const [processing, setProcessing] = useState(false);

  const handleSubscribe = async (plan: TariffPlan) => {
    if (plan.price === 0) {
      toast.info('You are already on the Free plan!');
      return;
    }

    setSelectedPlan(plan);
    setProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast.success('Subscription Successful!', {
      description: `You are now subscribed to ${plan.name} plan! 🎉`,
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
        className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-3xl max-w-7xl w-full border-2 border-purple-500/30 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="relative p-6 md:p-8 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500">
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
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
                  Choose Your Plan
                </h2>
                <p className="text-xl text-white/90 mb-6">
                  Unlock premium features and elevate your experience
                </p>
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  <Badge className="bg-white/20 text-white border-white/30 text-sm px-4 py-2">
                    <Video className="w-4 h-4 mr-2" />
                    HD Video Calls
                  </Badge>
                  <Badge className="bg-white/20 text-white border-white/30 text-sm px-4 py-2">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Unlimited Messaging
                  </Badge>
                  <Badge className="bg-white/20 text-white border-white/30 text-sm px-4 py-2">
                    <Gift className="w-4 h-4 mr-2" />
                    Exclusive Gifts
                  </Badge>
                  <Badge className="bg-white/20 text-white border-white/30 text-sm px-4 py-2">
                    <Shield className="w-4 h-4 mr-2" />
                    Priority Support
                  </Badge>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plans.map((plan, index) => {
                const Icon = plan.icon;
                const isSelected = selectedPlan?.id === plan.id;

                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                    className="relative"
                  >
                    <Card
                      className={`relative overflow-hidden border-2 transition-all ${
                        plan.popular
                          ? 'border-purple-500 shadow-2xl shadow-purple-500/50'
                          : plan.bestValue
                          ? 'border-yellow-500 shadow-2xl shadow-yellow-500/50'
                          : 'border-gray-700 hover:border-purple-500/50'
                      } ${isSelected ? 'ring-4 ring-purple-500' : ''}`}
                    >
                      {/* Popular/Best Value Badge */}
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

                      {/* Discount Badge */}
                      {plan.discount && (
                        <div className="absolute top-12 right-0 z-10">
                          <div className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-l-lg">
                            {plan.discount}% OFF
                          </div>
                        </div>
                      )}

                      <CardContent className="p-6">
                        {/* Icon */}
                        <div className="mb-6">
                          <div
                            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center shadow-lg`}
                          >
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                        </div>

                        {/* Plan Name */}
                        <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>

                        {/* Price */}
                        <div className="mb-6">
                          {plan.originalPrice && (
                            <p className="text-gray-500 line-through text-sm">
                              ${plan.originalPrice}/{plan.duration === 'monthly' ? 'mo' : 'yr'}
                            </p>
                          )}
                          <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                              {plan.price === 0 ? 'Free' : `$${plan.price}`}
                            </span>
                            {plan.price > 0 && (
                              <span className="text-gray-400">
                                /{plan.duration === 'monthly' ? 'month' : 'year'}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Features */}
                        <div className="space-y-3 mb-6">
                          {plan.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-gray-300">{feature}</span>
                            </div>
                          ))}
                        </div>

                        {/* Subscribe Button */}
                        <Button
                          onClick={() => handleSubscribe(plan)}
                          disabled={processing && isSelected}
                          className={`w-full ${
                            plan.popular || plan.bestValue
                              ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                              : 'bg-gray-700 hover:bg-gray-600'
                          }`}
                          size="lg"
                        >
                          {processing && isSelected ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                              Processing...
                            </>
                          ) : plan.price === 0 ? (
                            'Current Plan'
                          ) : (
                            <>
                              Subscribe Now
                              <TrendingUp className="w-4 h-4 ml-2" />
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="mt-8 p-6 bg-gray-800/50 rounded-2xl border border-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">100%</div>
                  <p className="text-gray-400 text-sm">Secure Payments</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">24/7</div>
                  <p className="text-gray-400 text-sm">Customer Support</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">30 Days</div>
                  <p className="text-gray-400 text-sm">Money Back Guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
