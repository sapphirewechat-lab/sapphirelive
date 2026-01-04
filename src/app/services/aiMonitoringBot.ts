// Open-Source AI Monitoring Bot for Agent Activity

export interface MonitoringReport {
  agentId: string;
  timestamp: Date;
  activityScore: number; // 0-100
  suspiciousPatterns: string[];
  recommendations: string[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  aiConfidence: number;
}

export interface BehaviorPattern {
  pattern: string;
  frequency: number;
  lastOccurrence: Date;
  severity: 'minor' | 'moderate' | 'severe';
}

class AIMonitoringBot {
  private agentId: string;
  private behaviorHistory: BehaviorPattern[] = [];
  private activityLog: { timestamp: Date; event: string; duration?: number }[] = [];

  constructor(agentId: string) {
    this.agentId = agentId;
  }

  // Analyze agent activity using AI
  async analyzeActivity(): Promise<MonitoringReport> {
    // Collect activity metrics
    const metrics = this.collectMetrics();
    
    // Detect suspicious patterns
    const suspiciousPatterns = this.detectSuspiciousPatterns(metrics);
    
    // Calculate activity score
    const activityScore = this.calculateActivityScore(metrics);
    
    // Determine risk level
    const riskLevel = this.determineRiskLevel(activityScore, suspiciousPatterns);
    
    // Generate recommendations
    const recommendations = this.generateRecommendations(riskLevel, suspiciousPatterns);

    const report: MonitoringReport = {
      agentId: this.agentId,
      timestamp: new Date(),
      activityScore,
      suspiciousPatterns,
      recommendations,
      riskLevel,
      aiConfidence: this.calculateConfidence(metrics),
    };

    // Save report to database
    await this.saveReport(report);

    return report;
  }

  // Collect activity metrics
  private collectMetrics() {
    const now = Date.now();
    const last24Hours = now - (24 * 60 * 60 * 1000);
    
    const recentActivity = this.activityLog.filter(
      log => log.timestamp.getTime() > last24Hours
    );

    return {
      totalEvents: recentActivity.length,
      awayEvents: recentActivity.filter(e => e.event === 'away').length,
      onlineEvents: recentActivity.filter(e => e.event === 'online').length,
      averageAwayDuration: this.calculateAverageAwayDuration(recentActivity),
      patternConsistency: this.calculatePatternConsistency(recentActivity),
      peakActivityHours: this.findPeakActivityHours(recentActivity),
    };
  }

  // Detect suspicious patterns
  private detectSuspiciousPatterns(metrics: any): string[] {
    const patterns: string[] = [];

    // Pattern 1: Frequent short away periods (possible automation)
    if (metrics.awayEvents > 10 && metrics.averageAwayDuration < 60) {
      patterns.push('Frequent short away periods detected - possible bot behavior');
    }

    // Pattern 2: Consistently away at same time (possible automation)
    if (metrics.patternConsistency > 0.8) {
      patterns.push('Highly consistent away patterns - possible automated script');
    }

    // Pattern 3: Unusual activity during sleep hours
    const sleepHours = [0, 1, 2, 3, 4, 5];
    const nightActivity = this.activityLog.filter(log => {
      const hour = log.timestamp.getHours();
      return sleepHours.includes(hour);
    });

    if (nightActivity.length > metrics.totalEvents * 0.3) {
      patterns.push('High activity during typical sleep hours - review needed');
    }

    // Pattern 4: Rapid status switching
    const rapidSwitches = this.detectRapidStatusSwitches();
    if (rapidSwitches > 20) {
      patterns.push(`${rapidSwitches} rapid status changes - possible manipulation`);
    }

    // Pattern 5: Away duration just under threshold (gaming the system)
    const almostThresholdAways = this.activityLog.filter(log => 
      log.event === 'away' && 
      log.duration && 
      log.duration > 250 && 
      log.duration < 300
    );

    if (almostThresholdAways.length > 5) {
      patterns.push('Multiple away periods just under threshold - possible system gaming');
    }

    return patterns;
  }

  // Calculate activity score (0-100)
  private calculateActivityScore(metrics: any): number {
    let score = 100;

    // Deduct for away events
    score -= metrics.awayEvents * 2;

    // Deduct for long average away duration
    if (metrics.averageAwayDuration > 200) {
      score -= (metrics.averageAwayDuration - 200) / 10;
    }

    // Bonus for consistent online presence
    const onlineRatio = metrics.onlineEvents / Math.max(metrics.totalEvents, 1);
    score += onlineRatio * 20;

    return Math.max(0, Math.min(100, score));
  }

  // Determine risk level
  private determineRiskLevel(
    activityScore: number,
    suspiciousPatterns: string[]
  ): MonitoringReport['riskLevel'] {
    if (suspiciousPatterns.length >= 3 || activityScore < 40) {
      return 'critical';
    } else if (suspiciousPatterns.length >= 2 || activityScore < 60) {
      return 'high';
    } else if (suspiciousPatterns.length >= 1 || activityScore < 75) {
      return 'medium';
    } else {
      return 'low';
    }
  }

  // Generate recommendations
  private generateRecommendations(
    riskLevel: MonitoringReport['riskLevel'],
    patterns: string[]
  ): string[] {
    const recommendations: string[] = [];

    if (riskLevel === 'critical') {
      recommendations.push('Immediate review required - suspend agent pending investigation');
      recommendations.push('Contact agent for explanation of activity patterns');
      recommendations.push('Review all recent calls and earnings for irregularities');
    } else if (riskLevel === 'high') {
      recommendations.push('Increase monitoring frequency');
      recommendations.push('Send warning notification to agent');
      recommendations.push('Reduce agent visibility in listings');
    } else if (riskLevel === 'medium') {
      recommendations.push('Continue monitoring with increased attention');
      recommendations.push('Send reminder about activity guidelines');
    } else {
      recommendations.push('Agent activity is within normal parameters');
      recommendations.push('Continue standard monitoring');
    }

    // Pattern-specific recommendations
    if (patterns.some(p => p.includes('bot behavior'))) {
      recommendations.push('Implement CAPTCHA verification for this agent');
    }

    if (patterns.some(p => p.includes('sleep hours'))) {
      recommendations.push('Verify agent timezone and typical working hours');
    }

    return recommendations;
  }

  // Calculate AI confidence
  private calculateConfidence(metrics: any): number {
    const dataPoints = metrics.totalEvents;
    
    // More data = higher confidence
    if (dataPoints > 100) return 0.95;
    if (dataPoints > 50) return 0.85;
    if (dataPoints > 20) return 0.75;
    if (dataPoints > 10) return 0.65;
    return 0.50;
  }

  // Helper: Calculate average away duration
  private calculateAverageAwayDuration(logs: any[]): number {
    const awayLogs = logs.filter(l => l.event === 'away' && l.duration);
    if (awayLogs.length === 0) return 0;
    
    const total = awayLogs.reduce((sum, log) => sum + (log.duration || 0), 0);
    return total / awayLogs.length;
  }

  // Helper: Calculate pattern consistency
  private calculatePatternConsistency(logs: any[]): number {
    // Group by hour of day
    const hourGroups: { [hour: number]: number } = {};
    
    logs.forEach(log => {
      const hour = log.timestamp.getHours();
      hourGroups[hour] = (hourGroups[hour] || 0) + 1;
    });

    const values = Object.values(hourGroups);
    if (values.length === 0) return 0;

    const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
    const variance = values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length;
    
    // Low variance = high consistency
    return 1 - Math.min(variance / 100, 1);
  }

  // Helper: Find peak activity hours
  private findPeakActivityHours(logs: any[]): number[] {
    const hourCounts: { [hour: number]: number } = {};
    
    logs.forEach(log => {
      const hour = log.timestamp.getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    });

    return Object.entries(hourCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([hour]) => parseInt(hour));
  }

  // Helper: Detect rapid status switches
  private detectRapidStatusSwitches(): number {
    let switches = 0;
    const last24Hours = Date.now() - (24 * 60 * 60 * 1000);
    const recentLogs = this.activityLog.filter(l => l.timestamp.getTime() > last24Hours);

    for (let i = 1; i < recentLogs.length; i++) {
      const timeDiff = recentLogs[i].timestamp.getTime() - recentLogs[i - 1].timestamp.getTime();
      
      // Switch within 30 seconds
      if (timeDiff < 30000) {
        switches++;
      }
    }

    return switches;
  }

  // Log activity event
  logActivity(event: string, duration?: number): void {
    this.activityLog.push({
      timestamp: new Date(),
      event,
      duration,
    });

    // Keep only last 7 days
    const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
    this.activityLog = this.activityLog.filter(
      log => log.timestamp.getTime() > sevenDaysAgo
    );
  }

  // Save report to database
  private async saveReport(report: MonitoringReport): Promise<void> {
    try {
      // In production, save to Supabase
      const response = await fetch('/api/monitoring/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(report),
      });

      if (!response.ok) {
        console.error('Failed to save monitoring report');
      }
    } catch (error) {
      console.error('Error saving report:', error);
    }
  }

  // Get latest report
  async getLatestReport(): Promise<MonitoringReport | null> {
    try {
      const response = await fetch(`/api/monitoring/reports/${this.agentId}/latest`);
      
      if (response.ok) {
        return await response.json();
      }
      
      return null;
    } catch (error) {
      console.error('Error fetching report:', error);
      return null;
    }
  }

  // Clear activity log (for testing)
  clearLog(): void {
    this.activityLog = [];
    this.behaviorHistory = [];
  }
}

// Singleton for current agent
let currentBot: AIMonitoringBot | null = null;

export function startAIMonitoring(agentId: string): AIMonitoringBot {
  currentBot = new AIMonitoringBot(agentId);
  
  // Run analysis every hour
  setInterval(() => {
    currentBot?.analyzeActivity();
  }, 60 * 60 * 1000);

  return currentBot;
}

export function getAIMonitoringBot(): AIMonitoringBot | null {
  return currentBot;
}

export function logAgentActivity(event: string, duration?: number): void {
  currentBot?.logActivity(event, duration);
}
