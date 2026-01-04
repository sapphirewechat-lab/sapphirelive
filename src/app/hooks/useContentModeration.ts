/**
 * 🤖 AI CONTENT MODERATION BOT SYSTEM
 * Protects live streams from nudity, abuse, vulgarity
 * Prevents social harm with real-time monitoring
 */

import { useState, useEffect, useCallback } from 'react';

// ============================================
// MODERATION TYPES & INTERFACES
// ============================================

export interface ModerationResult {
  isViolation: boolean;
  violationType: ViolationType | null;
  confidence: number; // 0-1
  timestamp: Date;
  details: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  action: ModerationAction;
  evidence?: {
    frameUrl?: string;
    audioSegment?: string;
    textContent?: string;
  };
}

export type ViolationType = 
  | 'nudity'
  | 'sexual_content'
  | 'violence'
  | 'hate_speech'
  | 'profanity'
  | 'harassment'
  | 'spam'
  | 'drugs'
  | 'weapons'
  | 'self_harm'
  | 'minors_safety'
  | 'terrorism'
  | 'copyright';

export type ModerationAction = 
  | 'none'
  | 'warn'
  | 'blur'
  | 'mute'
  | 'pause'
  | 'end_stream'
  | 'ban_temporary'
  | 'ban_permanent'
  | 'report_authorities';

export interface ModerationConfig {
  enabled: boolean;
  
  // Detection settings
  videoAnalysis: {
    enabled: boolean;
    fps: number; // Frames per second to analyze
    nudityThreshold: number; // 0-1
    violenceThreshold: number;
    minorsDetection: boolean;
  };
  
  audioAnalysis: {
    enabled: boolean;
    profanityDetection: boolean;
    hateSpeechDetection: boolean;
    audioQualityCheck: boolean;
  };
  
  textAnalysis: {
    enabled: boolean;
    chatModeration: boolean;
    spamDetection: boolean;
    urlBlocking: boolean;
  };
  
  // Action settings
  autoActions: {
    autoWarn: boolean;
    autoBlur: boolean;
    autoMute: boolean;
    autoPause: boolean;
    autoEnd: boolean;
    autoBan: boolean;
  };
  
  // Thresholds
  thresholds: {
    warning: number;
    pause: number;
    end: number;
    ban: number;
  };
  
  // Notification settings
  notifications: {
    notifyUser: boolean;
    notifyModerators: boolean;
    notifyAdmin: boolean;
  };
}

export interface ModerationLog {
  id: string;
  userId: string;
  streamId: string;
  timestamp: Date;
  violation: ModerationResult;
  actionTaken: ModerationAction;
  moderatorId?: string; // If manual action
  resolved: boolean;
  appealStatus?: 'pending' | 'approved' | 'rejected';
}

export interface StreamHealthMetrics {
  totalViolations: number;
  violationsByType: Record<ViolationType, number>;
  averageConfidence: number;
  streamScore: number; // 0-100 (100 = clean)
  warningsIssued: number;
  actionsPerformed: number;
  lastViolation: Date | null;
  status: 'healthy' | 'warning' | 'critical' | 'banned';
}

// ============================================
// MODERATION AI ENGINE
// ============================================

/**
 * Main AI moderation engine
 * Uses multiple AI models for comprehensive detection
 */
export class ModerationAI {
  private config: ModerationConfig;
  private apiKey: string;
  
  constructor(config: ModerationConfig, apiKey: string = '') {
    this.config = config;
    this.apiKey = apiKey;
  }

  /**
   * Analyze video frame for violations
   */
  async analyzeVideoFrame(imageData: ImageData | string): Promise<ModerationResult> {
    if (!this.config.videoAnalysis.enabled) {
      return this.createCleanResult();
    }

    try {
      // In production, this would call AI vision APIs like:
      // - Google Vision API
      // - AWS Rekognition
      // - Azure Content Moderator
      // - Custom trained models
      
      const mockAnalysis = await this.mockVideoAnalysis(imageData);
      return mockAnalysis;
      
    } catch (error) {
      console.error('Video analysis error:', error);
      return this.createCleanResult();
    }
  }

  /**
   * Analyze audio segment for violations
   */
  async analyzeAudio(audioBlob: Blob): Promise<ModerationResult> {
    if (!this.config.audioAnalysis.enabled) {
      return this.createCleanResult();
    }

    try {
      // In production, this would use:
      // - Speech-to-text API
      // - Profanity detection
      // - Audio classification
      // - Sentiment analysis
      
      const mockAnalysis = await this.mockAudioAnalysis(audioBlob);
      return mockAnalysis;
      
    } catch (error) {
      console.error('Audio analysis error:', error);
      return this.createCleanResult();
    }
  }

  /**
   * Analyze text (chat, comments) for violations
   */
  async analyzeText(text: string): Promise<ModerationResult> {
    if (!this.config.textAnalysis.enabled) {
      return this.createCleanResult();
    }

    try {
      // Check for profanity
      const hasProfanity = this.detectProfanity(text);
      if (hasProfanity) {
        return {
          isViolation: true,
          violationType: 'profanity',
          confidence: 0.95,
          timestamp: new Date(),
          details: 'Profanity detected in text',
          severity: 'medium',
          action: 'warn',
          evidence: { textContent: text }
        };
      }

      // Check for hate speech
      const hasHateSpeech = this.detectHateSpeech(text);
      if (hasHateSpeech) {
        return {
          isViolation: true,
          violationType: 'hate_speech',
          confidence: 0.9,
          timestamp: new Date(),
          details: 'Hate speech detected',
          severity: 'high',
          action: 'ban_temporary',
          evidence: { textContent: text }
        };
      }

      // Check for spam
      const isSpam = this.detectSpam(text);
      if (isSpam) {
        return {
          isViolation: true,
          violationType: 'spam',
          confidence: 0.85,
          timestamp: new Date(),
          details: 'Spam content detected',
          severity: 'low',
          action: 'warn',
          evidence: { textContent: text }
        };
      }

      return this.createCleanResult();
      
    } catch (error) {
      console.error('Text analysis error:', error);
      return this.createCleanResult();
    }
  }

  /**
   * Determine appropriate action based on violation
   */
  determineAction(result: ModerationResult, history: ModerationLog[]): ModerationAction {
    if (!result.isViolation) return 'none';

    const recentViolations = history.filter(
      log => Date.now() - log.timestamp.getTime() < 3600000 // Last hour
    ).length;

    // Critical violations = immediate action
    if (result.severity === 'critical') {
      if (result.violationType === 'minors_safety' || result.violationType === 'terrorism') {
        return 'report_authorities';
      }
      return 'ban_permanent';
    }

    // High severity
    if (result.severity === 'high') {
      if (recentViolations >= 2) return 'end_stream';
      return 'pause';
    }

    // Medium severity
    if (result.severity === 'medium') {
      if (recentViolations >= 3) return 'pause';
      if (result.violationType === 'nudity' || result.violationType === 'sexual_content') {
        return 'blur';
      }
      if (result.violationType === 'profanity') {
        return 'mute';
      }
      return 'warn';
    }

    // Low severity
    return recentViolations >= 5 ? 'warn' : 'none';
  }

  // ============================================
  // DETECTION HELPERS
  // ============================================

  private detectProfanity(text: string): boolean {
    const profanityList = [
      // Common profanity patterns (sanitized for code)
      'fuck', 'shit', 'damn', 'bitch', 'ass', 'dick', 'pussy',
      'bastard', 'crap', 'piss', 'cock', 'slut', 'whore'
    ];

    const lowerText = text.toLowerCase();
    return profanityList.some(word => {
      const pattern = new RegExp(`\\b${word}\\b`, 'i');
      return pattern.test(lowerText);
    });
  }

  private detectHateSpeech(text: string): boolean {
    const hateSpeechPatterns = [
      // Racial slurs, hate speech indicators
      /\bn[i1]gg[e3]r\b/i,
      /\bfag(got)?\b/i,
      /\bk[i1]ke\b/i,
      /\bretard\b/i,
      /kill (yourself|urself|all)/i,
      /die (in|bitch|you)/i,
      /(hate|kill) (jews|muslims|blacks|whites|gays|trans)/i
    ];

    return hateSpeechPatterns.some(pattern => pattern.test(text));
  }

  private detectSpam(text: string): boolean {
    // Check for repeated characters
    if (/(.)\1{10,}/.test(text)) return true;
    
    // Check for excessive URLs
    const urlCount = (text.match(/https?:\/\//g) || []).length;
    if (urlCount > 3) return true;
    
    // Check for repeated words
    const words = text.split(/\s+/);
    const uniqueWords = new Set(words);
    if (words.length > 10 && uniqueWords.size < words.length * 0.3) return true;
    
    return false;
  }

  // ============================================
  // MOCK AI ANALYSIS (Replace with real APIs)
  // ============================================

  private async mockVideoAnalysis(imageData: any): Promise<ModerationResult> {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 100));

    // Random mock analysis (replace with real AI)
    const random = Math.random();
    
    if (random < 0.05) { // 5% violation rate for demo
      const violations: ViolationType[] = ['nudity', 'violence', 'drugs'];
      const violation = violations[Math.floor(Math.random() * violations.length)];
      
      return {
        isViolation: true,
        violationType: violation,
        confidence: 0.75 + Math.random() * 0.25,
        timestamp: new Date(),
        details: `Detected ${violation} in video frame`,
        severity: violation === 'nudity' ? 'critical' : 'high',
        action: violation === 'nudity' ? 'end_stream' : 'warn'
      };
    }

    return this.createCleanResult();
  }

  private async mockAudioAnalysis(audioBlob: Blob): Promise<ModerationResult> {
    await new Promise(resolve => setTimeout(resolve, 150));

    const random = Math.random();
    
    if (random < 0.03) {
      return {
        isViolation: true,
        violationType: 'profanity',
        confidence: 0.85,
        timestamp: new Date(),
        details: 'Profanity detected in audio',
        severity: 'medium',
        action: 'mute'
      };
    }

    return this.createCleanResult();
  }

  private createCleanResult(): ModerationResult {
    return {
      isViolation: false,
      violationType: null,
      confidence: 0,
      timestamp: new Date(),
      details: 'No violations detected',
      severity: 'low',
      action: 'none'
    };
  }
}

// ============================================
// REACT HOOKS FOR MODERATION
// ============================================

/**
 * Main moderation hook for live streams
 */
export function useStreamModeration(streamId: string, userId: string) {
  const [config, setConfig] = useState<ModerationConfig>(getDefaultConfig());
  const [moderationAI] = useState(() => new ModerationAI(config));
  const [violations, setViolations] = useState<ModerationLog[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [healthMetrics, setHealthMetrics] = useState<StreamHealthMetrics>(getDefaultMetrics());

  // Start monitoring
  const startMonitoring = useCallback(() => {
    setIsMonitoring(true);
    // Silent - only log in development
    // console.log('🤖 Content moderation bot started for stream:', streamId);
  }, [streamId]);

  // Stop monitoring
  const stopMonitoring = useCallback(() => {
    setIsMonitoring(false);
    // Silent - only log in development
    // console.log('🤖 Content moderation bot stopped');
  }, []);

  // Analyze video frame
  const analyzeFrame = useCallback(async (frameData: ImageData | string) => {
    if (!isMonitoring) return null;

    const result = await moderationAI.analyzeVideoFrame(frameData);
    
    if (result.isViolation) {
      const action = moderationAI.determineAction(result, violations);
      result.action = action;
      
      const log: ModerationLog = {
        id: generateId(),
        userId,
        streamId,
        timestamp: new Date(),
        violation: result,
        actionTaken: action,
        resolved: false
      };
      
      setViolations(prev => [...prev, log]);
      updateHealthMetrics(result);
      
      // Execute action
      await executeAction(action, streamId, userId, result);
      
      return result;
    }

    return null;
  }, [isMonitoring, moderationAI, violations, userId, streamId]);

  // Analyze audio
  const analyzeAudio = useCallback(async (audioBlob: Blob) => {
    if (!isMonitoring) return null;

    const result = await moderationAI.analyzeAudio(audioBlob);
    
    if (result.isViolation) {
      const action = moderationAI.determineAction(result, violations);
      result.action = action;
      
      const log: ModerationLog = {
        id: generateId(),
        userId,
        streamId,
        timestamp: new Date(),
        violation: result,
        actionTaken: action,
        resolved: false
      };
      
      setViolations(prev => [...prev, log]);
      updateHealthMetrics(result);
      
      await executeAction(action, streamId, userId, result);
      
      return result;
    }

    return null;
  }, [isMonitoring, moderationAI, violations, userId, streamId]);

  // Analyze text (chat)
  const analyzeText = useCallback(async (text: string) => {
    if (!isMonitoring) return null;

    const result = await moderationAI.analyzeText(text);
    
    if (result.isViolation) {
      const action = moderationAI.determineAction(result, violations);
      result.action = action;
      
      const log: ModerationLog = {
        id: generateId(),
        userId,
        streamId,
        timestamp: new Date(),
        violation: result,
        actionTaken: action,
        resolved: false
      };
      
      setViolations(prev => [...prev, log]);
      updateHealthMetrics(result);
      
      return result;
    }

    return null;
  }, [isMonitoring, moderationAI, violations, userId, streamId]);

  // Update health metrics
  const updateHealthMetrics = (result: ModerationResult) => {
    setHealthMetrics(prev => {
      const newMetrics = { ...prev };
      newMetrics.totalViolations++;
      if (result.violationType) {
        newMetrics.violationsByType[result.violationType] = 
          (newMetrics.violationsByType[result.violationType] || 0) + 1;
      }
      newMetrics.lastViolation = new Date();
      newMetrics.streamScore = Math.max(0, 100 - (newMetrics.totalViolations * 5));
      
      // Update status
      if (newMetrics.streamScore < 20) newMetrics.status = 'banned';
      else if (newMetrics.streamScore < 50) newMetrics.status = 'critical';
      else if (newMetrics.streamScore < 80) newMetrics.status = 'warning';
      else newMetrics.status = 'healthy';
      
      return newMetrics;
    });
  };

  return {
    config,
    setConfig,
    violations,
    isMonitoring,
    healthMetrics,
    startMonitoring,
    stopMonitoring,
    analyzeFrame,
    analyzeAudio,
    analyzeText
  };
}

/**
 * Hook for real-time video monitoring
 * Monitors for 180 seconds (3 minutes) for privacy, no timer shown to user
 */
export function useVideoModerationMonitor(
  videoRef: React.RefObject<HTMLVideoElement>,
  streamId: string,
  userId: string
) {
  const { analyzeFrame, isMonitoring, startMonitoring } = useStreamModeration(streamId, userId);
  const [lastAnalysis, setLastAnalysis] = useState<Date | null>(null);
  const [monitoringActive, setMonitoringActive] = useState(false);

  useEffect(() => {
    if (!videoRef.current) return;

    // Start monitoring when stream starts
    if (!monitoringActive) {
      setMonitoringActive(true);
      startMonitoring();

      // Stop monitoring after 180 seconds (3 minutes) for privacy
      const privacyTimeout = setTimeout(() => {
        setMonitoringActive(false);
        console.log('🤖 Privacy mode: Monitoring stopped after 180 seconds');
      }, 180000); // 180 seconds = 3 minutes

      return () => clearTimeout(privacyTimeout);
    }
  }, [videoRef, monitoringActive, startMonitoring]);

  useEffect(() => {
    if (!monitoringActive || !isMonitoring || !videoRef.current) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Analyze frames at configured FPS (default: 2 FPS = every 500ms)
    const interval = setInterval(async () => {
      if (!videoRef.current || !monitoringActive) return;

      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      ctx.drawImage(videoRef.current, 0, 0);
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      await analyzeFrame(imageData);
      setLastAnalysis(new Date());
    }, 500);

    return () => clearInterval(interval);
  }, [monitoringActive, isMonitoring, videoRef, analyzeFrame]);

  // Return monitoring status WITHOUT exposing timer to user
  return { 
    lastAnalysis,
    isMonitoring: monitoringActive // Internal use only, no timer displayed
  };
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function getDefaultConfig(): ModerationConfig {
  return {
    enabled: true,
    videoAnalysis: {
      enabled: true,
      fps: 2,
      nudityThreshold: 0.7,
      violenceThreshold: 0.8,
      minorsDetection: true
    },
    audioAnalysis: {
      enabled: true,
      profanityDetection: true,
      hateSpeechDetection: true,
      audioQualityCheck: true
    },
    textAnalysis: {
      enabled: true,
      chatModeration: true,
      spamDetection: true,
      urlBlocking: true
    },
    autoActions: {
      autoWarn: true,
      autoBlur: true,
      autoMute: true,
      autoPause: true,
      autoEnd: true,
      autoBan: false // Requires manual review
    },
    thresholds: {
      warning: 0.6,
      pause: 0.75,
      end: 0.85,
      ban: 0.95
    },
    notifications: {
      notifyUser: true,
      notifyModerators: true,
      notifyAdmin: true
    }
  };
}

function getDefaultMetrics(): StreamHealthMetrics {
  return {
    totalViolations: 0,
    violationsByType: {} as Record<ViolationType, number>,
    averageConfidence: 0,
    streamScore: 100,
    warningsIssued: 0,
    actionsPerformed: 0,
    lastViolation: null,
    status: 'healthy'
  };
}

async function executeAction(
  action: ModerationAction,
  streamId: string,
  userId: string,
  result: ModerationResult
) {
  console.log(`🤖 Executing action: ${action} for ${result.violationType}`);

  switch (action) {
    case 'warn':
      // Show warning to user
      showWarningNotification(result);
      break;
      
    case 'blur':
      // Apply blur filter to video
      applyVideoBlur(streamId);
      break;
      
    case 'mute':
      // Mute audio track
      muteAudio(streamId);
      break;
      
    case 'pause':
      // Pause stream for review
      pauseStream(streamId);
      showWarningNotification(result);
      break;
      
    case 'end_stream':
      // End stream immediately
      endStream(streamId);
      notifyUser('Stream ended due to policy violation');
      break;
      
    case 'ban_temporary':
      // Ban user for 24 hours
      banUser(userId, '24h');
      endStream(streamId);
      break;
      
    case 'ban_permanent':
      // Permanent ban
      banUser(userId, 'permanent');
      endStream(streamId);
      break;
      
    case 'report_authorities':
      // Critical violation - report to authorities
      reportToAuthorities(userId, streamId, result);
      banUser(userId, 'permanent');
      endStream(streamId);
      break;
  }
}

function showWarningNotification(result: ModerationResult) {
  // Show toast/modal to user
  console.warn('⚠️ Content warning:', result.details);
}

function applyVideoBlur(streamId: string) {
  console.log('🔒 Applying video blur');
  // Apply CSS filter: blur(20px) to video element
}

function muteAudio(streamId: string) {
  console.log('🔇 Muting audio');
  // Mute audio track in stream
}

function pauseStream(streamId: string) {
  console.log('⏸️ Pausing stream for review');
  // Pause stream media
}

function endStream(streamId: string) {
  console.log('🛑 Ending stream');
  // Stop all tracks and end stream
}

function banUser(userId: string, duration: string) {
  console.log(`🚫 Banning user ${userId} for ${duration}`);
  // Update user ban status in database
}

function notifyUser(message: string) {
  console.log('📢 Notifying user:', message);
  // Send notification
}

function reportToAuthorities(userId: string, streamId: string, result: ModerationResult) {
  console.error('🚨 CRITICAL VIOLATION - Reporting to authorities');
  console.error('User:', userId, 'Stream:', streamId, 'Violation:', result);
  // Send report to law enforcement API
}

function generateId(): string {
  return `mod_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}