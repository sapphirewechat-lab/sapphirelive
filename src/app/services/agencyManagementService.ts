/**
 * 🏢 AGENCY MANAGEMENT SERVICE
 * 
 * Complete multi-tier agency system similar to Chamet
 * 
 * AGENCY HIERARCHY:
 * - Mega Admin (Platform owner)
 *   └─ Super Agency (Top-tier partners)
 *       └─ Agency (Regional partners)
 *           └─ Sub-Agency (Local partners)
 *               └─ Influencers (Content creators)
 * 
 * FEATURES:
 * - Multi-tier commission structure
 * - Agency performance tracking
 * - Influencer recruitment & management
 * - Revenue sharing & settlements
 * - Real-time analytics
 * - Compliance & KYC
 */

export type AgencyTier = 'super_agency' | 'agency' | 'sub_agency';
export type AgencyStatus = 'pending' | 'active' | 'suspended' | 'terminated';

export interface CommissionStructure {
  tier: AgencyTier;
  // Revenue share percentages
  callRevenue: number; // % of call revenue
  giftRevenue: number; // % of gift revenue
  gameRevenue: number; // % of game revenue
  vipRevenue: number; // % of VIP subscription revenue
  
  // Performance bonuses
  monthlyTargetBonus?: {
    target: number; // Monthly revenue target
    bonusPercentage: number; // Additional % if target met
  };
  
  // Influencer recruitment bonuses
  newInfluencerBonus: number; // One-time bonus per influencer
  influencerFirstPurchaseBonus: number; // % of influencer's first purchase
}

export interface Agency {
  id: string;
  name: string;
  tier: AgencyTier;
  status: AgencyStatus;
  
  // Ownership
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  
  // Hierarchy
  parentAgencyId?: string; // For sub-agencies
  childAgencies: string[]; // IDs of sub-agencies
  
  // Business details
  companyName: string;
  businessLicense: string;
  taxId: string;
  registrationDate: Date;
  country: string;
  region: string;
  
  // Commission & earnings
  commissionStructure: CommissionStructure;
  totalEarnings: number;
  pendingPayment: number;
  paidOut: number;
  
  // Performance
  totalInfluencers: number;
  activeInfluencers: number;
  totalRevenue: number;
  monthlyRevenue: number;
  
  // Limits & quotas
  maxInfluencers: number;
  maxSubAgencies: number;
  
  // Compliance
  kycVerified: boolean;
  contractSigned: boolean;
  lastAuditDate?: Date;
  
  // Settings
  autoApproveInfluencers: boolean;
  allowSubAgencies: boolean;
  
  createdAt: Date;
  updatedAt: Date;
}

export interface Influencer {
  id: string;
  userId: string;
  username: string;
  email: string;
  
  // Agency relationship
  agencyId: string;
  agencyTier: AgencyTier;
  recruiterId: string; // Who recruited them
  
  // Status
  status: 'pending' | 'active' | 'suspended' | 'terminated';
  verificationStatus: 'unverified' | 'pending' | 'verified' | 'rejected';
  
  // Performance
  totalEarnings: number;
  monthlyEarnings: number;
  totalCalls: number;
  totalGifts: number;
  averageRating: number;
  
  // Commission split
  influencerShare: number; // % they keep (e.g., 40%)
  agencyShare: number; // % agency gets (e.g., 20%)
  platformShare: number; // % platform gets (e.g., 40%)
  
  // Profile
  displayName: string;
  bio: string;
  avatar: string;
  country: string;
  languages: string[];
  
  // Dates
  joinedDate: Date;
  lastActiveDate: Date;
  
  // Compliance
  kycVerified: boolean;
  ageVerified: boolean;
  documentsSubmitted: boolean;
}

export interface AgencySettlement {
  id: string;
  agencyId: string;
  agencyName: string;
  
  // Period
  startDate: Date;
  endDate: Date;
  month: string; // e.g., "2024-12"
  
  // Revenue breakdown
  callRevenue: number;
  giftRevenue: number;
  gameRevenue: number;
  vipRevenue: number;
  totalRevenue: number;
  
  // Commission breakdown
  callCommission: number;
  giftCommission: number;
  gameCommission: number;
  vipCommission: number;
  performanceBonus: number;
  recruitmentBonus: number;
  totalCommission: number;
  
  // Deductions
  penalties: number;
  adjustments: number;
  netPayment: number;
  
  // Payment
  status: 'pending' | 'approved' | 'paid' | 'disputed';
  paymentMethod: string;
  paidAt?: Date;
  transactionId?: string;
  
  createdAt: Date;
}

export interface AgencyPerformanceMetrics {
  agencyId: string;
  period: string; // e.g., "2024-12"
  
  // Influencer metrics
  totalInfluencers: number;
  activeInfluencers: number;
  newInfluencers: number;
  churnedInfluencers: number;
  
  // Revenue metrics
  totalRevenue: number;
  revenueGrowth: number; // % vs previous period
  revenuePerInfluencer: number;
  
  // Engagement metrics
  totalCalls: number;
  totalCallMinutes: number;
  totalGifts: number;
  averageInfluencerRating: number;
  
  // Commission metrics
  totalCommission: number;
  commissionRate: number; // Effective rate
  
  // Rankings
  rankByRevenue: number;
  rankByInfluencers: number;
  rankByGrowth: number;
}

// Default commission structures by tier
const DEFAULT_COMMISSION_STRUCTURES: Record<AgencyTier, CommissionStructure> = {
  super_agency: {
    tier: 'super_agency',
    callRevenue: 25,
    giftRevenue: 20,
    gameRevenue: 15,
    vipRevenue: 20,
    monthlyTargetBonus: {
      target: 100000, // $100k monthly
      bonusPercentage: 5,
    },
    newInfluencerBonus: 500,
    influencerFirstPurchaseBonus: 10,
  },
  agency: {
    tier: 'agency',
    callRevenue: 20,
    giftRevenue: 15,
    gameRevenue: 12,
    vipRevenue: 15,
    monthlyTargetBonus: {
      target: 50000, // $50k monthly
      bonusPercentage: 3,
    },
    newInfluencerBonus: 300,
    influencerFirstPurchaseBonus: 8,
  },
  sub_agency: {
    tier: 'sub_agency',
    callRevenue: 15,
    giftRevenue: 12,
    gameRevenue: 10,
    vipRevenue: 12,
    monthlyTargetBonus: {
      target: 25000, // $25k monthly
      bonusPercentage: 2,
    },
    newInfluencerBonus: 200,
    influencerFirstPurchaseBonus: 5,
  },
};

class AgencyManagementService {
  private agencies: Map<string, Agency> = new Map();
  private influencers: Map<string, Influencer> = new Map();
  private settlements: Map<string, AgencySettlement[]> = new Map();
  private metrics: Map<string, AgencyPerformanceMetrics> = new Map();

  // ============================================
  // AGENCY MANAGEMENT
  // ============================================

  // Create new agency
  createAgency(data: {
    name: string;
    tier: AgencyTier;
    ownerId: string;
    ownerName: string;
    ownerEmail: string;
    ownerPhone: string;
    companyName: string;
    businessLicense: string;
    taxId: string;
    country: string;
    region: string;
    parentAgencyId?: string;
  }): Agency {
    const agency: Agency = {
      id: `agency_${Date.now()}`,
      name: data.name,
      tier: data.tier,
      status: 'pending', // Needs admin approval
      
      ownerId: data.ownerId,
      ownerName: data.ownerName,
      ownerEmail: data.ownerEmail,
      ownerPhone: data.ownerPhone,
      
      parentAgencyId: data.parentAgencyId,
      childAgencies: [],
      
      companyName: data.companyName,
      businessLicense: data.businessLicense,
      taxId: data.taxId,
      registrationDate: new Date(),
      country: data.country,
      region: data.region,
      
      commissionStructure: DEFAULT_COMMISSION_STRUCTURES[data.tier],
      totalEarnings: 0,
      pendingPayment: 0,
      paidOut: 0,
      
      totalInfluencers: 0,
      activeInfluencers: 0,
      totalRevenue: 0,
      monthlyRevenue: 0,
      
      maxInfluencers: this.getMaxInfluencers(data.tier),
      maxSubAgencies: this.getMaxSubAgencies(data.tier),
      
      kycVerified: false,
      contractSigned: false,
      
      autoApproveInfluencers: false,
      allowSubAgencies: data.tier !== 'sub_agency',
      
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.agencies.set(agency.id, agency);

    // Add to parent's children
    if (data.parentAgencyId) {
      const parent = this.agencies.get(data.parentAgencyId);
      if (parent) {
        parent.childAgencies.push(agency.id);
      }
    }

    return agency;
  }

  // Approve agency
  approveAgency(agencyId: string, adminId: string): void {
    const agency = this.agencies.get(agencyId);
    if (!agency) throw new Error('Agency not found');

    agency.status = 'active';
    agency.updatedAt = new Date();
  }

  // Update commission structure (admin only)
  updateCommissionStructure(
    agencyId: string,
    structure: Partial<CommissionStructure>
  ): void {
    const agency = this.agencies.get(agencyId);
    if (!agency) throw new Error('Agency not found');

    agency.commissionStructure = {
      ...agency.commissionStructure,
      ...structure,
    };
    agency.updatedAt = new Date();
  }

  // Get agency
  getAgency(agencyId: string): Agency | null {
    return this.agencies.get(agencyId) || null;
  }

  // Get all agencies
  getAllAgencies(filters?: {
    tier?: AgencyTier;
    status?: AgencyStatus;
    country?: string;
    parentAgencyId?: string;
  }): Agency[] {
    let agencies = Array.from(this.agencies.values());

    if (filters?.tier) {
      agencies = agencies.filter(a => a.tier === filters.tier);
    }
    if (filters?.status) {
      agencies = agencies.filter(a => a.status === filters.status);
    }
    if (filters?.country) {
      agencies = agencies.filter(a => a.country === filters.country);
    }
    if (filters?.parentAgencyId) {
      agencies = agencies.filter(a => a.parentAgencyId === filters.parentAgencyId);
    }

    return agencies;
  }

  // Get agency hierarchy
  getAgencyHierarchy(agencyId: string): {
    agency: Agency;
    parent?: Agency;
    children: Agency[];
    influencers: Influencer[];
  } {
    const agency = this.getAgency(agencyId);
    if (!agency) throw new Error('Agency not found');

    const parent = agency.parentAgencyId 
      ? this.getAgency(agency.parentAgencyId) 
      : undefined;

    const children = agency.childAgencies
      .map(id => this.getAgency(id))
      .filter(Boolean) as Agency[];

    const influencers = this.getAgencyInfluencers(agencyId);

    return { agency, parent, children, influencers };
  }

  // ============================================
  // INFLUENCER MANAGEMENT
  // ============================================

  // Add influencer to agency
  addInfluencer(data: {
    userId: string;
    username: string;
    email: string;
    agencyId: string;
    recruiterId: string;
    displayName: string;
    country: string;
  }): Influencer {
    const agency = this.getAgency(data.agencyId);
    if (!agency) throw new Error('Agency not found');
    if (agency.status !== 'active') throw new Error('Agency not active');
    if (agency.totalInfluencers >= agency.maxInfluencers) {
      throw new Error('Agency influencer limit reached');
    }

    // Calculate commission split based on agency tier
    const splits = this.calculateCommissionSplit(agency.tier);

    const influencer: Influencer = {
      id: `inf_${Date.now()}`,
      userId: data.userId,
      username: data.username,
      email: data.email,
      
      agencyId: data.agencyId,
      agencyTier: agency.tier,
      recruiterId: data.recruiterId,
      
      status: agency.autoApproveInfluencers ? 'active' : 'pending',
      verificationStatus: 'unverified',
      
      totalEarnings: 0,
      monthlyEarnings: 0,
      totalCalls: 0,
      totalGifts: 0,
      averageRating: 0,
      
      influencerShare: splits.influencer,
      agencyShare: splits.agency,
      platformShare: splits.platform,
      
      displayName: data.displayName,
      bio: '',
      avatar: '',
      country: data.country,
      languages: [],
      
      joinedDate: new Date(),
      lastActiveDate: new Date(),
      
      kycVerified: false,
      ageVerified: false,
      documentsSubmitted: false,
    };

    this.influencers.set(influencer.id, influencer);

    // Update agency stats
    agency.totalInfluencers++;
    if (influencer.status === 'active') {
      agency.activeInfluencers++;
    }

    return influencer;
  }

  // Get agency influencers
  getAgencyInfluencers(agencyId: string, includeChildren: boolean = false): Influencer[] {
    let influencers = Array.from(this.influencers.values())
      .filter(inf => inf.agencyId === agencyId);

    if (includeChildren) {
      const agency = this.getAgency(agencyId);
      if (agency) {
        for (const childId of agency.childAgencies) {
          const childInfluencers = this.getAgencyInfluencers(childId, true);
          influencers.push(...childInfluencers);
        }
      }
    }

    return influencers;
  }

  // Calculate commission split by tier
  private calculateCommissionSplit(tier: AgencyTier): {
    influencer: number;
    agency: number;
    platform: number;
  } {
    switch (tier) {
      case 'super_agency':
        return { influencer: 45, agency: 25, platform: 30 };
      case 'agency':
        return { influencer: 50, agency: 20, platform: 30 };
      case 'sub_agency':
        return { influencer: 55, agency: 15, platform: 30 };
    }
  }

  // ============================================
  // REVENUE & SETTLEMENTS
  // ============================================

  // Record revenue transaction
  recordRevenue(data: {
    influencerId: string;
    type: 'call' | 'gift' | 'game' | 'vip';
    amount: number;
    transactionId: string;
  }): void {
    const influencer = this.influencers.get(data.influencerId);
    if (!influencer) return;

    const agency = this.getAgency(influencer.agencyId);
    if (!agency) return;

    // Update influencer earnings
    const influencerEarning = data.amount * (influencer.influencerShare / 100);
    influencer.totalEarnings += influencerEarning;
    influencer.monthlyEarnings += influencerEarning;

    // Calculate agency commission
    const commissionRate = this.getCommissionRate(agency, data.type);
    const agencyCommission = data.amount * (commissionRate / 100);

    // Update agency earnings
    agency.totalEarnings += agencyCommission;
    agency.pendingPayment += agencyCommission;
    agency.totalRevenue += data.amount;
    agency.monthlyRevenue += data.amount;
  }

  // Get commission rate for transaction type
  private getCommissionRate(agency: Agency, type: 'call' | 'gift' | 'game' | 'vip'): number {
    const structure = agency.commissionStructure;
    switch (type) {
      case 'call': return structure.callRevenue;
      case 'gift': return structure.giftRevenue;
      case 'game': return structure.gameRevenue;
      case 'vip': return structure.vipRevenue;
    }
  }

  // Generate monthly settlement
  generateSettlement(agencyId: string, month: string): AgencySettlement {
    const agency = this.getAgency(agencyId);
    if (!agency) throw new Error('Agency not found');

    // Calculate period
    const [year, monthNum] = month.split('-').map(Number);
    const startDate = new Date(year, monthNum - 1, 1);
    const endDate = new Date(year, monthNum, 0);

    // This would normally aggregate from transaction records
    // For now, using monthly totals
    const settlement: AgencySettlement = {
      id: `settlement_${agencyId}_${month}`,
      agencyId: agency.id,
      agencyName: agency.name,
      
      startDate,
      endDate,
      month,
      
      // Revenue (would be calculated from actual transactions)
      callRevenue: agency.monthlyRevenue * 0.5,
      giftRevenue: agency.monthlyRevenue * 0.3,
      gameRevenue: agency.monthlyRevenue * 0.15,
      vipRevenue: agency.monthlyRevenue * 0.05,
      totalRevenue: agency.monthlyRevenue,
      
      // Commission
      callCommission: agency.monthlyRevenue * 0.5 * (agency.commissionStructure.callRevenue / 100),
      giftCommission: agency.monthlyRevenue * 0.3 * (agency.commissionStructure.giftRevenue / 100),
      gameCommission: agency.monthlyRevenue * 0.15 * (agency.commissionStructure.gameRevenue / 100),
      vipCommission: agency.monthlyRevenue * 0.05 * (agency.commissionStructure.vipRevenue / 100),
      performanceBonus: this.calculatePerformanceBonus(agency),
      recruitmentBonus: 0, // Would track new influencers
      totalCommission: agency.pendingPayment,
      
      penalties: 0,
      adjustments: 0,
      netPayment: agency.pendingPayment,
      
      status: 'pending',
      paymentMethod: '',
      
      createdAt: new Date(),
    };

    // Store settlement
    const agencySettlements = this.settlements.get(agencyId) || [];
    agencySettlements.push(settlement);
    this.settlements.set(agencyId, agencySettlements);

    return settlement;
  }

  // Calculate performance bonus
  private calculatePerformanceBonus(agency: Agency): number {
    const target = agency.commissionStructure.monthlyTargetBonus;
    if (!target) return 0;

    if (agency.monthlyRevenue >= target.target) {
      return agency.monthlyRevenue * (target.bonusPercentage / 100);
    }

    return 0;
  }

  // Approve settlement
  approveSettlement(settlementId: string, adminId: string): void {
    for (const settlements of this.settlements.values()) {
      const settlement = settlements.find(s => s.id === settlementId);
      if (settlement) {
        settlement.status = 'approved';
        return;
      }
    }
  }

  // Process payment
  processSettlementPayment(
    settlementId: string, 
    paymentMethod: string,
    transactionId: string
  ): void {
    for (const settlements of this.settlements.values()) {
      const settlement = settlements.find(s => s.id === settlementId);
      if (settlement) {
        settlement.status = 'paid';
        settlement.paymentMethod = paymentMethod;
        settlement.transactionId = transactionId;
        settlement.paidAt = new Date();

        // Update agency
        const agency = this.getAgency(settlement.agencyId);
        if (agency) {
          agency.pendingPayment -= settlement.netPayment;
          agency.paidOut += settlement.netPayment;
        }
        return;
      }
    }
  }

  // Get agency settlements
  getAgencySettlements(agencyId: string): AgencySettlement[] {
    return this.settlements.get(agencyId) || [];
  }

  // ============================================
  // ANALYTICS & REPORTING
  // ============================================

  // Get agency performance
  getAgencyPerformance(agencyId: string, period: string): AgencyPerformanceMetrics {
    const cached = this.metrics.get(`${agencyId}_${period}`);
    if (cached) return cached;

    const agency = this.getAgency(agencyId);
    if (!agency) throw new Error('Agency not found');

    const influencers = this.getAgencyInfluencers(agencyId);

    const metrics: AgencyPerformanceMetrics = {
      agencyId,
      period,
      
      totalInfluencers: influencers.length,
      activeInfluencers: influencers.filter(i => i.status === 'active').length,
      newInfluencers: 0, // Would track by period
      churnedInfluencers: 0,
      
      totalRevenue: agency.monthlyRevenue,
      revenueGrowth: 0, // Would compare to previous period
      revenuePerInfluencer: agency.monthlyRevenue / Math.max(influencers.length, 1),
      
      totalCalls: influencers.reduce((sum, i) => sum + i.totalCalls, 0),
      totalCallMinutes: 0,
      totalGifts: influencers.reduce((sum, i) => sum + i.totalGifts, 0),
      averageInfluencerRating: influencers.reduce((sum, i) => sum + i.averageRating, 0) / Math.max(influencers.length, 1),
      
      totalCommission: agency.pendingPayment + agency.paidOut,
      commissionRate: (agency.totalEarnings / Math.max(agency.totalRevenue, 1)) * 100,
      
      rankByRevenue: 0,
      rankByInfluencers: 0,
      rankByGrowth: 0,
    };

    this.metrics.set(`${agencyId}_${period}`, metrics);
    return metrics;
  }

  // Get platform-wide statistics
  getPlatformStats(): {
    totalAgencies: number;
    totalInfluencers: number;
    totalRevenue: number;
    totalCommissions: number;
    agenciesByTier: Record<AgencyTier, number>;
  } {
    const agencies = Array.from(this.agencies.values());
    const influencers = Array.from(this.influencers.values());

    return {
      totalAgencies: agencies.length,
      totalInfluencers: influencers.length,
      totalRevenue: agencies.reduce((sum, a) => sum + a.totalRevenue, 0),
      totalCommissions: agencies.reduce((sum, a) => sum + a.totalEarnings, 0),
      agenciesByTier: {
        super_agency: agencies.filter(a => a.tier === 'super_agency').length,
        agency: agencies.filter(a => a.tier === 'agency').length,
        sub_agency: agencies.filter(a => a.tier === 'sub_agency').length,
      },
    };
  }

  // Get leaderboard
  getAgencyLeaderboard(metric: 'revenue' | 'influencers' | 'growth', limit: number = 10): Agency[] {
    const agencies = Array.from(this.agencies.values())
      .filter(a => a.status === 'active');

    switch (metric) {
      case 'revenue':
        return agencies.sort((a, b) => b.totalRevenue - a.totalRevenue).slice(0, limit);
      case 'influencers':
        return agencies.sort((a, b) => b.totalInfluencers - a.totalInfluencers).slice(0, limit);
      case 'growth':
        return agencies.sort((a, b) => b.monthlyRevenue - a.monthlyRevenue).slice(0, limit);
    }
  }

  // Helper methods
  private getMaxInfluencers(tier: AgencyTier): number {
    switch (tier) {
      case 'super_agency': return 500;
      case 'agency': return 100;
      case 'sub_agency': return 30;
    }
  }

  private getMaxSubAgencies(tier: AgencyTier): number {
    switch (tier) {
      case 'super_agency': return 50;
      case 'agency': return 10;
      case 'sub_agency': return 0;
    }
  }
}

export const agencyManagementService = new AgencyManagementService();
