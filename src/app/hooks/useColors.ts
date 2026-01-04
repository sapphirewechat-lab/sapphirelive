/**
 * 🎨 RESPONSIVE COLOR SYSTEM - CHAMET STYLE
 * Auto-adaptive colors that match device and theme
 */

import { useState, useEffect, useMemo } from 'react';
import { useResponsive } from './useResponsive';

export interface ColorPalette {
  // Primary brand colors (Purple-Pink gradient)
  primary: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
    950: string;
  };
  
  // Secondary/accent colors (Pink)
  secondary: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
    950: string;
  };
  
  // Background colors (Dark theme)
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    elevated: string;
    overlay: string;
  };
  
  // Text colors
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    disabled: string;
    inverse: string;
  };
  
  // Status colors
  status: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  
  // Surface colors
  surface: {
    base: string;
    elevated: string;
    overlay: string;
    card: string;
  };
  
  // Border colors
  border: {
    light: string;
    medium: string;
    strong: string;
    focus: string;
  };
  
  // Gradient presets
  gradients: {
    primary: string;
    secondary: string;
    accent: string;
    danger: string;
    success: string;
    premium: string;
    live: string;
  };
}

/**
 * Chamet-style color palette (Dark Purple/Pink theme)
 */
export const chametColorPalette: ColorPalette = {
  primary: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',
    600: '#9333ea',
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#581c87',
    950: '#3b0764'
  },
  
  secondary: {
    50: '#fdf2f8',
    100: '#fce7f3',
    200: '#fbcfe8',
    300: '#f9a8d4',
    400: '#f472b6',
    500: '#ec4899',
    600: '#db2777',
    700: '#be185d',
    800: '#9d174d',
    900: '#831843',
    950: '#500724'
  },
  
  background: {
    primary: '#0f0a1e',      // Deep purple-black
    secondary: '#1a1331',     // Dark purple
    tertiary: '#2d1f47',      // Medium purple
    elevated: '#3d2d5f',      // Elevated purple
    overlay: 'rgba(15, 10, 30, 0.95)'
  },
  
  text: {
    primary: '#ffffff',
    secondary: '#e9d5ff',
    tertiary: '#c084fc',
    disabled: '#6b21a8',
    inverse: '#0f0a1e'
  },
  
  status: {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6'
  },
  
  surface: {
    base: '#1a1331',
    elevated: '#2d1f47',
    overlay: 'rgba(45, 31, 71, 0.9)',
    card: 'rgba(61, 45, 95, 0.5)'
  },
  
  border: {
    light: 'rgba(168, 85, 247, 0.1)',
    medium: 'rgba(168, 85, 247, 0.3)',
    strong: 'rgba(168, 85, 247, 0.5)',
    focus: 'rgba(168, 85, 247, 0.8)'
  },
  
  gradients: {
    primary: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    secondary: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
    accent: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #ec4899 100%)',
    danger: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
    success: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    premium: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
    live: 'linear-gradient(90deg, #ef4444 0%, #ec4899 50%, #a855f7 100%)'
  }
};

/**
 * Main color hook - provides adaptive colors
 */
export function useColors(): ColorPalette & {
  isDarkMode: boolean;
  opacity: (color: string, opacity: number) => string;
  lighten: (color: string, amount: number) => string;
  darken: (color: string, amount: number) => string;
  gradient: (from: string, to: string, angle?: number) => string;
  rgba: (hex: string, alpha: number) => string;
} {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Auto-detect system dark mode
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Device-specific adjustments
  const adjustedPalette = useMemo(() => {
    if (isMobile) {
      // Slightly brighter on mobile for outdoor viewing
      return {
        ...chametColorPalette,
        background: {
          ...chametColorPalette.background,
          primary: '#12091f' // Slightly lighter
        }
      };
    }
    
    return chametColorPalette;
  }, [isMobile]);

  // Color utility functions
  const opacity = (color: string, opacity: number): string => {
    if (color.startsWith('rgba')) return color;
    if (color.startsWith('rgb')) {
      return color.replace('rgb', 'rgba').replace(')', `, ${opacity})`);
    }
    return `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;
  };

  const rgba = (hex: string, alpha: number): string => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const lighten = (color: string, amount: number): string => {
    // Simple lighten by increasing RGB values
    return color; // Simplified - you can implement full HSL conversion
  };

  const darken = (color: string, amount: number): string => {
    return color; // Simplified
  };

  const gradient = (from: string, to: string, angle: number = 135): string => {
    return `linear-gradient(${angle}deg, ${from} 0%, ${to} 100%)`;
  };

  return {
    ...adjustedPalette,
    isDarkMode,
    opacity,
    lighten,
    darken,
    gradient,
    rgba
  };
}

/**
 * Get color for specific UI element
 */
export function useUIColor(element: 'button' | 'card' | 'input' | 'badge' | 'alert') {
  const colors = useColors();
  
  const uiColors = {
    button: {
      primary: {
        bg: colors.gradients.primary,
        text: colors.text.primary,
        hover: colors.primary[500],
        active: colors.primary[600]
      },
      secondary: {
        bg: colors.surface.elevated,
        text: colors.text.secondary,
        hover: colors.surface.card,
        active: colors.primary[900]
      },
      danger: {
        bg: colors.gradients.danger,
        text: colors.text.primary,
        hover: colors.status.error,
        active: '#b91c1c'
      },
      ghost: {
        bg: 'transparent',
        text: colors.text.secondary,
        hover: colors.surface.elevated,
        active: colors.surface.card
      }
    },
    
    card: {
      bg: colors.surface.card,
      border: colors.border.medium,
      shadow: `0 4px 24px ${colors.rgba(colors.primary[950], 0.5)}`
    },
    
    input: {
      bg: colors.surface.elevated,
      text: colors.text.primary,
      placeholder: colors.text.tertiary,
      border: colors.border.medium,
      focus: colors.border.focus
    },
    
    badge: {
      primary: {
        bg: colors.rgba(colors.primary[500], 0.2),
        text: colors.primary[300],
        border: colors.rgba(colors.primary[500], 0.4)
      },
      success: {
        bg: colors.rgba(colors.status.success, 0.2),
        text: '#6ee7b7',
        border: colors.rgba(colors.status.success, 0.4)
      },
      warning: {
        bg: colors.rgba(colors.status.warning, 0.2),
        text: '#fcd34d',
        border: colors.rgba(colors.status.warning, 0.4)
      },
      error: {
        bg: colors.rgba(colors.status.error, 0.2),
        text: '#fca5a5',
        border: colors.rgba(colors.status.error, 0.4)
      }
    },
    
    alert: {
      info: {
        bg: colors.rgba(colors.status.info, 0.1),
        text: '#93c5fd',
        border: colors.rgba(colors.status.info, 0.3),
        icon: colors.status.info
      },
      success: {
        bg: colors.rgba(colors.status.success, 0.1),
        text: '#6ee7b7',
        border: colors.rgba(colors.status.success, 0.3),
        icon: colors.status.success
      },
      warning: {
        bg: colors.rgba(colors.status.warning, 0.1),
        text: '#fcd34d',
        border: colors.rgba(colors.status.warning, 0.3),
        icon: colors.status.warning
      },
      error: {
        bg: colors.rgba(colors.status.error, 0.1),
        text: '#fca5a5',
        border: colors.rgba(colors.status.error, 0.3),
        icon: colors.status.error
      }
    }
  };
  
  return uiColors[element];
}

/**
 * Responsive color classes based on device
 */
export function useResponsiveColorClasses() {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const colors = useColors();

  return {
    // Background classes
    bgPrimary: isMobile 
      ? 'bg-[#12091f]' 
      : 'bg-[#0f0a1e]',
    
    bgSecondary: 'bg-[#1a1331]',
    bgTertiary: 'bg-[#2d1f47]',
    
    // Text classes
    textPrimary: 'text-white',
    textSecondary: 'text-purple-200',
    textTertiary: 'text-purple-400',
    
    // Border classes
    borderLight: 'border-purple-500/10',
    borderMedium: 'border-purple-500/30',
    borderStrong: 'border-purple-500/50',
    
    // Gradient classes
    gradientPrimary: 'bg-gradient-to-br from-purple-500 to-pink-500',
    gradientSecondary: 'bg-gradient-to-br from-pink-500 to-pink-400',
    gradientAccent: 'bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500',
    
    // Shadow classes (stronger on mobile for visibility)
    shadowSm: isMobile ? 'shadow-md' : 'shadow-sm',
    shadowMd: isMobile ? 'shadow-lg' : 'shadow-md',
    shadowLg: isMobile ? 'shadow-xl' : 'shadow-lg',
    shadowXl: isMobile ? 'shadow-2xl' : 'shadow-xl'
  };
}

/**
 * Get adaptive opacity based on device
 */
export function useAdaptiveOpacity() {
  const { isMobile } = useResponsive();

  return {
    overlay: isMobile ? 0.95 : 0.9,
    card: isMobile ? 0.6 : 0.5,
    disabled: 0.4,
    subtle: 0.1,
    medium: 0.3,
    strong: 0.7
  };
}

/**
 * Color theme provider values
 */
export interface ColorTheme {
  mode: 'dark' | 'light';
  palette: ColorPalette;
  setMode: (mode: 'dark' | 'light') => void;
  toggleMode: () => void;
}

/**
 * Hook for theme mode management
 */
export function useColorTheme(): ColorTheme {
  const [mode, setMode] = useState<'dark' | 'light'>('dark');
  const colors = useColors();

  const toggleMode = () => {
    setMode(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return {
    mode,
    palette: chametColorPalette,
    setMode,
    toggleMode
  };
}

/**
 * Get color for live stream status
 */
export function useLiveStreamColors() {
  const colors = useColors();

  return {
    live: {
      bg: colors.gradients.live,
      text: colors.text.primary,
      pulse: colors.status.error,
      glow: `0 0 20px ${colors.rgba(colors.status.error, 0.6)}`
    },
    offline: {
      bg: colors.surface.elevated,
      text: colors.text.tertiary,
      border: colors.border.medium
    },
    scheduled: {
      bg: colors.rgba(colors.status.warning, 0.2),
      text: colors.status.warning,
      border: colors.rgba(colors.status.warning, 0.4)
    }
  };
}

/**
 * Dynamic color based on value
 */
export function useValueColor(value: number, thresholds: { low: number; medium: number; high: number }) {
  const colors = useColors();

  if (value < thresholds.low) return colors.status.error;
  if (value < thresholds.medium) return colors.status.warning;
  if (value < thresholds.high) return colors.status.info;
  return colors.status.success;
}

/**
 * Get glassmorphism styles
 */
export function useGlassmorphism() {
  const colors = useColors();
  const { isMobile } = useResponsive();

  return {
    light: {
      background: colors.rgba(colors.surface.base, isMobile ? 0.3 : 0.2),
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      border: `1px solid ${colors.border.light}`
    },
    medium: {
      background: colors.rgba(colors.surface.elevated, isMobile ? 0.5 : 0.4),
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: `1px solid ${colors.border.medium}`
    },
    strong: {
      background: colors.rgba(colors.surface.elevated, isMobile ? 0.7 : 0.6),
      backdropFilter: 'blur(32px)',
      WebkitBackdropFilter: 'blur(32px)',
      border: `1px solid ${colors.border.strong}`
    }
  };
}
