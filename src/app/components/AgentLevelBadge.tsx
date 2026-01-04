import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { AgentLevel, AgentPerformanceMetrics, AgentLevelService } from '../services/agentLevels';
import { TrendingUp, Star, DollarSign, Award } from 'lucide-react';

interface AgentLevelBadgeProps {
  level: AgentLevel;
  metrics?: AgentPerformanceMetrics;
  compact?: boolean;
}

export function AgentLevelBadge({ level, metrics, compact = false }: AgentLevelBadgeProps) {
  if (compact) {
    return (
      <Badge 
        className={`bg-gradient-to-r ${level.gradient} text-white border-0 gap-1`}
      >
        <span className="text-base">{level.badge}</span>
        {level.name}
      </Badge>
    );
  }

  const nextLevelInfo = metrics ? AgentLevelService.getNextLevelRequirements(level) : null;
  const popularityScore = metrics ? AgentLevelService.calculatePopularityScore(metrics) : 0;
  const dynamicRate = metrics ? AgentLevelService.calculateDynamicRate(level, popularityScore) : level.baseRate;

  return (
    <Card className="border-2" style={{ borderColor: `var(--${level.color}-500)` }}>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Level Header */}
          <div className={`flex items-center justify-between p-4 rounded-lg bg-gradient-to-r ${level.gradient}`}>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{level.badge}</span>
              <div>
                <h3 className="text-xl font-bold text-white">{level.name}</h3>
                <p className="text-white/80 text-sm">Level {level.id} Agent</p>
              </div>
            </div>
            <Award className="w-8 h-8 text-white/80" />
          </div>

          {/* Current Rate */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 text-blue-600 mb-1">
                <DollarSign className="w-4 h-4" />
                <span className="text-xs font-medium">Current Rate</span>
              </div>
              <p className="text-2xl font-bold text-blue-700">{dynamicRate}</p>
              <p className="text-xs text-blue-600">credits/min</p>
            </div>

            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2 text-purple-600 mb-1">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs font-medium">Popularity</span>
              </div>
              <p className="text-2xl font-bold text-purple-700">{popularityScore}</p>
              <p className="text-xs text-purple-600">out of 100</p>
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h4 className="font-semibold text-sm mb-2">Level Benefits</h4>
            <ul className="space-y-1">
              {level.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                  <Star className="w-3 h-3 text-yellow-500" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Progress to Next Level */}
          {nextLevelInfo?.nextLevel && metrics && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-sm mb-3">
                Progress to {nextLevelInfo.nextLevel.badge} {nextLevelInfo.nextLevel.name}
              </h4>
              
              <div className="space-y-3">
                {/* Rating Progress */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Rating</span>
                    <span>{metrics.averageRating.toFixed(1)} / {nextLevelInfo.requirements!.ratingNeeded}</span>
                  </div>
                  <Progress 
                    value={(metrics.averageRating / nextLevelInfo.requirements!.ratingNeeded) * 100} 
                    className="h-2"
                  />
                </div>

                {/* Calls Progress */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Completed Calls</span>
                    <span>{metrics.completedCalls} / {nextLevelInfo.requirements!.callsNeeded}</span>
                  </div>
                  <Progress 
                    value={(metrics.completedCalls / nextLevelInfo.requirements!.callsNeeded) * 100} 
                    className="h-2"
                  />
                </div>

                {/* Earnings Progress */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Total Earnings</span>
                    <span>{metrics.totalEarnings} / {nextLevelInfo.requirements!.earningsNeeded}</span>
                  </div>
                  <Progress 
                    value={(metrics.totalEarnings / nextLevelInfo.requirements!.earningsNeeded) * 100} 
                    className="h-2"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Max Level */}
          {!nextLevelInfo?.nextLevel && (
            <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-300">
              <div className="flex items-center gap-2 text-yellow-800">
                <Award className="w-5 h-5" />
                <span className="font-semibold">Maximum Level Achieved! 🎉</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
