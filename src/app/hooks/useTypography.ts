/**
 * 🔤 TYPOGRAPHY SYSTEM - CHAMET STYLE
 * Auto-adaptive fonts that fit any screen
 */

import { useState, useEffect } from 'react';
import { useResponsive } from './useResponsive';

export interface TypographyScale {
  xs: string;
  sm: string;
  base: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
  '4xl': string;
  '5xl': string;
  '6xl': string;
  '7xl': string;
}

export interface FluidFontSize {
  min: string;
  max: string;
  clamp: string;
}

export interface TypographyConfig {
  fontSize: TypographyScale;
  lineHeight: Record<keyof TypographyScale, number>;
  letterSpacing: Record<keyof TypographyScale, string>;
  fontWeight: Record<'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black', number>;
  fontFamily: {
    sans: string;
    display: string;
    mono: string;
  };
}

/**
 * Calculate fluid font size using clamp()
 * Auto-scales between min and max based on viewport width
 */
export function calculateFluidFont(
  minSize: number,
  maxSize: number,
  minViewport: number = 320,
  maxViewport: number = 1920
): string {
  // Calculate the slope and intercept for linear interpolation
  const slope = (maxSize - minSize) / (maxViewport - minViewport);
  const yIntercept = minSize - slope * minViewport;
  
  // Create clamp() with viewport-based calculation
  return `clamp(${minSize}px, ${yIntercept.toFixed(2)}px + ${(slope * 100).toFixed(2)}vw, ${maxSize}px)`;
}

/**
 * Main typography hook - provides all font utilities
 */
export function useTypography(): TypographyConfig {
  const { isMobile, isTablet, isDesktop, viewport } = useResponsive();

  // Chamet-style fluid font scales
  const fontSize: TypographyScale = {
    xs: calculateFluidFont(10, 12),      // 10px -> 12px
    sm: calculateFluidFont(12, 14),      // 12px -> 14px
    base: calculateFluidFont(14, 16),    // 14px -> 16px
    lg: calculateFluidFont(16, 18),      // 16px -> 18px
    xl: calculateFluidFont(18, 20),      // 18px -> 20px
    '2xl': calculateFluidFont(20, 24),   // 20px -> 24px
    '3xl': calculateFluidFont(24, 30),   // 24px -> 30px
    '4xl': calculateFluidFont(28, 36),   // 28px -> 36px
    '5xl': calculateFluidFont(32, 48),   // 32px -> 48px
    '6xl': calculateFluidFont(40, 60),   // 40px -> 60px
    '7xl': calculateFluidFont(48, 72)    // 48px -> 72px
  };

  // Optimal line heights for readability
  const lineHeight: Record<keyof TypographyScale, number> = {
    xs: 1.4,
    sm: 1.5,
    base: 1.6,
    lg: 1.6,
    xl: 1.5,
    '2xl': 1.4,
    '3xl': 1.3,
    '4xl': 1.2,
    '5xl': 1.2,
    '6xl': 1.1,
    '7xl': 1.1
  };

  // Letter spacing for better readability (Chamet style)
  const letterSpacing: Record<keyof TypographyScale, string> = {
    xs: '0.01em',
    sm: '0.01em',
    base: '0em',
    lg: '-0.01em',
    xl: '-0.01em',
    '2xl': '-0.02em',
    '3xl': '-0.02em',
    '4xl': '-0.03em',
    '5xl': '-0.03em',
    '6xl': '-0.04em',
    '7xl': '-0.04em'
  };

  // Font weights
  const fontWeight = {
    thin: 100,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900
  };

  // Font families (Chamet uses modern sans-serif)
  const fontFamily = {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    display: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    mono: '"Fira Code", "Courier New", monospace'
  };

  return {
    fontSize,
    lineHeight,
    letterSpacing,
    fontWeight,
    fontFamily
  };
}

/**
 * Get optimal font size for specific use case
 */
export function useOptimalFontSize(type: 'heading' | 'subheading' | 'body' | 'caption' | 'button') {
  const { isMobile, isTablet } = useResponsive();

  const sizes = {
    mobile: {
      heading: calculateFluidFont(24, 32),
      subheading: calculateFluidFont(18, 22),
      body: calculateFluidFont(14, 16),
      caption: calculateFluidFont(12, 13),
      button: calculateFluidFont(14, 15)
    },
    tablet: {
      heading: calculateFluidFont(28, 36),
      subheading: calculateFluidFont(20, 24),
      body: calculateFluidFont(15, 17),
      caption: calculateFluidFont(13, 14),
      button: calculateFluidFont(15, 16)
    },
    desktop: {
      heading: calculateFluidFont(32, 48),
      subheading: calculateFluidFont(22, 28),
      body: calculateFluidFont(16, 18),
      caption: calculateFluidFont(14, 15),
      button: calculateFluidFont(16, 17)
    }
  };

  if (isMobile) return sizes.mobile[type];
  if (isTablet) return sizes.tablet[type];
  return sizes.desktop[type];
}

/**
 * Calculate text truncation based on viewport
 */
export function useTruncate() {
  const { viewport } = useResponsive();

  return {
    // Max characters before truncation
    maxChars: viewport.width < 640 ? 30 : viewport.width < 1024 ? 50 : 80,
    
    // CSS classes for truncation
    singleLine: 'truncate overflow-hidden whitespace-nowrap',
    multiLine: (lines: number) => `line-clamp-${lines} overflow-hidden`,
    
    // Truncate helper function
    truncate: (text: string, maxLength?: number) => {
      const max = maxLength || (viewport.width < 640 ? 30 : 50);
      return text.length > max ? text.slice(0, max) + '...' : text;
    }
  };
}

/**
 * Auto-adjust font size to fit container
 */
export function useFitText(containerWidth: number, text: string, maxSize: number = 48): number {
  const [fontSize, setFontSize] = useState(maxSize);

  useEffect(() => {
    // Estimate text width (rough calculation)
    const estimatedWidth = text.length * fontSize * 0.6;
    
    if (estimatedWidth > containerWidth) {
      const newSize = Math.floor((containerWidth / (text.length * 0.6)) * 0.9);
      setFontSize(Math.min(Math.max(newSize, 12), maxSize));
    }
  }, [containerWidth, text, maxSize]);

  return fontSize;
}

/**
 * Get responsive heading styles (Chamet style)
 */
export function useHeadingStyle(level: 1 | 2 | 3 | 4 | 5 | 6) {
  const { isMobile } = useResponsive();

  const styles = {
    1: {
      fontSize: calculateFluidFont(32, 48),
      fontWeight: 900,
      lineHeight: 1.1,
      letterSpacing: '-0.03em',
      gradient: 'from-purple-200 via-pink-200 to-purple-200'
    },
    2: {
      fontSize: calculateFluidFont(28, 36),
      fontWeight: 800,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
      gradient: 'from-purple-300 via-pink-300 to-purple-300'
    },
    3: {
      fontSize: calculateFluidFont(24, 30),
      fontWeight: 700,
      lineHeight: 1.3,
      letterSpacing: '-0.02em',
      gradient: 'from-purple-300 to-pink-300'
    },
    4: {
      fontSize: calculateFluidFont(20, 24),
      fontWeight: 700,
      lineHeight: 1.4,
      letterSpacing: '-0.01em',
      gradient: 'from-purple-400 to-pink-400'
    },
    5: {
      fontSize: calculateFluidFont(18, 20),
      fontWeight: 600,
      lineHeight: 1.5,
      letterSpacing: '0em',
      gradient: 'from-purple-400 to-pink-400'
    },
    6: {
      fontSize: calculateFluidFont(16, 18),
      fontWeight: 600,
      lineHeight: 1.5,
      letterSpacing: '0em',
      gradient: 'from-purple-400 to-pink-400'
    }
  };

  return styles[level];
}

/**
 * Get responsive body text styles
 */
export function useBodyStyle(variant: 'default' | 'large' | 'small') {
  const styles = {
    default: {
      fontSize: calculateFluidFont(14, 16),
      fontWeight: 400,
      lineHeight: 1.6,
      letterSpacing: '0em'
    },
    large: {
      fontSize: calculateFluidFont(16, 18),
      fontWeight: 400,
      lineHeight: 1.6,
      letterSpacing: '-0.01em'
    },
    small: {
      fontSize: calculateFluidFont(12, 14),
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: '0.01em'
    }
  };

  return styles[variant];
}

/**
 * Text alignment utilities
 */
export function useTextAlign() {
  const { isMobile } = useResponsive();

  return {
    // Auto-center on mobile, left-align on desktop
    responsive: isMobile ? 'text-center' : 'text-left',
    
    // Force alignment
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
    justify: 'text-justify',
    
    // RTL support
    start: 'text-start',
    end: 'text-end'
  };
}

/**
 * Text overflow utilities
 */
export function useTextOverflow() {
  return {
    ellipsis: 'overflow-hidden text-ellipsis whitespace-nowrap',
    clip: 'overflow-hidden',
    wrap: 'break-words',
    noWrap: 'whitespace-nowrap',
    clamp: (lines: number) => ({
      display: '-webkit-box',
      WebkitLineClamp: lines,
      WebkitBoxOrient: 'vertical' as const,
      overflow: 'hidden'
    })
  };
}

/**
 * Get optimal reading width (Chamet style)
 */
export function useReadingWidth() {
  const { isMobile, viewport } = useResponsive();

  // Optimal reading width: 50-75 characters per line
  return {
    narrow: isMobile ? '100%' : 'min(100%, 40ch)',
    normal: isMobile ? '100%' : 'min(100%, 65ch)',
    wide: isMobile ? '100%' : 'min(100%, 80ch)',
    full: '100%'
  };
}

/**
 * Dynamic font sizing based on content length
 */
export function useDynamicFontSize(
  textLength: number,
  baseSize: number = 16,
  minSize: number = 12,
  maxSize: number = 24
): number {
  // Shorter text = larger font, longer text = smaller font
  if (textLength < 10) return maxSize;
  if (textLength < 20) return Math.max(baseSize * 1.25, minSize);
  if (textLength < 40) return baseSize;
  if (textLength < 60) return Math.max(baseSize * 0.875, minSize);
  return minSize;
}

/**
 * Accessibility - ensure minimum font sizes
 */
export function useAccessibleFontSize(size: string | number): string {
  const minSize = 12; // Minimum accessible font size
  
  if (typeof size === 'number') {
    return `${Math.max(size, minSize)}px`;
  }
  
  return size;
}

/**
 * Get font size in pixels from CSS value
 */
export function parseFontSize(cssValue: string): number {
  const match = cssValue.match(/(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 16;
}
