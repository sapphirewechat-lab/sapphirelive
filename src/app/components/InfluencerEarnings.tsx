import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Gem,
  X,
  DollarSign,
  TrendingUp,
  Video,
  Radio,
  Gift,
  ArrowRight,
  Wallet,
  CreditCard,
  Building2,
  Percent,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { useCredits } from '../contexts/CreditsContext';
import { toast } from 'sonner';

interface InfluencerEarningsProps {
  onClose: () => void;
  userId: string;
}

const SAPPHIRE_TO_USD_RATE = 0.01; // 1 Sapphire = $0.01
const TDS_RATE = 0.10; // 10% TDS

const WITHDRAWAL_METHODS = [
  {
    id: 'bank_transfer',
    name: 'Bank Transfer',
    icon: Building2,
    description: 'Direct bank transfer (2-3 business days)',
    logo: '🏦',
    minAmount: 10,
  },
  {
    id: 'upi',
    name: 'UPI',
    icon: Wallet,
    description: 'Instant UPI transfer',
    logo: '📱',
    minAmount: 5,
  },
  {
    id: 'paypal',
    name: 'PayPal',
    icon: CreditCard,
    description: 'PayPal withdrawal (1-2 business days)',
    logo: '💳',
    minAmount: 10,
  },
];

export function InfluencerEarnings({ onClose, userId }: InfluencerEarningsProps) {
  const [step, setStep] = useState<'overview' | 'withdraw' | 'processing'>('overview');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('bank_transfer');
  const [processing, setProcessing] = useState(false);
  const { credits, removeCredits } = useCredits();

  // Mock earnings data
  const earnings = {
    calls: 1250,
    liveStreams: 840,
    gifts: 2100,
  };

  const totalEarnings = earnings.calls + earnings.liveStreams + earnings.gifts;
  const totalEarningsUSD = totalEarnings * SAPPHIRE_TO_USD_RATE;

  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    const sapphiresNeeded = Math.ceil(amount / SAPPHIRE_TO_USD_RATE);
    
    if (sapphiresNeeded > credits) {
      toast.error('Insufficient balance');
      return;
    }

    const selectedMethodObj = WITHDRAWAL_METHODS.find(m => m.id === selectedMethod);
    if (selectedMethodObj && amount < selectedMethodObj.minAmount) {
      toast.error(`Minimum withdrawal amount is $${selectedMethodObj.minAmount}`);
      return;
    }

    setStep('processing');
    setProcessing(true);

    // Calculate TDS
    const tdsAmount = amount * TDS_RATE;
    const netAmount = amount - tdsAmount;

    // Create withdrawal request
    const withdrawalId = `WD${Date.now()}`;
    const withdrawal = {
      id: withdrawalId,
      userId,
      sapphires: sapphiresNeeded,
      grossAmount: amount,
      tdsAmount,
      netAmount,
      method: selectedMethod,
      status: 'pending',
      timestamp: new Date().toISOString(),
    };

    // Store withdrawal request
    const withdrawals = JSON.parse(localStorage.getItem('influencer_withdrawals') || '[]');
    withdrawals.unshift(withdrawal);
    localStorage.setItem('influencer_withdrawals', JSON.stringify(withdrawals));

    // Deduct sapphires
    removeCredits(sapphiresNeeded);

    // Notify admin
    const adminNotifications = JSON.parse(localStorage.getItem('admin_notifications') || '[]');
    adminNotifications.unshift({
      id: `notif_${Date.now()}`,
      type: 'withdrawal_request',
      title: 'New Withdrawal Request',
      message: `Influencer requested withdrawal of $${amount.toFixed(2)} (${sapphiresNeeded} Sapphires)`,
      withdrawalId,
      userId,
      amount,
      timestamp: new Date().toISOString(),
      read: false,
    });
    localStorage.setItem('admin_notifications', JSON.stringify(adminNotifications));

    toast.loading('Processing withdrawal request...', { id: 'withdrawal-processing' });

    setTimeout(() => {
      toast.success('Withdrawal request submitted!', {
        id: 'withdrawal-processing',
        description: `Your request for $${netAmount.toFixed(2)} (after ${(TDS_RATE * 100)}% TDS) is being processed`,
        duration: 5000,
      });

      setProcessing(false);
      onClose();
    }, 2000);
  };

  const calculateWithdrawal = () => {
    const amount = parseFloat(withdrawAmount) || 0;
    const tdsAmount = amount * TDS_RATE;
    const netAmount = amount - tdsAmount;
    const sapphiresNeeded = Math.ceil(amount / SAPPHIRE_TO_USD_RATE);

    return { tdsAmount, netAmount, sapphiresNeeded };
  };

  const { tdsAmount, netAmount, sapphiresNeeded } = calculateWithdrawal();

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
          className="bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 rounded-3xl w-full max-w-[65vw] md:max-w-[65vw] max-h-[85vh] border-2 border-purple-500/30 shadow-2xl overflow-y-auto"
          style={{ maxWidth: '65vw' }}
        >
          {/* Header */}
          <div className="relative p-6 md:p-8 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 overflow-hidden">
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
                    <Wallet className="w-16 h-16 text-yellow-300" />
                  </motion.div>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
                  My Earnings
                </h2>
                <p className="text-xl text-white/90 mb-4">
                  Track your earnings and withdraw to cash
                </p>
                
                {/* Total Earnings */}
                <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                  <Gem className="w-6 h-6 text-yellow-300" />
                  <div className="text-left">
                    <p className="text-xs text-white/70">Total Earnings</p>
                    <p className="text-2xl font-bold text-white">{totalEarnings.toLocaleString()} Sapphires</p>
                    <p className="text-sm text-white/80">≈ ${totalEarningsUSD.toFixed(2)} USD</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Overview */}
            {step === 'overview' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="mb-6 text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Earnings Breakdown</h3>
                  <p className="text-gray-400">Your earnings from different sources</p>
                </div>

                {/* Earnings Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <Card className="border-2 border-blue-500/30 bg-gradient-to-br from-blue-900/50 to-gray-900/50">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Video className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-gray-400 mb-2">Video Calls</p>
                      <div className="flex items-baseline justify-center gap-2">
                        <Gem className="w-5 h-5 text-yellow-400" />
                        <span className="text-3xl font-bold text-white">{earnings.calls.toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        ≈ ${(earnings.calls * SAPPHIRE_TO_USD_RATE).toFixed(2)}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-purple-500/30 bg-gradient-to-br from-purple-900/50 to-gray-900/50">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Radio className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-gray-400 mb-2">Live Streams</p>
                      <div className="flex items-baseline justify-center gap-2">
                        <Gem className="w-5 h-5 text-yellow-400" />
                        <span className="text-3xl font-bold text-white">{earnings.liveStreams.toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        ≈ ${(earnings.liveStreams * SAPPHIRE_TO_USD_RATE).toFixed(2)}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-pink-500/30 bg-gradient-to-br from-pink-900/50 to-gray-900/50">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Gift className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-gray-400 mb-2">Gifts</p>
                      <div className="flex items-baseline justify-center gap-2">
                        <Gem className="w-5 h-5 text-yellow-400" />
                        <span className="text-3xl font-bold text-white">{earnings.gifts.toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        ≈ ${(earnings.gifts * SAPPHIRE_TO_USD_RATE).toFixed(2)}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Total Summary */}
                <Card className="border-2 border-green-500/30 bg-gradient-to-r from-green-900/30 to-emerald-900/30 mb-6">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 mb-2">Available for Withdrawal</p>
                        <div className="flex items-baseline gap-3">
                          <span className="text-4xl font-bold text-white">{credits.toLocaleString()}</span>
                          <Gem className="w-6 h-6 text-yellow-400" />
                        </div>
                        <p className="text-xl text-green-400 mt-2">
                          ≈ ${(credits * SAPPHIRE_TO_USD_RATE).toFixed(2)} USD
                        </p>
                      </div>
                      <TrendingUp className="w-16 h-16 text-green-400" />
                    </div>
                  </CardContent>
                </Card>

                {/* Withdraw Button */}
                <Button
                  onClick={() => setStep('withdraw')}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 h-14 text-lg"
                >
                  <Wallet className="w-5 h-5 mr-2" />
                  Withdraw to Cash
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>

                {/* Info */}
                <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5" />
                    <div className="text-sm text-gray-300">
                      <p className="font-semibold text-blue-400 mb-1">Withdrawal Information</p>
                      <ul className="space-y-1 text-gray-400">
                        <li>• 1 Sapphire = ${SAPPHIRE_TO_USD_RATE} USD</li>
                        <li>• {TDS_RATE * 100}% TDS will be deducted automatically</li>
                        <li>• Minimum withdrawal varies by payment method</li>
                        <li>• Processing time: 2-3 business days</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Withdraw */}
            {step === 'withdraw' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="mb-6">
                  <Button
                    variant="ghost"
                    onClick={() => setStep('overview')}
                    className="text-gray-400 hover:text-white mb-4"
                  >
                    ← Back to Overview
                  </Button>
                  <h3 className="text-2xl font-bold text-white mb-2">Withdraw to Cash</h3>
                  <p className="text-gray-400">Convert your Sapphires to cash</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Withdrawal Form */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Amount Input */}
                    <div>
                      <Label className="text-white mb-2 block">Withdrawal Amount (USD)</Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          type="number"
                          placeholder="Enter amount"
                          value={withdrawAmount}
                          onChange={(e) => setWithdrawAmount(e.target.value)}
                          className="pl-10 h-14 text-lg bg-gray-800 border-gray-700 text-white"
                          min="0"
                          step="0.01"
                        />
                      </div>
                      <p className="text-sm text-gray-400 mt-2">
                        Available: {credits.toLocaleString()} Sapphires (${(credits * SAPPHIRE_TO_USD_RATE).toFixed(2)})
                      </p>
                    </div>

                    {/* Payment Method */}
                    <div>
                      <Label className="text-white mb-3 block">Withdrawal Method</Label>
                      <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod}>
                        <div className="space-y-3">
                          {WITHDRAWAL_METHODS.map((method) => (
                            <motion.div
                              key={method.id}
                              whileHover={{ scale: 1.02 }}
                              className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                selectedMethod === method.id
                                  ? 'border-green-500 bg-green-500/10'
                                  : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                              }`}
                              onClick={() => setSelectedMethod(method.id)}
                            >
                              <div className="flex items-center gap-4">
                                <RadioGroupItem value={method.id} id={method.id} />
                                <div className="text-4xl">{method.logo}</div>
                                <div className="flex-1">
                                  <Label htmlFor={method.id} className="text-lg font-semibold text-white cursor-pointer">
                                    {method.name}
                                  </Label>
                                  <p className="text-sm text-gray-400">{method.description}</p>
                                  <p className="text-xs text-gray-500 mt-1">
                                    Min: ${method.minAmount}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* Withdrawal Summary */}
                  <div className="lg:col-span-1">
                    <Card className="border-2 border-green-500/30 bg-gray-800/50 sticky top-4">
                      <CardContent className="p-6">
                        <h4 className="text-lg font-bold text-white mb-4">Withdrawal Summary</h4>
                        
                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between text-gray-300">
                            <span>Gross Amount</span>
                            <span className="font-semibold">${parseFloat(withdrawAmount || '0').toFixed(2)}</span>
                          </div>
                          <div className="flex items-center justify-between text-gray-300">
                            <span>Sapphires Used</span>
                            <div className="flex items-center gap-1">
                              <Gem className="w-4 h-4 text-yellow-400" />
                              <span className="font-semibold">{sapphiresNeeded.toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-red-400">
                            <span className="flex items-center gap-1">
                              <Percent className="w-4 h-4" />
                              TDS ({TDS_RATE * 100}%)
                            </span>
                            <span className="font-semibold">-${tdsAmount.toFixed(2)}</span>
                          </div>
                          <div className="h-px bg-gray-700"></div>
                          <div className="flex items-center justify-between text-white text-lg">
                            <span className="font-bold">Net Amount</span>
                            <span className="font-bold text-green-400">${netAmount.toFixed(2)}</span>
                          </div>
                        </div>

                        <div className="p-3 bg-green-500/20 rounded-lg mb-4">
                          <div className="text-center">
                            <p className="text-sm text-gray-300 mb-1">You will receive</p>
                            <p className="text-3xl font-bold text-green-400">${netAmount.toFixed(2)}</p>
                          </div>
                        </div>

                        <Button
                          onClick={handleWithdraw}
                          disabled={processing || !withdrawAmount || parseFloat(withdrawAmount) <= 0}
                          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                          size="lg"
                        >
                          {processing ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                              Processing...
                            </>
                          ) : (
                            <>
                              Confirm Withdrawal
                              <ArrowRight className="w-5 h-5 ml-2" />
                            </>
                          )}
                        </Button>

                        <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-blue-400 mt-0.5" />
                            <p className="text-xs text-gray-400">
                              TDS is deducted as per government regulations. You'll receive a TDS certificate for tax filing.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Processing */}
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
                  className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center"
                >
                  <Wallet className="w-12 h-12 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Processing Withdrawal...</h3>
                <p className="text-gray-400 mb-6">Your withdrawal request is being submitted</p>
                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-5 h-5 text-green-400 animate-pulse" />
                  <span className="text-green-400">This will only take a moment</span>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
