import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  Building2, Users, DollarSign, TrendingUp, Award, Shield,
  AlertCircle, CheckCircle, Clock, BarChart3, Globe, Zap, Settings
} from 'lucide-react';
import { agencyManagementService, AgencyTier } from '../../services/agencyManagementService';
import { AgencyManagementPanel } from './AgencyManagementPanel';
import { SettlementApprovalPanel } from './SettlementApprovalPanel';
import { PlatformAnalytics } from './PlatformAnalytics';
import { APISettingsPanel } from './APISettingsPanel';
import { InfluencerManagementPanel } from './InfluencerManagementPanel';

// Mega Admin Dashboard - Complete Management System
export function MegaAdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  
  const platformStats = agencyManagementService.getPlatformStats();
  const allAgencies = agencyManagementService.getAllAgencies();
  const pendingAgencies = allAgencies.filter(a => a.status === 'pending');
  const activeAgencies = allAgencies.filter(a => a.status === 'active');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-lg md:text-3xl lg:text-5xl font-black text-white mb-1 md:mb-2">
              🏢 Mega Admin Dashboard
            </h1>
            <p className="text-xs md:text-base lg:text-lg text-gray-400">
              Complete platform oversight and agency management
            </p>
          </div>
          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs md:text-base lg:text-lg px-2 md:px-5 py-1 md:py-2.5">
            <Shield className="w-3 h-3 md:w-5 md:h-5 lg:w-6 lg:h-6 mr-1 md:mr-2" />
            <span className="hidden sm:inline">Super Admin</span>
            <span className="sm:hidden">Admin</span>
          </Badge>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-pink-900/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Total Agencies</p>
                  <p className="text-3xl font-black text-white">
                    {platformStats.totalAgencies}
                  </p>
                  <p className="text-xs text-green-400 mt-1">
                    +{pendingAgencies.length} pending
                  </p>
                </div>
                <Building2 className="w-12 h-12 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-gradient-to-br from-cyan-900/20 to-blue-900/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Total Influencers</p>
                  <p className="text-3xl font-black text-white">
                    {platformStats.totalInfluencers.toLocaleString()}
                  </p>
                  <p className="text-xs text-cyan-400 mt-1">
                    Across all agencies
                  </p>
                </div>
                <Users className="w-12 h-12 text-cyan-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/30 bg-gradient-to-br from-green-900/20 to-emerald-900/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Total Revenue</p>
                  <p className="text-3xl font-black text-white">
                    ${(platformStats.totalRevenue / 1000).toFixed(0)}K
                  </p>
                  <p className="text-xs text-green-400 mt-1">
                    Platform-wide
                  </p>
                </div>
                <DollarSign className="w-12 h-12 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-yellow-500/30 bg-gradient-to-br from-yellow-900/20 to-orange-900/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Commissions Paid</p>
                  <p className="text-3xl font-black text-white">
                    ${(platformStats.totalCommissions / 1000).toFixed(0)}K
                  </p>
                  <p className="text-xs text-yellow-400 mt-1">
                    To agencies
                  </p>
                </div>
                <Award className="w-12 h-12 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Agency Tier Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="border-yellow-500/30 bg-gray-800/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              Super Agencies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-black text-white mb-2">
              {platformStats.agenciesByTier.super_agency}
            </p>
            <p className="text-xs text-gray-400">Premium tier partners</p>
          </CardContent>
        </Card>

        <Card className="border-blue-500/30 bg-gray-800/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-2xl">🏢</span>
              Agencies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-black text-white mb-2">
              {platformStats.agenciesByTier.agency}
            </p>
            <p className="text-xs text-gray-400">Standard tier partners</p>
          </CardContent>
        </Card>

        <Card className="border-purple-500/30 bg-gray-800/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-2xl">🏪</span>
              Sub-Agencies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-black text-white mb-2">
              {platformStats.agenciesByTier.sub_agency}
            </p>
            <p className="text-xs text-gray-400">Entry tier partners</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Approvals Alert */}
      {pendingAgencies.length > 0 && (
        <Card className="border-orange-500 bg-gradient-to-r from-orange-900/20 to-red-900/20 mb-6">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-8 h-8 text-orange-400" />
              <div className="flex-1">
                <p className="text-white font-bold">
                  {pendingAgencies.length} Agencies Pending Approval
                </p>
                <p className="text-sm text-gray-400">
                  Review and approve new agency applications
                </p>
              </div>
              <Button 
                onClick={() => setActiveTab('agencies')}
                className="bg-orange-600 hover:bg-orange-700"
              >
                Review Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2 mb-8 p-2 bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-purple-500/30">
          <TabsTrigger 
            value="overview"
            className="flex items-center justify-center gap-1 md:gap-2 px-2 md:px-4 py-2.5 md:py-3 text-xs md:text-base font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all"
          >
            <BarChart3 className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger 
            value="agencies"
            className="flex items-center justify-center gap-1 md:gap-2 px-2 md:px-4 py-2.5 md:py-3 text-xs md:text-base font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all"
          >
            <Building2 className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline">Agencies</span>
          </TabsTrigger>
          <TabsTrigger 
            value="influencers"
            className="flex items-center justify-center gap-1 md:gap-2 px-2 md:px-4 py-2.5 md:py-3 text-xs md:text-base font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all"
          >
            <Users className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline">Influencers</span>
          </TabsTrigger>
          <TabsTrigger 
            value="settlements"
            className="flex items-center justify-center gap-1 md:gap-2 px-2 md:px-4 py-2.5 md:py-3 text-xs md:text-base font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all"
          >
            <DollarSign className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline">Settlements</span>
          </TabsTrigger>
          <TabsTrigger 
            value="analytics"
            className="flex items-center justify-center gap-1 md:gap-2 px-2 md:px-4 py-2.5 md:py-3 text-xs md:text-base font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all"
          >
            <TrendingUp className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline">Analytics</span>
          </TabsTrigger>
          <TabsTrigger 
            value="apiSettings"
            className="flex items-center justify-center gap-1 md:gap-2 px-2 md:px-4 py-2.5 md:py-3 text-xs md:text-base font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all"
          >
            <Settings className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline">API Settings</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="space-y-4">
            {/* Top Performing Agencies */}
            <Card className="border-purple-500/30 bg-gray-800/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  Top Performing Agencies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {agencyManagementService.getAgencyLeaderboard('revenue', 5).map((agency, idx) => (
                    <div 
                      key={agency.id}
                      className="flex items-center justify-between p-3 rounded bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/30"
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
                            {agency.totalInfluencers} influencers • {agency.country}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-black text-green-400">
                          ${(agency.totalRevenue / 1000).toFixed(1)}K
                        </p>
                        <p className="text-xs text-gray-400">Total revenue</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card className="border-cyan-500/30 bg-gray-800/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  Recent Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {pendingAgencies.slice(0, 5).map(agency => (
                    <div key={agency.id} className="flex items-center justify-between p-2 rounded hover:bg-gray-700/50">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-orange-400" />
                        <div>
                          <p className="text-white text-sm font-bold">{agency.name}</p>
                          <p className="text-xs text-gray-400">
                            New {agency.tier.replace('_', ' ')} application
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/50">
                        Pending
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="agencies">
          <AgencyManagementPanel />
        </TabsContent>

        <TabsContent value="influencers">
          <InfluencerManagementPanel />
        </TabsContent>

        <TabsContent value="settlements">
          <SettlementApprovalPanel />
        </TabsContent>

        <TabsContent value="analytics">
          <PlatformAnalytics />
        </TabsContent>

        <TabsContent value="apiSettings">
          <APISettingsPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}