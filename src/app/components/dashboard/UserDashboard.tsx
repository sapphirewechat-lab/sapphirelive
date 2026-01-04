import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  Users,
  Video,
  MessageCircle,
  Sparkles,
  Settings,
  LogOut,
  Wallet,
  TrendingUp,
  Gift,
  Clock,
  BarChart3,
  Bell
} from 'lucide-react';
import { Button } from '../ui/button';
import { UserDiscovery } from '../discovery/UserDiscovery';
import { SapphiresRecharge } from '../wallet/SapphiresRecharge';
import { VideoCall } from '../video/VideoCall';
import { useSapphires } from '../../contexts/SapphiresContext';
import { toast } from 'sonner';

interface UserDashboardProps {
  user: any;
  onLogout: () => void;
}

type View = 'home' | 'discover' | 'calls' | 'messages' | 'wallet';

export const UserDashboard: React.FC<UserDashboardProps> = ({ user, onLogout }) => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [showRecharge, setShowRecharge] = useState(false);
  const [activeCall, setActiveCall] = useState<any>(null);
  const { balance, loading } = useSapphires();

  const handleStartCall = (targetUser: any) => {
    if (balance < 10) {
      toast.error('Insufficient Sapphires', {
        description: 'You need at least 10 Sapphires to start a call',
        action: {
          label: 'Recharge',
          onClick: () => setShowRecharge(true)
        }
      });
      return;
    }

    setActiveCall(targetUser);
    toast.success(`Starting call with ${targetUser.name}...`);
  };

  const handleEndCall = () => {
    setActiveCall(null);
    setCurrentView('home');
  };

  const handleStartChat = (targetUser: any) => {
    toast.info(`Chat with ${targetUser.name}`, {
      description: 'Opening chat... (Feature in development)'
    });
  };

  const stats = [
    {
      label: 'Total Calls',
      value: '24',
      icon: Video,
      color: 'from-blue-500 to-blue-600',
      change: '+3 this week'
    },
    {
      label: 'Messages',
      value: '156',
      icon: MessageCircle,
      color: 'from-green-500 to-green-600',
      change: '+12 today'
    },
    {
      label: 'Gifts Sent',
      value: '42',
      icon: Gift,
      color: 'from-pink-500 to-pink-600',
      change: '+5 this week'
    },
    {
      label: 'Call Time',
      value: '12.5h',
      icon: Clock,
      color: 'from-purple-500 to-purple-600',
      change: 'This month'
    }
  ];

  if (activeCall) {
    return (
      <VideoCall
        recipientId={activeCall.id}
        recipientName={activeCall.name}
        recipientAvatar={activeCall.avatar}
        onEndCall={handleEndCall}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
      {/* Top Navigation Bar */}
      <nav className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Sapphire Live
              </h1>
            </div>

            {/* Sapphires Balance */}
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                className="gap-2"
                onClick={() => {}}
              >
                <Bell className="w-5 h-5" />
                <span className="hidden md:inline">Notifications</span>
              </Button>

              <motion.div
                whileHover={{ scale: 1.02 }}
                onClick={() => setShowRecharge(true)}
                className="cursor-pointer bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl flex items-center gap-3 shadow-lg"
              >
                <Sparkles className="w-5 h-5" />
                <div>
                  <div className="text-xs opacity-90">Sapphires</div>
                  <div className="font-bold text-lg">
                    {loading ? '...' : balance.toLocaleString()}
                  </div>
                </div>
                <Wallet className="w-5 h-5" />
              </motion.div>

              {/* User Menu */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onLogout}
                  className="gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden md:inline">Logout</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        {currentView === 'home' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-8">
              <h2 className="text-4xl font-bold mb-2">
                Welcome back, {user?.name || 'User'}! 👋
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Ready to connect with amazing people?
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                      {stat.label}
                    </div>
                    <div className="text-green-600 dark:text-green-400 text-xs font-semibold">
                      {stat.change}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentView('discover')}
                className="bg-gradient-to-br from-purple-600 to-pink-600 text-white p-8 rounded-2xl shadow-xl text-left"
              >
                <Users className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Discover People</h3>
                <p className="text-white/90">Find and connect with new friends</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowRecharge(true)}
                className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-8 rounded-2xl shadow-xl text-left"
              >
                <Wallet className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Recharge Sapphires</h3>
                <p className="text-white/90">Get more sapphires for calls and gifts</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toast.info('Feature coming soon!')}
                className="bg-gradient-to-br from-pink-600 to-red-600 text-white p-8 rounded-2xl shadow-xl text-left"
              >
                <Video className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Go Live</h3>
                <p className="text-white/90">Start your own live stream</p>
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Discover View */}
        {currentView === 'discover' && (
          <div>
            <Button
              onClick={() => setCurrentView('home')}
              variant="outline"
              className="mb-6"
            >
              ← Back to Home
            </Button>
            <UserDiscovery
              currentUserId={user?.id}
              onStartCall={handleStartCall}
              onStartChat={handleStartChat}
            />
          </div>
        )}
      </div>

      {/* Recharge Modal */}
      <AnimatePresence>
        {showRecharge && (
          <SapphiresRecharge onClose={() => setShowRecharge(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};
