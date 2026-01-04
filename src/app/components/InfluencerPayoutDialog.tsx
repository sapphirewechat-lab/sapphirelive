import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { 
  Wallet, DollarSign, Check, AlertCircle, TrendingUp,
  Clock, Shield, ChevronRight, Info
} from 'lucide-react';
import { countryPricingService, PayoutMethod } from '../services/countryPricing';
import { toast } from 'sonner';

interface InfluencerPayoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  availableBalance: number; // In local currency
  onPayoutRequest?: (amount: number, method: PayoutMethod, details: Record<string, string>) => void;
}

export function InfluencerPayoutDialog({ 
  open, 
  onOpenChange, 
  availableBalance,
  onPayoutRequest 
}: InfluencerPayoutDialogProps) {
  const [step, setStep] = useState<'method' | 'details' | 'confirm'>('method');
  const [selectedMethod, setSelectedMethod] = useState<PayoutMethod | null>(null);
  const [amount, setAmount] = useState<string>('');
  const [payoutDetails, setPayoutDetails] = useState<Record<string, string>>({});
  const [config, setConfig] = useState(countryPricingService.getConfig());

  useEffect(() => {
    if (open) {
      setConfig(countryPricingService.getConfig());
      setStep('method');
      setSelectedMethod(null);
      setAmount('');
      setPayoutDetails({});
    }
  }, [open]);

  const handleSelectMethod = (method: PayoutMethod) => {
    setSelectedMethod(method);
    
    // Set default amount to minimum
    setAmount(method.minWithdrawal.toString());
    
    // Initialize payout details object
    const details: Record<string, string> = {};
    method.requiredInfo.forEach(field => {
      details[field] = '';
    });
    setPayoutDetails(details);
    
    setStep('details');
  };

  const handleDetailChange = (field: string, value: string) => {
    setPayoutDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculatePayout = () => {
    if (!selectedMethod || !amount) return { net: 0, fee: 0, total: 0 };
    
    const requestedAmount = parseFloat(amount);
    const fee = requestedAmount * (selectedMethod.withdrawalFee / 100);
    const net = requestedAmount - fee;
    
    return {
      net,
      fee,
      total: requestedAmount
    };
  };

  const canProceed = () => {
    if (!selectedMethod || !amount) return false;
    
    const requestedAmount = parseFloat(amount);
    
    if (isNaN(requestedAmount)) return false;
    if (requestedAmount < selectedMethod.minWithdrawal) return false;
    if (requestedAmount > selectedMethod.maxWithdrawal) return false;
    if (requestedAmount > availableBalance) return false;
    
    // Check if all required fields are filled
    return selectedMethod.requiredInfo.every(field => {
      const value = payoutDetails[field];
      return value && value.trim().length > 0;
    });
  };

  const handleRequestPayout = () => {
    if (!canProceed() || !selectedMethod) return;
    
    const requestedAmount = parseFloat(amount);
    onPayoutRequest?.(requestedAmount, selectedMethod, payoutDetails);
    
    toast.success('Payout request submitted successfully!');
    onOpenChange(false);
  };

  const formatPrice = countryPricingService.formatPrice.bind(countryPricingService);
  const payout = calculatePayout();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 border-2 border-purple-500/50">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Request Payout
            </span>
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Withdraw your earnings • {config.country.flag} {config.country.name}
          </DialogDescription>
        </DialogHeader>

        {/* Available Balance */}
        <Card className="border-2 border-green-500/50 bg-gradient-to-r from-green-900/20 to-emerald-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Available Balance</p>
                <p className="text-3xl font-black text-white">
                  {formatPrice(availableBalance)}
                </p>
              </div>
              <div className="text-right">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/50 mb-2">
                  Influencer Earnings
                </Badge>
                <p className="text-xs text-gray-400">
                  {config.influencerPayoutRate}% of revenue
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2">
          {[
            { id: 'method', label: 'Method' },
            { id: 'details', label: 'Details' },
            { id: 'confirm', label: 'Confirm' }
          ].map((s, idx) => (
            <div key={s.id} className="flex items-center">
              <div className={`
                flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold
                ${step === s.id 
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white' 
                  : idx < ['method', 'details', 'confirm'].indexOf(step)
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-gray-800 text-gray-400'}
              `}>
                {idx < ['method', 'details', 'confirm'].indexOf(step) ? (
                  <Check className="w-3 h-3" />
                ) : (
                  <span>{idx + 1}</span>
                )}
                {s.label}
              </div>
              {idx < 2 && (
                <ChevronRight className="w-4 h-4 text-gray-600 mx-1" />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Select Method */}
        {step === 'method' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar"
          >
            <p className="text-sm font-bold text-white mb-2">Select Withdrawal Method:</p>
            {config.payoutMethods.map((method) => (
              <motion.div
                key={method.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className="cursor-pointer transition-all border border-gray-700 hover:border-green-500 bg-gray-800/50 hover:bg-gray-800"
                  onClick={() => handleSelectMethod(method)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center text-2xl">
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-bold mb-1">{method.name}</p>
                          <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
                            <div>
                              <Clock className="w-3 h-3 inline mr-1" />
                              {method.processingTime}
                            </div>
                            <div>
                              <DollarSign className="w-3 h-3 inline mr-1" />
                              {method.withdrawalFee}% fee
                            </div>
                            <div>
                              Min: {formatPrice(method.minWithdrawal)}
                            </div>
                            <div>
                              Max: {formatPrice(method.maxWithdrawal)}
                            </div>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Step 2: Enter Details */}
        {step === 'details' && selectedMethod && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Selected Method Summary */}
            <Card className="border-green-500/50 bg-green-900/10">
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{selectedMethod.icon}</span>
                    <div>
                      <p className="text-white font-bold text-sm">{selectedMethod.name}</p>
                      <p className="text-xs text-gray-400">{selectedMethod.processingTime}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep('method')}
                    className="text-xs h-6"
                  >
                    Change
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Amount Input */}
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-white">Withdrawal Amount</Label>
              <div className="relative">
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder={`Min: ${formatPrice(selectedMethod.minWithdrawal)}`}
                  className="text-lg font-bold pr-16"
                  min={selectedMethod.minWithdrawal}
                  max={Math.min(selectedMethod.maxWithdrawal, availableBalance)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">
                  {config.country.currencySymbol}
                </span>
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>Min: {formatPrice(selectedMethod.minWithdrawal)}</span>
                <span>Max: {formatPrice(Math.min(selectedMethod.maxWithdrawal, availableBalance))}</span>
              </div>
              
              {/* Quick Amount Buttons */}
              <div className="flex gap-2">
                {[0.25, 0.5, 0.75, 1.0].map(multiplier => {
                  const quickAmount = Math.floor(availableBalance * multiplier);
                  if (quickAmount < selectedMethod.minWithdrawal) return null;
                  
                  return (
                    <Button
                      key={multiplier}
                      size="sm"
                      variant="outline"
                      onClick={() => setAmount(quickAmount.toString())}
                      className="flex-1 text-xs h-7"
                    >
                      {multiplier === 1 ? 'All' : `${multiplier * 100}%`}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Required Information */}
            <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
              <p className="text-sm font-bold text-white">Required Information:</p>
              {selectedMethod.requiredInfo.map((field) => (
                <div key={field} className="space-y-1">
                  <Label htmlFor={field} className="text-white text-xs">
                    {field}
                  </Label>
                  <Input
                    id={field}
                    value={payoutDetails[field] || ''}
                    onChange={(e) => handleDetailChange(field, e.target.value)}
                    placeholder={`Enter ${field}`}
                    className="text-sm"
                  />
                </div>
              ))}
            </div>

            {/* Fee Breakdown */}
            {amount && parseFloat(amount) >= selectedMethod.minWithdrawal && (
              <Card className="border-gray-700 bg-gray-800/50">
                <CardContent className="p-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Withdrawal Amount</span>
                    <span className="text-white font-bold">{formatPrice(payout.total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Processing Fee ({selectedMethod.withdrawalFee}%)</span>
                    <span className="text-red-400">-{formatPrice(payout.fee)}</span>
                  </div>
                  <div className="border-t border-gray-700 pt-2 flex justify-between">
                    <span className="font-bold text-white">You'll Receive</span>
                    <span className="font-bold text-xl text-green-400">
                      {formatPrice(payout.net)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Validation Messages */}
            {amount && (
              <>
                {parseFloat(amount) < selectedMethod.minWithdrawal && (
                  <div className="flex items-center gap-2 text-xs text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 rounded p-2">
                    <AlertCircle className="w-4 h-4" />
                    Minimum withdrawal is {formatPrice(selectedMethod.minWithdrawal)}
                  </div>
                )}
                {parseFloat(amount) > selectedMethod.maxWithdrawal && (
                  <div className="flex items-center gap-2 text-xs text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 rounded p-2">
                    <AlertCircle className="w-4 h-4" />
                    Maximum withdrawal is {formatPrice(selectedMethod.maxWithdrawal)}
                  </div>
                )}
                {parseFloat(amount) > availableBalance && (
                  <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded p-2">
                    <AlertCircle className="w-4 h-4" />
                    Insufficient balance
                  </div>
                )}
              </>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep('method')}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={() => setStep('confirm')}
                disabled={!canProceed()}
                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                Continue
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Confirm */}
        {step === 'confirm' && selectedMethod && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-2">Confirm Withdrawal</h3>
              <p className="text-gray-400 text-sm">Please review your withdrawal details</p>
            </div>

            {/* Summary */}
            <Card className="border-green-500/50 bg-gradient-to-r from-green-900/20 to-emerald-900/20">
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Method</span>
                  <span className="text-white font-bold flex items-center gap-2">
                    <span className="text-xl">{selectedMethod.icon}</span>
                    {selectedMethod.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Amount</span>
                  <span className="text-white font-bold">{formatPrice(payout.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Processing Fee</span>
                  <span className="text-red-400">-{formatPrice(payout.fee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Processing Time</span>
                  <span className="text-white">{selectedMethod.processingTime}</span>
                </div>
                <div className="border-t border-gray-700 pt-3 flex justify-between">
                  <span className="font-bold text-white">You'll Receive</span>
                  <span className="font-bold text-2xl text-green-400">
                    {formatPrice(payout.net)}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Details Review */}
            <Card className="border-gray-700 bg-gray-800/50">
              <CardContent className="p-4 space-y-2">
                <p className="text-sm font-bold text-white mb-2">Account Details:</p>
                {selectedMethod.requiredInfo.map((field) => (
                  <div key={field} className="flex justify-between text-sm">
                    <span className="text-gray-400">{field}</span>
                    <span className="text-white font-mono">{payoutDetails[field]}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Important Notice */}
            <div className="flex items-start gap-2 text-xs text-blue-400 bg-blue-500/10 border border-blue-500/30 rounded p-3">
              <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold mb-1">Important:</p>
                <ul className="space-y-1 text-gray-400">
                  <li>• Ensure all account details are correct</li>
                  <li>• Processing time: {selectedMethod.processingTime}</li>
                  <li>• Withdrawals are subject to verification</li>
                  <li>• Tax regulations apply per {config.country.name} law</li>
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep('details')}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleRequestPayout}
                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Shield className="w-4 h-4 mr-2" />
                Confirm Withdrawal
              </Button>
            </div>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}
