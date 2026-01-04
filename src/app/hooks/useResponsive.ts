/**
 * 📱 RESPONSIVE DESIGN SYSTEM
 * Chamet-style auto-adaptive responsive hooks
 */

import { useState, useEffect } from 'react';

export type DeviceType = 'mobile' | 'tablet' | 'desktop' | 'wide';
export type Orientation = 'portrait' | 'landscape';

interface ViewportSize {
  width: number;
  height: number;
}

interface ResponsiveConfig {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isWide: boolean;
  deviceType: DeviceType;
  orientation: Orientation;
  viewport: ViewportSize;
  isTouchDevice: boolean;
  breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

/**
 * Breakpoints (matching Chamet app style)
 */
const BREAKPOINTS = {
  xs: 0,      // 0-639px    - Small phones
  sm: 640,    // 640-767px  - Large phones
  md: 768,    // 768-1023px - Tablets
  lg: 1024,   // 1024-1279px - Small laptops
  xl: 1280,   // 1280-1535px - Desktops
  '2xl': 1536 // 1536px+    - Large screens
} as const;

/**
 * Main responsive hook - Auto-detects device and viewport
 */
export function useResponsive(): ResponsiveConfig {
  const [viewport, setViewport] = useState<ViewportSize>({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768
  });

  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  const { width, height } = viewport;
  
  // Device detection
  const isMobile = width < BREAKPOINTS.md;
  const isTablet = width >= BREAKPOINTS.md && width < BREAKPOINTS.lg;
  const isDesktop = width >= BREAKPOINTS.lg && width < BREAKPOINTS['2xl'];
  const isWide = width >= BREAKPOINTS['2xl'];
  
  // Device type
  let deviceType: DeviceType = 'desktop';
  if (isMobile) deviceType = 'mobile';
  else if (isTablet) deviceType = 'tablet';
  else if (isWide) deviceType = 'wide';
  
  // Orientation
  const orientation: Orientation = width > height ? 'landscape' : 'portrait';
  
  // Touch detection
  const isTouchDevice = typeof window !== 'undefined' && 
    ('ontouchstart' in window || navigator.maxTouchPoints > 0);
  
  // Current breakpoint
  let breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' = '2xl';
  if (width < BREAKPOINTS.sm) breakpoint = 'xs';
  else if (width < BREAKPOINTS.md) breakpoint = 'sm';
  else if (width < BREAKPOINTS.lg) breakpoint = 'md';
  else if (width < BREAKPOINTS.xl) breakpoint = 'lg';
  else if (width < BREAKPOINTS['2xl']) breakpoint = 'xl';

  return {
    isMobile,
    isTablet,
    isDesktop,
    isWide,
    deviceType,
    orientation,
    viewport,
    isTouchDevice,
    breakpoint
  };
}

/**
 * Get responsive value based on breakpoint
 * 
 * @example
 * const padding = useResponsiveValue({ xs: 2, sm: 3, md: 4, lg: 6 })
 */
export function useResponsiveValue<T>(values: {
  xs?: T;
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
  '2xl'?: T;
}): T | undefined {
  const { breakpoint } = useResponsive();
  
  // Find the appropriate value based on current breakpoint
  const orderedBreakpoints: Array<keyof typeof values> = ['2xl', 'xl', 'lg', 'md', 'sm', 'xs'];
  const currentIndex = orderedBreakpoints.indexOf(breakpoint);
  
  for (let i = currentIndex; i < orderedBreakpoints.length; i++) {
    const bp = orderedBreakpoints[i];
    if (values[bp] !== undefined) {
      return values[bp];
    }
  }
  
  return undefined;
}

/**
 * Get container max width based on viewport
 */
export function useContainerWidth(): string {
  const { deviceType, viewport } = useResponsive();
  
  switch (deviceType) {
    case 'mobile':
      return '100%';
    case 'tablet':
      return 'min(95%, 720px)';
    case 'desktop':
      return 'min(90%, 1200px)';
    case 'wide':
      return 'min(85%, 1400px)';
    default:
      return '100%';
  }
}

/**
 * Get safe area padding (for notch/status bar)
 */
export function useSafeArea() {
  return {
    top: 'env(safe-area-inset-top, 0px)',
    right: 'env(safe-area-inset-right, 0px)',
    bottom: 'env(safe-area-inset-bottom, 0px)',
    left: 'env(safe-area-inset-left, 0px)'
  };
}

/**
 * Check if viewport is in safe height range (not too tall or short)
 */
export function useViewportHeight() {
  const { viewport } = useResponsive();
  
  return {
    height: viewport.height,
    isTall: viewport.height > 900,
    isShort: viewport.height < 600,
    isVeryShort: viewport.height < 500,
    availableHeight: viewport.height - 100, // Minus header/footer
    safeHeight: `min(${viewport.height}px, 100vh)`,
    dynamicHeight: (percentage: number) => `${viewport.height * (percentage / 100)}px`
  };
}

/**
 * Get responsive font sizes (Chamet style)
 */
export function useFontSize() {
  const { deviceType } = useResponsive();
  
  const sizes = {
    mobile: {
      xs: '0.625rem',   // 10px
      sm: '0.75rem',    // 12px
      base: '0.875rem', // 14px
      lg: '1rem',       // 16px
      xl: '1.125rem',   // 18px
      '2xl': '1.25rem', // 20px
      '3xl': '1.5rem',  // 24px
      '4xl': '1.875rem' // 30px
    },
    tablet: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem'
    },
    desktop: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem'
    }
  };
  
  return sizes[deviceType === 'wide' ? 'desktop' : deviceType];
}

/**
 * Get responsive spacing (Chamet style)
 */
export function useSpacing() {
  const { deviceType } = useResponsive();
  
  const spacing = {
    mobile: {
      xs: '0.25rem',  // 4px
      sm: '0.5rem',   // 8px
      md: '0.75rem',  // 12px
      lg: '1rem',     // 16px
      xl: '1.5rem',   // 24px
      '2xl': '2rem'   // 32px
    },
    tablet: {
      xs: '0.375rem',
      sm: '0.625rem',
      md: '1rem',
      lg: '1.25rem',
      xl: '1.75rem',
      '2xl': '2.5rem'
    },
    desktop: {
      xs: '0.5rem',
      sm: '0.75rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
      '2xl': '3rem'
    }
  };
  
  return spacing[deviceType === 'wide' ? 'desktop' : deviceType];
}

/**
 * Detect if user prefers reduced motion
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);

    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReducedMotion;
}

/**
 * Get responsive grid columns
 */
export function useGridColumns(config: {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
}): number {
  const { breakpoint } = useResponsive();
  
  const columns = {
    xs: config.xs || 1,
    sm: config.sm || config.xs || 2,
    md: config.md || config.sm || 3,
    lg: config.lg || config.md || 4,
    xl: config.xl || config.lg || 4,
    '2xl': config.xl || 4
  };
  
  return columns[breakpoint];
}

/**
 * Get Chamet-style card sizing
 */
export function useCardSize() {
  const { deviceType, viewport } = useResponsive();
  
  return {
    mobile: {
      width: viewport.width - 32, // Full width minus padding
      maxWidth: '100%',
      padding: '1rem',
      borderRadius: '0.75rem'
    },
    tablet: {
      width: 'auto',
      maxWidth: '90%',
      padding: '1.25rem',
      borderRadius: '1rem'
    },
    desktop: {
      width: 'auto',
      maxWidth: '85%',
      padding: '1.5rem',
      borderRadius: '1.25rem'
    }
  }[deviceType === 'wide' ? 'desktop' : deviceType];
}
