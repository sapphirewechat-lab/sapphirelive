import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import {
  Users,
  Video,
  LayoutDashboard,
  Settings,
  Menu,
  X,
  LogOut,
  Shuffle,
  Radio,
  Film,
  MessageCircle,
  User,
  Gamepad2,
  Gem,
  Crown,
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  VideoOff,
  Volume2,
  VolumeX,
  Share2,
  Sparkles,
  Star,
  Gift,
  Home,
  Bell,
} from 'lucide-react';
import { PremiumAgentBrowser } from './user/PremiumAgentBrowser';
import { TinderStyleRandomCall } from './user/TinderStyleRandomCall';
import { PremiumLiveStreams } from './user/PremiumLiveStreams';
import { Messaging } from './user/Messaging';
import { UserDashboardView } from './UserDashboardView';
import { EnhancedUserProfile } from './EnhancedUserProfile';
import { Reels } from './user/Reels';
import { EnhancedGameLobby } from './EnhancedGameLobby';
import { VideoCallInterface } from './VideoCallInterface';
import { CreditsProvider } from '../contexts/CreditsContext';
import { SapphiresProvider } from '../contexts/SapphiresContext';
import { CallProvider } from '../contexts/CallContext';
import { LowCreditAlert } from './LowCreditAlert';
import { UserActiveLiveStream } from './user/UserActiveLiveStream';
import { EnhancedTopRightHeader } from './EnhancedTopRightHeader';
import { Badge } from './ui/badge';
import RealTimeMessaging from './RealTimeMessaging';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { useResponsive, useViewportHeight } from '../hooks/useResponsive';
import { ResponsiveLayout, ResponsivePage } from './responsive/ResponsiveLayout';
import { ResponsiveContainer } from './responsive/ResponsiveContainer';
import { MegaMenuBrowser } from './MegaMenuBrowser';
// Sidebar available for future use
// import { CollapsibleSidebar, type SidebarMenuItem } from './layout/CollapsibleSidebar';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'agent' | 'admin';
  avatar?: string;
  accessToken?: string;
}

interface ResponsiveUserAppProps {
  user: User;
  onLogout: () => void;
}

type TabType = 'dashboard' | 'agents' | 'random' | 'livestreams' | 'reels' | 'games' | 'messages' | 'profile';

export function ResponsiveUserApp({ user, onLogout }: ResponsiveUserAppProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [inCall, setInCall] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isUserLive, setIsUserLive] = useState(false);
  const [liveStreamData, setLiveStreamData] = useState<{
    title: string;
    description: string;
    category: string;
  } | null>(null);

  const handleStartCall = (agentId: string) => {
    setInCall(true);
  };

  const handleEndLiveStream = () => {
    setIsUserLive(false);
    setLiveStreamData(null);
  };

  const navItems = [
    { id: 'dashboard' as TabType, icon: Home, label: 'Home', color: 'from-purple-500 to-pink-500' },
    { id: 'agents' as TabType, icon: Users, label: 'Browse', color: 'from-blue-500 to-cyan-500' },
    { id: 'livestreams' as TabType, icon: Radio, label: 'Live', color: 'from-red-500 to-pink-500' },
    { id: 'games' as TabType, icon: Gamepad2, label: 'Games', color: 'from-green-500 to-emerald-500' },
    { id: 'messages' as TabType, icon: MessageCircle, label: 'Chat', color: 'from-yellow-500 to-orange-500' },
  ];

  // If user is live, show the active live stream view
  if (isUserLive && liveStreamData) {
    return (
      <CreditsProvider>
        <UserActiveLiveStream
          streamTitle={liveStreamData.title}
          streamDescription={liveStreamData.description}
          category={liveStreamData.category}
          onEndStream={handleEndLiveStream}
        />
      </CreditsProvider>
    );
  }

  return (
    <CallProvider isInfluencer={false}>
      <CreditsProvider>
        <SapphiresProvider userId={user.id}>
          <LowCreditAlert />
          
          {inCall ? (
            <VideoCallInterface onEndCall={() => setInCall(false)} isUser={true} disableSupport={true} />
          ) : (
            <div className="fixed inset-0 flex flex-col bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 overflow-hidden">
              {/* Mega Menu for Browser View */}
              <MegaMenuBrowser 
                userRole="user" 
                onNavigate={(path) => {
                  // Handle navigation from mega menu
                  if (path.includes('dashboard') || path.includes('home')) setActiveTab('dashboard');
                  else if (path.includes('agent') || path.includes('browse')) setActiveTab('agents');
                  else if (path.includes('live')) setActiveTab('livestreams');
                  else if (path.includes('game')) setActiveTab('games');
                  else if (path.includes('message') || path.includes('chat')) setActiveTab('messages');
                  else if (path.includes('profile')) setActiveTab('profile');
                  else if (path.includes('random')) setActiveTab('random');
                  else if (path.includes('reel')) setActiveTab('reels');
                }}
              />
              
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
                      <h1 className="text-sm font-black bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent whitespace-nowrap">
                        Sapphire
                      </h1>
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
                        3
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
              </motion.div>

              {/* Desktop Top Header */}
              <div className="hidden lg:block">
                <EnhancedTopRightHeader
                  user={user}
                  onLogout={onLogout}
                  onViewChange={setActiveTab}
                />
              </div>

              {/* Mobile Menu Overlay */}
              <AnimatePresence>
                {showMobileMenu && (
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '-100%' }}
                    transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                    className="lg:hidden fixed top-[57px] left-0 bottom-0 w-72 z-50 bg-gradient-to-b from-gray-900 via-purple-900/50 to-gray-900 backdrop-blur-xl border-r border-white/10 overflow-y-auto"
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
                            <p className="text-xs text-purple-300">{user.email}</p>
                          </div>
                        </div>
                        <Button
                          onClick={() => {
                            setActiveTab('profile');
                            setShowMobileMenu(false);
                          }}
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white h-9"
                        >
                          <User className="w-4 h-4 mr-2" />
                          View Profile
                        </Button>
                      </div>

                      {/* Navigation Items */}
                      {[
                        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                        { id: 'agents', icon: Users, label: 'Browse Influencers' },
                        { id: 'random', icon: Shuffle, label: 'Random Call' },
                        { id: 'livestreams', icon: Radio, label: 'Live Streams' },
                        { id: 'reels', icon: Film, label: 'Reels' },
                        { id: 'games', icon: Gamepad2, label: 'Games' },
                        { id: 'messages', icon: MessageCircle, label: 'Messages' },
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
              <div className="flex-1 overflow-hidden pt-[57px] lg:pt-0 pb-16 lg:pb-0">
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
                      {activeTab === 'dashboard' && <UserDashboardView userId={user.id} onNavigate={setActiveTab} />}
                      {activeTab === 'agents' && <PremiumAgentBrowser onStartCall={handleStartCall} />}
                      {activeTab === 'random' && <TinderStyleRandomCall onStartCall={handleStartCall} />}
                      {activeTab === 'livestreams' && <PremiumLiveStreams />}
                      {activeTab === 'reels' && <Reels />}
                      {activeTab === 'games' && <EnhancedGameLobby userId={user.id} userRole="user" />}
                      {activeTab === 'messages' && user.accessToken && (
                        <RealTimeMessaging userId={user.id} accessToken={user.accessToken} />
                      )}
                      {activeTab === 'profile' && (
                        <EnhancedUserProfile 
                          user={{
                            id: user.id,
                            name: user.name,
                            avatar: user.avatar || '',
                            email: user.email,
                            vipLevel: 0,
                            country: 'USA',
                            bio: 'Living my best life! 🌟',
                            joinDate: '2024-01-15',
                            followers: 1250,
                            following: 340,
                            likes: 5420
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
                            layoutId="activeTab"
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
                            5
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
    </CallProvider>
  );
}