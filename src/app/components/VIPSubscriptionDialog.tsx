import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Crown, Check, X, Sparkles, Zap, Shield, Star, 
  TrendingUp, Gift, Heart, Eye, Filter, Palette
} from 'lucide-react';
import { 
  vipSubscriptionService, 
  VIPTier, 
  VIPTierConfig 
} from '../services/vipSubscriptionService';
import { countryPricingService } from '../services/countryPricing';
import { toast } from 'sonner';

interface VIPSubscriptionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentTier?: VIPTier;
  onSubscribe?: (tier: VIPTier, billingCycle: 'monthly' | 'yearly') => void;
}

export function VIPSubscriptionDialog({
  open,
  onOpenChange,
  currentTier = 'free',
  onSubscribe
}: VIPSubscriptionDialogProps) {
  const [selectedTier, setSelectedTier] = useState<VIPTier | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [showComparison, setShowComparison] = useState(false);

  const config = countryPricingService.getConfig();
  const allTiers = vipSubscriptionService.getAllTiers();
  const formatPrice = countryPricingService.formatPrice.bind(countryPricingService);

  const calculateLocalPrice = (tier: VIPTierConfig, cycle: 'monthly' | 'yearly') => {
    const usdPrice = cycle === 'monthly' ? tier.monthlyPrice : tier.yearlyPrice;
    return Math.round(usdPrice * config.conversionRate);
  };

  const getBenefitIcon = (benefitId: string) => {
    const icons: Record<string, JSX.Element> = {
      priority_matching: <Zap className="w-4 h-4" />,
      no_ads: <X className="w-4 h-4" />,
      exclusive_gifts: <Gift className="w-4 h-4" />,
      profile_badge: <Crown className="w-4 h-4" />,
      purchase_discount: <TrendingUp className="w-4 h-4" />,
      monthly_diamonds: <Sparkles className="w-4 h-4" />,
      priority_support: <Shield className="w-4 h-4" />,
      advanced_filters: <Filter className="w-4 h-4" />,
      custom_themes: <Palette className="w-4 h-4" />,
      invisible_mode: <Eye className="w-4 h-4" />,
      profile_views: <Eye className="w-4 h-4" />,
      who_liked_me: <Heart className="w-4 h-4" />,
    };
    return icons[benefitId] || <Star className="w-4 h-4" />;
  };

  const handleSubscribe = () => {
    if (!selectedTier) return;
    
    onSubscribe?.(selectedTier, billingCycle);
    toast.success(`Subscribed to ${selectedTier.toUpperCase()} VIP!`);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl max-h-[95vh] overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 border-2 border-purple-500/50 p-0">
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-3xl font-black flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-600 to-orange-600 flex items-center justify-center">
                <Crown className="w-7 h-7 text-white" />
              </div>
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                VIP Membership
              </span>
            </DialogTitle>
            
            {currentTier !== 'free' && (
              <Badge className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white">
                Current: {currentTier.toUpperCase()} {vipSubscriptionService.getTierConfig(currentTier).icon}
              </Badge>
            )}
          </div>
        </DialogHeader>

        <div className="px-6">
          {/* Billing Cycle Toggle */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <Button
              variant={billingCycle === 'monthly' ? 'default' : 'outline'}
              onClick={() => setBillingCycle('monthly')}
              className={billingCycle === 'monthly' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : ''}
            >
              Monthly
            </Button>
            <Button
              variant={billingCycle === 'yearly' ? 'default' : 'outline'}
              onClick={() => setBillingCycle('yearly')}
              className={billingCycle === 'yearly' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : ''}
            >
              Yearly
              <Badge className="ml-2 bg-green-500">Save 17%</Badge>
            </Button>
          </div>

          {/* Tier Cards */}
          <div className="overflow-y-auto max-h-[calc(95vh-250px)] pr-2 custom-scrollbar pb-6">
            <Tabs defaultValue="plans" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="plans">Choose Plan</TabsTrigger>
                <TabsTrigger value="comparison">Compare Features</TabsTrigger>
              </TabsList>

              <TabsContent value="plans">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {allTiers.filter(t => t.tier !== 'free').map((tier) => {
                    const isSelected = selectedTier === tier.tier;
                    const isCurrent = currentTier === tier.tier;
                    const localPrice = calculateLocalPrice(tier, billingCycle);

                    return (
                      <motion.div
                        key={tier.tier}
                        whileHover={{ scale: 1.02, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Card
                          className={`
                            cursor-pointer transition-all relative overflow-hidden
                            ${isSelected 
                              ? 'border-2 shadow-lg shadow-purple-500/50' 
                              : 'border hover:border-purple-500/50'
                            }
                            ${isCurrent ? 'border-2 border-green-500' : ''}
                          `}
                          style={{
                            borderColor: isSelected ? tier.color : undefined,
                            background: `linear-gradient(135deg, ${tier.gradientFrom}15, ${tier.gradientTo}15)`,
                          }}
                          onClick={() => setSelectedTier(tier.tier)}
                        >
                          {/* Best Value Badge */}
                          {tier.tier === 'gold' && (
                            <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                              MOST POPULAR
                            </div>
                          )}

                          <CardContent className="p-6">
                            {/* Tier Header */}
                            <div className="text-center mb-4">
                              <div className="text-5xl mb-2">{tier.icon}</div>
                              <h3 className="text-2xl font-black text-white mb-1">
                                {tier.displayName}
                              </h3>
                              <p className="text-gray-400 text-sm">
                                Unlock exclusive benefits
                              </p>
                            </div>

                            {/* Price */}
                            <div className="text-center mb-6">
                              <div className="text-4xl font-black mb-1" style={{ color: tier.color }}>
                                {formatPrice(localPrice)}
                              </div>
                              <p className="text-gray-400 text-sm">
                                per {billingCycle === 'monthly' ? 'month' : 'year'}
                              </p>
                              {billingCycle === 'yearly' && (
                                <p className="text-green-400 text-xs mt-1">
                                  Save {tier.yearlyDiscount}% with yearly
                                </p>
                              )}
                            </div>

                            {/* Key Features */}
                            <div className="space-y-2 mb-6">
                              {tier.features.monthlyDiamonds > 0 && (
                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                  <Sparkles className="w-4 h-4 text-yellow-400" />
                                  <span>{tier.features.monthlyDiamonds} diamonds/month</span>
                                </div>
                              )}
                              {tier.features.purchaseDiscount > 0 && (
                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                  <TrendingUp className="w-4 h-4 text-green-400" />
                                  <span>{tier.features.purchaseDiscount}% discount on purchases</span>
                                </div>
                              )}
                              {tier.features.priorityMatching && (
                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                  <Zap className="w-4 h-4 text-purple-400" />
                                  <span>Priority matching</span>
                                </div>
                              )}
                              {tier.features.noAds && (
                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                  <Check className="w-4 h-4 text-blue-400" />
                                  <span>Ad-free experience</span>
                                </div>
                              )}
                              {tier.features.exclusiveGifts && (
                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                  <Gift className="w-4 h-4 text-pink-400" />
                                  <span>Exclusive VIP gifts</span>
                                </div>
                              )}
                            </div>

                            {/* Subscribe Button */}
                            {isCurrent ? (
                              <Button
                                disabled
                                className="w-full bg-green-600 hover:bg-green-600"
                              >
                                <Check className="w-4 h-4 mr-2" />
                                Current Plan
                              </Button>
                            ) : (
                              <Button
                                onClick={() => setSelectedTier(tier.tier)}
                                className="w-full"
                                style={{
                                  background: `linear-gradient(to right, ${tier.gradientFrom}, ${tier.gradientTo})`,
                                }}
                              >
                                {isSelected ? 'Selected' : 'Choose Plan'}
                              </Button>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </TabsContent>

              <TabsContent value="comparison">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-700">
                        <th className="text-left p-4 text-white">Feature</th>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <th key={tier.tier} className="text-center p-4">
                            <div className="text-2xl mb-1">{tier.icon}</div>
                            <div className="text-sm text-white font-bold">{tier.name}</div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {/* Monthly Diamonds */}
                      <tr className="border-b border-gray-800">
                        <td className="p-4 text-gray-300">Monthly Diamonds</td>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <td key={tier.tier} className="text-center p-4 text-white">
                            {tier.features.monthlyDiamonds || '—'}
                          </td>
                        ))}
                      </tr>
                      
                      {/* Purchase Discount */}
                      <tr className="border-b border-gray-800">
                        <td className="p-4 text-gray-300">Purchase Discount</td>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <td key={tier.tier} className="text-center p-4 text-white">
                            {tier.features.purchaseDiscount}%
                          </td>
                        ))}
                      </tr>

                      {/* No Ads */}
                      <tr className="border-b border-gray-800">
                        <td className="p-4 text-gray-300">Ad-Free</td>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <td key={tier.tier} className="text-center p-4">
                            {tier.features.noAds ? (
                              <Check className="w-5 h-5 text-green-400 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-400 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>

                      {/* Priority Matching */}
                      <tr className="border-b border-gray-800">
                        <td className="p-4 text-gray-300">Priority Matching</td>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <td key={tier.tier} className="text-center p-4">
                            {tier.features.priorityMatching ? (
                              <Check className="w-5 h-5 text-green-400 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-400 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>

                      {/* Video Quality */}
                      <tr className="border-b border-gray-800">
                        <td className="p-4 text-gray-300">Video Quality</td>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <td key={tier.tier} className="text-center p-4 text-white">
                            {tier.features.videoQuality}
                          </td>
                        ))}
                      </tr>

                      {/* Concurrent Calls */}
                      <tr className="border-b border-gray-800">
                        <td className="p-4 text-gray-300">Concurrent Calls</td>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <td key={tier.tier} className="text-center p-4 text-white">
                            {tier.features.concurrentCalls}
                          </td>
                        ))}
                      </tr>

                      {/* Advanced Features */}
                      <tr className="border-b border-gray-800">
                        <td className="p-4 text-gray-300">Advanced Filters</td>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <td key={tier.tier} className="text-center p-4">
                            {tier.features.advancedFilters ? (
                              <Check className="w-5 h-5 text-green-400 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-400 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>

                      <tr className="border-b border-gray-800">
                        <td className="p-4 text-gray-300">Invisible Mode</td>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <td key={tier.tier} className="text-center p-4">
                            {tier.features.invisibleMode ? (
                              <Check className="w-5 h-5 text-green-400 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-400 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>

                      <tr>
                        <td className="p-4 text-gray-300">Custom Themes</td>
                        {allTiers.filter(t => t.tier !== 'free').map(tier => (
                          <td key={tier.tier} className="text-center p-4">
                            {tier.features.customThemes ? (
                              <Check className="w-5 h-5 text-green-400 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-400 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Footer */}
        {selectedTier && currentTier !== selectedTier && (
          <div className="border-t border-gray-700 p-6 bg-gray-900/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-bold">
                  {vipSubscriptionService.getTierConfig(selectedTier).displayName}
                </p>
                <p className="text-sm text-gray-400">
                  {formatPrice(calculateLocalPrice(vipSubscriptionService.getTierConfig(selectedTier), billingCycle))} / {billingCycle === 'monthly' ? 'month' : 'year'}
                </p>
              </div>
              <Button
                onClick={handleSubscribe}
                className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 px-8"
              >
                <Crown className="w-4 h-4 mr-2" />
                Subscribe Now
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
