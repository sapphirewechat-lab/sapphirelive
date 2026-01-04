import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  DollarSign,
  TrendingUp,
  Gift,
  Users,
  Video,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Calendar,
  CreditCard,
  Sparkles
} from 'lucide-react';
import { Button } from '../ui/button';
import { useSapphires } from '../../contexts/SapphiresContext';
import { projectId, publicAnonKey } from '../../lib/supabase';
import { toast } from 'sonner';

interface InfluencerDashboardProps {
  userId: string;
}

export const InfluencerDashboard: React.FC<InfluencerDashboardProps> = ({ userId }) => {
  const [earnings, setEarnings] = useState({
    today: 0,
    thisWeek: 0,
    thisMonth: 0,
    total: 0,
    pending: 0
  });
  
  const [stats, setStats] = useState({
    totalGiftsReceived: 0,
    totalViewers: 0,
    totalCalls: 0,
    totalFollowers: 0,
    avgRating: 4.8
  });

  const [recentGifts, setRecentGifts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState<'today' | 'week' | 'month' | 'all'>('week');
  const { balance } = useSapphires();

  useEffect(() => {
    fetchEarningsData();
  }, [userId, timeFilter]);

  const fetchEarningsData = async () => {
    setLoading(true);
    try {
      // Use mock data for frontend-only demo
      const mockEarningsData = {
        today: 1250,
        thisWeek: 8430,
        thisMonth: 28450,
        total: 125600,
        pending: 4200
      };

      const mockStatsData = {
        totalGiftsReceived: 342,
        totalViewers: 15620,
        totalCalls: 234,
        totalFollowers: 3421,
        avgRating: 4.8
      };

      const mockRecentGifts = [
        {
          id: '1',
          giftName: 'Diamond Ring',
          giftIcon: '💍',
          value: 500,
          senderName: 'John Doe',
          context: 'From John Doe',
          timestamp: new Date().toISOString()
        },
        {
          id: '2',
          giftName: 'Golden Crown',
          giftIcon: '👑',
          value: 1000,
          senderName: 'Jane Smith',
          context: 'From Jane Smith',
          timestamp: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: '3',
          giftName: 'Sports Car',
          giftIcon: '🏎️',
          value: 2500,
          senderName: 'Mike Johnson',
          context: 'From Mike Johnson',
          timestamp: new Date(Date.now() - 7200000).toISOString()
        }
      ];

      setEarnings(mockEarningsData);
      setStats(mockStatsData);
      setRecentGifts(mockRecentGifts);
      
      /* Production code (currently disabled for frontend-only demo):
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');

      // Fetch gift stats
      const giftStatsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gifts/${userId}/stats`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );

      const giftStatsData = await giftStatsResponse.json();
      
      if (giftStatsData.success) {
        setStats(prev => ({
          ...prev,
          totalGiftsReceived: giftStatsData.stats.totalGiftsReceived || 0
        }));

        setEarnings(prev => ({
          ...prev,
          total: giftStatsData.stats.totalEarnings || 0,
          thisMonth: giftStatsData.stats.totalEarnings || 0, // Demo data
          thisWeek: Math.floor((giftStatsData.stats.totalEarnings || 0) * 0.3),
          today: Math.floor((giftStatsData.stats.totalEarnings || 0) * 0.1),
          pending: Math.floor((giftStatsData.stats.totalEarnings || 0) * 0.2)
        }));
      }

      // Fetch recent gifts
      const giftsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gifts/${userId}/history?type=received&limit=10`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );

      const giftsData = await giftsResponse.json();
      if (giftsData.success) {
        setRecentGifts(giftsData.gifts);
      }

      // Mock additional stats for demo
      setStats(prev => ({
        ...prev,
        totalViewers: 8456,
        totalCalls: 234,
        totalFollowers: 1243,
        avgRating: 4.8
      }));
      */
    } catch (error) {
      console.error('Error fetching earnings data:', error);
      // Use fallback mock data on error
      setEarnings({
        today: 1250,
        thisWeek: 8430,
        thisMonth: 28450,
        total: 125600,
        pending: 4200
      });
      setStats({
        totalGiftsReceived: 342,
        totalViewers: 15620,
        totalCalls: 234,
        totalFollowers: 3421,
        avgRating: 4.8
      });
    } finally {
      setLoading(false);
    }
  };

  const requestPayout = async () => {
    if (earnings.pending < 1000) {
      toast.error('Minimum payout is 1,000 Sapphires');
      return;
    }

    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/payouts/request`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({ amount: earnings.pending })
        }
      );

      const data = await response.json();
      if (data.success) {
        toast.success('Payout requested successfully!', {
          description: 'You will receive payment within 3-5 business days'
        });
        setEarnings(prev => ({ ...prev, pending: 0 }));
      } else {
        toast.error('Failed to request payout');
      }
    } catch (error) {
      console.error('Error requesting payout:', error);
      toast.error('Failed to request payout');
    }
  };

  const statCards = [
    {
      label: 'Total Earnings',
      value: `${earnings.total.toLocaleString()} 💎`,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-600',
      change: '+12.5%'
    },
    {
      label: 'Gifts Received',
      value: stats.totalGiftsReceived,
      icon: Gift,
      color: 'from-pink-500 to-rose-600',
      change: '+8.2%'
    },
    {
      label: 'Total Viewers',
      value: stats.totalViewers.toLocaleString(),
      icon: Eye,
      color: 'from-blue-500 to-cyan-600',
      change: '+15.3%'
    },
    {
      label: 'Followers',
      value: stats.totalFollowers.toLocaleString(),
      icon: Users,
      color: 'from-purple-500 to-violet-600',
      change: '+6.7%'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
            opacity: [0.5, 0.3, 0.5]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 md:mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2 drop-shadow-2xl">
                Influencer Dashboard
              </h1>
              <p className="text-purple-200/80 text-sm md:text-base">
                Track your earnings and performance in real-time
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-4 md:px-6 py-3 md:py-4 shadow-2xl"
            >
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-yellow-400" />
                </motion.div>
                <div>
                  <p className="text-xs text-purple-200/60">Total Balance</p>
                  <p className="text-xl md:text-2xl font-black text-white">{balance.toLocaleString()} 💎</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Enhanced Earnings Overview - Glassmorphism Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          {/* Main Balance Card - Full width on mobile, 2 cols on tablet+ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="col-span-1 md:col-span-2 bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 text-white p-6 md:p-8 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base md:text-lg font-bold opacity-90">Available Balance</h3>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-6 h-6 md:w-8 md:h-8" />
                </motion.div>
              </div>
              <div className="text-4xl md:text-6xl font-black mb-3 drop-shadow-lg">{balance.toLocaleString()} 💎</div>
              <p className="text-sm md:text-base opacity-90">Current Sapphires balance</p>
              <div className="mt-4 flex gap-2">
                <div className="h-2 flex-1 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Pending Card - Glassmorphism */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 md:p-6 rounded-3xl shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-purple-200/80">Pending</h3>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg">
                  <CreditCard className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
              </div>
              <div className="text-2xl md:text-3xl font-black text-white mb-2">{earnings.pending.toLocaleString()} 💎</div>
              <Button
                onClick={requestPayout}
                disabled={earnings.pending < 1000}
                size="sm"
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white border-0 shadow-lg font-bold mt-3 rounded-xl h-9 md:h-10"
              >
                Request Payout
              </Button>
            </div>
          </motion.div>

          {/* This Month Card - Glassmorphism */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 md:p-6 rounded-3xl shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-purple-200/80">This Month</h3>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
              </div>
              <div className="text-2xl md:text-3xl font-black text-white mb-2">{earnings.thisMonth.toLocaleString()} 💎</div>
              <div className="flex items-center text-green-400 text-sm font-bold">
                <ArrowUpRight className="w-4 h-4" />
                <span>+{Math.floor(Math.random() * 30 + 10)}%</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Stats Grid - Premium Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-2xl relative overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3 md:mb-4">
                    <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
                    </div>
                    <div className="flex items-center text-green-400 text-xs md:text-sm font-bold">
                      <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4" />
                      {stat.change}
                    </div>
                  </div>
                  <div className="text-xl md:text-3xl font-black text-white mb-1">{stat.value}</div>
                  <div className="text-purple-200/70 text-xs md:text-sm font-medium">{stat.label}</div>
                </div>
                
                {/* Animated Border */}
                <motion.div
                  className="absolute inset-0 rounded-2xl md:rounded-3xl"
                  style={{
                    background: `linear-gradient(45deg, transparent, ${stat.color.includes('green') ? '#10b981' : stat.color.includes('pink') ? '#ec4899' : stat.color.includes('blue') ? '#3b82f6' : '#a855f7'}, transparent)`,
                    opacity: 0
                  }}
                  whileHover={{ opacity: 0.2 }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Recent Gifts - Enhanced Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-4 md:p-8 mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h3 className="text-2xl md:text-3xl font-black text-white">Recent Gifts</h3>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl w-full md:w-auto"
            >
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>

          {recentGifts.length === 0 ? (
            <div className="text-center py-12 md:py-16">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Gift className="w-16 h-16 md:w-20 md:h-20 text-purple-300/50 mx-auto mb-4" />
              </motion.div>
              <p className="text-purple-200/60 text-sm md:text-base">No gifts received yet</p>
            </div>
          ) : (
            <div className="space-y-3 md:space-y-4">
              {recentGifts.map((gift, index) => (
                <motion.div
                  key={gift.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 md:p-5 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="text-3xl md:text-5xl flex-shrink-0"
                    >
                      {gift.giftIcon}
                    </motion.div>
                    <div>
                      <h4 className="font-bold text-white text-base md:text-lg group-hover:text-purple-200 transition-colors">
                        {gift.giftName}
                      </h4>
                      <p className="text-xs md:text-sm text-purple-200/60">
                        {new Date(gift.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="font-black text-lg md:text-xl text-green-400 mb-1">
                      +{gift.value} 💎
                    </div>
                    <div className="text-xs md:text-sm text-purple-200/50">
                      {gift.context}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Payout History - Enhanced Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-4 md:p-8"
        >
          <h3 className="text-2xl md:text-3xl font-black text-white mb-6">Payout History</h3>
          <div className="text-center py-12 md:py-16">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <CreditCard className="w-16 h-16 md:w-20 md:h-20 text-purple-300/50 mx-auto mb-4" />
            </motion.div>
            <p className="text-purple-200/60 mb-4 text-sm md:text-base">No payouts yet</p>
            <p className="text-xs md:text-sm text-purple-200/40">
              Minimum payout: 1,000 Sapphires • Processing time: 3-5 business days
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};