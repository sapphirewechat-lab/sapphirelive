import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  ChevronRight,
  ChevronDown,
  Coins,
  Diamond,
  Users,
  Video,
  Gift,
  TrendingUp,
  Clock,
  Award,
  Star,
  Zap,
  Heart,
  MessageCircle,
  Phone,
  DollarSign,
  Calendar,
  Target,
  Trophy,
  Flame,
  Crown,
  Eye,
  ThumbsUp,
  Share2,
  Globe,
  MapPin,
} from 'lucide-react';

interface DashboardCard {
  id: string;
  title: string;
  icon: any;
  iconColor: string;
  value: string | number;
  subValue?: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  details?: {
    label: string;
    value: string | number;
  }[];
  description?: string;
  gradient: string;
}

interface ExpandableDashboardProps {
  userRole: 'user' | 'agent';
  userId: string;
}

export function ExpandableDashboard({ userRole, userId }: ExpandableDashboardProps) {
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'icons' | 'expanded'>('icons');

  const toggleCard = (cardId: string) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(cardId)) {
      newExpanded.delete(cardId);
    } else {
      newExpanded.add(cardId);
    }
    setExpandedCards(newExpanded);
  };

  const toggleAllCards = () => {
    if (viewMode === 'icons') {
      setViewMode('expanded');
      // Expand all cards
      const allCardIds = new Set(dashboardCards.map(card => card.id));
      setExpandedCards(allCardIds);
    } else {
      setViewMode('icons');
      setExpandedCards(new Set());
    }
  };

  // User Dashboard Cards
  const userDashboardCards: DashboardCard[] = [
    {
      id: 'balance',
      title: 'Balance',
      icon: Diamond,
      iconColor: 'text-blue-500',
      value: '12,450',
      subValue: '💎 Diamonds',
      trend: { value: '+15%', isPositive: true },
      gradient: 'from-blue-500 to-cyan-500',
      details: [
        { label: 'Diamonds', value: '12,450 💎' },
        { label: 'Total Value', value: '$124.50' },
        { label: 'This Month', value: '+2,340 💎' },
        { label: 'Status', value: 'Active' },
      ],
      description: 'Your total wallet balance in diamonds',
    },
    {
      id: 'calls',
      title: 'Video Calls',
      icon: Video,
      iconColor: 'text-purple-500',
      value: '234',
      subValue: '45h 30m',
      trend: { value: '+8%', isPositive: true },
      gradient: 'from-purple-500 to-pink-500',
      details: [
        { label: 'Total Calls', value: '234' },
        { label: 'Total Duration', value: '45h 30m' },
        { label: 'Avg Duration', value: '11.6 min' },
        { label: 'This Week', value: '12 calls' },
      ],
      description: 'Your video call statistics and history',
    },
    {
      id: 'gifts',
      title: 'Gifts',
      icon: Gift,
      iconColor: 'text-pink-500',
      value: '156',
      subValue: 'Sent: 89',
      trend: { value: '+12%', isPositive: true },
      gradient: 'from-pink-500 to-red-500',
      details: [
        { label: 'Received', value: '156' },
        { label: 'Sent', value: '89' },
        { label: 'Favorite', value: '🌹 Rose' },
        { label: 'Total Value', value: '3,450 coins' },
      ],
      description: 'Gifts sent and received during calls',
    },
    {
      id: 'games',
      title: 'Games',
      icon: Trophy,
      iconColor: 'text-blue-500',
      value: '156',
      subValue: 'Win Rate: 57%',
      trend: { value: '+23%', isPositive: true },
      gradient: 'from-blue-500 to-cyan-500',
      details: [
        { label: 'Games Played', value: '156' },
        { label: 'Games Won', value: '89' },
        { label: 'Win Rate', value: '57.05%' },
        { label: 'Net Profit', value: '+3,300 coins' },
      ],
      description: 'Your gaming statistics and earnings',
    },
    {
      id: 'favorites',
      title: 'Favorites',
      icon: Heart,
      iconColor: 'text-red-500',
      value: '23',
      subValue: '12 online',
      gradient: 'from-red-500 to-pink-500',
      details: [
        { label: 'Total Favorites', value: '23' },
        { label: 'Online Now', value: '12' },
        { label: 'Called Today', value: '5' },
        { label: 'New This Week', value: '3' },
      ],
      description: 'Your favorite agents and their availability',
    },
    {
      id: 'messages',
      title: 'Messages',
      icon: MessageCircle,
      iconColor: 'text-green-500',
      value: '1,234',
      subValue: '45 unread',
      gradient: 'from-green-500 to-emerald-500',
      details: [
        { label: 'Total Messages', value: '1,234' },
        { label: 'Unread', value: '45' },
        { label: 'Today', value: '78 messages' },
        { label: 'Active Chats', value: '12' },
      ],
      description: 'Your message activity and conversations',
    },
  ];

  // Agent Dashboard Cards
  const agentDashboardCards: DashboardCard[] = [
    {
      id: 'earnings',
      title: 'Earnings',
      icon: DollarSign,
      iconColor: 'text-green-500',
      value: '$2,450',
      subValue: 'This Month',
      trend: { value: '+18%', isPositive: true },
      gradient: 'from-green-500 to-emerald-500',
      details: [
        { label: 'This Month', value: '$2,450' },
        { label: 'Last Month', value: '$2,100' },
        { label: 'Total Earned', value: '$15,680' },
        { label: 'Pending', value: '$340' },
      ],
      description: 'Your total earnings from calls and gifts',
    },
    {
      id: 'calls',
      title: 'Call Stats',
      icon: Phone,
      iconColor: 'text-blue-500',
      value: '567',
      subValue: '89h 45m',
      trend: { value: '+12%', isPositive: true },
      gradient: 'from-blue-500 to-purple-500',
      details: [
        { label: 'Total Calls', value: '567' },
        { label: 'Total Duration', value: '89h 45m' },
        { label: 'Avg Duration', value: '9.5 min' },
        { label: 'Completion Rate', value: '94%' },
      ],
      description: 'Your call performance and duration statistics',
    },
    {
      id: 'rating',
      title: 'Rating',
      icon: Star,
      iconColor: 'text-yellow-500',
      value: '4.8',
      subValue: '234 reviews',
      trend: { value: '+0.2', isPositive: true },
      gradient: 'from-yellow-500 to-orange-500',
      details: [
        { label: 'Average Rating', value: '4.8 ⭐' },
        { label: 'Total Reviews', value: '234' },
        { label: '5 Star Reviews', value: '189 (81%)' },
        { label: 'This Month', value: '+23 reviews' },
      ],
      description: 'Your rating and customer reviews',
    },
    {
      id: 'gifts',
      title: 'Gifts Received',
      icon: Gift,
      iconColor: 'text-pink-500',
      value: '892',
      subValue: '12,450 coins',
      trend: { value: '+25%', isPositive: true },
      gradient: 'from-pink-500 to-rose-500',
      details: [
        { label: 'Total Gifts', value: '892' },
        { label: 'Gift Value', value: '12,450 coins' },
        { label: 'Top Gift', value: '💎 Diamond Crown' },
        { label: 'This Week', value: '67 gifts' },
      ],
      description: 'Gifts received from users during calls',
    },
    {
      id: 'followers',
      title: 'Followers',
      icon: Users,
      iconColor: 'text-purple-500',
      value: '1,234',
      subValue: '+45 this week',
      trend: { value: '+8%', isPositive: true },
      gradient: 'from-purple-500 to-indigo-500',
      details: [
        { label: 'Total Followers', value: '1,234' },
        { label: 'This Week', value: '+45' },
        { label: 'Active Followers', value: '890' },
        { label: 'VIP Followers', value: '78' },
      ],
      description: 'Your follower count and growth',
    },
    {
      id: 'availability',
      title: 'Availability',
      icon: Clock,
      iconColor: 'text-cyan-500',
      value: '45h 30m',
      subValue: 'This Week',
      gradient: 'from-cyan-500 to-blue-500',
      details: [
        { label: 'This Week', value: '45h 30m' },
        { label: 'Online Now', value: '2h 15m' },
        { label: 'Peak Hours', value: '8PM - 11PM' },
        { label: 'Utilization', value: '76%' },
      ],
      description: 'Your online time and availability',
    },
    {
      id: 'performance',
      title: 'Performance',
      icon: TrendingUp,
      iconColor: 'text-green-500',
      value: '94%',
      subValue: 'Completion Rate',
      trend: { value: '+3%', isPositive: true },
      gradient: 'from-green-500 to-teal-500',
      details: [
        { label: 'Completion Rate', value: '94%' },
        { label: 'Response Time', value: '< 30s' },
        { label: 'Call Quality', value: '4.9/5.0' },
        { label: 'Punctuality', value: '98%' },
      ],
      description: 'Your overall performance metrics',
    },
    {
      id: 'rank',
      title: 'Rank',
      icon: Crown,
      iconColor: 'text-yellow-500',
      value: '#247',
      subValue: 'Global Rank',
      trend: { value: '↑15', isPositive: true },
      gradient: 'from-yellow-500 to-amber-500',
      details: [
        { label: 'Global Rank', value: '#247' },
        { label: 'Country Rank', value: '#12' },
        { label: 'Level', value: 'Diamond Agent' },
        { label: 'Next Level', value: '250 XP' },
      ],
      description: 'Your ranking among all agents',
    },
  ];

  const dashboardCards = userRole === 'user' ? userDashboardCards : agentDashboardCards;

  return (
    <div className="space-y-6">
      {/* Header with Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <p className="text-sm text-gray-600">
            {viewMode === 'icons' ? 'Click cards to expand details' : 'Showing all details'}
          </p>
        </div>
        
        <Button
          onClick={toggleAllCards}
          variant="outline"
          className="gap-2"
        >
          {viewMode === 'icons' ? (
            <>
              <ChevronRight className="w-4 h-4" />
              Expand All
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              Collapse All
            </>
          )}
        </Button>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {dashboardCards.map((card) => {
          const isExpanded = expandedCards.has(card.id);
          const Icon = card.icon;

          return (
            <motion.div
              key={card.id}
              layout
              className={`${
                isExpanded ? 'col-span-2 md:col-span-3 lg:col-span-2' : 'col-span-1'
              }`}
            >
              <Card
                className={`cursor-pointer hover:shadow-lg transition-all ${
                  isExpanded ? 'border-purple-300 shadow-md' : ''
                }`}
                onClick={() => toggleCard(card.id)}
              >
                {/* Icon-Only View (Default) */}
                {!isExpanded && (
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center space-y-3">
                      {/* Icon */}
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Title */}
                      <div>
                        <h3 className="font-semibold text-sm mb-1">{card.title}</h3>
                        <p className="text-2xl font-bold">{card.value}</p>
                        {card.subValue && (
                          <p className="text-xs text-gray-500 mt-1">{card.subValue}</p>
                        )}
                      </div>

                      {/* Trend Badge */}
                      {card.trend && (
                        <Badge
                          className={`${
                            card.trend.isPositive
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {card.trend.value}
                        </Badge>
                      )}

                      {/* Expand Indicator */}
                      <div className="pt-2">
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  </CardContent>
                )}

                {/* Expanded View */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <CardHeader className={`bg-gradient-to-r ${card.gradient} text-white`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <CardTitle className="text-white">{card.title}</CardTitle>
                            {card.trend && (
                              <p className="text-sm text-white/80">
                                {card.trend.value} from last period
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </CardHeader>

                    <CardContent className="pt-6">
                      {/* Main Value */}
                      <div className="text-center mb-6 pb-6 border-b">
                        <p className="text-4xl font-bold mb-2">{card.value}</p>
                        {card.subValue && (
                          <p className="text-gray-600">{card.subValue}</p>
                        )}
                        {card.description && (
                          <p className="text-sm text-gray-500 mt-2">{card.description}</p>
                        )}
                      </div>

                      {/* Detailed Stats */}
                      {card.details && (
                        <div className="space-y-3">
                          {card.details.map((detail, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                            >
                              <span className="text-sm text-gray-600">{detail.label}</span>
                              <span className="font-semibold">{detail.value}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-3 mt-6">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                        <Button
                          size="sm"
                          className={`bg-gradient-to-r ${card.gradient} text-white`}
                        >
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {userRole === 'user' ? (
              <>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                  <Video className="w-6 h-6 text-purple-500" />
                  <span className="text-sm">Start Call</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                  <Gift className="w-6 h-6 text-pink-500" />
                  <span className="text-sm">Send Gift</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                  <Trophy className="w-6 h-6 text-blue-500" />
                  <span className="text-sm">Play Games</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                  <Coins className="w-6 h-6 text-yellow-500" />
                  <span className="text-sm">Buy Coins</span>
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                  <Phone className="w-6 h-6 text-green-500" />
                  <span className="text-sm">Go Online</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                  <DollarSign className="w-6 h-6 text-green-500" />
                  <span className="text-sm">Withdraw</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                  <Calendar className="w-6 h-6 text-blue-500" />
                  <span className="text-sm">Schedule</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                  <TrendingUp className="w-6 h-6 text-purple-500" />
                  <span className="text-sm">Analytics</span>
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}