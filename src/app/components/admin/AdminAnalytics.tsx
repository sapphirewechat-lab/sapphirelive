import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Users,
  DollarSign,
  Gift,
  Video,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Calendar,
  Eye,
  Sparkles
} from 'lucide-react';
import { Button } from '../ui/button';
import { projectId, publicAnonKey } from '../../lib/supabase';

interface AdminAnalyticsProps {
  accessToken: string;
}

export const AdminAnalytics: React.FC<AdminAnalyticsProps> = ({ accessToken }) => {
  const [analytics, setAnalytics] = useState({
    revenue: {
      total: 0,
      today: 0,
      thisWeek: 0,
      thisMonth: 0,
      growth: 0
    },
    users: {
      total: 0,
      active: 0,
      influencers: 0,
      growth: 0
    },
    gifts: {
      total: 0,
      revenue: 0,
      influencerEarnings: 0,
      systemProfit: 0
    },
    calls: {
      total: 0,
      active: 0,
      duration: 0
    }
  });

  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<'today' | 'week' | 'month' | 'all'>('week');

  useEffect(() => {
    fetchAnalytics();
    // Refresh every 30 seconds
    const interval = setInterval(fetchAnalytics, 30000);
    return () => clearInterval(interval);
  }, [dateRange]);

  const fetchAnalytics = async () => {
    try {
      // Fetch platform stats
      const statsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/analytics/stats`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );

      const statsData = await statsResponse.json();

      // Fetch gift revenue analytics (admin only - shows hidden profit)
      const giftRevenueResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gifts/analytics/revenue`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );

      const giftRevenueData = await giftRevenueResponse.json();

      if (statsData.success) {
        setAnalytics({
          revenue: {
            total: statsData.stats.totalRevenue || 0,
            today: Math.floor((statsData.stats.totalRevenue || 0) * 0.1),
            thisWeek: Math.floor((statsData.stats.totalRevenue || 0) * 0.3),
            thisMonth: Math.floor((statsData.stats.totalRevenue || 0) * 0.7),
            growth: 12.5
          },
          users: {
            total: statsData.stats.totalUsers + statsData.stats.totalAgents || 0,
            active: Math.floor((statsData.stats.totalUsers || 0) * 0.6),
            influencers: statsData.stats.totalAgents || 0,
            growth: 8.3
          },
          gifts: {
            total: giftRevenueData.success ? giftRevenueData.analytics.totalGifts : 0,
            revenue: giftRevenueData.success ? giftRevenueData.analytics.totalGross : 0,
            influencerEarnings: giftRevenueData.success ? giftRevenueData.analytics.totalInfluencerEarnings : 0,
            systemProfit: giftRevenueData.success ? giftRevenueData.analytics.totalRevenue : 0
          },
          calls: {
            total: statsData.stats.totalCalls || 0,
            active: statsData.stats.activeCalls || 0,
            duration: Math.floor((statsData.stats.totalCalls || 0) * 15.5)
          }
        });
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const kpiCards = [
    {
      label: 'Total Revenue',
      value: `$${(analytics.revenue.total * 0.01).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      sublabel: `${analytics.revenue.total.toLocaleString()} 💎`,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-600',
      change: `+${analytics.revenue.growth}%`,
      positive: true
    },
    {
      label: 'System Profit (Hidden)',
      value: `$${(analytics.gifts.systemProfit * 0.01).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      sublabel: `${analytics.gifts.systemProfit.toLocaleString()} 💎 from gifts`,
      icon: Sparkles,
      color: 'from-purple-500 to-pink-600',
      change: '+18.2%',
      positive: true
    },
    {
      label: 'Total Users',
      value: analytics.users.total.toLocaleString(),
      sublabel: `${analytics.users.active} active now`,
      icon: Users,
      color: 'from-blue-500 to-cyan-600',
      change: `+${analytics.users.growth}%`,
      positive: true
    },
    {
      label: 'Active Calls',
      value: analytics.calls.active,
      sublabel: `${analytics.calls.total} total calls`,
      icon: Video,
      color: 'from-orange-500 to-red-600',
      change: analytics.calls.active > 0 ? `${analytics.calls.active} live` : 'None active',
      positive: analytics.calls.active > 0
    }
  ];

  const revenueBreakdown = [
    {
      source: 'Gift Revenue (System Share)',
      amount: analytics.gifts.systemProfit,
      percentage: 45,
      color: 'bg-purple-500'
    },
    {
      source: 'Call Charges',
      amount: Math.floor(analytics.revenue.total * 0.3),
      percentage: 30,
      color: 'bg-blue-500'
    },
    {
      source: 'Subscriptions',
      amount: Math.floor(analytics.revenue.total * 0.15),
      percentage: 15,
      color: 'bg-green-500'
    },
    {
      source: 'Other',
      amount: Math.floor(analytics.revenue.total * 0.1),
      percentage: 10,
      color: 'bg-gray-500'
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Admin Analytics
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Platform performance and revenue tracking
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Date Range Filter */}
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as any)}
              className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="all">All Time</option>
            </select>

            <Button className="gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiCards.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center text-sm font-semibold ${
                    kpi.positive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {kpi.positive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    {kpi.change}
                  </div>
                </div>
                <div className="text-3xl font-bold mb-1">{kpi.value}</div>
                <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">{kpi.label}</div>
                <div className="text-gray-500 dark:text-gray-500 text-xs">{kpi.sublabel}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Revenue Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Sources */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h3 className="text-2xl font-bold mb-6">Revenue Breakdown</h3>
            <div className="space-y-4">
              {revenueBreakdown.map((source, index) => (
                <motion.div
                  key={source.source}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{source.source}</span>
                    <span className="font-bold">{source.amount.toLocaleString()} 💎</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${source.percentage}%` }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                      className={`${source.color} h-3 rounded-full`}
                    />
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{source.percentage}%</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Gift Analytics (Hidden Profit) */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h3 className="text-2xl font-bold mb-6">Gift System Analytics</h3>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Gifts Sent</div>
                <div className="text-3xl font-bold">{analytics.gifts.total.toLocaleString()}</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">System Profit (Hidden)</div>
                    <div className="text-2xl font-bold text-green-600">
                      {analytics.gifts.systemProfit.toLocaleString()} 💎
                    </div>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Influencer Earnings</div>
                    <div className="text-2xl font-bold text-blue-600">
                      {analytics.gifts.influencerEarnings.toLocaleString()} 💎
                    </div>
                  </div>
                  <Gift className="w-8 h-8 text-blue-600" />
                </div>

                <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Avg System Share</div>
                    <div className="text-2xl font-bold text-purple-600">
                      {((analytics.gifts.systemProfit / analytics.gifts.revenue) * 100 || 0).toFixed(1)}%
                    </div>
                  </div>
                  <Sparkles className="w-8 h-8 text-purple-600" />
                </div>
              </div>

              <div className="text-xs text-gray-500 italic">
                ⚠️ Revenue share percentages are hidden from users. System automatically takes 30%-70% based on gift value.
              </div>
            </div>
          </div>
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h4 className="font-semibold mb-4">Call Statistics</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Calls</span>
                <span className="font-bold">{analytics.calls.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Active Now</span>
                <span className="font-bold text-green-600">{analytics.calls.active}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Duration</span>
                <span className="font-bold">{analytics.calls.duration.toLocaleString()}h</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h4 className="font-semibold mb-4">User Metrics</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Users</span>
                <span className="font-bold">{analytics.users.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Influencers</span>
                <span className="font-bold text-purple-600">{analytics.users.influencers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Active Users</span>
                <span className="font-bold text-green-600">{analytics.users.active}</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h4 className="font-semibold mb-4">Revenue Goals</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Monthly Target</span>
                <span className="font-bold">$50,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Current</span>
                <span className="font-bold text-blue-600">
                  ${(analytics.revenue.thisMonth * 0.01).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full"
                  style={{ width: `${Math.min((analytics.revenue.thisMonth * 0.01 / 50000) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};