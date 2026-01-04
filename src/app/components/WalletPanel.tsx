import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Wallet, TrendingUp, TrendingDown, History, 
  Download, DollarSign, Gift, Gamepad2, Crown,
  Award, RefreshCw, ArrowUpRight, ArrowDownLeft
} from 'lucide-react';
import { walletService } from '../services/walletService';
import { DiamondPurchaseDialog } from './DiamondPurchaseDialog';

interface WalletPanelProps {
  userId: string;
}

export function WalletPanel({ userId }: WalletPanelProps) {
  const [showPurchase, setShowPurchase] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'credits' | 'debits'>('all');

  const wallet = walletService.getWallet(userId);
  const stats = walletService.getWalletStats(userId);
  const summary = walletService.getTransactionSummary(userId, 30);
  const recentTransactions = walletService.getTransactions(userId, { limit: 20 });

  const getTransactionIcon = (type: string) => {
    const icons: Record<string, JSX.Element> = {
      purchase: <DollarSign className="w-4 h-4" />,
      gift_sent: <Gift className="w-4 h-4" />,
      gift_received: <Gift className="w-4 h-4" />,
      game_bet: <Gamepad2 className="w-4 h-4" />,
      game_win: <Gamepad2 className="w-4 h-4" />,
      vip_bonus: <Crown className="w-4 h-4" />,
      achievement_reward: <Award className="w-4 h-4" />,
      referral_bonus: <Award className="w-4 h-4" />,
      admin_adjustment: <RefreshCw className="w-4 h-4" />,
    };
    return icons[type] || <History className="w-4 h-4" />;
  };

  const getTransactionColor = (type: string) => {
    const colors: Record<string, string> = {
      purchase: 'text-green-400',
      gift_received: 'text-pink-400',
      game_win: 'text-yellow-400',
      vip_bonus: 'text-purple-400',
      achievement_reward: 'text-cyan-400',
      referral_bonus: 'text-orange-400',
    };
    return colors[type] || 'text-gray-400';
  };

  const filteredTransactions = recentTransactions.filter(txn => {
    if (selectedFilter === 'credits') return txn.amount > 0;
    if (selectedFilter === 'debits') return txn.amount < 0;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Balance Card */}
      <Card className="border-purple-500/30 bg-gradient-to-br from-purple-900/30 to-pink-900/30">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-gray-400 mb-1">Current Balance</p>
              <p className="text-5xl font-black text-white flex items-center gap-2">
                💎 {stats.currentBalance.toLocaleString()}
              </p>
              {stats.lockedBalance > 0 && (
                <p className="text-xs text-orange-400 mt-2">
                  🔒 {stats.lockedBalance.toLocaleString()} locked (pending bets)
                </p>
              )}
            </div>
            <Button
              onClick={() => setShowPurchase(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Buy Diamonds
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 rounded bg-gray-800/50">
              <p className="text-xs text-gray-400 mb-1">Earned</p>
              <p className="text-lg font-bold text-green-400 flex items-center justify-center gap-1">
                <TrendingUp className="w-4 h-4" />
                {stats.totalEarned.toLocaleString()}
              </p>
            </div>
            <div className="text-center p-3 rounded bg-gray-800/50">
              <p className="text-xs text-gray-400 mb-1">Spent</p>
              <p className="text-lg font-bold text-red-400 flex items-center justify-center gap-1">
                <TrendingDown className="w-4 h-4" />
                {stats.totalSpent.toLocaleString()}
              </p>
            </div>
            <div className="text-center p-3 rounded bg-gray-800/50">
              <p className="text-xs text-gray-400 mb-1">Net Profit</p>
              <p className={`text-lg font-bold ${stats.netProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {stats.netProfit >= 0 ? '+' : ''}{stats.netProfit.toLocaleString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Summary */}
      <Card className="border-cyan-500/30 bg-gray-800/50">
        <CardHeader>
          <CardTitle className="text-sm">Last 30 Days Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-gray-400 mb-1">Total Earned</p>
              <p className="text-2xl font-black text-green-400">
                +{summary.totalEarned.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Total Spent</p>
              <p className="text-2xl font-black text-red-400">
                -{summary.totalSpent.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Net Change</p>
              <p className={`text-2xl font-black ${summary.netChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {summary.netChange >= 0 ? '+' : ''}{summary.netChange.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Transactions</p>
              <p className="text-2xl font-black text-white">
                {summary.transactionCount}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card className="border-purple-500/30 bg-gray-800/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <History className="w-5 h-5" />
              Transaction History
            </CardTitle>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={selectedFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedFilter('all')}
              >
                All
              </Button>
              <Button
                size="sm"
                variant={selectedFilter === 'credits' ? 'default' : 'outline'}
                onClick={() => setSelectedFilter('credits')}
                className={selectedFilter === 'credits' ? 'bg-green-600' : ''}
              >
                <ArrowDownLeft className="w-3 h-3 mr-1" />
                Credits
              </Button>
              <Button
                size="sm"
                variant={selectedFilter === 'debits' ? 'default' : 'outline'}
                onClick={() => setSelectedFilter('debits')}
                className={selectedFilter === 'debits' ? 'bg-red-600' : ''}
              >
                <ArrowUpRight className="w-3 h-3 mr-1" />
                Debits
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredTransactions.map(txn => (
              <div 
                key={txn.id}
                className="flex items-center justify-between p-3 rounded hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center ${getTransactionColor(txn.type)}`}>
                    {getTransactionIcon(txn.type)}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{txn.description}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(txn.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-black ${txn.amount >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {txn.amount >= 0 ? '+' : ''}{txn.amount.toLocaleString()}
                  </p>
                  <Badge variant="outline" className={
                    txn.status === 'completed' ? 'bg-green-500/20 text-green-400 border-green-500/50' :
                    txn.status === 'pending' ? 'bg-orange-500/20 text-orange-400 border-orange-500/50' :
                    'bg-red-500/20 text-red-400 border-red-500/50'
                  }>
                    {txn.status}
                  </Badge>
                </div>
              </div>
            ))}

            {filteredTransactions.length === 0 && (
              <div className="text-center py-12">
                <History className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No transactions found</p>
              </div>
            )}
          </div>

          {recentTransactions.length > 10 && (
            <Button variant="outline" className="w-full mt-4">
              <Download className="w-4 h-4 mr-2" />
              Export Full History
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Purchase Dialog */}
      <DiamondPurchaseDialog
        open={showPurchase}
        onOpenChange={setShowPurchase}
        onPurchase={(packageId, amount) => {
          // Handle purchase
          console.log('Purchase:', packageId, amount);
          setShowPurchase(false);
        }}
      />
    </div>
  );
}
