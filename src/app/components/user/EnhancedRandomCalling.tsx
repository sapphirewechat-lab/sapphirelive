import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Shuffle, Video, Globe, Users, Filter, Zap, Clock, MapPin, 
  Heart, Star, Sparkles, Play, X, Check, MessageCircle,
  Gift, Trophy, Phone, PhoneOff, Mic, MicOff, VideoOff,
  Camera, Volume2, VolumeX, Settings, Flame, Crown, TrendingUp
} from 'lucide-react';
import { Progress } from '../ui/progress';
import { toast } from 'sonner';

interface RandomCallingProps {
  onStartCall: (randomAgentId: string) => void;
}

interface RandomAgent {
  id: string;
  name: string;
  age: number;
  country: string;
  avatar: string;
  bio: string;
  interests: string[];
  rating: number;
  totalCalls: number;
  online: boolean;
}

export function EnhancedRandomCalling({ onStartCall }: RandomCallingProps) {
  const [isSearching, setIsSearching] = useState(false);
  const [searchProgress, setSearchProgress] = useState(0);
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>(['any']);
  const [currentAgent, setCurrentAgent] = useState<RandomAgent | null>(null);
  const [isMatching, setIsMatching] = useState(false);
  const [matchTimer, setMatchTimer] = useState(15);
  const [connectionQuality, setConnectionQuality] = useState(95);
  const [filters, setFilters] = useState({
    gender: 'any',
    ageRange: 'any',
    country: 'any',
  });

  const preferences = [
    { id: 'any', label: 'Anyone', icon: Globe, color: 'from-blue-500 to-cyan-500' },
    { id: 'nearby', label: 'Nearby', icon: MapPin, color: 'from-green-500 to-emerald-500' },
    { id: 'popular', label: 'Top Rated', icon: Star, color: 'from-yellow-500 to-orange-500' },
    { id: 'new', label: 'New', icon: Sparkles, color: 'from-purple-500 to-pink-500' },
    { id: 'vip', label: 'VIP', icon: Crown, color: 'from-amber-500 to-orange-500' },
    { id: 'trending', label: 'Trending', icon: TrendingUp, color: 'from-rose-500 to-pink-500' },
  ];

  const mockAgents: RandomAgent[] = [
    {
      id: '1',
      name: 'Emma Wilson',
      age: 24,
      country: '🇺🇸 USA',
      avatar: '👩‍🦰',
      bio: 'Love travel, music, and meeting new people! Let\'s chat!',
      interests: ['Travel', 'Music', 'Photography'],
      rating: 4.8,
      totalCalls: 1234,
      online: true,
    },
    {
      id: '2',
      name: 'Sofia Garcia',
      age: 26,
      country: '🇪🇸 Spain',
      avatar: '👩‍💼',
      bio: 'Dancer, artist, and adventure seeker',
      interests: ['Dance', 'Art', 'Food'],
      rating: 4.9,
      totalCalls: 892,
      online: true,
    },
    {
      id: '3',
      name: 'Yuki Tanaka',
      age: 23,
      country: '🇯🇵 Japan',
      avatar: '👩‍🎤',
      bio: 'Anime lover and gamer girl',
      interests: ['Gaming', 'Anime', 'Cosplay'],
      rating: 4.7,
      totalCalls: 2156,
      online: true,
    },
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isMatching && matchTimer > 0) {
      timer = setTimeout(() => setMatchTimer(matchTimer - 1), 1000);
      // Simulate connection quality
      setConnectionQuality(92 + Math.random() * 8);
    } else if (matchTimer === 0) {
      handleSkip();
    }
    return () => clearTimeout(timer);
  }, [isMatching, matchTimer]);

  const startRandomCall = () => {
    setIsSearching(true);
    setSearchProgress(0);

    const interval = setInterval(() => {
      setSearchProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSearching(false);
          // Show matched agent
          const randomAgent = mockAgents[Math.floor(Math.random() * mockAgents.length)];
          setCurrentAgent(randomAgent);
          setIsMatching(true);
          setMatchTimer(15);
          toast.success('Match found! 🎉');
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleAcceptCall = () => {
    if (currentAgent) {
      toast.success(`Connecting with ${currentAgent.name}...`);
      setTimeout(() => {
        onStartCall(currentAgent.id);
      }, 500);
    }
  };

  const handleSkip = () => {
    setIsMatching(false);
    setCurrentAgent(null);
    toast.info('Finding another match...');
    setTimeout(() => startRandomCall(), 300);
  };

  const togglePreference = (prefId: string) => {
    if (prefId === 'any') {
      setSelectedPreferences(['any']);
    } else {
      const newPrefs = selectedPreferences.filter(id => id !== 'any');
      if (newPrefs.includes(prefId)) {
        const filtered = newPrefs.filter(id => id !== prefId);
        setSelectedPreferences(filtered.length === 0 ? ['any'] : filtered);
      } else {
        setSelectedPreferences([...newPrefs, prefId]);
      }
    }
  };

  return (
    <div className="space-y-4 md:space-y-6 max-w-7xl mx-auto px-2 md:px-4">
      {/* Enhanced Header with Stats - Mobile Optimized */}
      <div className="text-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full blur-3xl opacity-20"
        />
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-5xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-2 md:mb-3 relative"
        >
          Sapphire Match
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-sm md:text-lg mb-3 md:mb-4"
        >
          Connect instantly worldwide
        </motion.p>
        
        {/* Live Stats Bar - Mobile Responsive */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-3 md:gap-6 text-xs md:text-sm flex-wrap"
        >
          <div className="flex items-center gap-1.5 md:gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-gray-400">
              <span className="text-green-400 font-bold">8.4k</span> Online
            </span>
          </div>
          <div className="w-px h-4 bg-gray-700 hidden md:block" />
          <div className="flex items-center gap-1.5 md:gap-2">
            <Video className="w-3 h-3 md:w-4 md:h-4 text-purple-400" />
            <span className="text-gray-400">
              <span className="text-purple-400 font-bold">2.1k</span> Active
            </span>
          </div>
          <div className="w-px h-4 bg-gray-700 hidden md:block" />
          <div className="flex items-center gap-1.5 md:gap-2">
            <Flame className="w-3 h-3 md:w-4 md:h-4 text-orange-400" />
            <span className="text-gray-400">
              <span className="text-orange-400 font-bold">97%</span> Match
            </span>
          </div>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {/* Enhanced Matching Screen - Tigo Style */}
        {isMatching && currentAgent ? (
          <motion.div
            key="matching"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full"
          >
            <div className="relative">
              {/* Animated Background Glow */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                <motion.div
                  animate={{
                    background: [
                      'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
                      'radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)',
                      'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0"
                />
              </div>

              <Card className="border-2 border-purple-500/50 bg-gradient-to-br from-gray-900 via-purple-900/10 to-gray-900 overflow-hidden backdrop-blur-xl relative">
                <CardContent className="p-0">
                  <div className="relative">
                    {/* Top Bar with Timer and Connection Quality */}
                    <div className="absolute top-6 left-6 right-6 z-10 flex items-center justify-between">
                      {/* Connection Quality */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 bg-black/50 backdrop-blur-md rounded-full px-4 py-2 border border-green-500/30"
                      >
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4].map((bar) => (
                            <motion.div
                              key={bar}
                              className={`w-1 rounded-full ${
                                connectionQuality > bar * 20 ? 'bg-green-400' : 'bg-gray-600'
                              }`}
                              style={{ height: `${bar * 3 + 6}px` }}
                              animate={{
                                opacity: connectionQuality > bar * 20 ? [0.5, 1, 0.5] : 0.3,
                              }}
                              transition={{ duration: 1, repeat: Infinity }}
                            />
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-green-400">
                          {Math.floor(connectionQuality)}% Quality
                        </span>
                      </motion.div>

                      {/* Countdown Timer */}
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="relative"
                      >
                        <div className="relative w-16 h-16">
                          {/* Outer Ring */}
                          <svg className="transform -rotate-90 w-16 h-16 absolute inset-0">
                            <circle
                              cx="32"
                              cy="32"
                              r="28"
                              stroke="rgba(139, 92, 246, 0.2)"
                              strokeWidth="3"
                              fill="none"
                            />
                            <motion.circle
                              cx="32"
                              cy="32"
                              r="28"
                              stroke="url(#timerGradient)"
                              strokeWidth="3"
                              fill="none"
                              strokeDasharray={`${(matchTimer / 15) * 176} 176`}
                              strokeLinecap="round"
                              animate={{
                                strokeDasharray: matchTimer <= 5 ? ['176 176', '0 176', '176 176'] : undefined,
                              }}
                              transition={{ duration: 1, repeat: matchTimer <= 5 ? Infinity : 0 }}
                            />
                            <defs>
                              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#A78BFA" />
                                <stop offset="100%" stopColor="#EC4899" />
                              </linearGradient>
                            </defs>
                          </svg>
                          {/* Center Content */}
                          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 rounded-full m-2">
                            <motion.span
                              className="text-xl font-black text-white"
                              animate={{
                                scale: matchTimer <= 5 ? [1, 1.2, 1] : 1,
                              }}
                              transition={{ duration: 1, repeat: matchTimer <= 5 ? Infinity : 0 }}
                            >
                              {matchTimer}
                            </motion.span>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Main Profile Content */}
                    <div className="relative p-12 pt-24 flex flex-col items-center text-center">
                      {/* Large Avatar with Glow */}
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', delay: 0.2, duration: 0.6 }}
                        className="relative mb-8"
                      >
                        {/* Glow Effect */}
                        <motion.div
                          className="absolute -inset-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl"
                          animate={{
                            opacity: [0.2, 0.4, 0.2],
                            scale: [1, 1.1, 1],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        
                        {/* Avatar Border */}
                        <div className="relative w-56 h-56 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-purple-500 p-1.5 animate-spin-slow">
                          <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                            <span className="text-9xl">{currentAgent.avatar}</span>
                          </div>
                        </div>
                        
                        {/* Online Pulse */}
                        <motion.div
                          className="absolute bottom-6 right-6 w-10 h-10 bg-green-500 rounded-full border-4 border-gray-900"
                          animate={{
                            scale: [1, 1.2, 1],
                            boxShadow: [
                              '0 0 0 0 rgba(34, 197, 94, 0.7)',
                              '0 0 0 10px rgba(34, 197, 94, 0)',
                              '0 0 0 0 rgba(34, 197, 94, 0)',
                            ],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </motion.div>

                      {/* Name & Details */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="mb-6"
                      >
                        <h3 className="text-4xl font-black text-white mb-3 flex items-center justify-center gap-2">
                          {currentAgent.name}, {currentAgent.age}
                          <Crown className="w-6 h-6 text-yellow-400" />
                        </h3>
                        <div className="flex items-center justify-center gap-2 text-lg text-gray-300 mb-3">
                          <MapPin className="w-5 h-5 text-pink-400" />
                          <span className="font-semibold">{currentAgent.country}</span>
                        </div>
                        
                        {/* Rating Stars */}
                        <div className="flex items-center justify-center gap-2">
                          <div className="flex gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 + i * 0.05 }}
                              >
                                <Star
                                  className={`w-6 h-6 ${
                                    i < Math.floor(currentAgent.rating)
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-600'
                                  }`}
                                />
                              </motion.div>
                            ))}
                          </div>
                          <span className="text-white font-bold text-lg">{currentAgent.rating}</span>
                        </div>
                        <p className="text-gray-400 text-sm mt-1">
                          {currentAgent.totalCalls.toLocaleString()} successful calls
                        </p>
                      </motion.div>

                      {/* Bio */}
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-gray-300 text-xl mb-6 max-w-2xl leading-relaxed"
                      >
                        {currentAgent.bio}
                      </motion.p>

                      {/* Interests Tags */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-wrap gap-3 justify-center mb-10"
                      >
                        {currentAgent.interests.map((interest, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.7 + index * 0.1 }}
                          >
                            <Badge className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 text-white border border-purple-500/50 px-5 py-2 text-base font-semibold backdrop-blur-sm hover:from-purple-600/50 hover:to-pink-600/50 transition-all">
                              <Sparkles className="w-4 h-4 mr-1" />
                              {interest}
                            </Badge>
                          </motion.div>
                        ))}
                      </motion.div>

                      {/* Enhanced Action Buttons */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex items-center gap-8"
                      >
                        {/* Skip Button */}
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <Button
                            onClick={handleSkip}
                            size="lg"
                            className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 border-2 border-gray-700 shadow-2xl relative overflow-hidden group"
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-red-500/0 group-hover:from-red-500/20 group-hover:to-red-500/20 transition-all" />
                            <X className="w-12 h-12 text-red-400 relative z-10" />
                          </Button>
                        </motion.div>

                        {/* Call Button - Large and Prominent */}
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          animate={{
                            boxShadow: [
                              '0 0 20px rgba(34, 197, 94, 0.5)',
                              '0 0 40px rgba(34, 197, 94, 0.8)',
                              '0 0 20px rgba(34, 197, 94, 0.5)',
                            ],
                          }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <Button
                            onClick={handleAcceptCall}
                            size="lg"
                            className="w-40 h-40 rounded-full bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 hover:from-green-600 hover:via-emerald-600 hover:to-green-700 border-4 border-white/20 shadow-2xl relative overflow-hidden group"
                          >
                            {/* Pulse Effect */}
                            <motion.div
                              className="absolute inset-0 bg-white/30 rounded-full"
                              animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.5, 0, 0.5],
                              }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                            <Video className="w-20 h-20 relative z-10 text-white drop-shadow-lg" />
                          </Button>
                        </motion.div>

                        {/* Next Button */}
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <Button
                            onClick={handleSkip}
                            size="lg"
                            className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 border-2 border-gray-700 shadow-2xl relative overflow-hidden group"
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/20 group-hover:to-blue-500/20 transition-all" />
                            <Shuffle className="w-10 h-10 text-blue-400 relative z-10" />
                          </Button>
                        </motion.div>
                      </motion.div>

                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="text-sm text-gray-500 mt-8 flex items-center gap-2"
                      >
                        <Heart className="w-4 h-4 fill-pink-500 text-pink-500 animate-pulse" />
                        {matchTimer > 5 ? (
                          <span>Take your time to decide • {matchTimer}s remaining</span>
                        ) : (
                          <span className="text-orange-400 font-semibold animate-pulse">
                            Hurry! Only {matchTimer}s left!
                          </span>
                        )}
                      </motion.p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        ) : (
          /* Enhanced Search & Setup Screen */
          <motion.div
            key="setup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Enhanced Preferences */}
            <Card className="border-2 border-purple-500/30 bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                    <Filter className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-2xl">Match Preferences</h3>
                    <p className="text-gray-400 text-sm">Customize your ideal match</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {preferences.map((pref) => {
                    const Icon = pref.icon;
                    const isSelected = selectedPreferences.includes(pref.id);
                    return (
                      <motion.button
                        key={pref.id}
                        whileHover={{ scale: 1.05, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => togglePreference(pref.id)}
                        className={`p-6 rounded-2xl border-2 transition-all relative overflow-hidden ${
                          isSelected
                            ? 'border-purple-500 bg-gradient-to-br ' + pref.color + ' shadow-lg shadow-purple-500/50'
                            : 'border-gray-700 bg-gray-900/50 hover:border-gray-600 hover:bg-gray-800/50'
                        }`}
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="selection"
                            className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/0"
                            initial={false}
                            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                        <Icon className={`w-10 h-10 mx-auto mb-3 relative z-10 ${
                          isSelected ? 'text-white drop-shadow-lg' : 'text-gray-400'
                        }`} />
                        <p className={`font-bold text-sm relative z-10 ${
                          isSelected ? 'text-white' : 'text-gray-400'
                        }`}>
                          {pref.label}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Search Progress */}
            {isSearching && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="border-2 border-purple-500 bg-gradient-to-br from-purple-900/50 via-pink-900/30 to-purple-900/50 backdrop-blur-xl overflow-hidden relative">
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0 opacity-30"
                    animate={{
                      background: [
                        'linear-gradient(45deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                        'linear-gradient(225deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                        'linear-gradient(45deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  
                  <CardContent className="p-12 relative z-10">
                    <div className="text-center mb-8">
                      <motion.div className="relative mx-auto w-32 h-32 mb-6">
                        {/* Rotating Gradient Ring */}
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 p-1"
                        >
                          <div className="w-full h-full rounded-full bg-gray-900" />
                        </motion.div>
                        
                        {/* Center Icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            <Shuffle className="w-16 h-16 text-white drop-shadow-lg" />
                          </motion.div>
                        </div>
                        
                        {/* Orbiting Particles */}
                        {[0, 1, 2, 3].map((i) => (
                          <motion.div
                            key={i}
                            className="absolute w-3 h-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full"
                            animate={{
                              rotate: 360,
                              scale: [1, 1.5, 1],
                            }}
                            transition={{
                              rotate: { duration: 2, repeat: Infinity, ease: 'linear', delay: i * 0.5 },
                              scale: { duration: 1, repeat: Infinity, delay: i * 0.25 },
                            }}
                            style={{
                              left: '50%',
                              top: '50%',
                              marginLeft: '-6px',
                              marginTop: '-6px',
                              transformOrigin: `${Math.cos(i * Math.PI / 2) * 70}px ${Math.sin(i * Math.PI / 2) * 70}px`,
                            }}
                          />
                        ))}
                      </motion.div>
                      
                      <motion.h3
                        animate={{ opacity: [1, 0.7, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-3xl font-black text-white mb-3"
                      >
                        Finding Your Perfect Match...
                      </motion.h3>
                      <p className="text-gray-300 text-lg">Analyzing thousands of profiles</p>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400 font-semibold">Search Progress</span>
                        <span className="font-bold text-white text-lg">{searchProgress}%</span>
                      </div>
                      <div className="relative">
                        <Progress value={searchProgress} className="h-4 bg-gray-800" />
                        <motion.div
                          className="absolute top-0 left-0 h-4 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full"
                          style={{ width: `${searchProgress}%` }}
                          animate={{
                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>
                      
                      {/* Search Status Messages */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-6 text-center"
                      >
                        <p className="text-sm text-purple-300 font-semibold">
                          {searchProgress < 30 && '🔍 Scanning online influencers...'}
                          {searchProgress >= 30 && searchProgress < 60 && '✨ Applying your preferences...'}
                          {searchProgress >= 60 && searchProgress < 90 && '💫 Finding the best match...'}
                          {searchProgress >= 90 && '🎯 Match found! Connecting...'}
                        </p>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Enhanced Start Button */}
            {!isSearching && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={startRandomCall}
                  className="w-full h-28 text-3xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 text-white rounded-3xl shadow-2xl shadow-purple-500/50 border-2 border-white/20 relative overflow-hidden group"
                >
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  />
                  
                  <Play className="w-10 h-10 mr-4 relative z-10" />
                  <span className="relative z-10">Start Matching Now</span>
                </Button>
              </motion.div>
            )}

            {/* Enhanced Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Users, label: 'Online Now', value: '12.5K', color: 'from-blue-500 to-cyan-500', bgColor: 'from-blue-500/10 to-cyan-500/10' },
                { icon: Video, label: 'Active Calls', value: '3.2K', color: 'from-green-500 to-emerald-500', bgColor: 'from-green-500/10 to-emerald-500/10' },
                { icon: Trophy, label: 'Daily Matches', value: '45K', color: 'from-yellow-500 to-orange-500', bgColor: 'from-yellow-500/10 to-orange-500/10' },
                { icon: Heart, label: 'Success Rate', value: '97%', color: 'from-pink-500 to-rose-500', bgColor: 'from-pink-500/10 to-rose-500/10' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                >
                  <Card className={`bg-gradient-to-br ${stat.bgColor} border-purple-500/30 hover:border-purple-500/50 transition-all backdrop-blur-sm`}>
                    <CardContent className="p-6 text-center">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                        <stat.icon className="w-7 h-7 text-white" />
                      </div>
                      <p className="text-3xl font-black text-white mb-1">{stat.value}</p>
                      <p className="text-sm text-gray-400 font-semibold">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced How It Works */}
      <Card className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-purple-500/30 overflow-hidden relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>
        
        <CardContent className="p-10 relative z-10">
          <h3 className="text-3xl font-black text-white text-center mb-12">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: '1',
                icon: Filter,
                title: 'Choose Preferences',
                description: 'Select your ideal match criteria or go random',
                color: 'from-blue-500 to-cyan-500',
              },
              {
                step: '2',
                icon: Zap,
                title: 'Instant AI Match',
                description: 'Our AI finds perfect matches in under 3 seconds',
                color: 'from-purple-500 to-pink-500',
              },
              {
                step: '3',
                icon: Video,
                title: 'Start Video Call',
                description: 'Connect instantly and enjoy HD video chat',
                color: 'from-green-500 to-emerald-500',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center space-y-4 relative"
              >
                <div className="relative mx-auto w-24 h-24 mb-4">
                  {/* Glow */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-full blur-2xl opacity-40`}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.4, 0.6, 0.4],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  />
                  
                  {/* Icon Container */}
                  <div className={`relative w-24 h-24 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shadow-xl transform rotate-6 hover:rotate-0 transition-transform`}>
                    <item.icon className="w-12 h-12 text-white" />
                  </div>
                  
                  {/* Step Number */}
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-xl font-black text-white border-4 border-gray-900 shadow-lg">
                    {item.step}
                  </div>
                </div>
                <h4 className="font-black text-white text-xl">{item.title}</h4>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
                
                {/* Connecting Line (except last item) */}
                {index < 2 && (
                  <motion.div
                    className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                    style={{ transformOrigin: 'left' }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}