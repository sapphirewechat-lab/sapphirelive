// Admin Revenue Management Service

export interface AgentTarget {
  agentId: string;
  agentName: string;
  dailyTarget: number; // Minimum calls per day
  weeklyTarget: number; // Minimum calls per week
  monthlyTarget: number; // Minimum calls per month
  qualityTarget: number; // Minimum average rating (e.g., 4.0)
  dailyTasksRequired: number; // Number of daily tasks to complete
}

export interface AgentPerformance {
  agentId: string;
  agentName: string;
  period: 'daily' | 'weekly' | 'monthly';
  callsCompleted: number;
  targetCalls: number;
  targetMet: boolean;
  averageRating: number;
  qualityTargetMet: boolean;
  dailyTasksCompleted: number;
  dailyTasksRequired: number;
  tasksTargetMet: boolean;
  overallTargetMet: boolean;
  earnings: number;
  paymentEligible: boolean;
  lastUpdated: Date;
}

export interface RevenueBreakdown {
  totalRevenue: number;
  userPayments: number;
  giftRevenue: number;
  subscriptionRevenue: number;
  platformShare: number;
  agentsPending: number;
  agentsPaid: number;
  profitMargin: number;
  period: {
    start: Date;
    end: Date;
  };
}

export interface PaymentSchedule {
  id: string;
  agentId: string;
  agentName: string;
  amount: number;
  currency: string;
  earnings: number;
  targetsMet: boolean;
  performanceScore: number;
  scheduledDate: Date;
  status: 'scheduled' | 'processing' | 'paid' | 'held' | 'cancelled';
  reason?: string;
}

export interface DailyTask {
  id: string;
  title: string;
  description: string;
  points: number;
  required: boolean;
}

export const DAILY_TASKS: DailyTask[] = [
  {
    id: 'morning_availability',
    title: 'Morning Availability',
    description: 'Be online for at least 2 hours between 8 AM - 12 PM',
    points: 10,
    required: true,
  },
  {
    id: 'complete_calls',
    title: 'Complete 5 Calls',
    description: 'Successfully complete at least 5 calls today',
    points: 20,
    required: true,
  },
  {
    id: 'maintain_rating',
    title: 'Maintain Rating',
    description: 'Maintain average rating above 4.0 stars',
    points: 15,
    required: true,
  },
  {
    id: 'respond_quickly',
    title: 'Quick Response',
    description: 'Respond to all call requests within 30 seconds',
    points: 10,
    required: false,
  },
  {
    id: 'evening_availability',
    title: 'Evening Availability',
    description: 'Be online for at least 2 hours between 6 PM - 10 PM',
    points: 10,
    required: false,
  },
];

class AdminRevenueService {
  // Set agent targets
  async setAgentTargets(agentId: string, targets: Partial<AgentTarget>): Promise<AgentTarget> {
    const defaultTargets: AgentTarget = {
      agentId,
      agentName: '',
      dailyTarget: 5,
      weeklyTarget: 30,
      monthlyTarget: 120,
      qualityTarget: 4.0,
      dailyTasksRequired: 3,
    };

    const agentTargets = { ...defaultTargets, ...targets };

    // In production, save to database
    await fetch('/api/admin/agent-targets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(agentTargets),
    });

    return agentTargets;
  }

  // Check if agent met targets
  async checkAgentPerformance(
    agentId: string,
    period: 'daily' | 'weekly' | 'monthly'
  ): Promise<AgentPerformance> {
    // In production, fetch from database
    // Mock data for demo
    const performance: AgentPerformance = {
      agentId,
      agentName: 'Demo Agent',
      period,
      callsCompleted: period === 'daily' ? 6 : period === 'weekly' ? 35 : 145,
      targetCalls: period === 'daily' ? 5 : period === 'weekly' ? 30 : 120,
      targetMet: true,
      averageRating: 4.5,
      qualityTargetMet: true,
      dailyTasksCompleted: 4,
      dailyTasksRequired: 3,
      tasksTargetMet: true,
      overallTargetMet: true,
      earnings: 2500,
      paymentEligible: true,
      lastUpdated: new Date(),
    };

    return performance;
  }

  // Calculate revenue breakdown
  async calculateRevenue(startDate: Date, endDate: Date): Promise<RevenueBreakdown> {
    // In production, aggregate from database
    // Mock data for demo
    const totalRevenue = 125000;
    const userPayments = 80000;
    const giftRevenue = 30000;
    const subscriptionRevenue = 15000;
    const platformShare = 50000; // 40% average
    const agentsPending = 60000;
    const agentsPaid = 15000;

    return {
      totalRevenue,
      userPayments,
      giftRevenue,
      subscriptionRevenue,
      platformShare,
      agentsPending,
      agentsPaid,
      profitMargin: ((platformShare / totalRevenue) * 100),
      period: { start: startDate, end: endDate },
    };
  }

  // Get payment schedule for all agents
  async getPaymentSchedule(status?: PaymentSchedule['status']): Promise<PaymentSchedule[]> {
    // In production, fetch from database
    // Mock data
    const schedules: PaymentSchedule[] = [
      {
        id: 'pay_1',
        agentId: 'agent_1',
        agentName: 'Sarah Johnson',
        amount: 2850,
        currency: 'USD',
        earnings: 4750,
        targetsMet: true,
        performanceScore: 95,
        scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'scheduled',
      },
      {
        id: 'pay_2',
        agentId: 'agent_2',
        agentName: 'Mike Chen',
        amount: 1920,
        currency: 'USD',
        earnings: 3200,
        targetsMet: true,
        performanceScore: 88,
        scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'scheduled',
      },
      {
        id: 'pay_3',
        agentId: 'agent_3',
        agentName: 'Emma Wilson',
        amount: 0,
        currency: 'USD',
        earnings: 1800,
        targetsMet: false,
        performanceScore: 65,
        scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'held',
        reason: 'Monthly target not met (85/120 calls)',
      },
    ];

    if (status) {
      return schedules.filter(s => s.status === status);
    }

    return schedules;
  }

  // Process agent payment
  async processPayment(paymentId: string): Promise<{
    success: boolean;
    transactionId?: string;
    error?: string;
  }> {
    try {
      // In production, integrate with payment processor
      const response = await fetch('/api/admin/process-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId }),
      });

      if (!response.ok) {
        throw new Error('Payment processing failed');
      }

      const data = await response.json();
      return {
        success: true,
        transactionId: data.transactionId,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Hold payment (when targets not met)
  async holdPayment(
    paymentId: string,
    reason: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      await fetch('/api/admin/hold-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId, reason }),
      });

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Release held payment
  async releasePayment(paymentId: string): Promise<{ success: boolean; error?: string }> {
    try {
      await fetch('/api/admin/release-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId }),
      });

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Get agents below target
  async getUnderperformingAgents(): Promise<AgentPerformance[]> {
    // In production, query database
    const allAgents = await this.getAllAgentPerformances();
    return allAgents.filter(agent => !agent.overallTargetMet);
  }

  // Get top performing agents
  async getTopPerformingAgents(limit: number = 10): Promise<AgentPerformance[]> {
    const allAgents = await this.getAllAgentPerformances();
    return allAgents
      .filter(agent => agent.overallTargetMet)
      .sort((a, b) => b.earnings - a.earnings)
      .slice(0, limit);
  }

  // Calculate agent performance score
  calculatePerformanceScore(performance: AgentPerformance): number {
    let score = 0;

    // Calls target (40% weight)
    const callsRatio = performance.callsCompleted / performance.targetCalls;
    score += Math.min(callsRatio * 40, 40);

    // Quality target (30% weight)
    const qualityRatio = performance.averageRating / 5;
    score += qualityRatio * 30;

    // Daily tasks (30% weight)
    const tasksRatio = performance.dailyTasksCompleted / performance.dailyTasksRequired;
    score += Math.min(tasksRatio * 30, 30);

    return Math.round(score);
  }

  // Generate payment report
  async generatePaymentReport(startDate: Date, endDate: Date): Promise<{
    totalPaid: number;
    totalHeld: number;
    agentsPaid: number;
    agentsHeld: number;
    averagePayment: number;
    topEarners: AgentPerformance[];
  }> {
    const schedules = await this.getPaymentSchedule();
    const paidSchedules = schedules.filter(s => s.status === 'paid');
    const heldSchedules = schedules.filter(s => s.status === 'held');

    const totalPaid = paidSchedules.reduce((sum, s) => sum + s.amount, 0);
    const totalHeld = heldSchedules.reduce((sum, s) => sum + s.amount, 0);

    const topEarners = await this.getTopPerformingAgents(5);

    return {
      totalPaid,
      totalHeld,
      agentsPaid: paidSchedules.length,
      agentsHeld: heldSchedules.length,
      averagePayment: paidSchedules.length > 0 ? totalPaid / paidSchedules.length : 0,
      topEarners,
    };
  }

  // Set payment rules globally
  async setGlobalPaymentRules(rules: {
    minimumDailyCalls: number;
    minimumWeeklyCalls: number;
    minimumMonthlyCalls: number;
    minimumRating: number;
    requiredDailyTasks: number;
    paymentFrequency: 'weekly' | 'biweekly' | 'monthly';
  }): Promise<void> {
    // In production, save to database
    await fetch('/api/admin/payment-rules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rules),
    });
  }

  // Private helper methods
  private async getAllAgentPerformances(): Promise<AgentPerformance[]> {
    // In production, fetch from database
    // Mock data
    return [
      {
        agentId: 'agent_1',
        agentName: 'Sarah Johnson',
        period: 'monthly',
        callsCompleted: 145,
        targetCalls: 120,
        targetMet: true,
        averageRating: 4.8,
        qualityTargetMet: true,
        dailyTasksCompleted: 4,
        dailyTasksRequired: 3,
        tasksTargetMet: true,
        overallTargetMet: true,
        earnings: 4750,
        paymentEligible: true,
        lastUpdated: new Date(),
      },
      {
        agentId: 'agent_2',
        agentName: 'Mike Chen',
        period: 'monthly',
        callsCompleted: 125,
        targetCalls: 120,
        targetMet: true,
        averageRating: 4.5,
        qualityTargetMet: true,
        dailyTasksCompleted: 3,
        dailyTasksRequired: 3,
        tasksTargetMet: true,
        overallTargetMet: true,
        earnings: 3200,
        paymentEligible: true,
        lastUpdated: new Date(),
      },
    ];
  }

  // Check daily task completion
  async checkDailyTaskCompletion(agentId: string, date: Date): Promise<{
    completed: DailyTask[];
    pending: DailyTask[];
    completionRate: number;
  }> {
    // In production, fetch from database
    const completed = DAILY_TASKS.slice(0, 4);
    const pending = DAILY_TASKS.slice(4);

    return {
      completed,
      pending,
      completionRate: (completed.length / DAILY_TASKS.length) * 100,
    };
  }
}

export const adminRevenueService = new AdminRevenueService();
