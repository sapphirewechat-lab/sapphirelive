import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Trophy, Lock, Star, TrendingUp, Zap, Award } from 'lucide-react';
import { 
  achievementsService, 
  AchievementCategory, 
  AchievementRarity 
} from '../services/achievementsService';

interface AchievementsPanelProps {
  userId: string;
}

export function AchievementsPanel({ userId }: AchievementsPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory | 'all'>('all');

  const allAchievements = achievementsService.getAllAchievements(false);
  const userAchievements = achievementsService.getUserAchievements(userId);
  const userStats = achievementsService.getUserStats(userId);
  const recentUnlocks = achievementsService.getRecentUnlocks(userId);
  const completion = achievementsService.getCompletionPercentage(userId);

  const categories: Array<{ id: AchievementCategory | 'all'; name: string; icon: JSX.Element }> = [
    { id: 'all', name: 'All', icon: <Trophy className="w-4 h-4" /> },
    { id: 'calling', name: 'Calling', icon: <span>📞</span> },
    { id: 'social', name: 'Social', icon: <span>⭐</span> },
    { id: 'gaming', name: 'Gaming', icon: <span>🎮</span> },
    { id: 'spending', name: 'Spending', icon: <span>💎</span> },
    { id: 'streaming', name: 'Streaming', icon: <span>📺</span> },
    { id: 'daily', name: 'Daily', icon: <span>📅</span> },
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? allAchievements 
    : allAchievements.filter(a => a.category === selectedCategory);

  const getRarityColor = (rarity: AchievementRarity) => {
    switch (rarity) {
      case 'common': return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      case 'rare': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'epic': return 'bg-purple-500/20 text-purple-400 border-purple-500/50';
      case 'legendary': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'mythic': return 'bg-red-500/20 text-red-400 border-red-500/50';
    }
  };

  const isUnlocked = (achievementId: string) => {
    return userAchievements.some(ua => ua.achievementId === achievementId && ua.completed);
  };

  return (
    <div className="space-y-4">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <Card className="border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-pink-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Level</p>
                <p className="text-2xl font-black text-white">{userStats.level}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-400" />
            </div>
            <Progress value={(userStats.xp / userStats.xpToNextLevel) * 100} className="mt-2 h-1" />
            <p className="text-xs text-gray-500 mt-1">
              {userStats.xp} / {userStats.xpToNextLevel} XP
            </p>
          </CardContent>
        </Card>

        <Card className="border-yellow-500/30 bg-gradient-to-br from-yellow-900/20 to-orange-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Unlocked</p>
                <p className="text-2xl font-black text-white">
                  {userAchievements.filter(ua => ua.completed).length}
                </p>
              </div>
              <Trophy className="w-8 h-8 text-yellow-400" />
            </div>
            <Progress value={completion} className="mt-2 h-1" />
            <p className="text-xs text-gray-500 mt-1">
              {completion.toFixed(1)}% Complete
            </p>
          </CardContent>
        </Card>

        <Card className="border-cyan-500/30 bg-gradient-to-br from-cyan-900/20 to-blue-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Badges</p>
                <p className="text-2xl font-black text-white">
                  {achievementsService.getUserBadges(userId).length}
                </p>
              </div>
              <Award className="w-8 h-8 text-cyan-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-500/30 bg-gradient-to-br from-green-900/20 to-emerald-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Total XP</p>
                <p className="text-2xl font-black text-white">
                  {(userStats.xp + (userStats.level - 1) * 1000).toLocaleString()}
                </p>
              </div>
              <Zap className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Unlocks */}
      {recentUnlocks.length > 0 && (
        <Card className="border-purple-500/30 bg-gray-800/50">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400" />
              Recent Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentUnlocks.map(achievement => (
              <div 
                key={achievement.id}
                className="flex items-center gap-3 p-2 rounded bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/30"
              >
                <div className="text-3xl">{achievement.icon}</div>
                <div className="flex-1">
                  <p className="text-white font-bold text-sm">{achievement.name}</p>
                  <p className="text-xs text-gray-400">{achievement.description}</p>
                </div>
                <Badge variant="outline" className={getRarityColor(achievement.rarity)}>
                  {achievement.rarity}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <Badge
            key={cat.id}
            variant={selectedCategory === cat.id ? 'default' : 'outline'}
            className={`cursor-pointer ${
              selectedCategory === cat.id 
                ? 'bg-gradient-to-r from-purple-600 to-pink-600' 
                : 'hover:border-purple-500'
            }`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.icon}
            <span className="ml-1">{cat.name}</span>
          </Badge>
        ))}
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredAchievements.map(achievement => {
          const unlocked = isUnlocked(achievement.id);
          const progress = achievementsService.getAchievementProgress(userId, achievement.id);

          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card 
                className={`
                  ${unlocked 
                    ? 'border-2 border-purple-500 bg-gradient-to-br from-purple-900/20 to-pink-900/20' 
                    : 'border border-gray-700 bg-gray-800/50 opacity-75'}
                `}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-4xl">
                      {unlocked ? achievement.icon : <Lock className="w-10 h-10 text-gray-600" />}
                    </div>
                    <Badge variant="outline" className={getRarityColor(achievement.rarity)}>
                      {achievement.rarity}
                    </Badge>
                  </div>

                  <h3 className="text-white font-bold mb-1">{achievement.name}</h3>
                  <p className="text-xs text-gray-400 mb-3">{achievement.description}</p>

                  {/* Progress Bar */}
                  {!unlocked && (
                    <div>
                      <Progress value={progress} className="h-2 mb-1" />
                      <p className="text-xs text-gray-500">{progress.toFixed(0)}% Complete</p>
                    </div>
                  )}

                  {/* Rewards */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {achievement.rewards.diamonds && (
                      <Badge variant="outline" className="bg-purple-500/20 text-purple-400 border-purple-500/50 text-xs">
                        💎 {achievement.rewards.diamonds}
                      </Badge>
                    )}
                    {achievement.rewards.xp && (
                      <Badge variant="outline" className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50 text-xs">
                        ⚡ {achievement.rewards.xp} XP
                      </Badge>
                    )}
                    {achievement.rewards.badge && (
                      <Badge variant="outline" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50 text-xs">
                        {achievement.rewards.badge} Badge
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
