import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { 
  Users, Search, Filter, Star, Video, Gift, TrendingUp, 
  Phone, Shield, Ban, CheckCircle, AlertCircle, Clock,
  Award, Eye, MessageSquare, Calendar, DollarSign
} from 'lucide-react';
import { agencyManagementService } from '../../services/agencyManagementService';

interface Influencer {
  id: string;
  name: string;
  username: string;
  avatar: string;
  agencyId: string;
  agencyName: string;
  tier: string;
  status: 'active' | 'suspended' | 'pending' | 'inactive';
  totalCalls: number;
  totalEarnings: number;
  rating: number;
  followers: number;
  joinDate: string;
  lastActive: string;
  callsThisMonth: number;
  earningsThisMonth: number;
  giftsReceived: number;
  totalStreamTime: number;
  country: string;
}

export function InfluencerManagementPanel() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);

  // Mock influencer data
  const influencers: Influencer[] = [
    {
      id: 'inf1',
      name: 'Sophia Chen',
      username: '@sophiachen',
      avatar: '👩‍🎤',
      agencyId: 'ag1',
      agencyName: 'StarStream Agency',
      tier: 'Premium',
      status: 'active',
      totalCalls: 1245,
      totalEarnings: 45680,
      rating: 4.9,
      followers: 12500,
      joinDate: '2024-01-15',
      lastActive: '2 hours ago',
      callsThisMonth: 156,
      earningsThisMonth: 5680,
      giftsReceived: 2340,
      totalStreamTime: 245,
      country: 'USA'
    },
    {
      id: 'inf2',
      name: 'Aisha Rahman',
      username: '@aisharahman',
      avatar: '👸',
      agencyId: 'ag2',
      agencyName: 'Global Connect',
      tier: 'VIP',
      status: 'active',
      totalCalls: 2156,
      totalEarnings: 67890,
      rating: 5.0,
      followers: 25800,
      joinDate: '2023-11-20',
      lastActive: '30 minutes ago',
      callsThisMonth: 234,
      earningsThisMonth: 8900,
      giftsReceived: 4560,
      totalStreamTime: 567,
      country: 'UAE'
    },
    {
      id: 'inf3',
      name: 'Maria Rodriguez',
      username: '@mariarodriguez',
      avatar: '💃',
      agencyId: 'ag1',
      agencyName: 'StarStream Agency',
      tier: 'Standard',
      status: 'active',
      totalCalls: 856,
      totalEarnings: 23450,
      rating: 4.7,
      followers: 8900,
      joinDate: '2024-03-10',
      lastActive: '1 day ago',
      callsThisMonth: 98,
      earningsThisMonth: 3200,
      giftsReceived: 1200,
      totalStreamTime: 156,
      country: 'Spain'
    },
    {
      id: 'inf4',
      name: 'Yuki Tanaka',
      username: '@yukitanaka',
      avatar: '🎌',
      agencyId: 'ag3',
      agencyName: 'Elite Talents',
      tier: 'Premium',
      status: 'suspended',
      totalCalls: 1567,
      totalEarnings: 34560,
      rating: 4.5,
      followers: 15600,
      joinDate: '2024-02-01',
      lastActive: '5 days ago',
      callsThisMonth: 45,
      earningsThisMonth: 1200,
      giftsReceived: 890,
      totalStreamTime: 234,
      country: 'Japan'
    },
    {
      id: 'inf5',
      name: 'Emma Wilson',
      username: '@emmawilson',
      avatar: '👱‍♀️',
      agencyId: 'ag2',
      agencyName: 'Global Connect',
      tier: 'VIP',
      status: 'active',
      totalCalls: 3456,
      totalEarnings: 89560,
      rating: 4.8,
      followers: 34500,
      joinDate: '2023-09-15',
      lastActive: '1 hour ago',
      callsThisMonth: 345,
      earningsThisMonth: 12300,
      giftsReceived: 6780,
      totalStreamTime: 789,
      country: 'UK'
    }
  ];

  const filteredInfluencers = influencers.filter(inf => {
    const matchesSearch = inf.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inf.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inf.status === statusFilter;
    const matchesTier = tierFilter === 'all' || inf.tier === tierFilter;
    return matchesSearch && matchesStatus && matchesTier;
  });

  const stats = {
    totalInfluencers: influencers.length,
    activeInfluencers: influencers.filter(i => i.status === 'active').length,
    suspendedInfluencers: influencers.filter(i => i.status === 'suspended').length,
    totalEarnings: influencers.reduce((sum, i) => sum + i.totalEarnings, 0),
    avgRating: (influencers.reduce((sum, i) => sum + i.rating, 0) / influencers.length).toFixed(1)
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'suspended': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'inactive': return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'VIP': return 'bg-purple-500/20 text-purple-300 border-purple-500/50';
      case 'Premium': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      case 'Standard': return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <Card className="border-cyan-500/30 bg-gray-800/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 mb-1">Total Influencers</p>
                <p className="text-2xl font-black text-white">{stats.totalInfluencers}</p>
              </div>
              <Users className="w-8 h-8 text-cyan-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-500/30 bg-gray-800/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 mb-1">Active Now</p>
                <p className="text-2xl font-black text-white">{stats.activeInfluencers}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-500/30 bg-gray-800/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 mb-1">Suspended</p>
                <p className="text-2xl font-black text-white">{stats.suspendedInfluencers}</p>
              </div>
              <Ban className="w-8 h-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/30 bg-gray-800/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 mb-1">Total Earnings</p>
                <p className="text-2xl font-black text-white">${(stats.totalEarnings / 1000).toFixed(0)}K</p>
              </div>
              <DollarSign className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-yellow-500/30 bg-gray-800/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 mb-1">Avg Rating</p>
                <p className="text-2xl font-black text-white">{stats.avgRating} ⭐</p>
              </div>
              <Award className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Search */}
      <Card className="border-purple-500/30 bg-gray-800/50">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search influencers by name or username..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-900 border-gray-700 text-white"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </select>
              <select
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value)}
                className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm"
              >
                <option value="all">All Tiers</option>
                <option value="VIP">VIP</option>
                <option value="Premium">Premium</option>
                <option value="Standard">Standard</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Influencers List */}
      <Card className="border-cyan-500/30 bg-gray-800/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            All Platform Influencers ({filteredInfluencers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredInfluencers.map((influencer) => (
              <div
                key={influencer.id}
                className="p-4 rounded-xl bg-gradient-to-r from-gray-900/50 to-gray-800/50 border border-gray-700 hover:border-purple-500/50 transition-all cursor-pointer"
                onClick={() => setSelectedInfluencer(influencer)}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Avatar & Basic Info */}
                  <div className="flex items-center gap-3 flex-1">
                    <div className="text-4xl">{influencer.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-white font-bold text-base">{influencer.name}</h3>
                        <Badge className={getTierColor(influencer.tier)}>
                          {influencer.tier}
                        </Badge>
                        <Badge className={getStatusColor(influencer.status)}>
                          {influencer.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-400">{influencer.username}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {influencer.agencyName} • {influencer.country}
                      </p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Phone className="w-3 h-3 text-cyan-400" />
                        <p className="text-xs text-gray-400">Calls</p>
                      </div>
                      <p className="text-sm font-bold text-white">{influencer.callsThisMonth}</p>
                      <p className="text-xs text-gray-500">this month</p>
                    </div>

                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <DollarSign className="w-3 h-3 text-green-400" />
                        <p className="text-xs text-gray-400">Earnings</p>
                      </div>
                      <p className="text-sm font-bold text-white">${(influencer.earningsThisMonth / 1000).toFixed(1)}K</p>
                      <p className="text-xs text-gray-500">this month</p>
                    </div>

                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Star className="w-3 h-3 text-yellow-400" />
                        <p className="text-xs text-gray-400">Rating</p>
                      </div>
                      <p className="text-sm font-bold text-white">{influencer.rating}</p>
                      <p className="text-xs text-gray-500">{influencer.totalCalls} total</p>
                    </div>

                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Users className="w-3 h-3 text-purple-400" />
                        <p className="text-xs text-gray-400">Followers</p>
                      </div>
                      <p className="text-sm font-bold text-white">{(influencer.followers / 1000).toFixed(1)}K</p>
                      <p className="text-xs text-gray-500">{influencer.lastActive}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex md:flex-col gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 md:flex-initial border-purple-500/50 hover:bg-purple-500/20"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedInfluencer(influencer);
                      }}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Influencer Detail Modal (shown when selected) */}
      {selectedInfluencer && (
        <Card className="border-purple-500/30 bg-gray-800/50 mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <span className="text-3xl">{selectedInfluencer.avatar}</span>
                <div>
                  <h3 className="text-white">{selectedInfluencer.name}</h3>
                  <p className="text-sm text-gray-400">{selectedInfluencer.username}</p>
                </div>
              </CardTitle>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSelectedInfluencer(null)}
              >
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-gray-900/50 rounded-lg">
                <p className="text-xs text-gray-400 mb-1">Total Earnings</p>
                <p className="text-xl font-bold text-green-400">${selectedInfluencer.totalEarnings.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-gray-900/50 rounded-lg">
                <p className="text-xs text-gray-400 mb-1">Total Calls</p>
                <p className="text-xl font-bold text-cyan-400">{selectedInfluencer.totalCalls}</p>
              </div>
              <div className="p-3 bg-gray-900/50 rounded-lg">
                <p className="text-xs text-gray-400 mb-1">Gifts Received</p>
                <p className="text-xl font-bold text-purple-400">{selectedInfluencer.giftsReceived}</p>
              </div>
              <div className="p-3 bg-gray-900/50 rounded-lg">
                <p className="text-xs text-gray-400 mb-1">Stream Time</p>
                <p className="text-xl font-bold text-yellow-400">{selectedInfluencer.totalStreamTime}h</p>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <Button className="flex-1 bg-green-600 hover:bg-green-700">
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve Influencer
              </Button>
              <Button className="flex-1 bg-red-600 hover:bg-red-700">
                <Ban className="w-4 h-4 mr-2" />
                Suspend Account
              </Button>
              <Button className="flex-1 bg-purple-600 hover:bg-purple-700">
                <MessageSquare className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
