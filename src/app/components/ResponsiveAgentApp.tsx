import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import {
  Video,
  LayoutDashboard,
  Users,
  Radio,
  Film,
  Gamepad2,
  TrendingUp,
  MessageSquare,
  Menu,
  X,
  Gem,
  Bell,
  Settings,
  Power,
  Zap,
  Target,
  Home,
  LogOut
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { VideoCallInterface } from './VideoCallInterface';
import { InfluencerDashboard } from './influencer/InfluencerDashboard';
import { AgentDashboardView } from './AgentDashboardView';
import { AgentClients } from './agent/AgentClients';
import { AgentAvailability } from './agent/AgentAvailability';
import { LiveStreamStudio } from './influencer/LiveStreamStudio';
import { InfluencerReels } from './agent/InfluencerReels';
import { EnhancedGameLobby } from './EnhancedGameLobby';
import { Messaging } from './user/Messaging';
import { EnhancedAgentProfile } from './EnhancedAgentProfile';
import { EarningsPerformanceHub } from './agent/EarningsPerformanceHub';
import { CreditsProvider } from '../contexts/CreditsContext';
import { SapphiresProvider } from '../contexts/SapphiresContext';
import { AgentLevelService, type AgentPerformanceMetrics } from '../services/agentLevels';
import { toast } from 'sonner';
import { useResponsive, useViewportHeight } from '../hooks/useResponsive';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'agent' | 'admin';
  avatar?: string;
}

interface ResponsiveAgentAppProps {
  user: User;
  onLogout: () => void;
}

type TabType = 'dashboard' | 'clients' | 'availability' | 'livestream' | 'reels' | 'games' | 'messages' | 'earnings' | 'profile';

export function ResponsiveAgentApp({ user, onLogout }: ResponsiveAgentAppProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [inCall, setInCall] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [agentStatus, setAgentStatus] = useState<'online' | 'away' | 'offline'>('online');
  
  const { isMobile, isTablet } = useResponsive();
  const { viewport } = useViewportHeight();

  // Mock performance metrics
  const mockMetrics: AgentPerformanceMetrics = {
    totalCalls: 120,
    completedCalls: 115,
    averageRating: 4.7,
    totalEarnings: 45000,
    averageCallDuration: 25,
    repeatCustomers: 45,
    giftsReceived: 78,
    responseTime: 30,
    onlineHours: 180,
    cancellationRate: 0.04,
    popularityScore: 85,
  };

  // Mock violations and penalties
  const mockViolations: any[] = [];
  const mockPenalty: any = null;

  const currentLevel = AgentLevelService.calculateLevel(mockMetrics);

  const navItems = [
    { id: 'dashboard' as TabType, icon: LayoutDashboard, label: 'Dashboard', color: 'from-purple-500 to-pink-500' },
    { id: 'clients' as TabType, icon: Users, label: 'Clients', color: 'from-blue-500 to-cyan-500' },
    { id: 'livestream' as TabType, icon: Radio, label: 'Live', color: 'from-red-500 to-pink-500' },
    { id: 'earnings' as TabType, icon: TrendingUp, label: 'Earnings', color: 'from-green-500 to-emerald-500' },
    { id: 'messages' as TabType, icon: MessageSquare, label: 'Chat', color: 'from-yellow-500 to-orange-500' },
  ];

  const getStatusColor = () => {
    switch (agentStatus) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const toggleStatus = () => {
    if (agentStatus === 'online') setAgentStatus('away');
    else if (agentStatus === 'away') setAgentStatus('offline');
    else setAgentStatus('online');
    toast.success(`Status changed to ${agentStatus === 'online' ? 'away' : agentStatus === 'away' ? 'offline' : 'online'}`);
  };

  return (
    <CreditsProvider>
      <SapphiresProvider userId={user.id}>
        {inCall ? (
          <VideoCallInterface onEndCall={() => setInCall(false)} isUser={false} disableSupport={true} />
        ) : (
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
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                      <Gem className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div>
                      <h1 className="text-xs font-black bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent whitespace-nowrap leading-tight">
                        Influencer
                      </h1>
                      <div className="flex items-center gap-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor()}`}></div>
                        <span className="text-[9px] text-gray-400 capitalize">{agentStatus}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleStatus}
                    className="text-white hover:bg-white/10 w-10 h-10 p-0 rounded-full"
                  >
                    <Power className={`w-5 h-5 ${agentStatus === 'online' ? 'text-green-400' : 'text-gray-400'}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/10 w-10 h-10 p-0 rounded-full relative"
                  >
                    <Bell className="w-5 h-5" />
                    <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                      7
                    </Badge>
                  </Button>
                  <Avatar 
                    className="w-9 h-9 border-2 border-purple-500 cursor-pointer"
                    onClick={() => setActiveTab('profile')}
                  >
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white">
                      {user.name[0]}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>

              {/* Level Badge Bar */}
              <div className="px-3 pb-2">
                <div className="bg-white/5 rounded-xl p-2 flex items-center justify-between border border-white/10">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${currentLevel.gradient} flex items-center justify-center`}>
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-white font-bold">{currentLevel.name}</p>
                      <p className="text-[10px] text-purple-300">Level {currentLevel.level}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white font-bold">₹{mockMetrics.totalEarnings.toLocaleString()}</p>
                    <p className="text-[10px] text-green-400">Total Earnings</p>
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
                  className="lg:hidden fixed top-[129px] left-0 bottom-0 w-72 z-50 bg-gradient-to-b from-gray-900 via-purple-900/50 to-gray-900 backdrop-blur-xl border-r border-white/10 overflow-y-auto"
                >
                  <div className="p-4 space-y-2">
                    {/* Profile Section */}
                    <div className="bg-white/5 rounded-2xl p-4 mb-4 border border-white/10">
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="w-14 h-14 border-2 border-purple-500">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white text-lg">
                            {user.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-bold text-white">{user.name}</h3>
                          <p className="text-xs text-purple-300">Influencer</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className={`w-2 h-2 rounded-full ${getStatusColor()}`}></div>
                            <span className="text-xs text-gray-400 capitalize">{agentStatus}</span>
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={() => {
                          setActiveTab('profile');
                          setShowMobileMenu(false);
                        }}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white h-9"
                      >
                        <Target className="w-4 h-4 mr-2" />
                        View Profile
                      </Button>
                    </div>

                    {/* Navigation Items */}
                    {[
                      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                      { id: 'clients', icon: Users, label: 'Clients' },
                      { id: 'availability', icon: Power, label: 'Availability' },
                      { id: 'livestream', icon: Radio, label: 'Go Live' },
                      { id: 'reels', icon: Film, label: 'Reels' },
                      { id: 'games', icon: Gamepad2, label: 'Games' },
                      { id: 'earnings', icon: TrendingUp, label: 'Earnings' },
                      { id: 'messages', icon: MessageSquare, label: 'Messages' },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Button
                          key={item.id}
                          variant={activeTab === item.id ? 'default' : 'ghost'}
                          className={`w-full justify-start ${
                            activeTab === item.id
                              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                              : 'text-gray-300 hover:bg-white/10'
                          }`}
                          onClick={() => {
                            setActiveTab(item.id as TabType);
                            setShowMobileMenu(false);
                          }}
                        >
                          <Icon className="w-5 h-5 mr-3" />
                          {item.label}
                        </Button>
                      );
                    })}

                    <div className="border-t border-white/10 pt-2 mt-2">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-gray-300 hover:bg-white/10"
                      >
                        <Settings className="w-5 h-5 mr-3" />
                        Settings
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-red-400 hover:bg-red-500/10"
                        onClick={onLogout}
                      >
                        <LogOut className="w-5 h-5 mr-3" />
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
            <div className="flex-1 overflow-hidden pt-[129px] lg:pt-0 pb-16 lg:pb-0">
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
                    {activeTab === 'dashboard' && <AgentDashboardView userId={user.id} />}
                    {activeTab === 'clients' && <AgentClients agentId={user.id} />}
                    {activeTab === 'availability' && (
                      <AgentAvailability 
                        agentId={user.id}
                        currentStatus={agentStatus}
                        onStatusChange={setAgentStatus}
                      />
                    )}
                    {activeTab === 'livestream' && <LiveStreamStudio influencerId={user.id} />}
                    {activeTab === 'reels' && <InfluencerReels influencerId={user.id} />}
                    {activeTab === 'games' && <EnhancedGameLobby userId={user.id} userRole="agent" />}
                    {activeTab === 'earnings' && (
                      <EarningsPerformanceHub 
                        user={user}
                        metrics={mockMetrics}
                        agentStatus={agentStatus}
                        violations={mockViolations}
                        penalty={mockPenalty}
                        onPayPenalty={() => toast.success('Penalty paid successfully!')}
                      />
                    )}
                    {activeTab === 'messages' && <Messaging />}
                    {activeTab === 'profile' && (
                      <EnhancedAgentProfile 
                        agent={{
                          id: user.id,
                          name: user.name,
                          avatar: user.avatar || '',
                          email: user.email,
                          bio: 'Professional Influencer 🌟',
                          rating: mockMetrics.averageRating,
                          totalCalls: mockMetrics.totalCalls,
                          languages: ['English', 'Hindi'],
                          specialties: ['Entertainment', 'Lifestyle'],
                          hourlyRate: 500,
                          isOnline: agentStatus === 'online',
                          responseTime: '< 1 min',
                          verificationLevel: currentLevel.name,
                          joinDate: '2024-01-15',
                          completionRate: 96
                        }}
                      />
                    )}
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
                          layoutId="activeTabAgent"
                          className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl"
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
                      {item.id === 'messages' && (
                        <Badge className="absolute top-1 right-1 w-4 h-4 p-0 flex items-center justify-center bg-red-500 text-white text-[8px]">
                          7
                        </Badge>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </SapphiresProvider>
    </CreditsProvider>
  );
}