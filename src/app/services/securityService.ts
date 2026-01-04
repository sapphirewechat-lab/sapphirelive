// Security Service - Anti-Scam, Anti-Bot, and Security Features

export interface SecurityCheck {
  passed: boolean;
  score: number; // 0-100
  flags: SecurityFlag[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  reason?: string;
}

export interface SecurityFlag {
  type: 'bot' | 'scam' | 'suspicious' | 'banned' | 'vpn' | 'multiple_accounts';
  severity: 'info' | 'warning' | 'critical';
  description: string;
  timestamp: Date;
}

export interface UserBehaviorProfile {
  userId: string;
  deviceFingerprint: string;
  ipAddress: string;
  ipHistory: string[];
  deviceHistory: string[];
  callPattern: {
    averageDuration: number;
    callsPerDay: number;
    suspiciousPatterns: boolean;
  };
  messagePattern: {
    messagesPerMinute: number;
    spamScore: number;
    copiedMessages: number;
  };
  paymentPattern: {
    chargebackCount: number;
    failedPayments: number;
    suspiciousTransactions: number;
  };
  reportedCount: number;
  trustScore: number; // 0-100
}

export interface TwoFactorAuth {
  enabled: boolean;
  method: 'sms' | 'email' | 'authenticator';
  phoneNumber?: string;
  email?: string;
  secret?: string;
  backupCodes: string[];
}

export interface OTPVerification {
  code: string;
  expiresAt: Date;
  attempts: number;
  verified: boolean;
}

class SecurityService {
  private blockedIPs: Set<string> = new Set();
  private blockedDevices: Set<string> = new Set();
  private suspiciousPatterns: Map<string, number> = new Map();
  private rateLimit: Map<string, number[]> = new Map();

  // Bot Detection
  async detectBot(behaviorData: {
    mouseMovements: number;
    keystrokes: number;
    timeOnPage: number;
    scrollBehavior: boolean;
    userAgent: string;
  }): Promise<SecurityCheck> {
    const flags: SecurityFlag[] = [];
    let score = 100;

    // Check for suspicious user agents
    if (this.isSuspiciousUserAgent(behaviorData.userAgent)) {
      flags.push({
        type: 'bot',
        severity: 'warning',
        description: 'Suspicious user agent detected',
        timestamp: new Date(),
      });
      score -= 30;
    }

    // Check for bot-like behavior
    if (behaviorData.mouseMovements === 0 && behaviorData.keystrokes === 0) {
      flags.push({
        type: 'bot',
        severity: 'critical',
        description: 'No human interaction detected',
        timestamp: new Date(),
      });
      score -= 50;
    }

    // Check time on page (bots often have very short or very long times)
    if (behaviorData.timeOnPage < 2 || behaviorData.timeOnPage > 3600) {
      flags.push({
        type: 'bot',
        severity: 'warning',
        description: 'Unusual time on page',
        timestamp: new Date(),
      });
      score -= 20;
    }

    return {
      passed: score >= 60,
      score,
      flags,
      riskLevel: score >= 80 ? 'low' : score >= 60 ? 'medium' : score >= 40 ? 'high' : 'critical',
      reason: flags.length > 0 ? flags[0].description : undefined,
    };
  }

  // Scam Detection
  async detectScam(userId: string, activity: {
    type: 'message' | 'profile' | 'payment' | 'call';
    content?: string;
    amount?: number;
  }): Promise<SecurityCheck> {
    const flags: SecurityFlag[] = [];
    let score = 100;

    // Check for scam keywords in messages
    if (activity.type === 'message' && activity.content) {
      const scamKeywords = [
        'send money', 'wire transfer', 'bank account', 'credit card',
        'urgent', 'verify account', 'suspended', 'click here', 'prize',
        'lottery', 'inheritance', 'nigerian prince', 'whatsapp', 'telegram',
        'crypto', 'investment', 'guaranteed return'
      ];

      const foundKeywords = scamKeywords.filter(keyword => 
        activity.content!.toLowerCase().includes(keyword)
      );

      if (foundKeywords.length > 0) {
        flags.push({
          type: 'scam',
          severity: 'critical',
          description: `Potential scam detected: ${foundKeywords.join(', ')}`,
          timestamp: new Date(),
        });
        score -= 40 * foundKeywords.length;
      }
    }

    // Check for suspicious URLs
    if (activity.content) {
      const urlPattern = /(https?:\/\/[^\s]+)/g;
      const urls = activity.content.match(urlPattern);
      if (urls && urls.length > 0) {
        flags.push({
          type: 'suspicious',
          severity: 'warning',
          description: 'External links detected',
          timestamp: new Date(),
        });
        score -= 20;
      }
    }

    // Check for rapid payment requests
    if (activity.type === 'payment' && activity.amount) {
      if (activity.amount > 1000) {
        flags.push({
          type: 'suspicious',
          severity: 'warning',
          description: 'Large transaction amount',
          timestamp: new Date(),
        });
        score -= 15;
      }
    }

    return {
      passed: score >= 60,
      score,
      flags,
      riskLevel: score >= 80 ? 'low' : score >= 60 ? 'medium' : score >= 40 ? 'high' : 'critical',
    };
  }

  // Rate Limiting
  checkRateLimit(userId: string, action: string, maxAttempts: number, windowMs: number): boolean {
    const key = `${userId}_${action}`;
    const now = Date.now();
    const attempts = this.rateLimit.get(key) || [];
    
    // Remove old attempts
    const recentAttempts = attempts.filter(time => now - time < windowMs);
    
    if (recentAttempts.length >= maxAttempts) {
      return false; // Rate limit exceeded
    }
    
    recentAttempts.push(now);
    this.rateLimit.set(key, recentAttempts);
    return true;
  }

  // IP Address Analysis
  async analyzeIP(ipAddress: string): Promise<SecurityCheck> {
    const flags: SecurityFlag[] = [];
    let score = 100;

    // Check if IP is blocked
    if (this.blockedIPs.has(ipAddress)) {
      flags.push({
        type: 'banned',
        severity: 'critical',
        description: 'IP address is blocked',
        timestamp: new Date(),
      });
      return {
        passed: false,
        score: 0,
        flags,
        riskLevel: 'critical',
        reason: 'Blocked IP address',
      };
    }

    // Check for VPN/Proxy (simplified - in production use IP intelligence API)
    if (await this.isVPN(ipAddress)) {
      flags.push({
        type: 'vpn',
        severity: 'warning',
        description: 'VPN or proxy detected',
        timestamp: new Date(),
      });
      score -= 25;
    }

    // Check for suspicious country (optional)
    const suspiciousCountries = ['XX', 'ZZ']; // Placeholder
    // In production, use IP geolocation service

    return {
      passed: score >= 60,
      score,
      flags,
      riskLevel: score >= 80 ? 'low' : score >= 60 ? 'medium' : 'high',
    };
  }

  // Device Fingerprinting
  generateDeviceFingerprint(): string {
    const data = {
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      screenResolution: `${screen.width}x${screen.height}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      colorDepth: screen.colorDepth,
      hardwareConcurrency: navigator.hardwareConcurrency,
    };
    
    return btoa(JSON.stringify(data));
  }

  // Multiple Account Detection
  async detectMultipleAccounts(userId: string, deviceFingerprint: string, ipAddress: string): Promise<SecurityCheck> {
    const flags: SecurityFlag[] = [];
    let score = 100;

    // Check for same device with different accounts
    const accountsOnDevice = await this.getAccountsByDevice(deviceFingerprint);
    if (accountsOnDevice.length > 1) {
      flags.push({
        type: 'multiple_accounts',
        severity: 'warning',
        description: `${accountsOnDevice.length} accounts detected on this device`,
        timestamp: new Date(),
      });
      score -= 20;
    }

    // Check for same IP with different accounts
    const accountsOnIP = await this.getAccountsByIP(ipAddress);
    if (accountsOnIP.length > 2) {
      flags.push({
        type: 'multiple_accounts',
        severity: 'warning',
        description: `${accountsOnIP.length} accounts detected on this IP`,
        timestamp: new Date(),
      });
      score -= 15;
    }

    return {
      passed: score >= 60,
      score,
      flags,
      riskLevel: score >= 80 ? 'low' : score >= 60 ? 'medium' : 'high',
    };
  }

  // Generate OTP
  generateOTP(length: number = 6): string {
    const digits = '0123456789';
    let otp = '';
    for (let i = 0; i < length; i++) {
      otp += digits[Math.floor(Math.random() * digits.length)];
    }
    return otp;
  }

  // Send OTP via SMS
  async sendOTPViaSMS(phoneNumber: string, otp: string): Promise<boolean> {
    try {
      // In production, integrate with Twilio, SNS, or other SMS service
      console.log(`Sending OTP ${otp} to ${phoneNumber}`);
      
      // Mock API call
      const response = await fetch('/api/sms/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, otp }),
      });

      return response.ok;
    } catch (error) {
      console.error('Failed to send OTP:', error);
      return false;
    }
  }

  // Send OTP via Email
  async sendOTPViaEmail(email: string, otp: string): Promise<boolean> {
    try {
      console.log(`Sending OTP ${otp} to ${email}`);
      
      const response = await fetch('/api/email/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      return response.ok;
    } catch (error) {
      console.error('Failed to send OTP:', error);
      return false;
    }
  }

  // Verify OTP
  verifyOTP(providedOTP: string, storedOTP: string, expiresAt: Date): {
    valid: boolean;
    reason?: string;
  } {
    if (new Date() > expiresAt) {
      return { valid: false, reason: 'OTP has expired' };
    }

    if (providedOTP !== storedOTP) {
      return { valid: false, reason: 'Invalid OTP' };
    }

    return { valid: true };
  }

  // Generate backup codes for 2FA
  generateBackupCodes(count: number = 8): string[] {
    const codes: string[] = [];
    for (let i = 0; i < count; i++) {
      const code = this.generateOTP(8);
      codes.push(code);
    }
    return codes;
  }

  // Comprehensive Security Scan
  async performSecurityScan(userId: string, context: {
    ipAddress: string;
    deviceFingerprint: string;
    userAgent: string;
    behaviorData: any;
  }): Promise<SecurityCheck> {
    const checks: SecurityCheck[] = [];

    // Run all checks in parallel
    checks.push(await this.analyzeIP(context.ipAddress));
    checks.push(await this.detectBot(context.behaviorData));
    checks.push(await this.detectMultipleAccounts(userId, context.deviceFingerprint, context.ipAddress));

    // Aggregate results
    const totalScore = checks.reduce((sum, check) => sum + check.score, 0) / checks.length;
    const allFlags = checks.flatMap(check => check.flags);
    
    return {
      passed: totalScore >= 60,
      score: Math.round(totalScore),
      flags: allFlags,
      riskLevel: totalScore >= 80 ? 'low' : totalScore >= 60 ? 'medium' : totalScore >= 40 ? 'high' : 'critical',
      reason: allFlags.length > 0 ? `${allFlags.length} security concerns detected` : undefined,
    };
  }

  // Block user/IP/device
  blockIP(ipAddress: string): void {
    this.blockedIPs.add(ipAddress);
  }

  blockDevice(deviceFingerprint: string): void {
    this.blockedDevices.add(deviceFingerprint);
  }

  // Helper methods
  private isSuspiciousUserAgent(userAgent: string): boolean {
    const botPatterns = [
      'bot', 'crawler', 'spider', 'scraper', 'curl', 'wget',
      'python', 'java', 'scrapy', 'phantom', 'headless'
    ];
    return botPatterns.some(pattern => userAgent.toLowerCase().includes(pattern));
  }

  private async isVPN(ipAddress: string): Promise<boolean> {
    // In production, use IP intelligence API (IPQualityScore, IPHub, etc.)
    // For demo, return false
    return false;
  }

  private async getAccountsByDevice(deviceFingerprint: string): Promise<string[]> {
    // In production, query database
    return [];
  }

  private async getAccountsByIP(ipAddress: string): Promise<string[]> {
    // In production, query database
    return [];
  }

  // Content Moderation
  async moderateContent(content: string): Promise<{
    allowed: boolean;
    reason?: string;
    severity: 'low' | 'medium' | 'high';
  }> {
    const bannedWords = [
      'offensive', 'inappropriate', 'explicit', // Add actual banned words
    ];

    const foundBannedWords = bannedWords.filter(word =>
      content.toLowerCase().includes(word)
    );

    if (foundBannedWords.length > 0) {
      return {
        allowed: false,
        reason: 'Content contains inappropriate language',
        severity: 'high',
      };
    }

    return { allowed: true, severity: 'low' };
  }

  // Trust Score Calculation
  calculateTrustScore(profile: UserBehaviorProfile): number {
    let score = 100;

    // Negative factors
    score -= profile.reportedCount * 10;
    score -= profile.paymentPattern.chargebackCount * 15;
    score -= profile.paymentPattern.failedPayments * 5;
    score -= profile.paymentPattern.suspiciousTransactions * 20;

    // Positive factors (longevity, consistent behavior)
    if (profile.callPattern.callsPerDay > 0 && profile.callPattern.callsPerDay < 50) {
      score += 10; // Normal usage
    }

    return Math.max(0, Math.min(100, score));
  }
}

export const securityService = new SecurityService();
