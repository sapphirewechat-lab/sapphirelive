import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Send, Award, Activity, History, Calendar, Wallet, DollarSign, TrendingUp, Clock, Target } from 'lucide-react';
import { GamingEarningsTransfer } from '../GamingEarningsTransfer';
import { AgentLevelBadge } from '../AgentLevelBadge';
import { ActivityMonitorDashboard } from '../ActivityMonitorDashboard';
import { GiftHistory } from '../GiftHistory';
import { DailyCheckIn } from '../DailyCheckIn';
import { CoinConversionPanel } from '../CoinConversionPanel';
import { AgentLevelService, type AgentPerformanceMetrics } from '../../services/agentLevels';
import type { ActivityViolation, PenaltyRecord } from '../../services/activityMonitor';
import { 
  ResponsiveAdminWrapper,
  ResponsiveGrid,
  ResponsiveStatCard,
  ResponsiveCard 
} from '../responsive/ResponsiveAdminWrapper';

interface EarningsPerformanceHubProps {
  user: {
    id: string;
    name: string;
    email: string;
  };
  metrics: AgentPerformanceMetrics;
  agentStatus: 'online' | 'away' | 'offline';
  violations: ActivityViolation[];
  penalty: PenaltyRecord | null;
  onPayPenalty: () => void;
}

export function EarningsPerformanceHub({
  user,
  metrics,
  agentStatus,
  violations,
  penalty,
  onPayPenalty
}: EarningsPerformanceHubProps) {
  const [activeSubTab, setActiveSubTab] = useState('transfer');
  const currentLevel = AgentLevelService.calculateLevel(metrics);

  return (
    <ResponsiveAdminWrapper
      title="Earnings & Performance"
      subtitle="Manage your earnings, performance, and activities"
    >
      {/* Quick Stats */}
      <ResponsiveGrid cols={4} gap="md" className="mb-6">
        <ResponsiveStatCard
          label="Total Earnings"
          value={`$${metrics.totalEarnings?.toLocaleString() || '0'}`}
          icon={<DollarSign className="w-6 h-6 text-green-600" />}
          gradient
        />
        <ResponsiveStatCard
          label="This Month"
          value={`$${metrics.monthlyEarnings?.toLocaleString() || '0'}`}
          icon={<TrendingUp className="w-6 h-6 text-blue-600" />}
        />
        <ResponsiveStatCard
          label="Pending"
          value={`$${metrics.pendingEarnings?.toLocaleString() || '0'}`}
          icon={<Clock className="w-6 h-6 text-orange-600" />}
        />
        <ResponsiveStatCard
          label="Level"
          value={currentLevel.tier}
          icon={<Award className="w-6 h-6 text-purple-600" />}
        />
      </ResponsiveGrid>

      {/* Tabs Content */}
      <ResponsiveCard>
        <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="w-full">
          <TabsList className="grid grid-cols-3 lg:grid-cols-6 gap-1.5 bg-gray-800/50 p-0.5">
            <TabsTrigger value="transfer" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 text-xs py-1.5">
              <Send className="w-3 h-3 mr-1.5" />
              Transfer
            </TabsTrigger>
            <TabsTrigger value="level" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 text-xs py-1.5">
              <Award className="w-3 h-3 mr-1.5" />
              Level
            </TabsTrigger>
            <TabsTrigger value="monitor" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 text-xs py-1.5">
              <Activity className="w-3 h-3 mr-1.5" />
              Monitor
            </TabsTrigger>
            <TabsTrigger value="gifts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 text-xs py-1.5">
              <History className="w-3 h-3 mr-1.5" />
              Gifts
            </TabsTrigger>
            <TabsTrigger value="checkin" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 text-xs py-1.5">
              <Calendar className="w-3 h-3 mr-1.5" />
              Check-In
            </TabsTrigger>
            <TabsTrigger value="withdrawal" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 text-xs py-1.5">
              <Wallet className="w-3 h-3 mr-1.5" />
              Withdraw
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transfer" className="mt-4">
            <GamingEarningsTransfer agentId={user.id} />
          </TabsContent>

          <TabsContent value="level" className="mt-4">
            <div className="space-y-3">
              <Card className="bg-gray-800/50 border-purple-500/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-base">Level & Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <AgentLevelBadge level={currentLevel} metrics={metrics} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="monitor" className="mt-4">
            <ActivityMonitorDashboard
              agentId={user.id}
              currentStatus={agentStatus}
              violations={violations}
              penalty={penalty}
              onPayPenalty={onPayPenalty}
            />
          </TabsContent>

          <TabsContent value="gifts" className="mt-4">
            <GiftHistory userType="agent" />
          </TabsContent>

          <TabsContent value="checkin" className="mt-4">
            <DailyCheckIn userId={user.id} />
          </TabsContent>

          <TabsContent value="withdrawal" className="mt-4">
            <CoinConversionPanel 
              agentId={user.id} 
              currentCoins={metrics.totalEarnings}
            />
          </TabsContent>
        </Tabs>
      </ResponsiveCard>
    </ResponsiveAdminWrapper>
  );
}