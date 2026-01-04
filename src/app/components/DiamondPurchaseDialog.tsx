import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Check, Sparkles, Crown, Zap } from 'lucide-react';
import { countryPricingService } from '../services/countryPricingService';
import { vipSubscriptionService } from '../services/vipSubscriptionService';
import { integrationService } from '../services/integrationService';
import { toast } from 'sonner';

interface DiamondPurchaseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPurchase?: (packageId: string, amount: number) => void;
  userId?: string;
  countryCode?: string;
}

export function DiamondPurchaseDialog({ 
  open, 
  onOpenChange, 
  onPurchase,
  userId = 'user_001',
  countryCode = 'US'
}: DiamondPurchaseDialogProps) {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const packages = countryPricingService.getDiamondPackages(countryCode);
  const discount = vipSubscriptionService.getPurchaseDiscount(userId);

  const handlePurchase = async () => {
    if (!selectedPackage) {
      toast.error('Please select a package');
      return;
    }

    setProcessing(true);

    try {
      const pkg = packages.find(p => p.id === selectedPackage);
      if (!pkg) throw new Error('Package not found');

      // Calculate final amount with discount
      const bonusDiamonds = Math.floor(pkg.diamonds * (discount / 100));
      const totalDiamonds = pkg.diamonds + bonusDiamonds;

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Process purchase through integration service
      integrationService.processDiamondPurchase(
        userId,
        pkg.id,
        totalDiamonds,
        `ORDER_${Date.now()}`
      );

      toast.success(`Successfully purchased ${totalDiamonds.toLocaleString()} diamonds!`, {
        description: discount > 0 ? `Includes ${bonusDiamonds} VIP bonus diamonds` : undefined,
      });

      if (onPurchase) {
        onPurchase(pkg.id, totalDiamonds);
      }

      onOpenChange(false);
      setSelectedPackage(null);
    } catch (error) {
      toast.error('Purchase failed', {
        description: 'Please try again or contact support',
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900 border-purple-500/50">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-white flex items-center gap-2">
            💎 Buy Diamonds
            {discount > 0 && (
              <Badge className="bg-gradient-to-r from-yellow-600 to-orange-600">
                <Crown className="w-3 h-3 mr-1" />
                {discount}% VIP Discount
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Packages Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {packages.map(pkg => {
              const bonusDiamonds = Math.floor(pkg.diamonds * (discount / 100));
              const totalDiamonds = pkg.diamonds + bonusDiamonds;
              const isSelected = selectedPackage === pkg.id;

              return (
                <Card 
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`
                    cursor-pointer transition-all border-2
                    ${isSelected 
                      ? 'border-purple-500 bg-gradient-to-br from-purple-900/30 to-pink-900/30 scale-105' 
                      : 'border-gray-700 hover:border-purple-500/50 bg-gray-800/50'
                    }
                    ${pkg.popular ? 'ring-2 ring-yellow-500/50' : ''}
                  `}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-yellow-600 to-orange-600">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Popular
                      </Badge>
                    </div>
                  )}
                  {pkg.bestValue && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-green-600 to-emerald-600">
                        <Zap className="w-3 h-3 mr-1" />
                        Best Value
                      </Badge>
                    </div>
                  )}

                  <CardContent className="p-4 text-center">
                    {/* Diamond Amount */}
                    <div className="mb-3">
                      <p className="text-3xl font-black text-white mb-1">
                        💎 {pkg.diamonds.toLocaleString()}
                      </p>
                      {bonusDiamonds > 0 && (
                        <p className="text-xs text-yellow-400 font-bold">
                          +{bonusDiamonds.toLocaleString()} VIP Bonus
                        </p>
                      )}
                      {pkg.bonus > 0 && (
                        <p className="text-xs text-green-400">
                          +{pkg.bonus.toLocaleString()} Bonus
                        </p>
                      )}
                    </div>

                    {/* Price */}
                    <div className="space-y-1">
                      <p className="text-2xl font-black text-purple-400">
                        {pkg.currency} {pkg.price.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-400">
                        {(pkg.price / totalDiamonds).toFixed(4)} per diamond
                      </p>
                    </div>

                    {/* Selection Indicator */}
                    {isSelected && (
                      <div className="mt-3">
                        <div className="w-8 h-8 rounded-full bg-purple-600 mx-auto flex items-center justify-center">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Payment Methods */}
          <Card className="border-cyan-500/30 bg-gray-800/50">
            <CardContent className="p-4">
              <p className="text-sm text-gray-400 mb-3">Available Payment Methods:</p>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {['💳 Card', '💰 PayPal', '🏦 Bank', '📱 UPI', '💵 Wallet', '🌐 Crypto'].map(method => (
                  <div key={method} className="text-center p-2 rounded bg-gray-700/50 text-xs text-white">
                    {method}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* VIP Benefits Notice */}
          {discount === 0 && (
            <Card className="border-yellow-500/30 bg-gradient-to-r from-yellow-900/20 to-orange-900/20">
              <CardContent className="p-4 flex items-center gap-3">
                <Crown className="w-8 h-8 text-yellow-400 flex-shrink-0" />
                <div>
                  <p className="text-white font-bold">Become VIP to save more!</p>
                  <p className="text-sm text-gray-400">
                    VIP members get up to 30% bonus diamonds on every purchase
                  </p>
                </div>
                <Button variant="outline" className="ml-auto">
                  View VIP
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Purchase Button */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePurchase}
              disabled={!selectedPackage || processing}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {processing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Purchase Now
                </>
              )}
            </Button>
          </div>

          {/* Security Notice */}
          <p className="text-xs text-center text-gray-500">
            🔒 Secure payment powered by industry-standard encryption
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
