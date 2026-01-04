import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Users,
  DollarSign,
  Gift,
  Gamepad2,
  Video,
  UserPlus,
  Target,
  Award,
  AlertCircle
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Button } from '../ui/button';
import { projectId, publicAnonKey } from '../../lib/supabase';
import { toast } from 'sonner';

const COLORS = ['#9333EA', '#EC4899', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'];

export const EnhancedAdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [giftAnalytics, setGiftAnalytics] = useState<any>(null);
  const [gamingAnalytics, setGamingAnalytics] = useState<any>(null);
  const [partyRoomAnalytics, setPartyRoomAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | 'all'>('30d');

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');

      // Fetch platform stats
      const statsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/analytics/stats`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );
      const statsData = await statsResponse.json();
      if (statsData.success) setStats(statsData.stats);

      // Fetch gift analytics
      const giftResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gifts/analytics/revenue`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );
      const giftData = await giftResponse.json();
      if (giftData.success) setGiftAnalytics(giftData.analytics);

      // Fetch gaming analytics
      const gamingResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gaming/analytics/revenue`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );
      const gamingData = await gamingResponse.json();
      if (gamingData.success) setGamingAnalytics(gamingData.analytics);

      // Fetch party room analytics
      const partyRoomResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/party-rooms/analytics/revenue`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );
      const partyRoomData = await partyRoomResponse.json();
      if (partyRoomData.success) setPartyRoomAnalytics(partyRoomData);

    } catch (error) {
      console.error('Error fetching analytics:', error);
      toast.error('Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  // Calculate total revenue
  const totalRevenue = (giftAnalytics?.totalRevenue || 0) + 
                      (gamingAnalytics?.totalRevenue || 0) + 
                      (partyRoomAnalytics?.totalRevenue || 0);

  // Revenue breakdown data for pie chart
  const revenueBreakdown = [
    { name: 'Gifts', value: giftAnalytics?.totalRevenue || 0 },
    { name: 'Gaming', value: gamingAnalytics?.totalRevenue || 0 },
    { name: 'Party Rooms', value: partyRoomAnalytics?.totalRevenue || 0 }
  ].filter(item => item.value > 0);

  // Mock revenue trend data
  const revenueTrend = [
    { date: 'Mon', gifts: 1200, gaming: 800, partyRooms: 400 },
    { date: 'Tue', gifts: 1500, gaming: 1200, partyRooms: 600 },
    { date: 'Wed', gifts: 1800, gaming: 1500, partyRooms: 800 },
    { date: 'Thu', gifts: 2200, gaming: 1800, partyRooms: 1000 },
    { date: 'Fri', gifts: 2800, gaming: 2200, partyRooms: 1200 },
    { date: 'Sat', gifts: 3500, gaming: 2800, partyRooms: 1500 },
    { date: 'Sun', gifts: 3200, gaming: 2500, partyRooms: 1400 }
  ];

  // User growth data
  const userGrowth = [
    { month: 'Jan', users: 1200, influencers: 45 },
    { month: 'Feb', users: 1800, influencers: 68 },
    { month: 'Mar', users: 2500, influencers: 95 },
    { month: 'Apr', users: 3200, influencers: 125 },
    { month: 'May', users: 4100, influencers: 168 },
    { month: 'Jun', users: 5200, influencers: 215 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Admin Analytics
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Complete platform overview with hidden revenue metrics
            </p>
          </div>

          <div className="flex gap-2">
            {(['7d', '30d', 'all'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  timeRange === range
                    ? 'bg-purple-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {range === 'all' ? 'All Time' : range.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold opacity-90">Total Revenue (Hidden)</h3>
              <DollarSign className="w-8 h-8 opacity-80" />
            </div>
            <div className="text-4xl font-bold mb-2">{totalRevenue.toLocaleString()} 💎</div>
            <div className="flex items-center gap-2 text-sm opacity-90">
              <TrendingUp className="w-4 h-4" />
              <span>+23.5% from last period</span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Total Users</h3>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
            <div className="text-4xl font-bold mb-2">{stats.totalUsers.toLocaleString()}</div>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <UserPlus className="w-4 h-4" />
              <span>+{Math.floor(stats.totalUsers * 0.12)} this week</span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Influencers</h3>
              <Award className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="text-4xl font-bold mb-2">{stats.totalAgents.toLocaleString()}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stats.totalAgents > 0 ? Math.floor(stats.totalUsers / stats.totalAgents) : 0} users per influencer
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Active Calls</h3>
              <Video className="w-8 h-8 text-green-500" />
            </div>
            <div className="text-4xl font-bold mb-2">{stats.activeCalls}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stats.totalCalls.toLocaleString()} total calls
            </div>
          </motion.div>
        </div>

        {/* Revenue Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue by Source */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Target className="w-6 h-6 text-purple-600" />
              Revenue Sources (Hidden from Users)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={revenueBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value.toLocaleString()} 💎`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {revenueBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Details */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-purple-600" />
              Revenue Breakdown
            </h3>
            <div className="space-y-4">
              {giftAnalytics && (
                <div className="border-l-4 border-pink-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Gift className="w-5 h-5 text-pink-500" />
                      <span className="font-semibold">Gift Revenue</span>
                    </div>
                    <span className="text-2xl font-bold text-pink-600">
                      {giftAnalytics.totalRevenue.toLocaleString()} 💎
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {giftAnalytics.totalGifts.toLocaleString()} gifts sent
                  </div>
                  <div className="text-xs text-purple-600 font-semibold mt-1">
                    30-70% system margin (hidden)
                  </div>
                </div>
              )}

              {gamingAnalytics && (
                <div className="border-l-4 border-purple-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Gamepad2 className="w-5 h-5 text-purple-500" />
                      <span className="font-semibold">Gaming Revenue</span>
                    </div>
                    <span className="text-2xl font-bold text-purple-600">
                      {gamingAnalytics.totalRevenue.toLocaleString()} 💎
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {gamingAnalytics.totalGames.toLocaleString()} games played • {gamingAnalytics.winRate}% win rate
                  </div>
                  <div className="text-xs text-purple-600 font-semibold mt-1">
                    40-80% system margin + 30% TDS (hidden)
                  </div>
                  {gamingAnalytics.totalTDS > 0 && (
                    <div className="text-xs text-green-600 font-semibold mt-1">
                      {gamingAnalytics.totalTDS.toLocaleString()} 💎 TDS collected
                    </div>
                  )}
                </div>
              )}

              {partyRoomAnalytics && partyRoomAnalytics.totalRevenue > 0 && (
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold">Party Room Revenue</span>
                    </div>
                    <span className="text-2xl font-bold text-blue-600">
                      {partyRoomAnalytics.totalRevenue.toLocaleString()} 💎
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {partyRoomAnalytics.totalRooms} total rooms • {partyRoomAnalytics.activeRooms} active
                  </div>
                  <div className="text-xs text-purple-600 font-semibold mt-1">
                    30% of entry fees (hidden)
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Revenue Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl mb-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            7-Day Revenue Trend (Hidden Metrics)
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={revenueTrend}>
              <defs>
                <linearGradient id="colorGifts" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EC4899" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#EC4899" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorGaming" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9333EA" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#9333EA" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPartyRooms" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="gifts" stroke="#EC4899" fillOpacity={1} fill="url(#colorGifts)" name="Gift Revenue" />
              <Area type="monotone" dataKey="gaming" stroke="#9333EA" fillOpacity={1} fill="url(#colorGaming)" name="Gaming Revenue" />
              <Area type="monotone" dataKey="partyRooms" stroke="#06B6D4" fillOpacity={1} fill="url(#colorPartyRooms)" name="Party Room Revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* User Growth */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl mb-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-600" />
            User & Influencer Growth
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userGrowth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="users" fill="#9333EA" name="Users" />
              <Bar dataKey="influencers" fill="#EC4899" name="Influencers" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-400 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-yellow-900 dark:text-yellow-200 mb-2">
                Hidden Revenue Metrics
              </h4>
              <p className="text-sm text-yellow-800 dark:text-yellow-300">
                All revenue calculations, profit margins, and TDS deductions are computed server-side and 
                hidden from regular users and influencers. Only administrators can view these metrics. 
                This ensures complete transparency for platform owners while maintaining user trust.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};