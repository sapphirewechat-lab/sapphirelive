import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { 
  BarChart3, TrendingUp, Users, DollarSign, 
  Globe, Award, Zap
} from 'lucide-react';
import { agencyManagementService } from '../../services/agencyManagementService';

export function PlatformAnalytics() {
  const stats = agencyManagementService.getPlatformStats();
  const topAgencies = agencyManagementService.getAgencyLeaderboard('revenue', 10);

  return (
    <div className="space-y-4">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-purple-500/30 bg-gray-800/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Total Agencies</p>
                <p className="text-3xl font-black text-white">{stats.totalAgencies}</p>
              </div>
              <BarChart3 className="w-10 h-10 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-cyan-500/30 bg-gray-800/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Total Influencers</p>
                <p className="text-3xl font-black text-white">{stats.totalInfluencers}</p>
              </div>
              <Users className="w-10 h-10 text-cyan-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-500/30 bg-gray-800/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Total Revenue</p>
                <p className="text-3xl font-black text-white">
                  ${(stats.totalRevenue / 1000).toFixed(0)}K
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-yellow-500/30 bg-gray-800/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Commissions</p>
                <p className="text-3xl font-black text-white">
                  ${(stats.totalCommissions / 1000).toFixed(0)}K
                </p>
              </div>
              <Award className="w-10 h-10 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Agencies */}
      <Card className="border-purple-500/30 bg-gray-800/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-400" />
            Top 10 Agencies by Revenue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {topAgencies.map((agency, idx) => (
              <div 
                key={agency.id}
                className="flex items-center justify-between p-3 rounded bg-gray-700/50 hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center font-black
                    ${idx === 0 ? 'bg-yellow-500 text-black' :
                      idx === 1 ? 'bg-gray-400 text-black' :
                      idx === 2 ? 'bg-orange-600 text-white' :
                      'bg-gray-700 text-white'}
                  `}>
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-white font-bold">{agency.name}</p>
                    <p className="text-xs text-gray-400">
                      {agency.totalInfluencers} influencers • {agency.tier}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-green-400">
                    ${(agency.totalRevenue / 1000).toFixed(1)}K
                  </p>
                  <p className="text-xs text-gray-400">
                    ${(agency.totalEarnings / 1000).toFixed(1)}K earned
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Platform Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-cyan-500/30 bg-gray-800/50">
          <CardHeader>
            <CardTitle className="text-sm">Revenue Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-400">Platform Share (30%)</span>
                  <span className="text-white font-bold">
                    ${((stats.totalRevenue * 0.3) / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-600 to-emerald-600" style={{ width: '30%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-400">Agency Commissions</span>
                  <span className="text-white font-bold">
                    ${(stats.totalCommissions / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-600 to-pink-600" style={{ width: '20%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-400">Influencer Earnings (50%)</span>
                  <span className="text-white font-bold">
                    ${((stats.totalRevenue * 0.5) / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-600 to-blue-600" style={{ width: '50%' }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/30 bg-gray-800/50">
          <CardHeader>
            <CardTitle className="text-sm">Growth Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Revenue Per Influencer</p>
                <p className="text-2xl font-black text-white">
                  ${(stats.totalRevenue / Math.max(stats.totalInfluencers, 1)).toFixed(0)}
                </p>
                <p className="text-xs text-green-400 mt-1">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  +15% vs last month
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Avg Influencers Per Agency</p>
                <p className="text-2xl font-black text-white">
                  {(stats.totalInfluencers / Math.max(stats.totalAgencies, 1)).toFixed(1)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
