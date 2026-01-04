import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import {
  Users,
  DollarSign,
  TrendingUp,
  Shield,
  Settings,
  LayoutDashboard,
  Package,
  Bell,
  Key,
  Gem,
  Menu,
  X,
  CreditCard,
  UserCog,
  Crown,
  BarChart3,
  Radio,
  Target,
  Activity,
  LogOut
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { ProfileManagement } from './admin/ProfileManagement';
import { AgencyManagement } from './admin/AgencyManagement';
import { ApprovalManagement } from './ApprovalManagement';
import { PaymentGatewayManagement } from './admin/PaymentGatewayManagement';
import { MarketplaceManagement } from './admin/MarketplaceManagement';
import { PaymentNotifications } from './admin/PaymentNotifications';
import { APISettingsPanel } from './admin/APISettingsPanel';
import { UserManagement } from './admin/UserManagement';
import { TariffPlanManagement } from './admin/TariffPlanManagement';
import { CoworkerManagement } from './admin/CoworkerManagement';
import { UserAppControl } from './admin/UserAppControl';
import { LiveStreamingManagement } from './admin/LiveStreamingManagement';
import { NotificationManagement } from './admin/NotificationManagement';
import { AnalyticsDashboard } from './admin/AnalyticsDashboard';
import { MegaAdminDashboard } from './admin/MegaAdminDashboard';
import { AppVersionControl } from './admin/AppVersionControl';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'agent' | 'admin';
  avatar?: string;
}

interface ResponsiveAdminPanelProps {
  user: User;
  onLogout: () => void;
}

type TabType = 
  | 'dashboard'
  | 'users'
  | 'analytics'
  | 'agencies'
  | 'approvals'
  | 'payments'
  | 'marketplace'
  | 'notifications'
  | 'tariffs'
  | 'coworkers'
  | 'userappcontrol'
  | 'livestreaming'
  | 'appversions'
  | 'api';

export function ResponsiveAdminPanel({ user, onLogout }: ResponsiveAdminPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navItems = [
    { id: 'dashboard' as TabType, icon: LayoutDashboard, label: 'Dashboard', color: 'from-purple-500 to-pink-500' },
    { id: 'users' as TabType, icon: Users, label: 'Users', color: 'from-blue-500 to-cyan-500' },
    { id: 'analytics' as TabType, icon: BarChart3, label: 'Analytics', color: 'from-green-500 to-emerald-500' },
    { id: 'payments' as TabType, icon: DollarSign, label: 'Revenue', color: 'from-yellow-500 to-orange-500' },
    { id: 'notifications' as TabType, icon: Bell, label: 'Alerts', color: 'from-red-500 to-pink-500' },
  ];

  // Mock stats
  const stats = {
    totalUsers: 12458,
    activeUsers: 8234,
    totalRevenue: 145670.50,
    systemHealth: 99.8
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 overflow-hidden">
      {/* Mobile Top Header */}
      <motion.div 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-gray-900/95 via-purple-900/95 to-gray-900/95 backdrop-blur-xl border-b border-white/10"
      >
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="text-white hover:bg-white/10 w-10 h-10 p-0 rounded-full"
            >
              {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
                <Crown className="w-3.5 h-3.5 text-white" />
              </div>
              <div>
                <h1 className="text-xs font-black bg-gradient-to-r from-red-200 to-orange-200 bg-clip-text text-transparent whitespace-nowrap leading-tight">
                  Admin
                </h1>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[9px] text-gray-400">Online</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10 w-10 h-10 p-0 rounded-full relative"
            >
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                12
              </Badge>
            </Button>
            <Avatar 
              className="w-9 h-9 border-2 border-red-500 cursor-pointer"
            >
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="bg-gradient-to-br from-red-600 to-orange-600 text-white">
                {user.name[0]}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="px-3 pb-2">
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/5 rounded-lg p-2 border border-white/10">
              <p className="text-[10px] text-gray-400">Users</p>
              <p className="text-xs text-white font-bold">{(stats.totalUsers / 1000).toFixed(1)}K</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2 border border-white/10">
              <p className="text-[10px] text-gray-400">Active</p>
              <p className="text-xs text-green-400 font-bold">{(stats.activeUsers / 1000).toFixed(1)}K</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2 border border-white/10">
              <p className="text-[10px] text-gray-400">Revenue</p>
              <p className="text-xs text-yellow-400 font-bold">₹{(stats.totalRevenue / 1000).toFixed(0)}K</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2 border border-white/10">
              <p className="text-[10px] text-gray-400">Health</p>
              <p className="text-xs text-blue-400 font-bold">{stats.systemHealth}%</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="lg:hidden fixed top-[145px] left-0 bottom-0 w-72 z-50 bg-gradient-to-b from-gray-900 via-purple-900/50 to-gray-900 backdrop-blur-xl border-r border-white/10 overflow-y-auto"
          >
            <div className="p-4 space-y-2">
              {/* Admin Profile Section */}
              <div className="bg-white/5 rounded-2xl p-4 mb-4 border border-red-500/30">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="w-14 h-14 border-2 border-red-500">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-red-600 to-orange-600 text-white text-lg">
                      {user.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-bold text-white">{user.name}</h3>
                    <p className="text-xs text-red-300">Mega Admin</p>
                    <Badge className="mt-1 bg-red-500/20 text-red-300 text-[10px]">
                      Full Access
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Management Section */}
              <div className="mb-2">
                <p className="text-xs text-gray-500 uppercase font-bold px-2 mb-2">Management</p>
                {[
                  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                  { id: 'users', icon: Users, label: 'User Management' },
                  { id: 'agencies', icon: Target, label: 'Agency Management' },
                  { id: 'approvals', icon: Shield, label: 'Approvals' },
                  { id: 'coworkers', icon: UserCog, label: 'Coworkers' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={activeTab === item.id ? 'default' : 'ghost'}
                      className={`w-full justify-start mb-1 ${
                        activeTab === item.id
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                          : 'text-gray-300 hover:bg-white/10'
                      }`}
                      onClick={() => {
                        setActiveTab(item.id as TabType);
                        setShowMobileMenu(false);
                      }}
                    >
                      <Icon className="w-4 h-4 mr-3" />
                      {item.label}
                    </Button>
                  );
                })}
              </div>

              {/* Finance Section */}
              <div className="mb-2">
                <p className="text-xs text-gray-500 uppercase font-bold px-2 mb-2">Finance</p>
                {[
                  { id: 'payments', icon: CreditCard, label: 'Payment Gateway' },
                  { id: 'tariffs', icon: Crown, label: 'Tariff Plans' },
                  { id: 'marketplace', icon: Package, label: 'Marketplace' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={activeTab === item.id ? 'default' : 'ghost'}
                      className={`w-full justify-start mb-1 ${
                        activeTab === item.id
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                          : 'text-gray-300 hover:bg-white/10'
                      }`}
                      onClick={() => {
                        setActiveTab(item.id as TabType);
                        setShowMobileMenu(false);
                      }}
                    >
                      <Icon className="w-4 h-4 mr-3" />
                      {item.label}
                    </Button>
                  );
                })}
              </div>

              {/* System Section */}
              <div className="mb-2">
                <p className="text-xs text-gray-500 uppercase font-bold px-2 mb-2">System</p>
                {[
                  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
                  { id: 'notifications', icon: Bell, label: 'Notifications' },
                  { id: 'livestreaming', icon: Radio, label: 'Live Streaming' },
                  { id: 'appversions', icon: Package, label: 'App Versions' },
                  { id: 'userappcontrol', icon: Activity, label: 'App Control' },
                  { id: 'api', icon: Key, label: 'API Settings' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={activeTab === item.id ? 'default' : 'ghost'}
                      className={`w-full justify-start mb-1 ${
                        activeTab === item.id
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                          : 'text-gray-300 hover:bg-white/10'
                      }`}
                      onClick={() => {
                        setActiveTab(item.id as TabType);
                        setShowMobileMenu(false);
                      }}
                    >
                      <Icon className="w-4 h-4 mr-3" />
                      {item.label}
                    </Button>
                  );
                })}
              </div>

              <div className="border-t border-white/10 pt-2 mt-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-gray-300 hover:bg-white/10"
                >
                  <Settings className="w-4 h-4 mr-3" />
                  Settings
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-red-400 hover:bg-red-500/10"
                  onClick={onLogout}
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Logout
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop for mobile menu */}
      {showMobileMenu && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowMobileMenu(false)}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden pt-[145px] lg:pt-0 pb-16 lg:pb-0">
        <div className="h-full overflow-y-auto overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === 'dashboard' && <MegaAdminDashboard />}
              {activeTab === 'users' && <UserManagement />}
              {activeTab === 'analytics' && <AnalyticsDashboard />}
              {activeTab === 'agencies' && <AgencyManagement />}
              {activeTab === 'approvals' && <ApprovalManagement />}
              {activeTab === 'payments' && <PaymentGatewayManagement />}
              {activeTab === 'marketplace' && <MarketplaceManagement />}
              {activeTab === 'notifications' && (
                <>
                  <PaymentNotifications />
                  <NotificationManagement />
                </>
              )}
              {activeTab === 'tariffs' && <TariffPlanManagement />}
              {activeTab === 'coworkers' && <CoworkerManagement />}
              {activeTab === 'userappcontrol' && <UserAppControl />}
              {activeTab === 'livestreaming' && <LiveStreamingManagement />}
              {activeTab === 'appversions' && <AppVersionControl />}
              {activeTab === 'api' && <APISettingsPanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-gray-900 via-gray-900/98 to-gray-900/95 backdrop-blur-xl border-t border-white/10"
      >
        <div className="flex items-center justify-around px-2 py-2 safe-area-bottom">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="relative flex flex-col items-center justify-center flex-1 py-2 px-1"
                whileTap={{ scale: 0.9 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabAdmin"
                    className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl"
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
                <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center mb-1 transition-all ${
                  isActive 
                    ? `bg-gradient-to-br ${item.color} shadow-lg` 
                    : 'bg-white/5'
                }`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                </div>
                <span className={`text-[10px] font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-gray-500'
                }`}>
                  {item.label}
                </span>
                {item.id === 'notifications' && (
                  <Badge className="absolute top-1 right-1 w-4 h-4 p-0 flex items-center justify-center bg-red-500 text-white text-[8px]">
                    12
                  </Badge>
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}