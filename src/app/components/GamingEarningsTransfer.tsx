import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { 
  Send, 
  Coins, 
  User, 
  CheckCircle2, 
  AlertCircle,
  History,
  Search,
  ArrowRight,
  Copy,
  DollarSign
} from 'lucide-react';
import { toast } from 'sonner';

interface TransferHistory {
  id: string;
  recipientId: string;
  recipientName: string;
  amount: number;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
  type: 'coins' | 'sapphires';
}

interface GamingBalance {
  coins: number;
  sapphires: number;
  totalValue: number;
}

export function GamingEarningsTransfer({ agentId }: { agentId: string }) {
  const [recipientId, setRecipientId] = useState('');
  const [amount, setAmount] = useState('');
  const [transferType, setTransferType] = useState<'coins' | 'sapphires'>('coins');
  const [isTransferring, setIsTransferring] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Mock gaming balance - replace with actual API call
  const balance: GamingBalance = {
    coins: 2450,
    sapphires: 156,
    totalValue: 2606, // coins + (sapphires * conversion rate)
  };

  // Mock transfer history
  const transferHistory: TransferHistory[] = [
    {
      id: '1',
      recipientId: 'USER_12345',
      recipientName: 'John Doe',
      amount: 500,
      timestamp: new Date(Date.now() - 3600000),
      status: 'completed',
      type: 'coins',
    },
    {
      id: '2',
      recipientId: 'USER_67890',
      recipientName: 'Sarah Smith',
      amount: 50,
      timestamp: new Date(Date.now() - 7200000),
      status: 'completed',
      type: 'sapphires',
    },
  ];

  const handleTransfer = async () => {
    if (!recipientId.trim()) {
      toast.error('Please enter recipient User ID');
      return;
    }

    const transferAmount = parseInt(amount);
    if (isNaN(transferAmount) || transferAmount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    const availableBalance = transferType === 'coins' ? balance.coins : balance.sapphires;
    if (transferAmount > availableBalance) {
      toast.error(`Insufficient ${transferType} balance`);
      return;
    }

    setIsTransferring(true);

    try {
      // Simulate API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock successful transfer
      toast.success('Transfer Successful!', {
        description: `${transferAmount} ${transferType} sent to ${recipientId}`,
      });

      // Reset form
      setRecipientId('');
      setAmount('');
    } catch (error) {
      toast.error('Transfer failed. Please try again.');
    } finally {
      setIsTransferring(false);
    }
  };

  const copyAgentId = () => {
    navigator.clipboard.writeText(agentId);
    toast.success('Agent ID copied to clipboard');
  };

  const quickAmount = (value: number) => {
    setAmount(value.toString());
  };

  return (
    <div className="space-y-6">
      {/* Balance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Gaming Coins</p>
                <p className="text-3xl font-bold mt-1">{balance.coins}</p>
              </div>
              <Coins className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Sapphires</p>
                <p className="text-3xl font-bold mt-1">{balance.sapphires}</p>
              </div>
              <DollarSign className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-emerald-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Total Value</p>
                <p className="text-3xl font-bold mt-1">{balance.totalValue}</p>
              </div>
              <Coins className="w-12 h-12 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transfer Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transfer Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="w-5 h-5" />
              Transfer Gaming Earnings
            </CardTitle>
            <CardDescription>
              Send your gaming coins or diamonds to users using their unique ID
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Your Agent ID */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-blue-900 mb-1">Your Agent ID</p>
                  <p className="text-lg font-mono text-blue-700">{agentId}</p>
                </div>
                <Button variant="outline" size="sm" onClick={copyAgentId}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
            </div>

            {/* Transfer Type Selection */}
            <div>
              <Label className="mb-2 block">Transfer Type</Label>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={transferType === 'coins' ? 'default' : 'outline'}
                  className="h-auto py-4"
                  onClick={() => setTransferType('coins')}
                >
                  <div className="text-center">
                    <Coins className="w-6 h-6 mx-auto mb-2" />
                    <p className="font-semibold">Coins</p>
                    <p className="text-xs opacity-75">Available: {balance.coins}</p>
                  </div>
                </Button>
                <Button
                  variant={transferType === 'sapphires' ? 'default' : 'outline'}
                  className="h-auto py-4"
                  onClick={() => setTransferType('sapphires')}
                >
                  <div className="text-center">
                    <DollarSign className="w-6 h-6 mx-auto mb-2" />
                    <p className="font-semibold">Sapphires</p>
                    <p className="text-xs opacity-75">Available: {balance.sapphires}</p>
                  </div>
                </Button>
              </div>
            </div>

            {/* Recipient ID */}
            <div>
              <Label htmlFor="recipientId">Recipient User ID *</Label>
              <div className="relative mt-2">
                <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  id="recipientId"
                  placeholder="e.g., USER_12345"
                  value={recipientId}
                  onChange={(e) => setRecipientId(e.target.value)}
                  className="pl-10"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Enter the unique user ID of the recipient
              </p>
            </div>

            {/* Amount */}
            <div>
              <Label htmlFor="amount">Amount *</Label>
              <div className="relative mt-2">
                <Coins className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  id="amount"
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-10"
                  min="1"
                  max={transferType === 'coins' ? balance.coins : balance.sapphires}
                />
              </div>
              <div className="flex gap-2 mt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickAmount(100)}
                  className="text-xs"
                >
                  100
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickAmount(500)}
                  className="text-xs"
                >
                  500
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickAmount(1000)}
                  className="text-xs"
                >
                  1000
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickAmount(transferType === 'coins' ? balance.coins : balance.sapphires)}
                  className="text-xs"
                >
                  Max
                </Button>
              </div>
            </div>

            {/* Transfer Summary */}
            {amount && parseInt(amount) > 0 && (
              <div className="p-4 bg-gray-50 border rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">Transfer Summary</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-semibold">{amount} {transferType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Recipient:</span>
                    <span className="font-mono text-xs">{recipientId || '---'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fee:</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="pt-2 border-t flex justify-between">
                    <span className="font-semibold">Total:</span>
                    <span className="font-bold text-lg">{amount} {transferType}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Transfer Button */}
            <Button
              onClick={handleTransfer}
              disabled={isTransferring || !recipientId || !amount}
              className="w-full"
              size="lg"
            >
              {isTransferring ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                  Transferring...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Transfer {transferType}
                </>
              )}
            </Button>

            {/* Info Note */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-blue-900">
                  <p className="font-semibold mb-1">Important Notes:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Transfers are instant and cannot be reversed</li>
                    <li>Verify the recipient User ID before sending</li>
                    <li>No fees for gaming earnings transfers</li>
                    <li>Both coins and diamonds can be transferred</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transfer History Sidebar */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <History className="w-4 h-4" />
              Recent Transfers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transferHistory.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <History className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No transfers yet</p>
                </div>
              ) : (
                transferHistory.map((transfer) => (
                  <div
                    key={transfer.id}
                    className="p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{transfer.recipientName}</p>
                        <p className="text-xs text-gray-500 font-mono">{transfer.recipientId}</p>
                      </div>
                      <Badge
                        className={
                          transfer.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : transfer.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }
                      >
                        {transfer.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-green-600">
                        {transfer.amount} {transfer.type === 'coins' ? '🪙' : '💎'}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(transfer.timestamp).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                ))
              )}
              
              {transferHistory.length > 0 && (
                <Button variant="outline" className="w-full" size="sm">
                  View All History
                  <ArrowRight className="w-3 h-3 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* How It Works */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">How Gaming Earnings Transfer Works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🎮</span>
              </div>
              <h4 className="font-semibold mb-1">Earn from Games</h4>
              <p className="text-xs text-gray-600">
                Host games and earn coins & diamonds from players
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💰</span>
              </div>
              <h4 className="font-semibold mb-1">Accumulate Earnings</h4>
              <p className="text-xs text-gray-600">
                Your gaming balance grows with each successful game session
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📤</span>
              </div>
              <h4 className="font-semibold mb-1">Transfer to Users</h4>
              <p className="text-xs text-gray-600">
                Send coins/diamonds to users using their unique ID
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">✅</span>
              </div>
              <h4 className="font-semibold mb-1">Instant Transfer</h4>
              <p className="text-xs text-gray-600">
                Recipients receive the amount immediately with no fees
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}