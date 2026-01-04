import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Video,
  Gift,
  Trophy,
  Heart,
  MessageCircle,
  TrendingUp,
  Sparkles,
  Crown,
  Zap,
  Star,
  Users,
  Phone,
  Eye,
  Calendar,
  ArrowUpRight,
  Play,
  Radio,
  Flame,
  Target
} from 'lucide-react';
import { Button } from '../ui/button';
import { useSapphires } from '../../contexts/SapphiresContext';
import { useNavigate } from 'react-router-dom';

interface UserDashboardProps {
  userId: string;
  onNavigate?: (tab: string) => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ userId, onNavigate }) => {
  const [stats, setStats] = useState({
    totalCalls: 234,
    totalDuration: '45h 30m',
    giftsReceived: 156,
    giftsSent: 89,
    gamesPlayed: 156,
    gamesWon: 89,
    winRate: 57,
    favorites: 23,
    favoritesOnline: 12,
    messages: 1234,
    unreadMessages: 45,
    streamsWatched: 89,
    totalWatchTime: '23h 15m'
  });

  const [activities, setActivities] = useState([
    {
      id: '1',
      type: 'call',
      title: 'Video call with Sarah',
      time: '2 hours ago',
      icon: Video,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: '2',
      type: 'gift',
      title: 'Sent Rose to Emma',
      time: '5 hours ago',
      icon: Gift,
      color: 'from-pink-500 to-red-500'
    },
    {
      id: '3',
      type: 'game',
      title: 'Won Lucky Wheel',
      time: '1 day ago',
      icon: Trophy,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: '4',
      type: 'stream',
      title: 'Watched Live Stream',
      time: '1 day ago',
      icon: Radio,
      color: 'from-blue-500 to-cyan-500'
    }
  ]);

  const { balance } = useSapphires();

  const quickActions = [
    {
      id: 'video-call',
      title: 'Start Video Call',
      description: 'Connect with influencers',
      icon: Video,
      color: 'from-purple-500 to-pink-600',
      action: () => onNavigate?.('agents')
    },
    {
      id: 'random',
      title: 'Random Match',
      description: 'Meet someone new',
      icon: Zap,
      color: 'from-yellow-500 to-orange-600',
      action: () => onNavigate?.('random')
    },
    {
      id: 'live-streams',
      title: 'Live Streams',
      description: 'Watch live broadcasts',
      icon: Radio,
      color: 'from-blue-500 to-cyan-600',
      action: () => onNavigate?.('livestreams')
    },
    {
      id: 'games',
      title: 'Play Games',
      description: 'Win big prizes',
      icon: Trophy,
      color: 'from-green-500 to-emerald-600',
      action: () => onNavigate?.('games')
    }
  ];

  const statsCards = [
    {
      label: 'Video Calls',
      value: stats.totalCalls,
      subValue: stats.totalDuration,
      icon: Video,
      color: 'from-purple-500 to-pink-600',
      change: '+12%'
    },
    {
      label: 'Gifts Sent',
      value: stats.giftsSent,
      subValue: `${stats.giftsReceived} received`,
      icon: Gift,
      color: 'from-pink-500 to-rose-600',
      change: '+8%'
    },
    {
      label: 'Games Won',
      value: stats.gamesWon,
      subValue: `${stats.winRate}% win rate`,
      icon: Trophy,
      color: 'from-yellow-500 to-orange-600',
      change: '+23%'
    },
    {
      label: 'Favorites',
      value: stats.favorites,
      subValue: `${stats.favoritesOnline} online`,
      icon: Heart,
      color: 'from-red-500 to-pink-600',
      change: '+5%'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [180, 0, 180],
            opacity: [0.5, 0.3, 0.5]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-pink-500/30 to-purple-500/30 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 md:mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent mb-2 drop-shadow-2xl">
                Welcome Back! 🎉
              </h1>
              <p className="text-blue-200/80 text-sm md:text-base">
                Ready for your next adventure?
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
                  <p className="text-xs text-blue-200/60">Your Balance</p>
                  <p className="text-xl md:text-2xl font-black text-white">{balance.toLocaleString()} 💎</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Quick Actions - Premium Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={action.action}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-2xl relative overflow-hidden group cursor-pointer text-left"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 mb-3 md:mb-4`}>
                    <Icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <h3 className="text-base md:text-lg font-black text-white mb-1">{action.title}</h3>
                  <p className="text-xs md:text-sm text-blue-200/70">{action.description}</p>
                </div>
                <motion.div
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100"
                  initial={{ x: -10 }}
                  whileHover={{ x: 0 }}
                >
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </motion.div>
              </motion.button>
            );
          })}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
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
                  <div className="text-2xl md:text-3xl font-black text-white mb-1">{stat.value}</div>
                  <div className="text-blue-200/70 text-xs md:text-sm font-medium mb-1">{stat.label}</div>
                  <div className="text-blue-200/50 text-xs">{stat.subValue}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Recent Activity & Trending */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-4 md:p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl md:text-2xl font-black text-white">Recent Activity</h3>
              <Button
                size="sm"
                variant="ghost"
                className="text-blue-200 hover:text-white hover:bg-white/10 rounded-xl"
              >
                View All
              </Button>
            </div>
            <div className="space-y-3">
              {activities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                    className="flex items-center gap-3 md:gap-4 p-3 md:p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                  >
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${activity.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                      <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-white text-sm md:text-base truncate">{activity.title}</p>
                      <p className="text-xs md:text-sm text-blue-200/60">{activity.time}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Trending Now */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-4 md:p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />
                <h3 className="text-xl md:text-2xl font-black text-white">Trending Now</h3>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Sarah Johnson', status: 'Live Streaming', viewers: '2.3K', color: 'from-red-500 to-pink-600' },
                { name: 'Emma Wilson', status: 'Available for Call', viewers: '1.8K', color: 'from-purple-500 to-pink-600' },
                { name: 'Lucky Wheel', status: 'Jackpot: 50K 💎', viewers: '5.2K', color: 'from-yellow-500 to-orange-600' },
                { name: 'Party Room #1', status: '12 participants', viewers: '890', color: 'from-blue-500 to-cyan-600' }
              ].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ x: -5, scale: 1.02 }}
                  className="flex items-center gap-3 md:gap-4 p-3 md:p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer group"
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                    <Crown className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-white text-sm md:text-base truncate group-hover:text-blue-200 transition-colors">
                      {item.name}
                    </p>
                    <p className="text-xs md:text-sm text-blue-200/60">{item.status}</p>
                  </div>
                  <div className="flex items-center gap-1 text-blue-200/80">
                    <Eye className="w-4 h-4" />
                    <span className="text-xs md:text-sm font-bold">{item.viewers}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
