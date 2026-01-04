// Approval Service - Handle Agent & Agency Account Approvals

export interface PendingAccount {
  id: string;
  type: 'agent' | 'agency';
  email: string;
  name: string;
  phone?: string;
  dob?: string;
  gender?: 'male' | 'female' | 'other';
  businessName?: string; // For agencies
  registrationNumber?: string; // For agencies
  taxId?: string; // For agencies
  address?: string; // For agencies
  country?: string;
  city?: string;
  description?: string;
  agencyId?: string; // For agents applying to an agency
  agencyName?: string; // For agents applying to an agency
  status: 'pending' | 'approved' | 'rejected';
  appliedAt: Date;
  reviewedAt?: Date;
  reviewedBy?: string;
  rejectionReason?: string;
  password?: string; // Hashed in production
  documents?: {
    type: string;
    name: string;
    url: string;
  }[];
}

export interface ApprovalRequest {
  accountId: string;
  action: 'approve' | 'reject';
  reviewerId: string;
  reviewerRole: 'admin' | 'agency';
  reason?: string;
}

class ApprovalService {
  private STORAGE_KEY = 'sapphire_pending_accounts';
  private APPROVED_KEY = 'sapphire_approved_accounts';

  // Get all pending accounts by type
  getPendingAccounts(type?: 'agent' | 'agency'): PendingAccount[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      const accounts: PendingAccount[] = data ? JSON.parse(data) : [];
      
      if (type) {
        return accounts.filter(acc => acc.type === type && acc.status === 'pending');
      }
      
      return accounts.filter(acc => acc.status === 'pending');
    } catch (error) {
      console.error('Error getting pending accounts:', error);
      return [];
    }
  }

  // Get pending accounts for specific agency
  getPendingAgentsForAgency(agencyId: string): PendingAccount[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      const accounts: PendingAccount[] = data ? JSON.parse(data) : [];
      
      return accounts.filter(acc => 
        acc.type === 'agent' && 
        acc.status === 'pending' && 
        acc.agencyId === agencyId
      );
    } catch (error) {
      console.error('Error getting agency pending agents:', error);
      return [];
    }
  }

  // Submit application (agent or agency)
  submitApplication(account: Omit<PendingAccount, 'id' | 'status' | 'appliedAt'>): PendingAccount {
    try {
      const newAccount: PendingAccount = {
        ...account,
        id: `${account.type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        status: 'pending',
        appliedAt: new Date(),
      };

      const data = localStorage.getItem(this.STORAGE_KEY);
      const accounts: PendingAccount[] = data ? JSON.parse(data) : [];
      accounts.push(newAccount);
      
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(accounts));
      
      return newAccount;
    } catch (error) {
      console.error('Error submitting application:', error);
      throw error;
    }
  }

  // Check if account is pending
  checkPendingStatus(email: string, type: 'agent' | 'agency'): PendingAccount | null {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      const accounts: PendingAccount[] = data ? JSON.parse(data) : [];
      
      return accounts.find(acc => 
        acc.email.toLowerCase() === email.toLowerCase() && 
        acc.type === type &&
        acc.status === 'pending'
      ) || null;
    } catch (error) {
      console.error('Error checking pending status:', error);
      return null;
    }
  }

  // Process approval/rejection
  processApproval(request: ApprovalRequest): { success: boolean; error?: string; account?: PendingAccount } {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      const accounts: PendingAccount[] = data ? JSON.parse(data) : [];
      
      const accountIndex = accounts.findIndex(acc => acc.id === request.accountId);
      if (accountIndex === -1) {
        return { success: false, error: 'Account not found' };
      }

      const account = accounts[accountIndex];

      // Validate reviewer permissions
      if (account.type === 'agency' && request.reviewerRole !== 'admin') {
        return { success: false, error: 'Only admins can approve agencies' };
      }

      if (account.type === 'agent' && request.reviewerRole !== 'admin' && request.reviewerRole !== 'agency') {
        return { success: false, error: 'Only agencies or admins can approve agents' };
      }

      // Update account status
      account.status = request.action === 'approve' ? 'approved' : 'rejected';
      account.reviewedAt = new Date();
      account.reviewedBy = request.reviewerId;
      if (request.reason) {
        account.rejectionReason = request.reason;
      }

      // Update in storage
      accounts[accountIndex] = account;
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(accounts));

      // If approved, add to approved accounts
      if (request.action === 'approve') {
        this.addToApprovedAccounts(account);
      }

      return { success: true, account };
    } catch (error) {
      console.error('Error processing approval:', error);
      return { success: false, error: 'Failed to process approval' };
    }
  }

  // Add to approved accounts (for login purposes)
  private addToApprovedAccounts(account: PendingAccount): void {
    try {
      const data = localStorage.getItem(this.APPROVED_KEY);
      const approved: PendingAccount[] = data ? JSON.parse(data) : [];
      
      approved.push(account);
      localStorage.setItem(this.APPROVED_KEY, JSON.stringify(approved));
    } catch (error) {
      console.error('Error adding to approved accounts:', error);
    }
  }

  // Check if account is approved
  isAccountApproved(email: string, type: 'agent' | 'agency'): boolean {
    try {
      const data = localStorage.getItem(this.APPROVED_KEY);
      const approved: PendingAccount[] = data ? JSON.parse(data) : [];
      
      return approved.some(acc => 
        acc.email.toLowerCase() === email.toLowerCase() && 
        acc.type === type &&
        acc.status === 'approved'
      );
    } catch (error) {
      console.error('Error checking approval status:', error);
      return false;
    }
  }

  // Get approved account details
  getApprovedAccount(email: string, type: 'agent' | 'agency'): PendingAccount | null {
    try {
      const data = localStorage.getItem(this.APPROVED_KEY);
      const approved: PendingAccount[] = data ? JSON.parse(data) : [];
      
      return approved.find(acc => 
        acc.email.toLowerCase() === email.toLowerCase() && 
        acc.type === type &&
        acc.status === 'approved'
      ) || null;
    } catch (error) {
      console.error('Error getting approved account:', error);
      return null;
    }
  }

  // Get account status message
  getStatusMessage(email: string, type: 'agent' | 'agency'): string {
    const pending = this.checkPendingStatus(email, type);
    
    if (pending) {
      if (type === 'agent') {
        return `Your agent application is pending approval from ${pending.agencyName || 'the agency'}.`;
      } else {
        return 'Your agency application is pending admin approval.';
      }
    }

    // Check if rejected
    const data = localStorage.getItem(this.STORAGE_KEY);
    const accounts: PendingAccount[] = data ? JSON.parse(data) : [];
    const rejected = accounts.find(acc => 
      acc.email.toLowerCase() === email.toLowerCase() && 
      acc.type === type &&
      acc.status === 'rejected'
    );

    if (rejected) {
      return `Your ${type} application was rejected. Reason: ${rejected.rejectionReason || 'Not specified'}`;
    }

    return '';
  }

  // Get all agencies for agent application
  getAvailableAgencies(): { id: string; name: string; description?: string }[] {
    try {
      const data = localStorage.getItem(this.APPROVED_KEY);
      const approved: PendingAccount[] = data ? JSON.parse(data) : [];
      
      return approved
        .filter(acc => acc.type === 'agency' && acc.status === 'approved')
        .map(acc => ({
          id: acc.id,
          name: acc.businessName || acc.name,
          description: acc.description,
        }));
    } catch (error) {
      console.error('Error getting available agencies:', error);
      return [];
    }
  }

  // Clear all data (for testing)
  clearAllData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.APPROVED_KEY);
  }

  // Get stats for admin dashboard
  getApprovalStats(): {
    pendingAgencies: number;
    pendingAgents: number;
    approvedAgencies: number;
    approvedAgents: number;
    rejectedAgencies: number;
    rejectedAgents: number;
  } {
    try {
      const pendingData = localStorage.getItem(this.STORAGE_KEY);
      const approvedData = localStorage.getItem(this.APPROVED_KEY);
      
      const allAccounts: PendingAccount[] = [
        ...(pendingData ? JSON.parse(pendingData) : []),
        ...(approvedData ? JSON.parse(approvedData) : []),
      ];

      return {
        pendingAgencies: allAccounts.filter(a => a.type === 'agency' && a.status === 'pending').length,
        pendingAgents: allAccounts.filter(a => a.type === 'agent' && a.status === 'pending').length,
        approvedAgencies: allAccounts.filter(a => a.type === 'agency' && a.status === 'approved').length,
        approvedAgents: allAccounts.filter(a => a.type === 'agent' && a.status === 'approved').length,
        rejectedAgencies: allAccounts.filter(a => a.type === 'agency' && a.status === 'rejected').length,
        rejectedAgents: allAccounts.filter(a => a.type === 'agent' && a.status === 'rejected').length,
      };
    } catch (error) {
      console.error('Error getting approval stats:', error);
      return {
        pendingAgencies: 0,
        pendingAgents: 0,
        approvedAgencies: 0,
        approvedAgents: 0,
        rejectedAgencies: 0,
        rejectedAgents: 0,
      };
    }
  }
}

export const approvalService = new ApprovalService();
