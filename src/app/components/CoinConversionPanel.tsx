import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  DollarSign, 
  Wallet, 
  CreditCard, 
  Building, 
  Smartphone,
  ArrowRight,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  AlertCircle,
  AlertTriangle,
  Link as LinkIcon,
  FileText,
} from 'lucide-react';
import { toast } from 'sonner';
import { 
  coinConversionService, 
  CONVERSION_RATES,
  WithdrawalMethod,
  BankDetails,
  PayPalDetails,
  UPIDetails,
  PaymentAccount,
} from '../services/coinConversion';
import { taxSystemService } from '../services/taxSystem';

interface CoinConversionPanelProps {
  agentId: string;
  currentCoins: number;
  agentLocation?: string;
  onWithdrawalRequest?: () => void;
}

export function CoinConversionPanel({ agentId, currentCoins, agentLocation = 'USA', onWithdrawalRequest }: CoinConversionPanelProps) {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<WithdrawalMethod>('paypal');
  const [withdrawalMethod, setWithdrawalMethod] = useState<WithdrawalMethod>('paypal');
  const [accountDetails, setAccountDetails] = useState<any>({});
  const [withdrawalHistory, setWithdrawalHistory] = useState<any[]>([]);
  const [linkedAccounts, setLinkedAccounts] = useState<PaymentAccount[]>([]);
  const [showLinkAccountDialog, setShowLinkAccountDialog] = useState(false);
  const [showWithdrawDialog, setShowWithdrawDialog] = useState(false);
  const [userRegion, setUserRegion] = useState('USA');
  const [availableBalance, setAvailableBalance] = useState(currentCoins);
  const [isProcessing, setIsProcessing] = useState(false);
  const totalCoins = currentCoins;
  const history = withdrawalHistory;

  useEffect(() => {
    loadData();
  }, [agentId, currentCoins]);

  const loadData = async () => {
    const history = await coinConversionService.getWithdrawalHistory(agentId);
    setWithdrawalHistory(history);

    const balance = await coinConversionService.getAvailableBalance(agentId, currentCoins);
    setAvailableBalance(balance);

    const accounts = await coinConversionService.getPaymentAccounts(agentId);
    setLinkedAccounts(accounts);
  };

  const calculation = coinConversionService.calculateWithdrawal(
    parseInt(withdrawAmount) || 0,
    selectedCurrency
  );

  const rate = coinConversionService.getConversionRate(selectedCurrency);

  const handleWithdrawal = async () => {
    const coins = parseInt(withdrawAmount);
    
    if (!coins || coins <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    const validation = coinConversionService.canWithdraw(coins, availableBalance, selectedCurrency);
    
    if (!validation.valid) {
      toast.error('Withdrawal Error', {
        description: validation.reason,
      });
      return;
    }

    setIsProcessing(true);

    try {
      const request = await coinConversionService.createWithdrawalRequest(
        agentId,
        coins,
        selectedCurrency,
        selectedMethod,
        accountDetails
      );

      toast.success('Withdrawal Request Submitted', {
        description: `Your request for ${calculation?.netAmount} ${rate?.symbol} is being processed`,
      });

      setWithdrawAmount('');
      await loadData();
      onWithdrawalRequest?.();
    } catch (error: any) {
      toast.error('Withdrawal Failed', {
        description: error.message,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const statusIcons = {
    pending: <Clock className="w-4 h-4 text-yellow-600" />,
    processing: <TrendingUp className="w-4 h-4 text-blue-600" />,
    completed: <CheckCircle className="w-4 h-4 text-green-600" />,
    failed: <XCircle className="w-4 h-4 text-red-600" />,
    cancelled: <XCircle className="w-4 h-4 text-gray-600" />,
  };

  const statusColors = {
    pending: 'bg-yellow-50 text-yellow-700 border-yellow-300',
    processing: 'bg-blue-50 text-blue-700 border-blue-300',
    completed: 'bg-green-50 text-green-700 border-green-300',
    failed: 'bg-red-50 text-red-700 border-red-300',
    cancelled: 'bg-gray-50 text-gray-700 border-gray-300',
  };

  return (
    <div className="space-y-6">
      {/* Balance Overview */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700 mb-1">Total Earnings</p>
                <p className="text-3xl font-bold text-blue-900">{totalCoins}</p>
                <p className="text-xs text-blue-600">coins</p>
              </div>
              <Wallet className="w-10 h-10 text-blue-600 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700 mb-1">Available</p>
                <p className="text-3xl font-bold text-green-900">{availableBalance}</p>
                <p className="text-xs text-green-600">coins</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-600 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700 mb-1">Pending</p>
                <p className="text-3xl font-bold text-purple-900">
                  {totalCoins - availableBalance}
                </p>
                <p className="text-xs text-purple-600">coins</p>
              </div>
              <Clock className="w-10 h-10 text-purple-600 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Conversion Rates */}
      <Card>
        <CardHeader>
          <CardTitle>Conversion Rates</CardTitle>
          <CardDescription>Current exchange rates for coin conversion</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {CONVERSION_RATES.map(rate => (
              <motion.button
                key={rate.currency}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedCurrency(rate.currency)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  selectedCurrency === rate.currency
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-lg">{rate.currency}</span>
                  {selectedCurrency === rate.currency && (
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <p className="text-sm text-gray-600">
                  {rate.coinsPerUnit} coins = {rate.symbol}1
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Min: {rate.symbol}{(rate.minimumWithdrawal / rate.coinsPerUnit).toFixed(2)}
                </p>
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Withdrawal Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Request Withdrawal
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Amount Input */}
          <div>
            <Label htmlFor="amount">Withdrawal Amount (Coins)</Label>
            <Input
              id="amount"
              type="number"
              placeholder={`Min: ${rate?.minimumWithdrawal || 0} coins`}
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className="text-lg"
            />
            {rate && (
              <p className="text-xs text-gray-500 mt-1">
                Minimum: {rate.minimumWithdrawal} coins ({rate.symbol}
                {(rate.minimumWithdrawal / rate.coinsPerUnit).toFixed(2)})
              </p>
            )}
          </div>

          {/* Calculation Breakdown */}
          {calculation && parseInt(withdrawAmount) >= (rate?.minimumWithdrawal || 0) && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gray-50 rounded-lg border space-y-2"
            >
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Gross Amount:</span>
                <span className="font-semibold">
                  {calculation.rate.symbol}{calculation.grossAmount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">
                  Processing Fee ({calculation.rate.withdrawalFee}%):
                </span>
                <span className="font-semibold text-red-600">
                  -{calculation.rate.symbol}{calculation.fee.toFixed(2)}
                </span>
              </div>
              <div className="pt-2 border-t flex justify-between">
                <span className="font-semibold">You'll Receive:</span>
                <span className="text-2xl font-bold text-green-600">
                  {calculation.rate.symbol}{calculation.netAmount.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                Processing time: {calculation.rate.processingTime}
              </p>
            </motion.div>
          )}

          {/* Withdrawal Method */}
          <div>
            <Label>Withdrawal Method</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {['paypal', 'bank_transfer', 'upi', 'stripe'].map((method) => (
                <button
                  key={method}
                  onClick={() => setWithdrawalMethod(method as WithdrawalMethod)}
                  className={`p-3 rounded-lg border-2 text-left ${
                    withdrawalMethod === method
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    <span className="font-medium capitalize">
                      {method.replace('_', ' ')}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleWithdrawal}
            disabled={
              !withdrawAmount ||
              parseInt(withdrawAmount) < (rate?.minimumWithdrawal || 0) ||
              isProcessing
            }
            className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Processing...
              </>
            ) : (
              <>
                Request Withdrawal
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </Button>

          {/* Warning */}
          <Alert className="border-yellow-300 bg-yellow-50">
            <AlertTriangle className="w-4 h-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800 text-sm">
              Withdrawals are processed within {rate?.processingTime || '3-5 business days'}. 
              Ensure your payment details are correct before submitting.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Withdrawal History */}
      <Card>
        <CardHeader>
          <CardTitle>Withdrawal History</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Wallet className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No withdrawal history yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
                >
                  <div className="flex items-center gap-3">
                    {statusIcons[request.status]}
                    <div>
                      <p className="font-semibold">
                        {request.currency} {request.amount.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {request.coins} coins • {request.method.replace('_', ' ')}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(request.requestedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Badge className={statusColors[request.status]}>
                    {request.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}