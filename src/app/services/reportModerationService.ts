/**
 * 🚨 REPORT & MODERATION SERVICE
 * 
 * Complete content moderation and user safety system
 * 
 * FEATURES:
 * - Report users/content
 * - Review queue
 * - Auto-moderation (AI)
 * - Ban/suspend/warn users
 * - Appeal system
 * - Safety score
 * - Content filtering
 */

import { notificationService } from './notificationService';

export type ReportReason = 
  | 'spam'
  | 'harassment'
  | 'inappropriate_content'
  | 'fake_profile'
  | 'scam'
  | 'underage'
  | 'violence'
  | 'hate_speech'
  | 'nudity'
  | 'copyright'
  | 'other';

export type ReportStatus = 'pending' | 'reviewing' | 'resolved' | 'dismissed';
export type ModerationAction = 'warn' | 'mute' | 'suspend' | 'ban' | 'dismiss';

export interface Report {
  id: string;
  reporterId: string;
  reportedUserId: string;
  reportedContentId?: string; // Message, post, stream, etc.
  
  reason: ReportReason;
  description: string;
  evidence?: string[]; // Screenshot URLs
  
  status: ReportStatus;
  priority: 'low' | 'medium' | 'high' | 'critical';
  
  // Review
  reviewedBy?: string;
  reviewedAt?: Date;
  action?: ModerationAction;
  actionReason?: string;
  
  // Metadata
  reportedUserHistory?: {
    previousReports: number;
    previousWarnings: number;
    safetyScore: number;
  };
  
  createdAt: Date;
  updatedAt: Date;
}

export interface ModerationAction {
  id: string;
  userId: string;
  action: ModerationAction;
  reason: string;
  duration?: number; // Days (for suspensions)
  
  moderatorId: string;
  reportId?: string;
  
  active: boolean;
  expiresAt?: Date;
  
  // Appeal
  appealed: boolean;
  appealReason?: string;
  appealStatus?: 'pending' | 'approved' | 'rejected';
  
  createdAt: Date;
}

export interface UserSafetyProfile {
  userId: string;
  
  safetyScore: number; // 0-100 (100 = safest)
  trustLevel: 'new' | 'untrusted' | 'trusted' | 'verified';
  
  // Reports
  reportsReceived: number;
  reportsSubmitted: number;
  validReportsSubmitted: number;
  falseReportsSubmitted: number;
  
  // Actions
  warnings: number;
  mutes: number;
  suspensions: number;
  currentStatus: 'active' | 'warned' | 'muted' | 'suspended' | 'banned';
  
  // Restrictions
  restrictions: {
    canCall: boolean;
    canStream: boolean;
    canMessage: boolean;
    canComment: boolean;
    canGift: boolean;
  };
  
  // Last action
  lastActionAt?: Date;
  lastActionReason?: string;
  
  updatedAt: Date;
}

class ReportModerationService {
  private reports: Map<string, Report> = new Map();
  private actions: Map<string, ModerationAction[]> = new Map();
  private safetyProfiles: Map<string, UserSafetyProfile> = new Map();

  // ============================================
  // REPORTING
  // ============================================

  submitReport(
    reporterId: string,
    reportedUserId: string,
    reason: ReportReason,
    description: string,
    evidence?: string[],
    contentId?: string
  ): Report {
    // Check if reporter has submitted too many false reports
    const reporterProfile = this.getSafetyProfile(reporterId);
    if (reporterProfile.falseReportsSubmitted > 5) {
      throw new Error('Too many false reports. Your report privileges are restricted.');
    }

    const reportedProfile = this.getSafetyProfile(reportedUserId);

    const report: Report = {
      id: `report_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      reporterId,
      reportedUserId,
      reportedContentId: contentId,
      reason,
      description,
      evidence,
      status: 'pending',
      priority: this.calculatePriority(reason, reportedProfile),
      reportedUserHistory: {
        previousReports: reportedProfile.reportsReceived,
        previousWarnings: reportedProfile.warnings,
        safetyScore: reportedProfile.safetyScore,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.reports.set(report.id, report);

    // Update profiles
    reporterProfile.reportsSubmitted++;
    reportedProfile.reportsReceived++;

    // Auto-flag high priority
    if (report.priority === 'critical') {
      report.status = 'reviewing';
      // In production, trigger instant admin notification
    }

    return report;
  }

  private calculatePriority(
    reason: ReportReason,
    profile: UserSafetyProfile
  ): Report['priority'] {
    // Critical reasons
    if (['underage', 'violence', 'scam'].includes(reason)) {
      return 'critical';
    }

    // High priority if user has bad history
    if (profile.warnings >= 2 || profile.safetyScore < 30) {
      return 'high';
    }

    // High priority reasons
    if (['harassment', 'hate_speech', 'nudity'].includes(reason)) {
      return 'high';
    }

    // Medium priority
    if (['inappropriate_content', 'spam', 'fake_profile'].includes(reason)) {
      return 'medium';
    }

    return 'low';
  }

  // ============================================
  // REVIEW & MODERATION
  // ============================================

  getPendingReports(filters?: {
    priority?: Report['priority'];
    reason?: ReportReason;
    limit?: number;
  }): Report[] {
    let reports = Array.from(this.reports.values())
      .filter(r => r.status === 'pending' || r.status === 'reviewing');

    if (filters?.priority) {
      reports = reports.filter(r => r.priority === filters.priority);
    }
    if (filters?.reason) {
      reports = reports.filter(r => r.reason === filters.reason);
    }

    // Sort by priority and date
    reports.sort((a, b) => {
      const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return a.createdAt.getTime() - b.createdAt.getTime();
    });

    if (filters?.limit) {
      reports = reports.slice(0, filters.limit);
    }

    return reports;
  }

  reviewReport(
    reportId: string,
    moderatorId: string,
    action: ModerationAction,
    actionReason: string,
    duration?: number
  ): void {
    const report = this.reports.get(reportId);
    if (!report) throw new Error('Report not found');

    report.status = 'resolved';
    report.reviewedBy = moderatorId;
    report.reviewedAt = new Date();
    report.action = action;
    report.actionReason = actionReason;
    report.updatedAt = new Date();

    if (action !== 'dismiss') {
      this.executeAction(
        report.reportedUserId,
        action,
        actionReason,
        moderatorId,
        reportId,
        duration
      );

      // Update reporter's valid reports
      const reporterProfile = this.getSafetyProfile(report.reporterId);
      reporterProfile.validReportsSubmitted++;
    } else {
      // Update reporter's false reports
      const reporterProfile = this.getSafetyProfile(report.reporterId);
      reporterProfile.falseReportsSubmitted++;
    }
  }

  dismissReport(reportId: string, moderatorId: string, reason: string): void {
    this.reviewReport(reportId, moderatorId, 'dismiss', reason);
  }

  // ============================================
  // MODERATION ACTIONS
  // ============================================

  private executeAction(
    userId: string,
    action: ModerationAction,
    reason: string,
    moderatorId: string,
    reportId?: string,
    duration?: number
  ): void {
    const profile = this.getSafetyProfile(userId);

    const moderationAction: ModerationAction = {
      id: `action_${Date.now()}`,
      userId,
      action,
      reason,
      duration,
      moderatorId,
      reportId,
      active: true,
      expiresAt: duration ? new Date(Date.now() + duration * 24 * 60 * 60 * 1000) : undefined,
      appealed: false,
      createdAt: new Date(),
    };

    const userActions = this.actions.get(userId) || [];
    userActions.push(moderationAction);
    this.actions.set(userId, userActions);

    // Update profile
    profile.lastActionAt = new Date();
    profile.lastActionReason = reason;

    switch (action) {
      case 'warn':
        profile.warnings++;
        profile.currentStatus = 'warned';
        profile.safetyScore = Math.max(0, profile.safetyScore - 10);
        
        notificationService.send(
          userId,
          'system',
          '⚠️ Warning',
          `You received a warning: ${reason}`,
          { priority: 'high' }
        );
        break;

      case 'mute':
        profile.mutes++;
        profile.currentStatus = 'muted';
        profile.restrictions.canMessage = false;
        profile.restrictions.canComment = false;
        profile.safetyScore = Math.max(0, profile.safetyScore - 20);
        
        notificationService.send(
          userId,
          'system',
          '🔇 Muted',
          `You have been muted for ${duration} days: ${reason}`,
          { priority: 'urgent' }
        );
        break;

      case 'suspend':
        profile.suspensions++;
        profile.currentStatus = 'suspended';
        profile.restrictions = {
          canCall: false,
          canStream: false,
          canMessage: false,
          canComment: false,
          canGift: false,
        };
        profile.safetyScore = Math.max(0, profile.safetyScore - 30);
        
        notificationService.send(
          userId,
          'system',
          '⛔ Account Suspended',
          `Your account has been suspended for ${duration} days: ${reason}`,
          { priority: 'urgent' }
        );
        break;

      case 'ban':
        profile.currentStatus = 'banned';
        profile.restrictions = {
          canCall: false,
          canStream: false,
          canMessage: false,
          canComment: false,
          canGift: false,
        };
        profile.safetyScore = 0;
        
        notificationService.send(
          userId,
          'system',
          '🚫 Account Banned',
          `Your account has been permanently banned: ${reason}`,
          { priority: 'urgent' }
        );
        break;
    }

    this.updateTrustLevel(userId);
  }

  // ============================================
  // APPEALS
  // ============================================

  submitAppeal(
    userId: string,
    actionId: string,
    appealReason: string
  ): void {
    const userActions = this.actions.get(userId) || [];
    const action = userActions.find(a => a.id === actionId);

    if (!action) throw new Error('Action not found');
    if (action.appealed) throw new Error('Already appealed');
    if (action.action === 'ban') throw new Error('Bans cannot be appealed');

    action.appealed = true;
    action.appealReason = appealReason;
    action.appealStatus = 'pending';

    notificationService.send(
      userId,
      'system',
      '📝 Appeal Submitted',
      'Your appeal has been submitted for review',
      { priority: 'normal' }
    );
  }

  reviewAppeal(
    actionId: string,
    approved: boolean,
    moderatorId: string
  ): void {
    for (const userActions of this.actions.values()) {
      const action = userActions.find(a => a.id === actionId);
      if (action) {
        action.appealStatus = approved ? 'approved' : 'rejected';

        if (approved) {
          action.active = false;
          
          // Restore user access
          const profile = this.getSafetyProfile(action.userId);
          if (action.action === 'mute') {
            profile.restrictions.canMessage = true;
            profile.restrictions.canComment = true;
            profile.currentStatus = 'active';
          } else if (action.action === 'suspend') {
            profile.restrictions = {
              canCall: true,
              canStream: true,
              canMessage: true,
              canComment: true,
              canGift: true,
            };
            profile.currentStatus = 'active';
          }

          notificationService.send(
            action.userId,
            'system',
            '✅ Appeal Approved',
            'Your appeal has been approved. Restrictions lifted.',
            { priority: 'high' }
          );
        } else {
          notificationService.send(
            action.userId,
            'system',
            '❌ Appeal Rejected',
            'Your appeal has been reviewed and rejected.',
            { priority: 'normal' }
          );
        }
        return;
      }
    }
  }

  // ============================================
  // SAFETY PROFILE
  // ============================================

  getSafetyProfile(userId: string): UserSafetyProfile {
    if (!this.safetyProfiles.has(userId)) {
      const profile: UserSafetyProfile = {
        userId,
        safetyScore: 100,
        trustLevel: 'new',
        reportsReceived: 0,
        reportsSubmitted: 0,
        validReportsSubmitted: 0,
        falseReportsSubmitted: 0,
        warnings: 0,
        mutes: 0,
        suspensions: 0,
        currentStatus: 'active',
        restrictions: {
          canCall: true,
          canStream: true,
          canMessage: true,
          canComment: true,
          canGift: true,
        },
        updatedAt: new Date(),
      };
      this.safetyProfiles.set(userId, profile);
    }
    return this.safetyProfiles.get(userId)!;
  }

  private updateTrustLevel(userId: string): void {
    const profile = this.getSafetyProfile(userId);

    if (profile.safetyScore >= 80 && profile.warnings === 0) {
      profile.trustLevel = 'verified';
    } else if (profile.safetyScore >= 60) {
      profile.trustLevel = 'trusted';
    } else if (profile.safetyScore >= 30) {
      profile.trustLevel = 'untrusted';
    } else {
      profile.trustLevel = 'untrusted';
    }
  }

  // Check if user can perform action
  canPerformAction(userId: string, action: keyof UserSafetyProfile['restrictions']): boolean {
    const profile = this.getSafetyProfile(userId);

    // Check if suspended/banned
    if (profile.currentStatus === 'banned' || profile.currentStatus === 'suspended') {
      return false;
    }

    // Check specific restrictions
    return profile.restrictions[action];
  }

  // ============================================
  // AUTO-MODERATION (AI/ML)
  // ============================================

  autoModerateContent(
    userId: string,
    content: string,
    type: 'message' | 'bio' | 'stream_title'
  ): { allowed: boolean; reason?: string } {
    // Banned words/phrases (in production, use more sophisticated AI)
    const bannedPatterns = [
      /\b(spam|scam|hack|cheat)\b/i,
      /\b(buy|sell|discount|promo)\b/i,
      // Add more patterns
    ];

    for (const pattern of bannedPatterns) {
      if (pattern.test(content)) {
        // Auto-warn user
        this.executeAction(
          userId,
          'warn',
          `Inappropriate content detected in ${type}`,
          'system'
        );

        return {
          allowed: false,
          reason: 'Content contains prohibited words or phrases',
        };
      }
    }

    return { allowed: true };
  }

  // ============================================
  // STATISTICS
  // ============================================

  getModerationStats(): {
    totalReports: number;
    pendingReports: number;
    resolvedReports: number;
    totalWarnings: number;
    totalBans: number;
    averageSafetyScore: number;
  } {
    const reports = Array.from(this.reports.values());
    const profiles = Array.from(this.safetyProfiles.values());

    return {
      totalReports: reports.length,
      pendingReports: reports.filter(r => r.status === 'pending').length,
      resolvedReports: reports.filter(r => r.status === 'resolved').length,
      totalWarnings: profiles.reduce((sum, p) => sum + p.warnings, 0),
      totalBans: profiles.filter(p => p.currentStatus === 'banned').length,
      averageSafetyScore: profiles.reduce((sum, p) => sum + p.safetyScore, 0) / Math.max(profiles.length, 1),
    };
  }
}

export const reportModerationService = new ReportModerationService();
