/**
 * Performance Monitor for Mobile Devices
 * Tracks FPS, memory usage, and other performance metrics
 */

export interface PerformanceMetrics {
  fps: number;
  memory: number | null;
  loadTime: number;
  interactionTime: number;
  scrollFPS: number;
  batteryLevel: number | null;
  isLowPowerMode: boolean;
  networkType: string;
  effectiveType: string;
}

class PerformanceMonitor {
  private fpsFrames: number[] = [];
  private lastFrameTime: number = performance.now();
  private rafId: number | null = null;
  private metrics: Partial<PerformanceMetrics> = {};

  constructor() {
    this.init();
  }

  private init() {
    // Start FPS monitoring
    this.startFPSMonitoring();

    // Monitor page load
    if (document.readyState === 'complete') {
      this.recordLoadTime();
    } else {
      window.addEventListener('load', () => this.recordLoadTime());
    }

    // Monitor first interaction
    ['click', 'touchstart', 'keydown'].forEach(event => {
      document.addEventListener(event, () => this.recordInteraction(), { once: true });
    });

    // Monitor battery (if available)
    this.getBatteryInfo();

    // Monitor network
    this.getNetworkInfo();
  }

  private startFPSMonitoring() {
    let frames = 0;
    let lastFpsUpdate = performance.now();
    
    const measureFPS = (now: number) => {
      frames++;
      
      // Update FPS every second instead of every frame
      if (now >= lastFpsUpdate + 1000) {
        const fps = Math.round((frames * 1000) / (now - lastFpsUpdate));
        this.metrics.fps = fps;
        frames = 0;
        lastFpsUpdate = now;
        
        // Only warn if FPS drops significantly
        if (fps < 30) {
          console.warn(`⚠️ Low FPS detected: ${fps}`);
        }
      }

      this.lastFrameTime = now;
      this.rafId = requestAnimationFrame(measureFPS);
    };

    this.rafId = requestAnimationFrame(measureFPS);
  }

  private recordLoadTime() {
    const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (perfData) {
      this.metrics.loadTime = perfData.loadEventEnd - perfData.fetchStart;
    }
  }

  private recordInteraction() {
    this.metrics.interactionTime = performance.now();
  }

  private async getBatteryInfo() {
    if ('getBattery' in navigator) {
      try {
        const battery = await (navigator as any).getBattery();
        this.metrics.batteryLevel = battery.level * 100;
        this.metrics.isLowPowerMode = battery.level < 0.2;

        // Listen for battery changes
        battery.addEventListener('levelchange', () => {
          this.metrics.batteryLevel = battery.level * 100;
          this.metrics.isLowPowerMode = battery.level < 0.2;
        });
      } catch (error) {
        console.warn('Battery API not available');
      }
    }
  }

  private getNetworkInfo() {
    const connection = (navigator as any).connection || 
                       (navigator as any).mozConnection || 
                       (navigator as any).webkitConnection;

    if (connection) {
      this.metrics.networkType = connection.type || 'unknown';
      this.metrics.effectiveType = connection.effectiveType || 'unknown';

      connection.addEventListener('change', () => {
        this.metrics.networkType = connection.type || 'unknown';
        this.metrics.effectiveType = connection.effectiveType || 'unknown';
      });
    }
  }

  getFPS(): number {
    if (this.fpsFrames.length === 0) return 0;
    const sum = this.fpsFrames.reduce((a, b) => a + b, 0);
    return Math.round(sum / this.fpsFrames.length);
  }

  getMemoryUsage(): number | null {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      return Math.round((memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100);
    }
    return null;
  }

  getMetrics(): PerformanceMetrics {
    return {
      fps: this.getFPS(),
      memory: this.getMemoryUsage(),
      loadTime: this.metrics.loadTime || 0,
      interactionTime: this.metrics.interactionTime || 0,
      scrollFPS: this.getFPS(), // Simplified for now
      batteryLevel: this.metrics.batteryLevel || null,
      isLowPowerMode: this.metrics.isLowPowerMode || false,
      networkType: this.metrics.networkType || 'unknown',
      effectiveType: this.metrics.effectiveType || 'unknown',
    };
  }

  isPerformanceGood(): boolean {
    const fps = this.getFPS();
    const memory = this.getMemoryUsage();
    
    // Good performance: FPS > 50 and memory < 80%
    return fps > 50 && (memory === null || memory < 80);
  }

  shouldReduceQuality(): boolean {
    const fps = this.getFPS();
    const memory = this.getMemoryUsage();
    const isLowPower = this.metrics.isLowPowerMode;

    // Reduce quality if: FPS < 30 OR memory > 90% OR low power mode
    return fps < 30 || (memory !== null && memory > 90) || isLowPower || false;
  }

  getPerformanceLevel(): 'high' | 'medium' | 'low' {
    const fps = this.getFPS();
    
    if (fps >= 55) return 'high';
    if (fps >= 30) return 'medium';
    return 'low';
  }

  destroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }

  // Log performance report
  logReport() {
    const metrics = this.getMetrics();
    console.group('📊 Performance Report');
    console.log('FPS:', metrics.fps);
    console.log('Memory:', metrics.memory ? `${metrics.memory}%` : 'N/A');
    console.log('Load Time:', `${metrics.loadTime.toFixed(2)}ms`);
    console.log('Time to Interactive:', `${metrics.interactionTime.toFixed(2)}ms`);
    console.log('Battery:', metrics.batteryLevel ? `${metrics.batteryLevel}%` : 'N/A');
    console.log('Low Power Mode:', metrics.isLowPowerMode);
    console.log('Network Type:', metrics.networkType);
    console.log('Effective Type:', metrics.effectiveType);
    console.log('Performance Level:', this.getPerformanceLevel());
    console.groupEnd();
  }
}

// Singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Convenience functions
export const getFPS = () => performanceMonitor.getFPS();
export const getMemoryUsage = () => performanceMonitor.getMemoryUsage();
export const isPerformanceGood = () => performanceMonitor.isPerformanceGood();
export const shouldReduceQuality = () => performanceMonitor.shouldReduceQuality();
export const getPerformanceLevel = () => performanceMonitor.getPerformanceLevel();
export const logPerformanceReport = () => performanceMonitor.logReport();

/**
 * React Hook for performance monitoring
 */
export function usePerformance() {
  const [metrics, setMetrics] = React.useState<PerformanceMetrics>(
    performanceMonitor.getMetrics()
  );

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(performanceMonitor.getMetrics());
    }, 1000); // Update every second

    return () => clearInterval(interval);
  }, []);

  return {
    ...metrics,
    isGood: performanceMonitor.isPerformanceGood(),
    shouldReduceQuality: performanceMonitor.shouldReduceQuality(),
    level: performanceMonitor.getPerformanceLevel(),
    logReport: performanceMonitor.logReport.bind(performanceMonitor),
  };
}

// Import React for the hook
import React from 'react';