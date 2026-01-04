// Free Calls Service - 3 Free Calls for New Users

export interface FreeCallAllocation {
  userId: string;
  totalFreeCallsAllowed: number;
  freeCallsUsed: number;
  freeCallsRemaining: number;
  callDurationPerCall: number; // seconds
  isEligible: boolean;
  expiryDate?: Date;
  createdAt: Date;
  lastUsedAt?: Date;
}

export interface FreeCallUsage {
  id: string;
  userId: string;
  agentId: string;
  agentName: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // seconds
  completed: boolean;
  callType: 'video' | 'voice';
}

export interface AutoAcceptStatus {
  agentId: string;
  agentLevel: number;
  autoAcceptEnabled: boolean;
  autoAcceptRequired: number;
  autoAcceptCompleted: number;
  autoAcceptRemaining: number;
  canDisable: boolean;
}

const FREE_CALLS_CONFIG = {
  TOTAL_FREE_CALLS: 3,
  CALL_DURATION_SECONDS: 60,
  EXPIRY_DAYS: 30, // Free calls expire after 30 days
};

class FreeCallsService {
  private allocations: Map<string, FreeCallAllocation> = new Map();
  private usages: Map<string, FreeCallUsage[]> = new Map();
  private autoAcceptStatus: Map<string, AutoAcceptStatus> = new Map();

  // ===== FREE CALLS MANAGEMENT =====

  /**
   * Initialize free calls for new user
   */
  async initializeFreeCallsForNewUser(userId: string): Promise<FreeCallAllocation> {
    const allocation: FreeCallAllocation = {
      userId,
      totalFreeCallsAllowed: FREE_CALLS_CONFIG.TOTAL_FREE_CALLS,
      freeCallsUsed: 0,
      freeCallsRemaining: FREE_CALLS_CONFIG.TOTAL_FREE_CALLS,
      callDurationPerCall: FREE_CALLS_CONFIG.CALL_DURATION_SECONDS,
      isEligible: true,
      expiryDate: new Date(Date.now() + FREE_CALLS_CONFIG.EXPIRY_DAYS * 24 * 60 * 60 * 1000),
      createdAt: new Date(),
    };

    this.allocations.set(userId, allocation);
    await this.saveAllocationToDB(allocation);

    return allocation;
  }

  /**
   * Get user's free call allocation
   */
  async getFreeCallAllocation(userId: string): Promise<FreeCallAllocation | null> {
    let allocation = this.allocations.get(userId);
    
    if (!allocation) {
      // Try to load from DB
      allocation = await this.loadAllocationFromDB(userId);
      
      if (allocation) {
        this.allocations.set(userId, allocation);
      }
    }

    // Check if expired
    if (allocation && allocation.expiryDate && new Date() > allocation.expiryDate) {
      allocation.isEligible = false;
      allocation.freeCallsRemaining = 0;
      await this.saveAllocationToDB(allocation);
    }

    return allocation;
  }

  /**
   * Check if user can make a free call
   */
  async canMakeFreeCall(userId: string): Promise<{
    canCall: boolean;
    reason?: string;
    remainingCalls?: number;
  }> {
    const allocation = await this.getFreeCallAllocation(userId);

    if (!allocation) {
      return {
        canCall: false,
        reason: 'No free call allocation found. Please contact support.',
      };
    }

    if (!allocation.isEligible) {
      return {
        canCall: false,
        reason: 'Free calls have expired',
      };
    }

    if (allocation.freeCallsRemaining <= 0) {
      return {
        canCall: false,
        reason: 'All free calls have been used',
      };
    }

    return {
      canCall: true,
      remainingCalls: allocation.freeCallsRemaining,
    };
  }

  /**
   * Start a free call
   */
  async startFreeCall(
    userId: string,
    agentId: string,
    agentName: string,
    callType: 'video' | 'voice'
  ): Promise<{
    success: boolean;
    usage?: FreeCallUsage;
    error?: string;
  }> {
    const canCall = await this.canMakeFreeCall(userId);

    if (!canCall.canCall) {
      return {
        success: false,
        error: canCall.reason,
      };
    }

    const allocation = await this.getFreeCallAllocation(userId);
    if (!allocation) {
      return {
        success: false,
        error: 'Allocation not found',
      };
    }

    // Create usage record
    const usage: FreeCallUsage = {
      id: `free_call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      agentId,
      agentName,
      startTime: new Date(),
      duration: 0,
      completed: false,
      callType,
    };

    // Update allocation
    allocation.freeCallsUsed++;
    allocation.freeCallsRemaining--;
    allocation.lastUsedAt = new Date();

    // Save to memory and DB
    const userUsages = this.usages.get(userId) || [];
    userUsages.push(usage);
    this.usages.set(userId, userUsages);

    await this.saveAllocationToDB(allocation);
    await this.saveUsageToDB(usage);

    // Set auto-disconnect timer (60 seconds)
    this.scheduleAutoDisconnect(usage.id, FREE_CALLS_CONFIG.CALL_DURATION_SECONDS);

    return {
      success: true,
      usage,
    };
  }

  /**
   * End a free call
   */
  async endFreeCall(usageId: string): Promise<void> {
    // Find usage across all users
    for (const [userId, usages] of this.usages.entries()) {
      const usage = usages.find(u => u.id === usageId);
      
      if (usage && !usage.completed) {
        usage.endTime = new Date();
        usage.duration = Math.floor((usage.endTime.getTime() - usage.startTime.getTime()) / 1000);
        usage.completed = true;

        await this.saveUsageToDB(usage);
        
        // Cancel auto-disconnect timer
        this.cancelAutoDisconnect(usageId);
        
        break;
      }
    }
  }

  /**
   * Get user's free call history
   */
  async getFreeCallHistory(userId: string): Promise<FreeCallUsage[]> {
    return this.usages.get(userId) || [];
  }

  // ===== AUTO-ACCEPT MANAGEMENT =====

  /**
   * Initialize auto-accept status for agent
   */
  async initializeAutoAcceptForAgent(agentId: string, agentLevel: number): Promise<AutoAcceptStatus> {
    // Determine requirements based on level
    let autoAcceptRequired = 0;
    let autoAcceptEnabled = false;

    if (agentLevel === 1) {
      // Rookie: Must auto-accept 10 calls
      autoAcceptRequired = 10;
      autoAcceptEnabled = true;
    } else if (agentLevel === 2) {
      // Rising Star: Must auto-accept 5 calls
      autoAcceptRequired = 5;
      autoAcceptEnabled = true;
    }

    const status: AutoAcceptStatus = {
      agentId,
      agentLevel,
      autoAcceptEnabled,
      autoAcceptRequired,
      autoAcceptCompleted: 0,
      autoAcceptRemaining: autoAcceptRequired,
      canDisable: false,
    };

    this.autoAcceptStatus.set(agentId, status);
    await this.saveAutoAcceptStatusToDB(status);

    return status;
  }

  /**
   * Get agent's auto-accept status
   */
  async getAutoAcceptStatus(agentId: string): Promise<AutoAcceptStatus | null> {
    let status = this.autoAcceptStatus.get(agentId);
    
    if (!status) {
      status = await this.loadAutoAcceptStatusFromDB(agentId);
      
      if (status) {
        this.autoAcceptStatus.set(agentId, status);
      }
    }

    return status;
  }

  /**
   * Record auto-accepted call
   */
  async recordAutoAcceptedCall(agentId: string): Promise<void> {
    const status = await this.getAutoAcceptStatus(agentId);
    
    if (!status) return;

    if (status.autoAcceptEnabled && status.autoAcceptRemaining > 0) {
      status.autoAcceptCompleted++;
      status.autoAcceptRemaining--;

      // Check if requirement is fulfilled
      if (status.autoAcceptRemaining === 0) {
        status.canDisable = true;
      }

      await this.saveAutoAcceptStatusToDB(status);
    }
  }

  /**
   * Check if agent must auto-accept calls
   */
  async mustAutoAccept(agentId: string): Promise<boolean> {
    const status = await this.getAutoAcceptStatus(agentId);
    
    if (!status) return false;

    return status.autoAcceptEnabled && status.autoAcceptRemaining > 0;
  }

  /**
   * Disable auto-accept (only if requirements met)
   */
  async disableAutoAccept(agentId: string): Promise<{
    success: boolean;
    error?: string;
  }> {
    const status = await this.getAutoAcceptStatus(agentId);
    
    if (!status) {
      return {
        success: false,
        error: 'Auto-accept status not found',
      };
    }

    if (!status.canDisable) {
      return {
        success: false,
        error: `You must complete ${status.autoAcceptRemaining} more auto-accepted calls before you can disable this feature`,
      };
    }

    status.autoAcceptEnabled = false;
    await this.saveAutoAcceptStatusToDB(status);

    return {
      success: true,
    };
  }

  /**
   * Update auto-accept on level change
   */
  async updateAutoAcceptOnLevelChange(agentId: string, newLevel: number): Promise<void> {
    const status = await this.getAutoAcceptStatus(agentId);
    
    if (!status) return;

    const oldLevel = status.agentLevel;
    status.agentLevel = newLevel;

    // Level 1 (Rookie) → Level 2 (Rising Star)
    if (oldLevel === 1 && newLevel === 2) {
      // Reset to 5 required calls
      status.autoAcceptRequired = 5;
      status.autoAcceptCompleted = 0;
      status.autoAcceptRemaining = 5;
      status.autoAcceptEnabled = true;
      status.canDisable = false;
    }
    // Level 2 (Rising Star) → Level 3+ (Professional+)
    else if (oldLevel === 2 && newLevel >= 3) {
      // Auto-accept becomes optional
      status.autoAcceptRequired = 0;
      status.autoAcceptRemaining = 0;
      status.canDisable = true;
      
      // Auto-disable if they want
      // They can manually re-enable if desired
    }

    await this.saveAutoAcceptStatusToDB(status);
  }

  // ===== HELPER METHODS =====

  private autoDisconnectTimers: Map<string, NodeJS.Timeout> = new Map();

  private scheduleAutoDisconnect(usageId: string, seconds: number): void {
    const timer = setTimeout(async () => {
      await this.endFreeCall(usageId);
      console.log(`Auto-disconnected free call: ${usageId}`);
    }, seconds * 1000);

    this.autoDisconnectTimers.set(usageId, timer);
  }

  private cancelAutoDisconnect(usageId: string): void {
    const timer = this.autoDisconnectTimers.get(usageId);
    
    if (timer) {
      clearTimeout(timer);
      this.autoDisconnectTimers.delete(usageId);
    }
  }

  // ===== DATABASE METHODS =====

  private async saveAllocationToDB(allocation: FreeCallAllocation): Promise<void> {
    console.log('Saving free call allocation:', allocation.userId);
    // TODO: Save to Supabase
    /*
    await supabase
      .from('free_call_allocations')
      .upsert({
        user_id: allocation.userId,
        total_free_calls_allowed: allocation.totalFreeCallsAllowed,
        free_calls_used: allocation.freeCallsUsed,
        free_calls_remaining: allocation.freeCallsRemaining,
        call_duration_per_call: allocation.callDurationPerCall,
        is_eligible: allocation.isEligible,
        expiry_date: allocation.expiryDate,
        created_at: allocation.createdAt,
        last_used_at: allocation.lastUsedAt,
      });
    */
  }

  private async loadAllocationFromDB(userId: string): Promise<FreeCallAllocation | null> {
    console.log('Loading free call allocation:', userId);
    // TODO: Load from Supabase
    return null;
  }

  private async saveUsageToDB(usage: FreeCallUsage): Promise<void> {
    console.log('Saving free call usage:', usage.id);
    // TODO: Save to Supabase
    /*
    await supabase
      .from('free_call_usages')
      .upsert({
        id: usage.id,
        user_id: usage.userId,
        agent_id: usage.agentId,
        agent_name: usage.agentName,
        start_time: usage.startTime,
        end_time: usage.endTime,
        duration: usage.duration,
        completed: usage.completed,
        call_type: usage.callType,
      });
    */
  }

  private async saveAutoAcceptStatusToDB(status: AutoAcceptStatus): Promise<void> {
    console.log('Saving auto-accept status:', status.agentId);
    // TODO: Save to Supabase
    /*
    await supabase
      .from('agent_auto_accept_status')
      .upsert({
        agent_id: status.agentId,
        agent_level: status.agentLevel,
        auto_accept_enabled: status.autoAcceptEnabled,
        auto_accept_required: status.autoAcceptRequired,
        auto_accept_completed: status.autoAcceptCompleted,
        auto_accept_remaining: status.autoAcceptRemaining,
        can_disable: status.canDisable,
      });
    */
  }

  private async loadAutoAcceptStatusFromDB(agentId: string): Promise<AutoAcceptStatus | null> {
    console.log('Loading auto-accept status:', agentId);
    // TODO: Load from Supabase
    return null;
  }
}

export const freeCallsService = new FreeCallsService();

// ===== USAGE EXAMPLES =====

/*
// Initialize free calls for new user
const allocation = await freeCallsService.initializeFreeCallsForNewUser('user123');
console.log(`User has ${allocation.freeCallsRemaining} free calls`);

// Check if user can make free call
const canCall = await freeCallsService.canMakeFreeCall('user123');
if (canCall.canCall) {
  // Start free call
  const result = await freeCallsService.startFreeCall('user123', 'agent456', 'Sarah', 'video');
  
  if (result.success) {
    console.log('Free call started! Auto-disconnect in 60 seconds');
    
    // When user ends call early
    await freeCallsService.endFreeCall(result.usage!.id);
  }
}

// Initialize auto-accept for new agent
const autoAcceptStatus = await freeCallsService.initializeAutoAcceptForAgent('agent123', 1);
console.log(`Agent must auto-accept ${autoAcceptStatus.autoAcceptRemaining} calls`);

// Check if agent must auto-accept
const mustAutoAccept = await freeCallsService.mustAutoAccept('agent123');
if (mustAutoAccept) {
  // Auto-accept the call
  await freeCallsService.recordAutoAcceptedCall('agent123');
}

// Try to disable auto-accept
const disableResult = await freeCallsService.disableAutoAccept('agent123');
if (!disableResult.success) {
  console.log(disableResult.error); // "You must complete 8 more auto-accepted calls..."
}
*/
