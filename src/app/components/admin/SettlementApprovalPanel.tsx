import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  DollarSign, Check, X, Eye, Clock, AlertCircle, 
  TrendingUp, Download, FileText
} from 'lucide-react';
import { agencyManagementService, AgencySettlement } from '../../services/agencyManagementService';
import { toast } from 'sonner';

export function SettlementApprovalPanel() {
  const [selectedSettlement, setSelectedSettlement] = useState<AgencySettlement | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Get all settlements across all agencies
  const allAgencies = agencyManagementService.getAllAgencies();
  const allSettlements: AgencySettlement[] = [];
  
  allAgencies.forEach(agency => {
    const settlements = agencyManagementService.getAgencySettlements(agency.id);
    allSettlements.push(...settlements);
  });

  const pendingSettlements = allSettlements.filter(s => s.status === 'pending');
  const approvedSettlements = allSettlements.filter(s => s.status === 'approved');
  const paidSettlements = allSettlements.filter(s => s.status === 'paid');

  const handleApprove = (settlementId: string) => {
    agencyManagementService.approveSettlement(settlementId, 'admin_001');
    toast.success('Settlement approved!');
  };

  const handlePay = (settlementId: string) => {
    agencyManagementService.processSettlementPayment(
      settlementId,
      'Bank Transfer',
      `TXN_${Date.now()}`
    );
    toast.success('Payment processed successfully!');
  };

  const getStatusBadge = (status: AgencySettlement['status']) => {
    const badges = {
      pending: { color: 'bg-orange-500/20 text-orange-400 border-orange-500/50', icon: <Clock className="w-3 h-3" /> },
      approved: { color: 'bg-blue-500/20 text-blue-400 border-blue-500/50', icon: <Check className="w-3 h-3" /> },
      paid: { color: 'bg-green-500/20 text-green-400 border-green-500/50', icon: <Check className="w-3 h-3" /> },
      disputed: { color: 'bg-red-500/20 text-red-400 border-red-500/50', icon: <AlertCircle className="w-3 h-3" /> },
    };
    return badges[status];
  };

  const SettlementCard = ({ settlement }: { settlement: AgencySettlement }) => {
    const statusBadge = getStatusBadge(settlement.status);
    
    return (
      <Card className="border-gray-700 bg-gray-800/50 hover:border-purple-500/50 transition-all">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">{settlement.agencyName}</h3>
              <p className="text-sm text-gray-400">
                Period: {settlement.month}
              </p>
            </div>
            <Badge variant="outline" className={statusBadge.color}>
              {statusBadge.icon}
              <span className="ml-1">{settlement.status.toUpperCase()}</span>
            </Badge>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-xs text-gray-500">Total Revenue</p>
              <p className="text-lg font-bold text-white">
                ${settlement.totalRevenue.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Commission</p>
              <p className="text-lg font-bold text-purple-400">
                ${settlement.totalCommission.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Performance Bonus</p>
              <p className="text-lg font-bold text-yellow-400">
                ${settlement.performanceBonus.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Net Payment</p>
              <p className="text-xl font-black text-green-400">
                ${settlement.netPayment.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setSelectedSettlement(settlement);
                setShowDetails(true);
              }}
            >
              <Eye className="w-3 h-3 mr-1" />
              View Details
            </Button>

            {settlement.status === 'pending' && (
              <Button
                size="sm"
                onClick={() => handleApprove(settlement.id)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Check className="w-3 h-3 mr-1" />
                Approve
              </Button>
            )}

            {settlement.status === 'approved' && (
              <Button
                size="sm"
                onClick={() => handlePay(settlement.id)}
                className="bg-green-600 hover:bg-green-700"
              >
                <DollarSign className="w-3 h-3 mr-1" />
                Process Payment
              </Button>
            )}

            <Button size="sm" variant="outline">
              <Download className="w-3 h-3 mr-1" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-orange-500/30 bg-gradient-to-br from-orange-900/20 to-red-900/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Pending Approval</p>
                <p className="text-3xl font-black text-white">
                  {pendingSettlements.length}
                </p>
                <p className="text-sm text-orange-400 mt-1">
                  ${pendingSettlements.reduce((sum, s) => sum + s.netPayment, 0).toLocaleString()}
                </p>
              </div>
              <Clock className="w-12 h-12 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-500/30 bg-gradient-to-br from-blue-900/20 to-cyan-900/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Approved (Unpaid)</p>
                <p className="text-3xl font-black text-white">
                  {approvedSettlements.length}
                </p>
                <p className="text-sm text-blue-400 mt-1">
                  ${approvedSettlements.reduce((sum, s) => sum + s.netPayment, 0).toLocaleString()}
                </p>
              </div>
              <Check className="w-12 h-12 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-500/30 bg-gradient-to-br from-green-900/20 to-emerald-900/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Paid This Month</p>
                <p className="text-3xl font-black text-white">
                  {paidSettlements.length}
                </p>
                <p className="text-sm text-green-400 mt-1">
                  ${paidSettlements.reduce((sum, s) => sum + s.netPayment, 0).toLocaleString()}
                </p>
              </div>
              <DollarSign className="w-12 h-12 text-green-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Settlements List */}
      <Tabs defaultValue="pending">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pending">
            Pending ({pendingSettlements.length})
          </TabsTrigger>
          <TabsTrigger value="approved">
            Approved ({approvedSettlements.length})
          </TabsTrigger>
          <TabsTrigger value="paid">
            Paid ({paidSettlements.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-3 mt-4">
          {pendingSettlements.map(settlement => (
            <SettlementCard key={settlement.id} settlement={settlement} />
          ))}
          {pendingSettlements.length === 0 && (
            <Card className="border-gray-700 bg-gray-800/50">
              <CardContent className="p-12 text-center">
                <Clock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No pending settlements</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-3 mt-4">
          {approvedSettlements.map(settlement => (
            <SettlementCard key={settlement.id} settlement={settlement} />
          ))}
        </TabsContent>

        <TabsContent value="paid" className="space-y-3 mt-4">
          {paidSettlements.map(settlement => (
            <SettlementCard key={settlement.id} settlement={settlement} />
          ))}
        </TabsContent>
      </Tabs>

      {/* Settlement Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-gray-900 border-purple-500/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-white">
              Settlement Details
            </DialogTitle>
          </DialogHeader>

          {selectedSettlement && (
            <div className="space-y-4">
              {/* Header */}
              <Card className="border-purple-500/30 bg-gray-800/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white">{selectedSettlement.agencyName}</h3>
                      <p className="text-gray-400">Settlement ID: {selectedSettlement.id}</p>
                    </div>
                    <Badge variant="outline" className={getStatusBadge(selectedSettlement.status).color}>
                      {selectedSettlement.status.toUpperCase()}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Revenue Breakdown */}
              <Card className="border-cyan-500/30 bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="text-sm">Revenue Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Call Revenue</span>
                    <span className="text-white font-bold">${selectedSettlement.callRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Gift Revenue</span>
                    <span className="text-white font-bold">${selectedSettlement.giftRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Game Revenue</span>
                    <span className="text-white font-bold">${selectedSettlement.gameRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">VIP Revenue</span>
                    <span className="text-white font-bold">${selectedSettlement.vipRevenue.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-gray-700 pt-2 flex justify-between items-center">
                    <span className="text-white font-bold">Total Revenue</span>
                    <span className="text-xl font-black text-green-400">${selectedSettlement.totalRevenue.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Commission Breakdown */}
              <Card className="border-purple-500/30 bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="text-sm">Commission Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Call Commission</span>
                    <span className="text-white font-bold">${selectedSettlement.callCommission.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Gift Commission</span>
                    <span className="text-white font-bold">${selectedSettlement.giftCommission.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Game Commission</span>
                    <span className="text-white font-bold">${selectedSettlement.gameCommission.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">VIP Commission</span>
                    <span className="text-white font-bold">${selectedSettlement.vipCommission.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Performance Bonus</span>
                    <span className="text-yellow-400 font-bold">${selectedSettlement.performanceBonus.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Recruitment Bonus</span>
                    <span className="text-cyan-400 font-bold">${selectedSettlement.recruitmentBonus.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-gray-700 pt-2 flex justify-between items-center">
                    <span className="text-white font-bold">Total Commission</span>
                    <span className="text-xl font-black text-purple-400">${selectedSettlement.totalCommission.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Net Payment */}
              <Card className="border-green-500/30 bg-gradient-to-r from-green-900/20 to-emerald-900/20">
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-gray-400 mb-2">Net Payment Amount</p>
                    <p className="text-5xl font-black text-green-400 mb-4">
                      ${selectedSettlement.netPayment.toLocaleString()}
                    </p>
                    {selectedSettlement.paidAt && (
                      <div className="text-sm text-gray-400">
                        <p>Paid on: {new Date(selectedSettlement.paidAt).toLocaleDateString()}</p>
                        <p>Transaction ID: {selectedSettlement.transactionId}</p>
                      </div>
                    )}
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
