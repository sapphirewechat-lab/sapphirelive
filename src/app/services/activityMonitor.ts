// Activity Monitoring System for Agents

export interface ActivityViolation {
  id: string;
  agentId: string;
  timestamp: Date;
  duration: number; // seconds away
  type: 'away' | 'idle' | 'tab_inactive';
  severity: 'warning' | 'critical' | 'suspended';
}

export interface PenaltyRecord {
  id: string;
  agentId: string;
  violations: ActivityViolation[];
  penaltyStartDate: Date;
  penaltyEndDate: Date;
  penaltyHours: number;
  status: 'active' | 'paid' | 'completed';
  penaltyAmount: number;
  paymentDate?: Date;
}

// Increased thresholds for better demo experience
const AWAY_THRESHOLD = 900; // 15 minutes (was 5 minutes)
const MAX_VIOLATIONS_PER_DAY = 10; // Increased from 3
const PENALTY_DURATION_HOURS = 72;
const BASE_PENALTY_AMOUNT = 500; // Credits

// Demo mode detection
const isDemoMode = () => {
  // Check if we're in development or using demo accounts
  const hostname = window.location.hostname;
  return hostname === 'localhost' || 
         hostname === '127.0.0.1' || 
         localStorage.getItem('demoMode') === 'true';
};

export class ActivityMonitorService {
  private agentId: string;
  private isActive: boolean = false;
  private awayStartTime: number | null = null;
  private violations: ActivityViolation[] = [];
  private onStatusChange?: (status: 'online' | 'away' | 'offline') => void;
  private onViolation?: (violation: ActivityViolation) => void;
  private checkInterval: number | null = null;
  private mouseActivityTimeout: number | null = null;
  private lastMouseActivity: number = Date.now();

  constructor(agentId: string) {
    this.agentId = agentId;
  }

  // Start monitoring
  startMonitoring(
    onStatusChange?: (status: 'online' | 'away' | 'offline') => void,
    onViolation?: (violation: ActivityViolation) => void
  ): void {
    // Skip monitoring in demo mode
    if (isDemoMode()) {
      console.log(`Activity monitoring disabled (demo mode) for agent ${this.agentId}`);
      return;
    }

    this.isActive = true;
    this.onStatusChange = onStatusChange;
    this.onViolation = onViolation;

    // Monitor visibility changes (tab switch)
    document.addEventListener('visibilitychange', this.handleVisibilityChange);

    // Monitor mouse/keyboard activity
    document.addEventListener('mousemove', this.handleUserActivity);
    document.addEventListener('keypress', this.handleUserActivity);
    document.addEventListener('click', this.handleUserActivity);
    document.addEventListener('scroll', this.handleUserActivity, { passive: true });

    // Check for inactivity every 30 seconds (was 10)
    this.checkInterval = window.setInterval(() => {
      this.checkInactivity();
    }, 30000);

    console.log(`Activity monitoring started for agent ${this.agentId}`);
  }

  // Stop monitoring
  stopMonitoring(): void {
    this.isActive = false;

    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    document.removeEventListener('mousemove', this.handleUserActivity);
    document.removeEventListener('keypress', this.handleUserActivity);
    document.removeEventListener('click', this.handleUserActivity);
    document.removeEventListener('scroll', this.handleUserActivity);

    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }

    if (this.mouseActivityTimeout) {
      clearTimeout(this.mouseActivityTimeout);
      this.mouseActivityTimeout = null;
    }

    console.log(`Activity monitoring stopped for agent ${this.agentId}`);
  }

  // Handle visibility change (tab switch)
  private handleVisibilityChange = (): void => {
    if (document.hidden) {
      // User switched tab or minimized window
      this.awayStartTime = Date.now();
      this.onStatusChange?.('away');
      console.log('Agent switched away from tab');
    } else {
      // User returned to tab
      if (this.awayStartTime) {
        const awayDuration = (Date.now() - this.awayStartTime) / 1000;
        
        if (awayDuration > AWAY_THRESHOLD) {
          this.recordViolation('tab_inactive', awayDuration);
        }
        
        this.awayStartTime = null;
      }
      
      this.lastMouseActivity = Date.now();
      this.onStatusChange?.('online');
      console.log('Agent returned to tab');
    }
  };

  // Handle user activity
  private handleUserActivity = (): void => {
    this.lastMouseActivity = Date.now();
    
    if (this.awayStartTime) {
      const awayDuration = (Date.now() - this.awayStartTime) / 1000;
      
      if (awayDuration > AWAY_THRESHOLD) {
        this.recordViolation('idle', awayDuration);
      }
      
      this.awayStartTime = null;
    }

    this.onStatusChange?.('online');
  };

  // Check for inactivity
  private checkInactivity(): void {
    if (!this.isActive) return;

    const timeSinceLastActivity = (Date.now() - this.lastMouseActivity) / 1000;

    if (timeSinceLastActivity > AWAY_THRESHOLD) {
      if (!this.awayStartTime) {
        this.awayStartTime = this.lastMouseActivity;
      }

      this.onStatusChange?.('away');

      // If away for too long, record violation
      if (timeSinceLastActivity > AWAY_THRESHOLD + 60) {
        this.recordViolation('idle', timeSinceLastActivity);
        this.awayStartTime = Date.now(); // Reset to prevent multiple violations
      }
    }
  }

  // Record a violation
  private recordViolation(type: ActivityViolation['type'], duration: number): void {
    const violation: ActivityViolation = {
      id: `${this.agentId}-${Date.now()}`,
      agentId: this.agentId,
      timestamp: new Date(),
      duration: Math.round(duration),
      type,
      severity: duration > 600 ? 'critical' : 'warning',
    };

    this.violations.push(violation);
    this.onViolation?.(violation);

    console.warn(`Violation recorded for agent ${this.agentId}:`, violation);

    // Check if penalty should be applied
    this.checkPenaltyThreshold();

    // Save to Supabase (in production)
    this.saveViolationToDatabase(violation);
  }

  // Check if violations exceed threshold
  private checkPenaltyThreshold(): void {
    const last24Hours = Date.now() - (24 * 60 * 60 * 1000);
    const recentViolations = this.violations.filter(
      v => v.timestamp.getTime() > last24Hours
    );

    if (recentViolations.length >= MAX_VIOLATIONS_PER_DAY) {
      this.applyPenalty(recentViolations);
    }
  }

  // Apply penalty
  private applyPenalty(violations: ActivityViolation[]): void {
    const penaltyEndDate = new Date();
    penaltyEndDate.setHours(penaltyEndDate.getHours() + PENALTY_DURATION_HOURS);

    const penalty: PenaltyRecord = {
      id: `penalty-${this.agentId}-${Date.now()}`,
      agentId: this.agentId,
      violations,
      penaltyStartDate: new Date(),
      penaltyEndDate,
      penaltyHours: PENALTY_DURATION_HOURS,
      status: 'active',
      penaltyAmount: this.calculatePenaltyAmount(violations),
    };

    console.error(`PENALTY APPLIED for agent ${this.agentId}:`, penalty);

    // Save penalty to database
    this.savePenaltyToDatabase(penalty);

    // Force agent offline
    this.onStatusChange?.('offline');

    // Alert the agent
    this.alertAgent(penalty);
  }

  // Calculate penalty amount based on violations
  private calculatePenaltyAmount(violations: ActivityViolation[]): number {
    const severityCounts = violations.reduce((acc, v) => {
      acc[v.severity] = (acc[v.severity] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const amount =
      BASE_PENALTY_AMOUNT +
      (severityCounts.warning || 0) * 100 +
      (severityCounts.critical || 0) * 300;

    return amount;
  }

  // Save violation to database
  private async saveViolationToDatabase(violation: ActivityViolation): Promise<void> {
    try {
      // In production, save to Supabase
      const response = await fetch('/api/violations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(violation),
      });

      if (!response.ok) {
        console.error('Failed to save violation');
      }
    } catch (error) {
      console.error('Error saving violation:', error);
    }
  }

  // Save penalty to database
  private async savePenaltyToDatabase(penalty: PenaltyRecord): Promise<void> {
    try {
      // In production, save to Supabase
      const response = await fetch('/api/penalties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(penalty),
      });

      if (!response.ok) {
        console.error('Failed to save penalty');
      }
    } catch (error) {
      console.error('Error saving penalty:', error);
    }
  }

  // Alert agent about penalty
  private alertAgent(penalty: PenaltyRecord): void {
    // This will be handled by the UI component
    const event = new CustomEvent('agent-penalty', { detail: penalty });
    window.dispatchEvent(event);
  }

  // Get violations for last 24 hours
  getRecentViolations(): ActivityViolation[] {
    const last24Hours = Date.now() - (24 * 60 * 60 * 1000);
    return this.violations.filter(v => v.timestamp.getTime() > last24Hours);
  }

  // Clear violations (for testing)
  clearViolations(): void {
    this.violations = [];
  }

  // Check if agent is currently penalized
  static async isPenalized(agentId: string): Promise<PenaltyRecord | null> {
    try {
      // In production, fetch from Supabase
      const response = await fetch(`/api/penalties/${agentId}/active`);
      
      if (response.ok) {
        const penalty = await response.json();
        
        // Check if penalty is still active
        if (new Date(penalty.penaltyEndDate) > new Date()) {
          return penalty;
        }
      }
      
      return null;
    } catch (error) {
      console.error('Error checking penalty status:', error);
      return null;
    }
  }

  // Pay penalty to go live early
  static async payPenalty(penaltyId: string, agentId: string): Promise<boolean> {
    try {
      const response = await fetch('/api/penalties/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ penaltyId, agentId }),
      });

      return response.ok;
    } catch (error) {
      console.error('Error paying penalty:', error);
      return false;
    }
  }
}

// Singleton for current agent
let currentMonitor: ActivityMonitorService | null = null;

export function startAgentMonitoring(
  agentId: string,
  onStatusChange?: (status: 'online' | 'away' | 'offline') => void,
  onViolation?: (violation: ActivityViolation) => void
): ActivityMonitorService {
  if (currentMonitor) {
    currentMonitor.stopMonitoring();
  }

  currentMonitor = new ActivityMonitorService(agentId);
  currentMonitor.startMonitoring(onStatusChange, onViolation);

  return currentMonitor;
}

export function stopAgentMonitoring(): void {
  if (currentMonitor) {
    currentMonitor.stopMonitoring();
    currentMonitor = null;
  }
}

export function getCurrentMonitor(): ActivityMonitorService | null {
  return currentMonitor;
}