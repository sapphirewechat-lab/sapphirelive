// Advanced Analytics Service for Production
// Track user behavior, conversions, and business metrics

interface AnalyticsEvent {
  event: string;
  category: string;
  action: string;
  label?: string;
  value?: number;
  timestamp: number;
  userId?: string;
  sessionId?: string;
  metadata?: Record<string, any>;
}

interface PageView {
  path: string;
  title: string;
  referrer?: string;
  timestamp: number;
  duration?: number;
}

interface ConversionEvent {
  type: 'signup' | 'purchase' | 'subscription' | 'call_completed' | 'gift_sent' | 'game_played';
  value: number;
  currency?: string;
  userId?: string;
  timestamp: number;
  metadata?: Record<string, any>;
}

interface UserProperties {
  userId?: string;
  email?: string;
  role?: string;
  country?: string;
  language?: string;
  vipTier?: string;
  totalSpent?: number;
  registrationDate?: string;
  lastActive?: string;
}

class AnalyticsService {
  private events: AnalyticsEvent[] = [];
  private pageViews: PageView[] = [];
  private conversions: ConversionEvent[] = [];
  private sessionId: string;
  private sessionStart: number;
  private currentPage?: PageView;
  private userProperties: UserProperties = {};
  private isProduction: boolean;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.sessionStart = Date.now();
    this.isProduction = import.meta.env.PROD;

    if (typeof window !== 'undefined') {
      this.initializeTracking();
    }
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private initializeTracking() {
    // Track page visibility
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.trackEvent('session', 'page_hidden', window.location.pathname);
      } else {
        this.trackEvent('session', 'page_visible', window.location.pathname);
      }
    });

    // Track session duration on unload
    window.addEventListener('beforeunload', () => {
      const sessionDuration = Date.now() - this.sessionStart;
      this.trackEvent('session', 'end', 'session_duration', sessionDuration);
      this.flush();
    });

    // Auto-flush events periodically
    setInterval(() => {
      this.flush();
    }, 30000); // Every 30 seconds
  }

  // Track custom events
  trackEvent(
    category: string,
    action: string,
    label?: string,
    value?: number,
    metadata?: Record<string, any>
  ) {
    const event: AnalyticsEvent = {
      event: `${category}_${action}`,
      category,
      action,
      label,
      value,
      timestamp: Date.now(),
      userId: this.userProperties.userId,
      sessionId: this.sessionId,
      metadata,
    };

    this.events.push(event);

    if (!this.isProduction) {
      console.log('📊 Analytics Event:', event);
    }

    // Send to analytics platforms
    this.sendToGoogleAnalytics(event);
  }

  // Track page views
  trackPageView(path: string, title: string, referrer?: string) {
    // End previous page view
    if (this.currentPage) {
      this.currentPage.duration = Date.now() - this.currentPage.timestamp;
      this.pageViews.push(this.currentPage);
    }

    // Start new page view
    this.currentPage = {
      path,
      title,
      referrer: referrer || document.referrer,
      timestamp: Date.now(),
    };

    if (!this.isProduction) {
      console.log('📄 Page View:', this.currentPage);
    }

    this.sendPageViewToGA(this.currentPage);
  }

  // Track conversions
  trackConversion(
    type: ConversionEvent['type'],
    value: number,
    currency: string = 'USD',
    metadata?: Record<string, any>
  ) {
    const conversion: ConversionEvent = {
      type,
      value,
      currency,
      userId: this.userProperties.userId,
      timestamp: Date.now(),
      metadata,
    };

    this.conversions.push(conversion);

    if (!this.isProduction) {
      console.log('💰 Conversion:', conversion);
    }

    // Send to analytics
    this.sendConversionToGA(conversion);
  }

  // Set user properties
  setUser(properties: UserProperties) {
    this.userProperties = { ...this.userProperties, ...properties };

    if (!this.isProduction) {
      console.log('👤 User Properties:', this.userProperties);
    }

    // Send to analytics
    this.sendUserPropertiesToGA(this.userProperties);
  }

  // Track specific business metrics
  trackVideoCall(duration: number, callType: 'random' | 'direct' | 'premium', cost?: number) {
    this.trackEvent('video_call', 'completed', callType, duration, {
      duration,
      callType,
      cost,
    });

    if (cost && cost > 0) {
      this.trackConversion('call_completed', cost, 'USD', { callType, duration });
    }
  }

  trackGiftSent(giftId: string, giftName: string, value: number, recipientId: string) {
    this.trackEvent('gift', 'sent', giftName, value, {
      giftId,
      recipientId,
    });

    this.trackConversion('gift_sent', value, 'USD', { giftId, giftName });
  }

  trackGamePlayed(gameId: string, gameName: string, betAmount: number, winAmount: number) {
    const profit = winAmount - betAmount;
    
    this.trackEvent('game', 'played', gameName, betAmount, {
      gameId,
      betAmount,
      winAmount,
      profit,
    });

    if (betAmount > 0) {
      this.trackConversion('game_played', betAmount, 'USD', { gameId, gameName });
    }
  }

  trackPurchase(
    productType: 'diamonds' | 'vip' | 'coins',
    productId: string,
    amount: number,
    currency: string = 'USD'
  ) {
    this.trackEvent('purchase', productType, productId, amount, {
      productType,
      productId,
      currency,
    });

    this.trackConversion('purchase', amount, currency, { productType, productId });
  }

  trackLiveStream(action: 'start' | 'end' | 'join' | 'leave', duration?: number, viewers?: number) {
    this.trackEvent('live_stream', action, undefined, duration, {
      duration,
      viewers,
    });
  }

  trackSignup(method: 'email' | 'google' | 'facebook' | 'phone', role: string) {
    this.trackEvent('auth', 'signup', method, undefined, { role });
    this.trackConversion('signup', 0, 'USD', { method, role });
  }

  trackLogin(method: string) {
    this.trackEvent('auth', 'login', method);
  }

  trackError(errorType: string, errorMessage: string, severity: 'low' | 'medium' | 'high') {
    this.trackEvent('error', errorType, errorMessage, undefined, { severity });
  }

  // Send to Google Analytics (if configured)
  private sendToGoogleAnalytics(event: AnalyticsEvent) {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', event.action, {
        event_category: event.category,
        event_label: event.label,
        value: event.value,
        ...event.metadata,
      });
    }
  }

  private sendPageViewToGA(pageView: PageView) {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: pageView.path,
        page_title: pageView.title,
      });
    }
  }

  private sendConversionToGA(conversion: ConversionEvent) {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'purchase', {
        transaction_id: `${conversion.type}_${conversion.timestamp}`,
        value: conversion.value,
        currency: conversion.currency,
        items: [{
          item_name: conversion.type,
          ...conversion.metadata,
        }],
      });
    }
  }

  private sendUserPropertiesToGA(properties: UserProperties) {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('set', 'user_properties', properties);
    }
  }

  // Facebook Pixel tracking
  trackFacebookEvent(eventName: string, parameters?: any) {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', eventName, parameters);
    }
  }

  // Get analytics data
  getEvents(): AnalyticsEvent[] {
    return [...this.events];
  }

  getPageViews(): PageView[] {
    return [...this.pageViews];
  }

  getConversions(): ConversionEvent[] {
    return [...this.conversions];
  }

  getUserProperties(): UserProperties {
    return { ...this.userProperties };
  }

  // Flush events to server
  private async flush() {
    if (this.events.length === 0) return;

    try {
      const data = {
        sessionId: this.sessionId,
        events: this.events,
        timestamp: Date.now(),
      };

      // Send to your analytics endpoint
      // await fetch('/api/analytics/events', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data),
      // });

      if (!this.isProduction) {
        console.log('📊 Flushing analytics events:', data);
      }

      // Clear sent events
      this.events = [];
    } catch (error) {
      console.error('Failed to flush analytics:', error);
    }
  }

  // Generate analytics report
  generateReport() {
    return {
      sessionId: this.sessionId,
      sessionDuration: Date.now() - this.sessionStart,
      events: this.events,
      pageViews: this.pageViews,
      conversions: this.conversions,
      userProperties: this.userProperties,
      timestamp: Date.now(),
    };
  }

  // Clear all data
  clear() {
    this.events = [];
    this.pageViews = [];
    this.conversions = [];
    this.currentPage = undefined;
    this.sessionId = this.generateSessionId();
    this.sessionStart = Date.now();
  }
}

export const analyticsService = new AnalyticsService();
export default analyticsService;
