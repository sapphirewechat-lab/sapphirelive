import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AlertCircle, Coins, CreditCard, X, Zap } from 'lucide-react';
import { useCredits } from '../contexts/CreditsContext';

export function LowCreditAlert() {
  const { credits, addCredits, showLowCreditAlert, setShowLowCreditAlert } = useCredits();
  const [isProcessing, setIsProcessing] = useState(false);

  const quickRechargeOptions = [
    { amount: 100, price: 10, popular: false },
    { amount: 250, price: 22, popular: true },
    { amount: 500, price: 40, popular: false },
  ];

  const handleQuickRecharge = async (amount: number, price: number) => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    addCredits(amount);
    setIsProcessing(false);
    setShowLowCreditAlert(false);
  };

  if (!showLowCreditAlert) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-2xl border-yellow-500/50">
        <CardHeader className="relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowLowCreditAlert(false)}
            className="absolute right-4 top-4"
          >
            <X className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Low Credit Alert</CardTitle>
              <CardDescription>
                Your current balance: <span className="font-bold text-yellow-600">{credits} credits</span>
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              You're running low on credits! Recharge now to continue enjoying seamless video calls and live streams.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-600" />
              Quick Recharge Options
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {quickRechargeOptions.map((option) => (
                <button
                  key={option.amount}
                  onClick={() => handleQuickRecharge(option.amount, option.price)}
                  disabled={isProcessing}
                  className={`relative p-6 border-2 rounded-xl hover:border-blue-500 transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                    option.popular
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {option.popular && (
                    <Badge className="absolute -top-2 -right-2 bg-blue-600">
                      Popular
                    </Badge>
                  )}
                  <div className="flex flex-col items-center gap-2">
                    <Coins className={`w-8 h-8 ${option.popular ? 'text-blue-600' : 'text-gray-600'}`} />
                    <p className="text-3xl font-bold">{option.amount}</p>
                    <p className="text-sm text-gray-600">Credits</p>
                    <div className="mt-2 pt-2 border-t w-full text-center">
                      <p className="text-2xl font-bold text-green-600">${option.price}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setShowLowCreditAlert(false)}
            >
              Remind Me Later
            </Button>
            <Button
              onClick={() => {
                setShowLowCreditAlert(false);
                // Navigate to full recharge page
              }}
            >
              <CreditCard className="w-4 h-4 mr-2" />
              View All Plans
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
