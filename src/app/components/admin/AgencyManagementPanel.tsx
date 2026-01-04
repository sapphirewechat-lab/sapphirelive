import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  Building2, Check, X, Eye, Edit, Ban, Play, Search, Filter,
  Users, DollarSign, TrendingUp, AlertCircle, FileText
} from 'lucide-react';
import { agencyManagementService, Agency, AgencyTier, AgencyStatus } from '../../services/agencyManagementService';
import { toast } from 'sonner';

export function AgencyManagementPanel() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTier, setFilterTier] = useState<AgencyTier | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<AgencyStatus | 'all'>('all');
  const [selectedAgency, setSelectedAgency] = useState<Agency | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const agencies = agencyManagementService.getAllAgencies({
    tier: filterTier !== 'all' ? filterTier : undefined,
    status: filterStatus !== 'all' ? filterStatus : undefined,
  }).filter(agency => 
    agency.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agency.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agency.companyName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApprove = (agencyId: string) => {
    agencyManagementService.approveAgency(agencyId, 'admin_001');
    toast.success('Agency approved successfully!');
  };

  const handleReject = (agencyId: string) => {
    // Implement rejection logic
    toast.error('Agency application rejected');
  };

  const getTierBadge = (tier: AgencyTier) => {
    const badges = {
      super_agency: { icon: '🏆', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50' },
      agency: { icon: '🏢', color: 'bg-blue-500/20 text-blue-400 border-blue-500/50' },
      sub_agency: { icon: '🏪', color: 'bg-purple-500/20 text-purple-400 border-purple-500/50' },
    };
    return badges[tier];
  };

  const getStatusBadge = (status: AgencyStatus) => {
    const badges = {
      pending: { icon: <AlertCircle className="w-3 h-3" />, color: 'bg-orange-500/20 text-orange-400 border-orange-500/50' },
      active: { icon: <Check className="w-3 h-3" />, color: 'bg-green-500/20 text-green-400 border-green-500/50' },
      suspended: { icon: <Ban className="w-3 h-3" />, color: 'bg-red-500/20 text-red-400 border-red-500/50' },
      terminated: { icon: <X className="w-3 h-3" />, color: 'bg-gray-500/20 text-gray-400 border-gray-500/50' },
    };
    return badges[status];
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <Card className="border-purple-500/30 bg-gray-800/50">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search agencies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={filterTier} onValueChange={(value) => setFilterTier(value as AgencyTier | 'all')}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by tier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tiers</SelectItem>
                <SelectItem value="super_agency">🏆 Super Agency</SelectItem>
                <SelectItem value="agency">🏢 Agency</SelectItem>
                <SelectItem value="sub_agency">🏪 Sub-Agency</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as AgencyStatus | 'all')}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="terminated">Terminated</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Advanced Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Agencies List */}
      <div className="grid grid-cols-1 gap-3">
        {agencies.map(agency => {
          const tierBadge = getTierBadge(agency.tier);
          const statusBadge = getStatusBadge(agency.status);

          return (
            <motion.div
              key={agency.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-gray-700 bg-gray-800/50 hover:border-purple-500/50 transition-all">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    {/* Agency Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-3xl">{tierBadge.icon}</div>
                        <div>
                          <h3 className="text-lg font-bold text-white">{agency.name}</h3>
                          <p className="text-sm text-gray-400">{agency.companyName}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        <div>
                          <p className="text-xs text-gray-500">Influencers</p>
                          <p className="text-xl font-bold text-white flex items-center gap-1">
                            <Users className="w-4 h-4 text-cyan-400" />
                            {agency.totalInfluencers}/{agency.maxInfluencers}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Total Revenue</p>
                          <p className="text-xl font-bold text-white flex items-center gap-1">
                            <DollarSign className="w-4 h-4 text-green-400" />
                            ${(agency.totalRevenue / 1000).toFixed(1)}K
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Earnings</p>
                          <p className="text-xl font-bold text-white flex items-center gap-1">
                            <TrendingUp className="w-4 h-4 text-purple-400" />
                            ${(agency.totalEarnings / 1000).toFixed(1)}K
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Pending</p>
                          <p className="text-xl font-bold text-yellow-400">
                            ${(agency.pendingPayment / 1000).toFixed(1)}K
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-3">
                        <Badge variant="outline" className={tierBadge.color}>
                          {agency.tier.replace('_', ' ').toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className={statusBadge.color}>
                          <span className="mr-1">{statusBadge.icon}</span>
                          {agency.status.toUpperCase()}
                        </Badge>
                        {agency.kycVerified && (
                          <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50">
                            <Check className="w-3 h-3 mr-1" />
                            KYC Verified
                          </Badge>
                        )}
                        <Badge variant="outline" className="bg-gray-700">
                          {agency.country}
                        </Badge>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 ml-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedAgency(agency);
                          setShowDetails(true);
                        }}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>

                      {agency.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleApprove(agency.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleReject(agency.id)}
                          >
                            <X className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </>
                      )}

                      {agency.status === 'active' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedAgency(agency);
                            setShowEdit(true);
                          }}
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {agencies.length === 0 && (
        <Card className="border-gray-700 bg-gray-800/50">
          <CardContent className="p-12 text-center">
            <Building2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No agencies found</p>
          </CardContent>
        </Card>
      )}

      {/* Agency Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900 border-purple-500/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-white">
              Agency Details
            </DialogTitle>
          </DialogHeader>

          {selectedAgency && (
            <div className="space-y-4">
              {/* Basic Info */}
              <Card className="border-purple-500/30 bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="text-sm">Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-400">Agency Name</Label>
                      <p className="text-white font-bold">{selectedAgency.name}</p>
                    </div>
                    <div>
                      <Label className="text-gray-400">Company Name</Label>
                      <p className="text-white font-bold">{selectedAgency.companyName}</p>
                    </div>
                    <div>
                      <Label className="text-gray-400">Owner</Label>
                      <p className="text-white font-bold">{selectedAgency.ownerName}</p>
                    </div>
                    <div>
                      <Label className="text-gray-400">Email</Label>
                      <p className="text-white font-bold">{selectedAgency.ownerEmail}</p>
                    </div>
                    <div>
                      <Label className="text-gray-400">Phone</Label>
                      <p className="text-white font-bold">{selectedAgency.ownerPhone}</p>
                    </div>
                    <div>
                      <Label className="text-gray-400">Country/Region</Label>
                      <p className="text-white font-bold">{selectedAgency.country} / {selectedAgency.region}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Commission Structure */}
              <Card className="border-green-500/30 bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="text-sm">Commission Structure</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <Label className="text-gray-400">Call Revenue</Label>
                      <p className="text-2xl font-black text-green-400">
                        {selectedAgency.commissionStructure.callRevenue}%
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-400">Gift Revenue</Label>
                      <p className="text-2xl font-black text-pink-400">
                        {selectedAgency.commissionStructure.giftRevenue}%
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-400">Game Revenue</Label>
                      <p className="text-2xl font-black text-purple-400">
                        {selectedAgency.commissionStructure.gameRevenue}%
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-400">VIP Revenue</Label>
                      <p className="text-2xl font-black text-yellow-400">
                        {selectedAgency.commissionStructure.vipRevenue}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance */}
              <Card className="border-cyan-500/30 bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="text-sm">Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label className="text-gray-400">Total Influencers</Label>
                      <p className="text-3xl font-black text-white">
                        {selectedAgency.totalInfluencers}
                      </p>
                      <p className="text-xs text-gray-500">
                        {selectedAgency.activeInfluencers} active
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-400">Total Revenue</Label>
                      <p className="text-3xl font-black text-green-400">
                        ${(selectedAgency.totalRevenue / 1000).toFixed(1)}K
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-400">Total Earnings</Label>
                      <p className="text-3xl font-black text-purple-400">
                        ${(selectedAgency.totalEarnings / 1000).toFixed(1)}K
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Compliance */}
              <Card className="border-yellow-500/30 bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="text-sm">Compliance & Documents</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between p-2 rounded bg-gray-700/50">
                    <span className="text-white">KYC Verification</span>
                    {selectedAgency.kycVerified ? (
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                        <Check className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    ) : (
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/50">
                        Pending
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-gray-700/50">
                    <span className="text-white">Contract Signed</span>
                    {selectedAgency.contractSigned ? (
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                        <Check className="w-3 h-3 mr-1" />
                        Signed
                      </Badge>
                    ) : (
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/50">
                        Pending
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-gray-700/50">
                    <span className="text-white">Business License</span>
                    <Button size="sm" variant="outline">
                      <FileText className="w-3 h-3 mr-1" />
                      View Document
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
