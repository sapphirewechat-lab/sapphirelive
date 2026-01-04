import { useState } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Video,
  Gift,
  Crown,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Target,
  Award,
  Zap
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState('7d');
  const [loading, setLoading] = useState(false);

  // Revenue Data
  const revenueData = [
    { date: 'Mon', revenue: 12450, subscriptions: 3200, gifts: 5850, calls: 3400 },
    { date: 'Tue', revenue: 15230, subscriptions: 4100, gifts: 6430, calls: 4700 },
    { date: 'Wed', revenue: 18900, subscriptions: 5200, gifts: 7800, calls: 5900 },
    { date: 'Thu', revenue: 16750, subscriptions: 4500, gifts: 7250, calls: 5000 },
    { date: 'Fri', revenue: 21340, subscriptions: 6200, gifts: 8940, calls: 6200 },
    { date: 'Sat', revenue: 24800, subscriptions: 7500, gifts: 10200, calls: 7100 },
    { date: 'Sun', revenue: 23560, subscriptions: 7100, gifts: 9860, calls: 6600 },
  ];

  // User Growth Data
  const userGrowthData = [
    { month: 'Jan', users: 12000, influencers: 1200, vip: 450 },
    { month: 'Feb', users: 15400, influencers: 1450, vip: 580 },
    { month: 'Mar', users: 18900, influencers: 1780, vip: 720 },
    { month: 'Apr', users: 22300, influencers: 2100, vip: 890 },
    { month: 'May', users: 26700, influencers: 2450, vip: 1050 },
    { month: 'Jun', users: 31200, influencers: 2890, vip: 1280 },
  ];

  // Category Distribution
  const categoryData = [
    { name: 'Subscriptions', value: 35, color: '#8b5cf6' },
    { name: 'Virtual Gifts', value: 28, color: '#ec4899' },
    { name: 'Video Calls', value: 22, color: '#3b82f6' },
    { name: 'In-App Purchases', value: 15, color: '#f59e0b' },
  ];

  // Engagement Data
  const engagementData = [
    { hour: '00:00', users: 2340, calls: 450, streams: 120 },
    { hour: '04:00', users: 1890, calls: 320, streams: 80 },
    { hour: '08:00', users: 4560, calls: 780, streams: 210 },
    { hour: '12:00', users: 8920, calls: 1560, streams: 380 },
    { hour: '16:00', users: 12450, calls: 2340, streams: 520 },
    { hour: '20:00', users: 15670, calls: 3120, streams: 680 },
    { hour: '23:00', users: 11230, calls: 1980, streams: 450 },
  ];

  // Top Performers
  const topInfluencers = [
    { id: 1, name: 'Sarah Johnson', earnings: 15234, calls: 234, rating: 4.9 },
    { id: 2, name: 'Maria Garcia', earnings: 12890, calls: 198, rating: 4.8 },
    { id: 3, name: 'Alex Chen', earnings: 11456, calls: 176, rating: 4.9 },
    { id: 4, name: 'Emma Wilson', earnings: 10234, calls: 165, rating: 4.7 },
    { id: 5, name: 'David Lee', earnings: 9876, calls: 154, rating: 4.8 },
  ];

  // Platform Stats
  const stats = {
    totalRevenue: {
      value: 133030,
      change: 23.5,
      trend: 'up',
    },
    activeUsers: {
      value: 31200,
      change: 12.3,
      trend: 'up',
    },
    totalCalls: {
      value: 8456,
      change: -2.1,
      trend: 'down',
    },
    conversionRate: {
      value: 4.8,
      change: 0.5,
      trend: 'up',
    },
  };

  const handleExportReport = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Simulate download
      console.log('Exporting report...');
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">Analytics & Reports</h2>
          <p className="text-gray-400">Comprehensive platform analytics and insights</p>
        </div>
        <div className="flex gap-3">
          <select
            className="border rounded-md p-2 bg-white"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
          <Button variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button
            onClick={handleExportReport}
            disabled={loading}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <Download className="w-4 h-4 mr-2" />
            {loading ? 'Exporting...' : 'Export Report'}
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Revenue</p>
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <p className="text-3xl font-bold mb-2">${stats.totalRevenue.value.toLocaleString()}</p>
              <div className="flex items-center gap-2">
                {stats.totalRevenue.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
                <span className={`text-sm ${stats.totalRevenue.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stats.totalRevenue.change}%
                </span>
                <span className="text-sm text-gray-500">vs last period</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Active Users</p>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <p className="text-3xl font-bold mb-2">{stats.activeUsers.value.toLocaleString()}</p>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">{stats.activeUsers.change}%</span>
                <span className="text-sm text-gray-500">vs last period</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Calls</p>
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Video className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-3xl font-bold mb-2">{stats.totalCalls.value.toLocaleString()}</p>
              <div className="flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-600">{Math.abs(stats.totalCalls.change)}%</span>
                <span className="text-sm text-gray-500">vs last period</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Conversion Rate</p>
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-pink-600" />
                </div>
              </div>
              <p className="text-3xl font-bold mb-2">{stats.conversionRate.value}%</p>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">+{stats.conversionRate.change}%</span>
                <span className="text-sm text-gray-500">vs last period</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts */}
      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="top-performers">Top Performers</TabsTrigger>
        </TabsList>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Revenue Breakdown</CardTitle>
                <CardDescription>Daily revenue by source</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="subscriptions" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.8} />
                    <Area type="monotone" dataKey="gifts" stackId="1" stroke="#ec4899" fill="#ec4899" fillOpacity={0.8} />
                    <Area type="monotone" dataKey="calls" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.8} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Distribution</CardTitle>
                <CardDescription>By category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Revenue Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Subscription Revenue</p>
                    <p className="text-2xl font-bold">$46,450</p>
                    <p className="text-sm text-green-600 mt-1">+18.2% from last week</p>
                  </div>
                  <Crown className="w-8 h-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Gift Revenue</p>
                    <p className="text-2xl font-bold">$56,330</p>
                    <p className="text-sm text-green-600 mt-1">+24.5% from last week</p>
                  </div>
                  <Gift className="w-8 h-8 text-pink-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Call Revenue</p>
                    <p className="text-2xl font-bold">$30,250</p>
                    <p className="text-sm text-red-600 mt-1">-3.2% from last week</p>
                  </div>
                  <Video className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Growth</CardTitle>
              <CardDescription>Monthly user acquisition and retention</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="users" fill="#3b82f6" name="Total Users" />
                  <Bar dataKey="influencers" fill="#8b5cf6" name="Influencers" />
                  <Bar dataKey="vip" fill="#f59e0b" name="VIP Members" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-2">New Users</p>
                <p className="text-3xl font-bold mb-1">5,234</p>
                <p className="text-sm text-green-600">+12.5% this week</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-2">Retention Rate</p>
                <p className="text-3xl font-bold mb-1">78.4%</p>
                <p className="text-sm text-green-600">+2.3% this week</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-2">Avg Session</p>
                <p className="text-3xl font-bold mb-1">24m</p>
                <p className="text-sm text-green-600">+5.1% this week</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-2">Daily Active</p>
                <p className="text-3xl font-bold mb-1">18,921</p>
                <p className="text-sm text-green-600">+8.7% this week</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Engagement Tab */}
        <TabsContent value="engagement" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Platform Activity</CardTitle>
              <CardDescription>Hourly engagement metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} name="Active Users" />
                  <Line type="monotone" dataKey="calls" stroke="#8b5cf6" strokeWidth={2} name="Video Calls" />
                  <Line type="monotone" dataKey="streams" stroke="#ec4899" strokeWidth={2} name="Live Streams" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">Avg Call Duration</p>
                  <Activity className="w-5 h-5 text-purple-600" />
                </div>
                <p className="text-3xl font-bold mb-2">18m 34s</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '75%' }} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">Gifts Sent</p>
                  <Gift className="w-5 h-5 text-pink-600" />
                </div>
                <p className="text-3xl font-bold mb-2">12,456</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-pink-600 h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">Messages Sent</p>
                  <Zap className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-3xl font-bold mb-2">45,892</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '90%' }} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Top Performers Tab */}
        <TabsContent value="top-performers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Influencers</CardTitle>
              <CardDescription>Highest earning influencers this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topInfluencers.map((influencer, index) => (
                  <div key={influencer.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        index === 0 ? 'bg-yellow-100' :
                        index === 1 ? 'bg-gray-200' :
                        index === 2 ? 'bg-orange-100' :
                        'bg-blue-100'
                      }`}>
                        {index === 0 && <Crown className="w-6 h-6 text-yellow-600" />}
                        {index === 1 && <Award className="w-6 h-6 text-gray-600" />}
                        {index === 2 && <Award className="w-6 h-6 text-orange-600" />}
                        {index > 2 && <span className="font-bold text-blue-600">#{index + 1}</span>}
                      </div>
                      <div>
                        <p className="font-bold">{influencer.name}</p>
                        <p className="text-sm text-gray-600">{influencer.calls} calls completed</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">${influencer.earnings.toLocaleString()}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm font-medium">{influencer.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
