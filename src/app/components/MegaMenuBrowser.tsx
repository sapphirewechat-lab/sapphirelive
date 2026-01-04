/**
 * 🔥 MEGA MENU FOR BROWSER VIEW
 * Comprehensive navigation menu for all three apps (User, Agent, Admin)
 * Responsive, touch-optimized, Chamet-style design
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  Home,
  Video,
  Users,
  MessageCircle,
  Settings,
  Crown,
  Gamepad2,
  Radio,
  Gift,
  Wallet,
  TrendingUp,
  Shield,
  BarChart3,
  Calendar,
  Award,
  Bell,
  Heart,
  Star,
  Zap,
  Target,
  Phone,
  Camera,
  User,
  DollarSign,
  Globe,
  Lock,
  FileText,
  Package,
  Sparkles
} from 'lucide-react';
import { useColors } from '../hooks/useColors';
import { useResponsive } from '../hooks/useResponsive';

interface MenuItem {
  id: string;
  label: string;
  icon: any;
  description?: string;
  badge?: string | number;
  href?: string;
  onClick?: () => void;
  children?: MenuItem[];
}

interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
  color: string;
}

interface MegaMenuProps {
  userRole: 'user' | 'agent' | 'admin';
  onNavigate?: (path: string) => void;
}

export function MegaMenuBrowser({ userRole, onNavigate }: MegaMenuProps) {
  const colors = useColors();
  const { isMobile } = useResponsive();
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Menu configuration based on user role
  const getMenuCategories = (): MenuCategory[] => {
    if (userRole === 'user') {
      return [
        {
          id: 'discover',
          title: 'Discover',
          color: colors.primary[500],
          items: [
            { id: 'home', label: 'Home', icon: Home, description: 'Your personalized feed' },
            { id: 'live-streams', label: 'Live Streams', icon: Radio, description: 'Watch live influencers', badge: 'LIVE' },
            { id: 'agents', label: 'Browse Agents', icon: Users, description: 'Find your perfect match' },
            { id: 'random-call', label: 'Random Call', icon: Phone, description: 'Meet new people', badge: 'HOT' },
            { id: 'party-rooms', label: 'Party Rooms', icon: Users, description: 'Join group video chats' },
          ]
        },
        {
          id: 'entertainment',
          title: 'Entertainment',
          color: '#ec4899',
          items: [
            { id: 'games', label: 'Games', icon: Gamepad2, description: '14+ betting games', badge: 'NEW' },
            { id: 'reels', label: 'Reels', icon: Video, description: 'Short videos & stories' },
            { id: 'gifts', label: 'Gift Store', icon: Gift, description: 'Send virtual gifts' },
            { id: 'achievements', label: 'Achievements', icon: Award, description: '50+ achievements' },
          ]
        },
        {
          id: 'account',
          title: 'Account',
          color: '#8b5cf6',
          items: [
            { id: 'profile', label: 'My Profile', icon: User, description: 'View & edit profile' },
            { id: 'wallet', label: 'Wallet', icon: Wallet, description: 'Manage sapphires' },
            { id: 'vip', label: 'VIP Subscription', icon: Crown, description: '6 premium tiers', badge: 'VIP' },
            { id: 'messages', label: 'Messages', icon: MessageCircle, description: 'Chat with friends', badge: 3 },
            { id: 'settings', label: 'Settings', icon: Settings, description: 'App preferences' },
          ]
        },
      ];
    } else if (userRole === 'agent') {
      return [
        {
          id: 'work',
          title: 'Work',
          color: colors.primary[500],
          items: [
            { id: 'dashboard', label: 'Dashboard', icon: Home, description: 'Your overview' },
            { id: 'go-live', label: 'Go Live', icon: Camera, description: 'Start streaming', badge: 'LIVE' },
            { id: 'calls', label: 'Video Calls', icon: Phone, description: 'Manage calls' },
            { id: 'schedule', label: 'Schedule', icon: Calendar, description: 'Manage availability' },
            { id: 'clients', label: 'My Clients', icon: Users, description: 'Client management' },
          ]
        },
        {
          id: 'earnings',
          title: 'Earnings',
          color: '#10b981',
          items: [
            { id: 'performance', label: 'Performance', icon: TrendingUp, description: 'Earnings & stats' },
            { id: 'wallet', label: 'Wallet', icon: Wallet, description: 'Withdraw earnings' },
            { id: 'rewards', label: 'Rewards', icon: Gift, description: 'Bonuses & incentives' },
            { id: 'analytics', label: 'Analytics', icon: BarChart3, description: 'Detailed insights' },
          ]
        },
        {
          id: 'content',
          title: 'Content',
          color: '#f59e0b',
          items: [
            { id: 'blog', label: 'My Blog', icon: FileText, description: 'Share your story' },
            { id: 'reels', label: 'My Reels', icon: Video, description: 'Upload videos' },
            { id: 'games', label: 'Games', icon: Gamepad2, description: 'Play & earn' },
          ]
        },
        {
          id: 'account',
          title: 'Account',
          color: '#8b5cf6',
          items: [
            { id: 'profile', label: 'My Profile', icon: User, description: 'Edit profile' },
            { id: 'verification', label: 'Verification', icon: Shield, description: 'ID verification' },
            { id: 'settings', label: 'Settings', icon: Settings, description: 'Preferences' },
          ]
        },
      ];
    } else {
      // Admin menu
      return [
        {
          id: 'management',
          title: 'Management',
          color: colors.primary[500],
          items: [
            { id: 'dashboard', label: 'Dashboard', icon: Home, description: 'Admin overview' },
            { id: 'users', label: 'User Management', icon: Users, description: 'Manage all users' },
            { id: 'agents', label: 'Agent Management', icon: Star, description: 'Manage agents' },
            { id: 'agency', label: 'Agency System', icon: Users, description: '3-tier agencies' },
            { id: 'approvals', label: 'Approvals', icon: Shield, description: 'Pending approvals', badge: 5 },
          ]
        },
        {
          id: 'content',
          title: 'Content & Safety',
          color: '#ef4444',
          items: [
            { id: 'live-streams', label: 'Live Streams', icon: Radio, description: 'Monitor streams' },
            { id: 'moderation', label: 'Moderation', icon: Shield, description: 'AI moderation' },
            { id: 'reports', label: 'Reports', icon: Bell, description: 'User reports', badge: 12 },
            { id: 'activity', label: 'Activity Monitor', icon: Target, description: 'Bot detection' },
          ]
        },
        {
          id: 'revenue',
          title: 'Revenue & Finance',
          color: '#10b981',
          items: [
            { id: 'revenue', label: 'Revenue', icon: DollarSign, description: 'Platform earnings' },
            { id: 'settlements', label: 'Settlements', icon: Wallet, description: 'Agent payouts' },
            { id: 'tariff-plans', label: 'Tariff Plans', icon: Package, description: 'Pricing management' },
            { id: 'analytics', label: 'Analytics', icon: BarChart3, description: 'Financial insights' },
          ]
        },
        {
          id: 'marketplace',
          title: 'Marketplace',
          color: '#f59e0b',
          items: [
            { id: 'gifts', label: 'Gift Store', icon: Gift, description: 'Manage gifts' },
            { id: 'skins', label: 'Skin Marketplace', icon: Sparkles, description: 'Video filters' },
            { id: 'vip', label: 'VIP Tiers', icon: Crown, description: 'Subscription plans' },
          ]
        },
        {
          id: 'system',
          title: 'System',
          color: '#8b5cf6',
          items: [
            { id: 'api', label: 'API Settings', icon: Globe, description: 'Integrations' },
            { id: 'notifications', label: 'Notifications', icon: Bell, description: 'System alerts' },
            { id: 'security', label: 'Security', icon: Lock, description: 'Platform security' },
            { id: 'settings', label: 'Settings', icon: Settings, description: 'System config' },
          ]
        },
      ];
    }
  };

  const categories = getMenuCategories();

  const handleItemClick = (item: MenuItem) => {
    if (item.onClick) {
      item.onClick();
    } else if (item.href) {
      onNavigate?.(item.href);
    } else if (item.id) {
      onNavigate?.(item.id);
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Menu Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-3 rounded-xl transition-all active:scale-95 shadow-lg"
        style={{
          background: isOpen 
            ? `linear-gradient(135deg, ${colors.primary[600]} 0%, ${colors.primary[700]} 100%)`
            : `linear-gradient(135deg, ${colors.primary[500]} 0%, ${colors.primary[600]} 100%)`,
          boxShadow: `0 8px 24px ${colors.primary[500]}40`,
        }}
      >
        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </motion.div>
      </button>

      {/* Mega Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: -400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -400, opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className={`fixed left-0 top-0 bottom-0 z-50 overflow-y-auto ${
                isMobile ? 'w-full' : 'w-96'
              }`}
              style={{
                background: `linear-gradient(180deg, ${colors.background.primary} 0%, ${colors.background.secondary} 100%)`,
                borderRight: `1px solid ${colors.border.medium}`,
                boxShadow: '0 0 60px rgba(0,0,0,0.5)'
              }}
            >
              {/* Header */}
              <div 
                className="sticky top-0 z-10 p-6 pb-4"
                style={{
                  background: `linear-gradient(180deg, ${colors.background.primary} 0%, ${colors.background.primary}00 100%)`,
                  borderBottom: `1px solid ${colors.border.light}`
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h2 
                    className="text-2xl font-bold"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary[400]} 0%, ${colors.primary[600]} 100%)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    Menu
                  </h2>
                  <div 
                    className="px-3 py-1 rounded-full text-xs font-bold uppercase"
                    style={{
                      background: `${colors.primary[500]}20`,
                      color: colors.primary[400],
                      border: `1px solid ${colors.primary[500]}40`
                    }}
                  >
                    {userRole}
                  </div>
                </div>
                <p className="text-sm" style={{ color: colors.text.secondary }}>
                  Access all features of Sapphire Live
                </p>
              </div>

              {/* Menu Categories */}
              <div className="p-4 space-y-6 pb-20">
                {categories.map((category) => (
                  <div key={category.id} className="space-y-2">
                    {/* Category Header */}
                    <div className="flex items-center gap-2 px-2 mb-3">
                      <div 
                        className="w-1 h-4 rounded-full"
                        style={{ background: category.color }}
                      />
                      <h3 
                        className="text-sm font-bold uppercase tracking-wide"
                        style={{ color: category.color }}
                      >
                        {category.title}
                      </h3>
                    </div>

                    {/* Category Items */}
                    <div className="space-y-1">
                      {category.items.map((item) => (
                        <motion.button
                          key={item.id}
                          onClick={() => handleItemClick(item)}
                          whileHover={{ scale: 1.02, x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full p-3 rounded-xl text-left transition-all relative overflow-hidden"
                          style={{
                            background: activeCategory === item.id
                              ? `${category.color}20`
                              : colors.surface.elevated,
                            border: `1px solid ${
                              activeCategory === item.id
                                ? `${category.color}40`
                                : colors.border.light
                            }`
                          }}
                          onMouseEnter={() => setActiveCategory(item.id)}
                          onMouseLeave={() => setActiveCategory(null)}
                        >
                          <div className="flex items-center gap-3 relative z-10">
                            {/* Icon */}
                            <div 
                              className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                              style={{
                                background: `${category.color}20`,
                                border: `1px solid ${category.color}30`
                              }}
                            >
                              <item.icon 
                                className="w-5 h-5" 
                                style={{ color: category.color }}
                              />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <span 
                                  className="font-semibold text-sm"
                                  style={{ color: colors.text.primary }}
                                >
                                  {item.label}
                                </span>
                                {item.badge && (
                                  <span 
                                    className="px-2 py-0.5 rounded-full text-xs font-bold"
                                    style={{
                                      background: category.color,
                                      color: 'white'
                                    }}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              {item.description && (
                                <p 
                                  className="text-xs truncate"
                                  style={{ color: colors.text.secondary }}
                                >
                                  {item.description}
                                </p>
                              )}
                            </div>

                            {/* Chevron */}
                            <motion.div
                              animate={{ x: activeCategory === item.id ? 4 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Zap 
                                className="w-4 h-4" 
                                style={{ 
                                  color: activeCategory === item.id 
                                    ? category.color 
                                    : colors.text.tertiary 
                                }}
                              />
                            </motion.div>
                          </div>

                          {/* Hover Glow Effect */}
                          {activeCategory === item.id && (
                            <motion.div
                              layoutId="menuGlow"
                              className="absolute inset-0 pointer-events-none"
                              style={{
                                background: `radial-gradient(circle at left, ${category.color}10 0%, transparent 70%)`,
                              }}
                            />
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div 
                className="sticky bottom-0 p-4"
                style={{
                  background: `linear-gradient(0deg, ${colors.background.primary} 0%, ${colors.background.primary}00 100%)`,
                  borderTop: `1px solid ${colors.border.light}`
                }}
              >
                <div 
                  className="p-3 rounded-xl text-center"
                  style={{
                    background: `${colors.primary[500]}10`,
                    border: `1px solid ${colors.primary[500]}20`
                  }}
                >
                  <p className="text-xs" style={{ color: colors.text.secondary }}>
                    <strong style={{ color: colors.primary[400] }}>Sapphire Live</strong> • v2.0.0
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
