import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import {
  Gift,
  Heart,
  Star,
  Crown,
  Flame,
  Rocket,
  Trophy,
  Diamond,
  Sparkles,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  Search,
  CreditCard,
  Video,
  Coins,
  Plus,
  Minus,
  Radio,
  DollarSign,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface Transaction {
  id: string;
  type: 'gift_sent' | 'gift_received' | 'credit_purchase' | 'call_charge' | 'stream_charge' | 'subscription' | 'refund';
  amount: number;
  description: string;
  timestamp: string;
  date: string;
  relatedUser?: {
    name: string;
    avatar: string;
  };
  giftDetails?: {
    name: string;
    icon: any;
    color: string;
    quantity: number;
  };
  paymentMethod?: string;
  status: 'completed' | 'pending' | 'failed';
}

interface TransactionHistoryProps {
  userType: 'user' | 'agent';
}

export function TransactionHistory({ userType }: TransactionHistoryProps) {
  const [filter, setFilter] = useState<'all' | 'credits' | 'gifts' | 'calls'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'credit_purchase',
      amount: 500,
      description: 'Credit Package Purchase - Premium',
      timestamp: '2 hours ago',
      date: '2024-12-22',
      paymentMethod: 'Visa ****1234',
      status: 'completed'
    },
    {
      id: '2',
      type: 'gift_sent',
      amount: -200,
      description: 'Gift sent to Sarah Johnson',
      timestamp: '3 hours ago',
      date: '2024-12-22',
      relatedUser: {
        name: 'Sarah Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah'
      },
      giftDetails: {
        name: 'Crown',
        icon: Crown,
        color: 'from-yellow-400 to-orange-600',
        quantity: 2
      },
      status: 'completed'
    },
    {
      id: '3',
      type: 'call_charge',
      amount: -45,
      description: 'Video call with Emma Wilson',
      timestamp: '5 hours ago',
      date: '2024-12-22',
      relatedUser: {
        name: 'Emma Wilson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma'
      },
      status: 'completed'
    },
    {
      id: '4',
      type: 'stream_charge',
      amount: -25,
      description: 'Joined live stream by Mike Chen',
      timestamp: '1 day ago',
      date: '2024-12-21',
      relatedUser: {
        name: 'Mike Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike'
      },
      status: 'completed'
    },
    {
      id: '5',
      type: 'gift_sent',
      amount: -150,
      description: 'Gift sent to Sofia Martinez',
      timestamp: '1 day ago',
      date: '2024-12-21',
      relatedUser: {
        name: 'Sofia Martinez',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia'
      },
      giftDetails: {
        name: 'Rocket',
        icon: Rocket,
        color: 'from-blue-400 to-indigo-600',
        quantity: 2
      },
      status: 'completed'
    },
    {
      id: '6',
      type: 'credit_purchase',
      amount: 1000,
      description: 'Credit Package Purchase - Deluxe',
      timestamp: '2 days ago',
      date: '2024-12-20',
      paymentMethod: 'PayPal',
      status: 'completed'
    },
    {
      id: '7',
      type: 'subscription',
      amount: -99,
      description: 'Monthly VIP Subscription',
      timestamp: '3 days ago',
      date: '2024-12-19',
      paymentMethod: 'Visa ****1234',
      status: 'completed'
    },
    {
      id: '8',
      type: 'gift_sent',
      amount: -200,
      description: 'Gift sent to Alex Johnson',
      timestamp: '3 days ago',
      date: '2024-12-19',
      relatedUser: {
        name: 'Alex Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex'
      },
      giftDetails: {
        name: 'Diamond',
        icon: Diamond,
        color: 'from-cyan-300 to-purple-500',
        quantity: 1
      },
      status: 'completed'
    },
    {
      id: '9',
      type: 'call_charge',
      amount: -32,
      description: 'Video call with David Kim',
      timestamp: '4 days ago',
      date: '2024-12-18',
      relatedUser: {
        name: 'David Kim',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david'
      },
      status: 'completed'
    },
    {
      id: '10',
      type: 'refund',
      amount: 50,
      description: 'Refund for failed call connection',
      timestamp: '5 days ago',
      date: '2024-12-17',
      status: 'completed'
    },
  ];

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = 
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.relatedUser?.name.toLowerCase().includes(searchQuery.toLowerCase()) || false);
    
    let matchesFilter = true;
    if (filter === 'credits') {
      matchesFilter = ['credit_purchase', 'refund', 'subscription'].includes(t.type);
    } else if (filter === 'gifts') {
      matchesFilter = ['gift_sent', 'gift_received'].includes(t.type);
    } else if (filter === 'calls') {
      matchesFilter = ['call_charge', 'stream_charge'].includes(t.type);
    }
    
    return matchesSearch && matchesFilter;
  });

  const totalSpent = transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  
  const totalEarned = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'credit_purchase': return <Plus className="w-5 h-5 text-green-600" />;
      case 'gift_sent': return <Gift className="w-5 h-5 text-purple-600" />;
      case 'gift_received': return <Gift className="w-5 h-5 text-pink-600" />;
      case 'call_charge': return <Video className="w-5 h-5 text-blue-600" />;
      case 'stream_charge': return <Radio className="w-5 h-5 text-orange-600" />;
      case 'subscription': return <Star className="w-5 h-5 text-yellow-600" />;
      case 'refund': return <ArrowDownLeft className="w-5 h-5 text-green-600" />;
      default: return <Coins className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-blue-600" />
          Transaction History
        </h2>
        <p className="text-gray-600">
          Complete history of all your credits, gifts, and activities
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <TrendingUp className="w-6 h-6 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-green-900">{totalEarned}</p>
              <p className="text-sm text-green-700">Credits Added</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <TrendingDown className="w-6 h-6 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-red-900">{totalSpent}</p>
              <p className="text-sm text-red-700">Credits Spent</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <Coins className="w-6 h-6 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-blue-900">{totalEarned - totalSpent}</p>
              <p className="text-sm text-blue-700">Net Balance</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'credits' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('credits')}
          >
            <Coins className="w-4 h-4 mr-1" />
            Credits
          </Button>
          <Button
            variant={filter === 'gifts' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('gifts')}
          >
            <Gift className="w-4 h-4 mr-1" />
            Gifts
          </Button>
          <Button
            variant={filter === 'calls' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('calls')}
          >
            <Video className="w-4 h-4 mr-1" />
            Calls
          </Button>
        </div>
      </div>

      {/* Transaction List */}
      <div className="space-y-3">
        {filteredTransactions.map((transaction) => (
          <Card
            key={transaction.id}
            className="hover:shadow-lg transition-shadow"
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                {/* Transaction Icon */}
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  {transaction.giftDetails ? (
                    <div className={`w-full h-full bg-gradient-to-br ${transaction.giftDetails.color} rounded-xl flex items-center justify-center`}>
                      <transaction.giftDetails.icon className="w-6 h-6 text-white" />
                    </div>
                  ) : (
                    getTransactionIcon(transaction.type)
                  )}
                </div>

                {/* Transaction Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex-1">
                      <h3 className="font-bold">
                        {transaction.description}
                      </h3>
                      {transaction.giftDetails && (
                        <p className="text-sm text-gray-600">
                          {transaction.giftDetails.quantity}x {transaction.giftDetails.name}
                        </p>
                      )}
                      {transaction.paymentMethod && (
                        <p className="text-sm text-gray-600">
                          via {transaction.paymentMethod}
                        </p>
                      )}
                    </div>
                    <Badge
                      variant={transaction.amount > 0 ? 'default' : 'secondary'}
                      className={transaction.amount > 0 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-700'
                      }
                    >
                      {transaction.status}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3">
                      {transaction.relatedUser && (
                        <div className="flex items-center gap-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={transaction.relatedUser.avatar} alt={transaction.relatedUser.name} />
                            <AvatarFallback>{transaction.relatedUser.name[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-gray-600">{transaction.relatedUser.name}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-3 h-3" />
                        <span>{transaction.timestamp}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-lg ${
                        transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                      </p>
                      <p className="text-xs text-gray-500">credits</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTransactions.length === 0 && (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-gray-600">
              <CreditCard className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>No transactions found</p>
              <p className="text-sm">
                {filter === 'all' 
                  ? 'Your transaction history will appear here'
                  : `No ${filter} transactions found`
                }
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
