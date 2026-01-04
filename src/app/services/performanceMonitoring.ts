// Performance Monitoring Service for Production
// Tracks metrics, errors, and user experience

interface PerformanceMetrics {
  fcp?: number; // First Contentful Paint
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay
  cls?: number; // Cumulative Layout Shift
  ttfb?: number; // Time to First Byte
  navigationTiming?: PerformanceNavigationTiming;
}

interface ErrorLog {
  message: string;
  stack?: string;
  componentStack?: string;
  timestamp: number;
  url: string;
  userAgent: string;
  userId?: string;
  additionalInfo?: any;
}

interface UserAction {
  action: string;
  timestamp: number;
  duration?: number;
  metadata?: any;
}

class PerformanceMonitoringService {
  private metrics: PerformanceMetrics = {};
  private errors: ErrorLog[] = [];
  private userActions: UserAction[] = [];
  private sessionId: string;
  private isProduction: boolean;
  private verboseLogging: boolean = false; // Disable verbose logging to prevent console spam

  constructor() {
    this.sessionId = this.generateSessionId();
    this.isProduction = import.meta.env.PROD;
    
    if (typeof window !== 'undefined') {
      this.initializeMonitoring();
    }
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private initializeMonitoring() {
    // Monitor page load performance
    if ('performance' in window) {
      window.addEventListener('load', () => {
        this.capturePageLoadMetrics();
      });
    }

    // Monitor Web Vitals
    this.observeWebVitals();

    // Monitor errors
    this.setupErrorTracking();

    // Monitor network
    this.monitorNetworkStatus();

    // Monitor memory (if available)
    this.monitorMemoryUsage();
  }

  private capturePageLoadMetrics() {
    try {
      const navigationTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      if (navigationTiming) {
        this.metrics.navigationTiming = navigationTiming;
        this.metrics.ttfb = navigationTiming.responseStart - navigationTiming.requestStart;

        // Silent - only log if verbose logging is enabled
        if (this.verboseLogging) {
          console.log('📊 Performance Metrics:', {
            TTFB: `${this.metrics.ttfb?.toFixed(2)}ms`,
            DOMContentLoaded: `${navigationTiming.domContentLoadedEventEnd - navigationTiming.domContentLoadedEventStart}ms`,
            LoadComplete: `${navigationTiming.loadEventEnd - navigationTiming.loadEventStart}ms`,
          });
        }

        // Send to analytics if in production
        if (this.isProduction) {
          this.sendMetricsToServer();
        }
      }
    } catch (error) {
      console.error('Failed to capture page load metrics:', error);
    }
  }

  private observeWebVitals() {
    try {
      // Observe First Contentful Paint (FCP) - Store silently
      const fcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const fcp = entries.find((entry) => entry.name === 'first-contentful-paint');
        if (fcp) {
          this.metrics.fcp = fcp.startTime;
          if (this.verboseLogging) {
            console.log(`📊 FCP: ${fcp.startTime.toFixed(2)}ms`);
          }
        }
      });
      fcpObserver.observe({ entryTypes: ['paint'] });

      // Observe Largest Contentful Paint (LCP) - Log once
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        this.metrics.lcp = lastEntry.startTime;
        if (this.verboseLogging) {
          console.log(`📊 LCP: ${lastEntry.startTime.toFixed(2)}ms`);
        }
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // Observe First Input Delay (FID) - Log once
      const fidObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries() as any[];
        entries.forEach((entry) => {
          this.metrics.fid = entry.processingStart - entry.startTime;
          if (this.verboseLogging) {
            console.log(`📊 FID: ${this.metrics.fid?.toFixed(2)}ms`);
          }
        });
      });
      fidObserver.observe({ entryTypes: ['first-input'] });

      // Observe Cumulative Layout Shift (CLS) - SILENT MODE to prevent console spam
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries() as any[];
        entries.forEach((entry) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            this.metrics.cls = clsValue;
            // DO NOT LOG - this fires constantly and causes verbose spam
          }
        });
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (error) {
      console.error('Failed to observe web vitals:', error);
    }
  }

  private setupErrorTracking() {
    // Global error handler
    window.addEventListener('error', (event) => {
      this.logError({
        message: event.message,
        stack: event.error?.stack,
        timestamp: Date.now(),
        url: window.location.href,
        userAgent: navigator.userAgent,
      });
    });

    // Unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      this.logError({
        message: `Unhandled Promise Rejection: ${event.reason}`,
        stack: event.reason?.stack,
        timestamp: Date.now(),
        url: window.location.href,
        userAgent: navigator.userAgent,
      });
    });
  }

  private monitorNetworkStatus() {
    // DISABLED: Network logging causes verbose spam
    // Only monitor critical network events (online/offline)
    
    // Online/Offline events only
    window.addEventListener('online', () => {
      if (this.verboseLogging) {
        console.log('🌐 Network: Online');
      }
      this.trackUserAction('network_online');
    });

    window.addEventListener('offline', () => {
      console.warn('🌐 Network: Offline'); // Always warn when offline
      this.trackUserAction('network_offline');
    });
  }

  private monitorMemoryUsage() {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      
      setInterval(() => {
        const usedMemory = memory.usedJSHeapSize / 1048576; // Convert to MB
        const totalMemory = memory.totalJSHeapSize / 1048576;
        const limit = memory.jsHeapSizeLimit / 1048576;

        if (usedMemory / limit > 0.9) {
          console.warn('⚠️ High memory usage:', {
            used: `${usedMemory.toFixed(2)}MB`,
            total: `${totalMemory.toFixed(2)}MB`,
            limit: `${limit.toFixed(2)}MB`,
          });
        }
      }, 30000); // Check every 30 seconds
    }
  }

  // Public methods
  logError(error: Partial<ErrorLog>) {
    const errorLog: ErrorLog = {
      message: error.message || 'Unknown error',
      stack: error.stack,
      componentStack: error.componentStack,
      timestamp: error.timestamp || Date.now(),
      url: error.url || window.location.href,
      userAgent: error.userAgent || navigator.userAgent,
      userId: error.userId,
      additionalInfo: error.additionalInfo,
    };

    this.errors.push(errorLog);

    // Log to console in development
    if (!this.isProduction) {
      console.error('❌ Error logged:', errorLog);
    }

    // Send to server in production
    if (this.isProduction) {
      this.sendErrorToServer(errorLog);
    }

    // Keep only last 50 errors in memory
    if (this.errors.length > 50) {
      this.errors = this.errors.slice(-50);
    }
  }

  trackUserAction(action: string, metadata?: any, duration?: number) {
    const userAction: UserAction = {
      action,
      timestamp: Date.now(),
      duration,
      metadata,
    };

    this.userActions.push(userAction);

    // Keep only last 100 actions
    if (this.userActions.length > 100) {
      this.userActions = this.userActions.slice(-100);
    }
  }

  // Measure custom metrics
  measureOperation(name: string, operation: () => void | Promise<void>) {
    const startTime = performance.now();
    
    try {
      const result = operation();
      
      if (result instanceof Promise) {
        return result.then((value) => {
          const duration = performance.now() - startTime;
          this.trackUserAction(name, { duration: `${duration.toFixed(2)}ms` }, duration);
          return value;
        });
      } else {
        const duration = performance.now() - startTime;
        this.trackUserAction(name, { duration: `${duration.toFixed(2)}ms` }, duration);
        return result;
      }
    } catch (error) {
      const duration = performance.now() - startTime;
      this.logError({
        message: `Operation failed: ${name}`,
        stack: error instanceof Error ? error.stack : undefined,
        additionalInfo: { duration, operationName: name },
      });
      throw error;
    }
  }

  // Mark performance milestones
  mark(name: string) {
    performance.mark(name);
  }

  measure(name: string, startMark: string, endMark?: string) {
    try {
      performance.measure(name, startMark, endMark);
      const measure = performance.getEntriesByName(name)[0];
      // Only log if verbose logging is enabled
      if (this.verboseLogging) {
        console.log(`⏱️ ${name}: ${measure.duration.toFixed(2)}ms`);
      }
      return measure.duration;
    } catch (error) {
      console.error(`Failed to measure ${name}:`, error);
      return 0;
    }
  }

  // Get current metrics
  getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  getErrors(): ErrorLog[] {
    return [...this.errors];
  }

  getUserActions(): UserAction[] {
    return [...this.userActions];
  }

  // Send data to server (implement based on your backend)
  private async sendMetricsToServer() {
    try {
      // Implement your analytics endpoint
      // await fetch('/api/analytics/metrics', {\n      //   method: 'POST',\n      //   headers: { 'Content-Type': 'application/json' },\n      //   body: JSON.stringify({\n      //     sessionId: this.sessionId,\n      //     metrics: this.metrics,\n      //     timestamp: Date.now(),\n      //   }),\n      // });\n      
      // Silent - don't log to console to prevent spam
      // console.log('📊 Metrics would be sent to server:', this.metrics);
    } catch (error) {
      console.error('Failed to send metrics:', error);
    }
  }

  private async sendErrorToServer(error: ErrorLog) {
    try {
      // Implement your error logging endpoint
      // await fetch('/api/analytics/errors', {\n      //   method: 'POST',\n      //   headers: { 'Content-Type': 'application/json' },\n      //   body: JSON.stringify({\n      //     sessionId: this.sessionId,\n      //     error,\n      //   }),\n      // });\n      
      // Silent - don't log to console to prevent spam
      // console.log('❌ Error would be sent to server:', error);
    } catch (err) {
      console.error('Failed to send error to server:', err);
    }
  }

  // Generate performance report
  generateReport() {
    const report = {
      sessionId: this.sessionId,
      metrics: this.metrics,
      errors: this.errors,
      userActions: this.userActions,
      timestamp: Date.now(),
      url: window.location.href,
      userAgent: navigator.userAgent,
    };

    console.log('📋 Performance Report:', report);
    return report;
  }

  // Clear all data
  clear() {
    this.metrics = {};
    this.errors = [];
    this.userActions = [];
    this.sessionId = this.generateSessionId();
  }
}

export const performanceMonitoring = new PerformanceMonitoringService();
export default performanceMonitoring;