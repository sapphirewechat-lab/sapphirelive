/**
 * 🚀 PERFORMANCE OPTIMIZER SERVICE
 * Advanced performance monitoring and optimization for Sapphire Live
 * Handles lazy loading, code splitting, caching, and performance metrics
 */

import { useEffect, useRef, useCallback } from 'react';

// Performance metrics interface
interface PerformanceMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
  tti: number; // Time to Interactive
}

// Resource loading priorities
type ResourcePriority = 'critical' | 'high' | 'medium' | 'low';

class PerformanceOptimizer {
  private static instance: PerformanceOptimizer;
  private metrics: Partial<PerformanceMetrics> = {};
  private observers: Map<string, PerformanceObserver> = new Map();
  
  private constructor() {
    this.initializePerformanceMonitoring();
  }

  static getInstance(): PerformanceOptimizer {
    if (!PerformanceOptimizer.instance) {
      PerformanceOptimizer.instance = new PerformanceOptimizer();
    }
    return PerformanceOptimizer.instance;
  }

  /**
   * Initialize performance monitoring
   */
  private initializePerformanceMonitoring(): void {
    if (typeof window === 'undefined') return;

    // Monitor Largest Contentful Paint (LCP)
    this.observeLCP();

    // Monitor First Input Delay (FID)
    this.observeFID();

    // Monitor Cumulative Layout Shift (CLS)
    this.observeCLS();

    // Monitor resource loading
    this.observeResources();

    // Track Time to First Byte (TTFB)
    this.trackTTFB();
  }

  /**
   * Observe Largest Contentful Paint
   */
  private observeLCP(): void {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as any;
        this.metrics.lcp = lastEntry.renderTime || lastEntry.loadTime;
        this.reportMetric('LCP', this.metrics.lcp);
      });
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
      this.observers.set('lcp', observer);
    } catch (e) {
      console.warn('LCP monitoring not supported');
    }
  }

  /**
   * Observe First Input Delay
   */
  private observeFID(): void {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          this.metrics.fid = entry.processingStart - entry.startTime;
          this.reportMetric('FID', this.metrics.fid);
        });
      });
      observer.observe({ entryTypes: ['first-input'] });
      this.observers.set('fid', observer);
    } catch (e) {
      console.warn('FID monitoring not supported');
    }
  }

  /**
   * Observe Cumulative Layout Shift
   */
  private observeCLS(): void {
    try {
      let clsValue = 0;
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            this.metrics.cls = clsValue;
            this.reportMetric('CLS', this.metrics.cls);
          }
        });
      });
      observer.observe({ entryTypes: ['layout-shift'] });
      this.observers.set('cls', observer);
    } catch (e) {
      console.warn('CLS monitoring not supported');
    }
  }

  /**
   * Observe resource loading
   */
  private observeResources(): void {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (entry.duration > 1000) {
            console.warn(`Slow resource: ${entry.name} took ${entry.duration}ms`);
          }
        });
      });
      observer.observe({ entryTypes: ['resource'] });
      this.observers.set('resources', observer);
    } catch (e) {
      console.warn('Resource monitoring not supported');
    }
  }

  /**
   * Track Time to First Byte
   */
  private trackTTFB(): void {
    if (typeof window === 'undefined') return;

    const navigationTiming = performance.getEntriesByType('navigation')[0] as any;
    if (navigationTiming) {
      this.metrics.ttfb = navigationTiming.responseStart - navigationTiming.requestStart;
      this.reportMetric('TTFB', this.metrics.ttfb);
    }
  }

  /**
   * Report metric to analytics
   */
  private reportMetric(name: string, value: number): void {
    // Send to analytics service (implement based on your analytics provider)
    if (process.env.NODE_ENV === 'production') {
      // Example: Google Analytics
      // gtag('event', 'web_vitals', { name, value });
      console.log(`[Performance] ${name}: ${value.toFixed(2)}ms`);
    }
  }

  /**
   * Get current metrics
   */
  getMetrics(): Partial<PerformanceMetrics> {
    return { ...this.metrics };
  }

  /**
   * Preload critical resources
   */
  preloadResource(url: string, type: 'script' | 'style' | 'font' | 'image', priority: ResourcePriority = 'high'): void {
    if (typeof document === 'undefined') return;

    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = url;
    link.as = type;
    
    if (priority === 'critical') {
      link.setAttribute('importance', 'high');
    }
    
    document.head.appendChild(link);
  }

  /**
   * Lazy load images with Intersection Observer
   */
  lazyLoadImages(): void {
    if (typeof window === 'undefined') return;

    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          img.src = img.dataset.src || '';
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px' // Start loading 50px before entering viewport
    });

    images.forEach((img) => imageObserver.observe(img));
  }

  /**
   * Prefetch resources during idle time
   */
  prefetchDuringIdle(urls: string[]): void {
    if (typeof window === 'undefined') return;

    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        urls.forEach((url) => {
          const link = document.createElement('link');
          link.rel = 'prefetch';
          link.href = url;
          document.head.appendChild(link);
        });
      });
    }
  }

  /**
   * Optimize bundle loading
   */
  optimizeBundleLoading(): void {
    // Preconnect to critical domains
    const criticalDomains = [
      'https://supabase.co',
      'https://cdn.jsdelivr.net',
      'https://fonts.googleapis.com',
    ];

    criticalDomains.forEach((domain) => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = domain;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });
  }

  /**
   * Clear unused caches
   */
  async clearUnusedCaches(): Promise<void> {
    if (!('caches' in window)) return;

    const cacheWhitelist = ['v1-sapphire-live'];
    const cacheNames = await caches.keys();
    
    await Promise.all(
      cacheNames.map((cacheName) => {
        if (!cacheWhitelist.includes(cacheName)) {
          return caches.delete(cacheName);
        }
      })
    );
  }

  /**
   * Monitor memory usage
   */
  monitorMemory(): void {
    if (typeof window === 'undefined') return;

    const performance = window.performance as any;
    if (performance.memory) {
      const memoryInfo = {
        usedJSHeapSize: performance.memory.usedJSHeapSize,
        totalJSHeapSize: performance.memory.totalJSHeapSize,
        jsHeapSizeLimit: performance.memory.jsHeapSizeLimit,
      };

      const usagePercent = (memoryInfo.usedJSHeapSize / memoryInfo.jsHeapSizeLimit) * 100;
      
      if (usagePercent > 90) {
        console.warn('High memory usage detected:', usagePercent.toFixed(2) + '%');
      }

      return memoryInfo;
    }
  }

  /**
   * Cleanup observers
   */
  cleanup(): void {
    this.observers.forEach((observer) => observer.disconnect());
    this.observers.clear();
  }
}

// React hooks for performance optimization
export function usePerformanceMonitor() {
  const optimizer = PerformanceOptimizer.getInstance();

  useEffect(() => {
    return () => optimizer.cleanup();
  }, []);

  return {
    getMetrics: () => optimizer.getMetrics(),
    preloadResource: optimizer.preloadResource.bind(optimizer),
    lazyLoadImages: optimizer.lazyLoadImages.bind(optimizer),
    monitorMemory: optimizer.monitorMemory.bind(optimizer),
  };
}

// Lazy load component hook
export function useLazyLoad<T>(
  importFunc: () => Promise<{ default: T }>,
  deps: any[] = []
): T | null {
  const [component, setComponent] = useRef<T | null>(null);

  useEffect(() => {
    importFunc().then((module) => {
      setComponent(module.default);
    });
  }, deps);

  return component;
}

// Debounce hook for performance
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useRef<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Throttle hook for performance
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastRun = useRef(Date.now());

  return useCallback(
    ((...args) => {
      const now = Date.now();
      if (now - lastRun.current >= delay) {
        callback(...args);
        lastRun.current = now;
      }
    }) as T,
    [callback, delay]
  );
}

// Export singleton instance
export const performanceOptimizer = PerformanceOptimizer.getInstance();

// Auto-initialize on load
if (typeof window !== 'undefined') {
  performanceOptimizer.optimizeBundleLoading();
  performanceOptimizer.lazyLoadImages();
}
