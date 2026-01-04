import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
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
  Filter,
  TrendingUp,
  Package
} from 'lucide-react';

interface GiftTransaction {
  id: string;
  type: 'sent' | 'received';
  giftName: string;
  giftIcon: any;
  giftColor: string;
  quantity: number;
  totalValue: number;
  recipientName?: string;
  recipientAvatar?: string;
  senderName?: string;
  senderAvatar?: string;
  timestamp: string;
  date: string;
}

interface GiftHistoryProps {
  userType: 'user' | 'agent';
}

export function GiftHistory({ userType }: GiftHistoryProps) {
  const [filter, setFilter] = useState<'all' | 'sent' | 'received'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const transactions: GiftTransaction[] = [
    {
      id: '1',
      type: 'sent',
      giftName: 'Crown',
      giftIcon: Crown,
      giftColor: 'from-yellow-400 to-orange-600',
      quantity: 2,
      totalValue: 200,
      recipientName: 'Sarah Johnson',
      recipientAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      timestamp: '2 hours ago',
      date: '2024-12-22'
    },
    {
      id: '2',
      type: 'received',
      giftName: 'Diamond',
      giftIcon: Diamond,
      giftColor: 'from-cyan-300 to-purple-500',
      quantity: 1,
      totalValue: 200,
      senderName: 'John Smith',
      senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
      timestamp: '5 hours ago',
      date: '2024-12-22'
    },
    {
      id: '3',
      type: 'sent',
      giftName: 'Rocket',
      giftIcon: Rocket,
      giftColor: 'from-blue-400 to-indigo-600',
      quantity: 3,
      totalValue: 225,
      recipientName: 'Emma Wilson',
      recipientAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      timestamp: '1 day ago',
      date: '2024-12-21'
    },
    {
      id: '4',
      type: 'received',
      giftName: 'Trophy',
      giftIcon: Trophy,
      giftColor: 'from-yellow-500 to-amber-600',
      quantity: 5,
      totalValue: 250,
      senderName: 'Mike Davis',
      senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
      timestamp: '1 day ago',
      date: '2024-12-21'
    },
    {
      id: '5',
      type: 'sent',
      giftName: 'Flame',
      giftIcon: Flame,
      giftColor: 'from-orange-400 to-red-600',
      quantity: 10,
      totalValue: 250,
      recipientName: 'Sofia Martinez',
      recipientAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia',
      timestamp: '2 days ago',
      date: '2024-12-20'
    },
    {
      id: '6',
      type: 'received',
      giftName: 'Star',
      giftIcon: Star,
      giftColor: 'from-yellow-400 to-orange-500',
      quantity: 15,
      totalValue: 150,
      senderName: 'Alex Johnson',
      senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      timestamp: '3 days ago',
      date: '2024-12-19'
    },
  ];

  const filteredTransactions = transactions.filter(t => {
    const matchesFilter = filter === 'all' || t.type === filter;
    const matchesSearch = 
      t.giftName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.recipientName?.toLowerCase().includes(searchQuery.toLowerCase()) || false) ||
      (t.senderName?.toLowerCase().includes(searchQuery.toLowerCase()) || false);
    return matchesFilter && matchesSearch;
  });

  const totalSent = transactions
    .filter(t => t.type === 'sent')
    .reduce((sum, t) => sum + t.totalValue, 0);
  
  const totalReceived = transactions
    .filter(t => t.type === 'received')
    .reduce((sum, t) => sum + t.totalValue, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Package className="w-6 h-6 text-purple-600" />
          Gift History
        </h2>
        <p className="text-gray-600">
          {userType === 'user' 
            ? 'Track all the gifts you\'ve sent to agents'
            : 'View all gifts received from your fans'
          }
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <Gift className="w-6 h-6 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-900">{transactions.length}</p>
              <p className="text-sm text-purple-700">Total Transactions</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <ArrowUpRight className="w-6 h-6 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-blue-900">{totalSent}</p>
              <p className="text-sm text-blue-700">Credits Spent</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <ArrowDownLeft className="w-6 h-6 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-green-900">{totalReceived}</p>
              <p className="text-sm text-green-700">Credits Received</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by gift or person..."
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
            variant={filter === 'sent' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('sent')}
          >
            <ArrowUpRight className="w-4 h-4 mr-1" />
            Sent
          </Button>
          <Button
            variant={filter === 'received' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('received')}
          >
            <ArrowDownLeft className="w-4 h-4 mr-1" />
            Received
          </Button>
        </div>
      </div>

      {/* Transaction List */}
      <div className="space-y-3">
        {filteredTransactions.map((transaction) => {
          const Icon = transaction.giftIcon;
          const person = transaction.type === 'sent' 
            ? { name: transaction.recipientName, avatar: transaction.recipientAvatar }
            : { name: transaction.senderName, avatar: transaction.senderAvatar };

          return (
            <Card
              key={transaction.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  {/* Gift Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${transaction.giftColor} rounded-xl flex items-center justify-center shadow-md flex-shrink-0`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Transaction Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h3 className="font-bold text-lg">
                          {transaction.quantity}x {transaction.giftName}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          {transaction.type === 'sent' ? (
                            <>
                              <ArrowUpRight className="w-4 h-4 text-blue-600" />
                              <span>Sent to</span>
                            </>
                          ) : (
                            <>
                              <ArrowDownLeft className="w-4 h-4 text-green-600" />
                              <span>Received from</span>
                            </>
                          )}
                          <span className="font-medium text-gray-900">{person.name}</span>
                        </div>
                      </div>
                      <Badge
                        variant={transaction.type === 'sent' ? 'secondary' : 'default'}
                        className={transaction.type === 'sent' 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-green-100 text-green-700'
                        }
                      >
                        {transaction.type === 'sent' ? 'Sent' : 'Received'}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={person.avatar} alt={person.name} />
                          <AvatarFallback>{person.name?.[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>{transaction.timestamp}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold text-lg ${
                          transaction.type === 'sent' ? 'text-blue-600' : 'text-green-600'
                        }`}>
                          {transaction.type === 'sent' ? '-' : '+'}{transaction.totalValue}
                        </p>
                        <p className="text-xs text-gray-500">credits</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredTransactions.length === 0 && (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-gray-600">
              <Gift className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>No gift history found</p>
              <p className="text-sm">
                {filter === 'sent' 
                  ? 'You haven\'t sent any gifts yet'
                  : filter === 'received'
                  ? 'You haven\'t received any gifts yet'
                  : 'Start sending or receiving gifts to see your history'
                }
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
