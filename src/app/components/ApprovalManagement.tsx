import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { approvalService, PendingAccount, ApprovalRequest } from '../services/approvalService';
import { CheckCircle, XCircle, Clock, Mail, Phone, Building2, User, Calendar, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

interface ApprovalManagementProps {
  userRole: 'admin' | 'agency';
  userId: string;
  agencyId?: string; // Required for agency role
}

export function ApprovalManagement({ userRole, userId, agencyId }: ApprovalManagementProps) {
  const [pendingAccounts, setPendingAccounts] = useState<PendingAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<PendingAccount | null>(null);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    loadPendingAccounts();
  }, [userRole, agencyId]);

  const loadPendingAccounts = () => {
    if (userRole === 'admin') {
      // Admin sees all pending agencies
      setPendingAccounts(approvalService.getPendingAccounts('agency'));
    } else if (userRole === 'agency' && agencyId) {
      // Agency sees pending agents for their agency
      setPendingAccounts(approvalService.getPendingAgentsForAgency(agencyId));
    }
  };

  const handleApprove = async (account: PendingAccount) => {
    setIsProcessing(true);
    try {
      const request: ApprovalRequest = {
        accountId: account.id,
        action: 'approve',
        reviewerId: userId,
        reviewerRole: userRole,
      };

      const result = approvalService.processApproval(request);

      if (result.success) {
        toast.success('Application Approved!', {
          description: `${account.name}'s ${account.type} application has been approved`,
        });
        loadPendingAccounts();
      } else {
        toast.error('Approval Failed', {
          description: result.error || 'Failed to approve application',
        });
      }
    } catch (error) {
      console.error('Approval error:', error);
      toast.error('An error occurred while approving the application');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!selectedAccount || !rejectionReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }

    setIsProcessing(true);
    try {
      const request: ApprovalRequest = {
        accountId: selectedAccount.id,
        action: 'reject',
        reviewerId: userId,
        reviewerRole: userRole,
        reason: rejectionReason,
      };

      const result = approvalService.processApproval(request);

      if (result.success) {
        toast.success('Application Rejected', {
          description: `${selectedAccount.name}'s ${selectedAccount.type} application has been rejected`,
        });
        loadPendingAccounts();
        setShowRejectDialog(false);
        setSelectedAccount(null);
        setRejectionReason('');
      } else {
        toast.error('Rejection Failed', {
          description: result.error || 'Failed to reject application',
        });
      }
    } catch (error) {
      console.error('Rejection error:', error);
      toast.error('An error occurred while rejecting the application');
    } finally {
      setIsProcessing(false);
    }
  };

  const openRejectDialog = (account: PendingAccount) => {
    setSelectedAccount(account);
    setShowRejectDialog(true);
  };

  const stats = approvalService.getApprovalStats();

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">
                {userRole === 'admin' ? stats.pendingAgencies : stats.pendingAgents}
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {userRole === 'admin' ? 'Agency Applications' : 'Agent Applications'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-green-600">
                {userRole === 'admin' ? stats.approvedAgencies : stats.approvedAgents}
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {userRole === 'admin' ? 'Active Agencies' : 'Active Agents'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Rejected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-red-600">
                {userRole === 'admin' ? stats.rejectedAgencies : stats.rejectedAgents}
              </div>
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {userRole === 'admin' ? 'Rejected Agencies' : 'Rejected Agents'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Applications List */}
      <Card>
        <CardHeader>
          <CardTitle>
            {userRole === 'admin' ? 'Pending Agency Applications' : 'Pending Agent Applications'}
          </CardTitle>
          <CardDescription>
            Review and approve or reject applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingAccounts.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No pending applications</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingAccounts.map((account) => (
                <Card key={account.id} className="border-2">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                          {account.type === 'agency' ? (
                            <Building2 className="w-6 h-6 text-white" />
                          ) : (
                            <User className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{account.name}</h3>
                          {account.type === 'agency' && account.businessName && (
                            <p className="text-sm text-gray-600">{account.businessName}</p>
                          )}
                          {account.type === 'agent' && account.agencyName && (
                            <p className="text-sm text-gray-600">Applying to: {account.agencyName}</p>
                          )}
                          <Badge variant="outline" className="mt-1">
                            {account.type === 'agency' ? 'Agency' : 'Agent'}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="default"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleApprove(account)}
                          disabled={isProcessing}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => openRejectDialog(account)}
                          disabled={isProcessing}
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center text-gray-600">
                        <Mail className="w-4 h-4 mr-2" />
                        <span>{account.email}</span>
                      </div>

                      {account.phone && (
                        <div className="flex items-center text-gray-600">
                          <Phone className="w-4 h-4 mr-2" />
                          <span>{account.phone}</span>
                        </div>
                      )}

                      {account.dob && (
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>DOB: {new Date(account.dob).toLocaleDateString()}</span>
                        </div>
                      )}

                      {account.gender && (
                        <div className="flex items-center text-gray-600">
                          <User className="w-4 h-4 mr-2" />
                          <span>Gender: {account.gender}</span>
                        </div>
                      )}

                      <div className="flex items-center text-gray-600">
                        <Clock className="w-4 h-4 mr-2" />
                        <span>Applied: {new Date(account.appliedAt).toLocaleDateString()}</span>
                      </div>

                      {account.type === 'agency' && (
                        <>
                          {account.registrationNumber && (
                            <div className="flex items-center text-gray-600">
                              <Building2 className="w-4 h-4 mr-2" />
                              <span>Reg: {account.registrationNumber}</span>
                            </div>
                          )}

                          {account.taxId && (
                            <div className="flex items-center text-gray-600">
                              <Building2 className="w-4 h-4 mr-2" />
                              <span>Tax ID: {account.taxId}</span>
                            </div>
                          )}

                          {account.city && account.country && (
                            <div className="flex items-center text-gray-600">
                              <MapPin className="w-4 h-4 mr-2" />
                              <span>{account.city}, {account.country}</span>
                            </div>
                          )}

                          {account.address && (
                            <div className="col-span-2 flex items-start text-gray-600">
                              <MapPin className="w-4 h-4 mr-2 mt-0.5" />
                              <span>{account.address}</span>
                            </div>
                          )}

                          {account.description && (
                            <div className="col-span-2 flex items-start text-gray-600">
                              <span className="font-medium mr-2">Description:</span>
                              <span className="flex-1">{account.description}</span>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Application</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this application. This will be shown to the applicant.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {selectedAccount && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="font-medium">{selectedAccount.name}</p>
                <p className="text-sm text-gray-600">{selectedAccount.email}</p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="rejection-reason">Rejection Reason</Label>
              <Textarea
                id="rejection-reason"
                placeholder="Please explain why this application is being rejected..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowRejectDialog(false);
                setSelectedAccount(null);
                setRejectionReason('');
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={!rejectionReason.trim() || isProcessing}
            >
              {isProcessing ? 'Rejecting...' : 'Confirm Rejection'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
