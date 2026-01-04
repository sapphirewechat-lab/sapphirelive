import { useState, useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar } from '../ui/avatar';
import {
  Video,
  X,
  MapPin,
  Heart,
  Globe,
  Sparkles,
  Star,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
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
  userLiked?: boolean; // Did this user like the other profile
}

export function RandomCalling({ onStartCall }: RandomCallingProps) {
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>(['any']);
  const [currentAgent, setCurrentAgent] = useState<RandomAgent | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [userLiked, setUserLiked] = useState(false);
  const [matchFound, setMatchFound] = useState(false);

  const preferences = [
    { id: 'any', label: 'Anyone', icon: Globe, color: 'from-blue-500 to-cyan-500' },
    { id: 'nearby', label: 'Nearby', icon: MapPin, color: 'from-green-500 to-emerald-500' },
    { id: 'popular', label: 'Top Rated', icon: Star, color: 'from-yellow-500 to-orange-500' },
    { id: 'new', label: 'New', icon: Sparkles, color: 'from-purple-500 to-pink-500' }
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
      userLiked: Math.random() > 0.5, // Simulate if other person liked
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
      userLiked: Math.random() > 0.5,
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
      userLiked: Math.random() > 0.5,
    },
  ];

  // Auto-load a random profile on mount and when filters change
  useEffect(() => {
    loadRandomProfile();
  }, [selectedPreferences]);

  const loadRandomProfile = () => {
    const randomAgent = mockAgents[Math.floor(Math.random() * mockAgents.length)];
    setCurrentAgent(randomAgent);
    setUserLiked(false);
    setMatchFound(false);
  };

  const handleLike = () => {
    if (currentAgent) {
      setUserLiked(true);
      
      // Check if it's a match (both liked each other)
      if (currentAgent.userLiked) {
        setMatchFound(true);
        toast.success(`🎉 It's a Match with ${currentAgent.name}!`, {
          description: 'Both profiles matched! You can now start the call.',
          duration: 5000,
        });
        
        // Add to favorites
        if (!favorites.includes(currentAgent.id)) {
          setFavorites(prev => [...prev, currentAgent.id]);
          localStorage.setItem('favoriteInfluencers', JSON.stringify([...favorites, currentAgent.id]));
        }
      } else {
        toast.info(`You liked ${currentAgent.name}`, {
          description: 'Moving to next profile...',
        });
        setTimeout(() => loadRandomProfile(), 1500);
      }
    }
  };

  const handleReject = () => {
    toast.info('Finding another match...');
    setTimeout(() => loadRandomProfile(), 300);
  };

  const handleStartMatchedCall = () => {
    if (currentAgent) {
      toast.success(`Connecting with ${currentAgent.name}...`);
      setTimeout(() => {
        onStartCall(currentAgent.id);
      }, 500);
    }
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

  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      handleLike();
    } else if (info.offset.x < -threshold) {
      handleReject();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto px-4">
      {/* Header */}
      <div className="text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2"
        >
          Random Video Call
        </motion.h2>
        <p className="text-gray-400 text-base md:text-lg">Connect with influencers instantly from around the world</p>
      </div>

      {/* Preferences */}
      <Card className="border-2 border-purple-500/30 bg-gray-800/50 backdrop-blur">
        <CardContent className="p-4 md:p-6">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {preferences.map((pref) => {
              const Icon = pref.icon;
              const isSelected = selectedPreferences.includes(pref.id);
              return (
                <motion.button
                  key={pref.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => togglePreference(pref.id)}
                  className={`flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 rounded-full border-2 transition-all ${
                    isSelected
                      ? 'border-purple-500 bg-gradient-to-r ' + pref.color + ' text-white shadow-lg'
                      : 'border-gray-700 bg-gray-900 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <Icon className={`w-4 h-4 md:w-5 md:h-5 ${
                    isSelected ? 'text-white' : 'text-gray-400'
                  }`} />
                  <span className={`text-sm md:text-base font-semibold ${
                    isSelected ? 'text-white' : 'text-gray-400'
                  }`}>
                    {pref.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Random Profile Display - Compact & Centered */}
      <AnimatePresence mode="wait">
        {currentAgent && (
          <motion.div
            key={currentAgent.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, x: userLiked ? 300 : -300 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            className="w-full max-w-md mx-auto"
          >
            <Card className="border-2 border-purple-500 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 overflow-hidden">
              <CardContent className="p-6">
                <div className="relative">
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl" />

                  {/* Profile Content */}
                  <div className="relative flex flex-col items-center text-center">
                    {/* Avatar */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="relative mb-4"
                    >
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-1">
                        <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-6xl">
                          {currentAgent.avatar}
                        </div>
                      </div>
                      {/* Online Badge */}
                      <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-gray-900 animate-pulse" />
                    </motion.div>

                    {/* Name & Age */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="mb-3"
                    >
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {currentAgent.name}, {currentAgent.age}
                      </h3>
                      <div className="flex items-center justify-center gap-2 text-gray-300">
                        <MapPin className="w-4 h-4" />
                        <span>{currentAgent.country}</span>
                      </div>
                    </motion.div>

                    {/* Rating */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="flex items-center gap-2 mb-3"
                    >
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(currentAgent.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-white font-semibold">{currentAgent.rating}</span>
                      <span className="text-gray-400 text-sm">({currentAgent.totalCalls.toLocaleString()} calls)</span>
                    </motion.div>

                    {/* Bio */}
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-gray-300 text-sm mb-4"
                    >
                      {currentAgent.bio}
                    </motion.p>

                    {/* Interests */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="flex flex-wrap gap-2 justify-center mb-6"
                    >
                      {currentAgent.interests.map((interest, index) => (
                        <Badge
                          key={index}
                          className="bg-purple-600/30 text-purple-300 border border-purple-500/50 px-3 py-1 text-xs"
                        >
                          {interest}
                        </Badge>
                      ))}
                    </motion.div>

                    {/* Match Notification */}
                    {matchFound && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-full mb-6 p-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl"
                      >
                        <h4 className="text-white font-bold text-lg mb-2">🎉 It&apos;s a Match!</h4>
                        <p className="text-white/90 text-sm mb-3">Both of you liked each other!</p>
                        <Button
                          onClick={handleStartMatchedCall}
                          className="w-full bg-white text-green-600 hover:bg-gray-100 font-bold"
                        >
                          <Video className="w-5 h-5 mr-2" />
                          Start Video Call
                        </Button>
                      </motion.div>
                    )}

                    {/* Action Buttons */}
                    {!matchFound && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex gap-6 items-center"
                      >
                        <Button
                          onClick={handleReject}
                          size="lg"
                          className="w-16 h-16 rounded-full bg-gray-800 hover:bg-gray-700 border-2 border-red-500/50 hover:border-red-500"
                        >
                          <ThumbsDown className="w-8 h-8 text-red-400" />
                        </Button>
                        <Button
                          onClick={handleLike}
                          size="lg"
                          className="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-4 border-green-400/50 shadow-2xl shadow-green-500/50"
                        >
                          <ThumbsUp className="w-10 h-10" />
                        </Button>
                      </motion.div>
                    )}

                    {!matchFound && (
                      <p className="text-xs text-gray-500 mt-4">
                        <ThumbsUp className="w-3 h-3 inline mr-1" />
                        Like • <ThumbsDown className="w-3 h-3 inline mx-1" /> Reject • Swipe to choose
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
