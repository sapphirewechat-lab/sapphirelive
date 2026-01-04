/**
 * 📱 RESPONSIVE CONTAINER COMPONENT
 * Chamet-style auto-adaptive container
 */

import React from 'react';
import { useResponsive, useViewportHeight } from '../../hooks/useResponsive';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  noPadding?: boolean;
  noOverflow?: boolean;
  centerContent?: boolean;
  fillHeight?: boolean;
}

/**
 * Responsive container that adapts to all screen sizes
 */
export function ResponsiveContainer({
  children,
  className = '',
  maxWidth = 'full',
  noPadding = false,
  noOverflow = true,
  centerContent = false,
  fillHeight = false
}: ResponsiveContainerProps) {
  const { isMobile, isTablet, deviceType } = useResponsive();
  const { safeHeight } = useViewportHeight();

  const maxWidthClasses = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full'
  };

  const paddingClasses = noPadding ? '' : isMobile ? 'px-3 py-3' : isTablet ? 'px-4 py-4' : 'px-6 py-6';
  const overflowClasses = noOverflow ? 'overflow-hidden' : 'overflow-auto';
  const heightClasses = fillHeight ? 'h-full min-h-screen' : 'min-h-0';
  const centerClasses = centerContent ? 'flex items-center justify-center' : '';

  return (
    <div 
      className={`
        w-full
        ${maxWidthClasses[maxWidth]}
        ${paddingClasses}
        ${overflowClasses}
        ${heightClasses}
        ${centerClasses}
        mx-auto
        ${className}
      `}
      style={{
        maxHeight: fillHeight ? safeHeight : undefined
      }}
    >
      {children}
    </div>
  );
}

/**
 * Responsive grid container
 */
interface ResponsiveGridProps {
  children: React.ReactNode;
  cols?: { xs?: number; sm?: number; md?: number; lg?: number; xl?: number };
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ResponsiveGrid({ 
  children, 
  cols = { xs: 1, sm: 2, md: 3, lg: 4 },
  gap = 'md',
  className = ''
}: ResponsiveGridProps) {
  const { breakpoint } = useResponsive();

  const gapClasses = {
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6'
  };

  const gridColsClasses = {
    xs: cols.xs ? `grid-cols-${cols.xs}` : 'grid-cols-1',
    sm: cols.sm ? `sm:grid-cols-${cols.sm}` : '',
    md: cols.md ? `md:grid-cols-${cols.md}` : '',
    lg: cols.lg ? `lg:grid-cols-${cols.lg}` : '',
    xl: cols.xl ? `xl:grid-cols-${cols.xl}` : ''
  };

  return (
    <div className={`
      grid
      ${gridColsClasses.xs}
      ${gridColsClasses.sm}
      ${gridColsClasses.md}
      ${gridColsClasses.lg}
      ${gridColsClasses.xl}
      ${gapClasses[gap]}
      ${className}
    `}>
      {children}
    </div>
  );
}

/**
 * Responsive stack (vertical/horizontal based on device)
 */
interface ResponsiveStackProps {
  children: React.ReactNode;
  direction?: 'vertical' | 'horizontal' | 'responsive';
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ResponsiveStack({
  children,
  direction = 'responsive',
  gap = 'md',
  className = ''
}: ResponsiveStackProps) {
  const { isMobile } = useResponsive();

  const gapClasses = {
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6'
  };

  const directionClass = 
    direction === 'vertical' ? 'flex-col' :
    direction === 'horizontal' ? 'flex-row' :
    isMobile ? 'flex-col' : 'flex-row';

  return (
    <div className={`flex ${directionClass} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
}

/**
 * Responsive card with Chamet-style design
 */
interface ResponsiveCardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  glassEffect?: boolean;
  darkMode?: boolean;
}

export function ResponsiveCard({
  children,
  className = '',
  noPadding = false,
  glassEffect = false,
  darkMode = true
}: ResponsiveCardProps) {
  const { isMobile, isTablet } = useResponsive();

  const paddingClass = noPadding ? '' : isMobile ? 'p-3' : isTablet ? 'p-4' : 'p-6';
  const borderRadiusClass = isMobile ? 'rounded-xl' : 'rounded-2xl';
  
  const backgroundClass = glassEffect
    ? 'bg-white/10 backdrop-blur-lg border border-white/20'
    : darkMode
    ? 'bg-gray-800/90 border border-gray-700/50'
    : 'bg-white border border-gray-200';

  return (
    <div className={`
      ${backgroundClass}
      ${borderRadiusClass}
      ${paddingClass}
      shadow-lg
      transition-all
      duration-300
      ${className}
    `}>
      {children}
    </div>
  );
}

/**
 * Responsive scrollable area
 */
interface ResponsiveScrollAreaProps {
  children: React.ReactNode;
  maxHeight?: string | number;
  className?: string;
  horizontal?: boolean;
}

export function ResponsiveScrollArea({
  children,
  maxHeight,
  className = '',
  horizontal = false
}: ResponsiveScrollAreaProps) {
  const { viewport } = useResponsive();

  const scrollClass = horizontal 
    ? 'overflow-x-auto overflow-y-hidden'
    : 'overflow-y-auto overflow-x-hidden';

  const maxHeightValue = maxHeight || `${viewport.height - 200}px`;

  return (
    <div 
      className={`
        ${scrollClass}
        scrollbar-thin
        scrollbar-thumb-purple-500
        scrollbar-track-gray-800
        ${className}
      `}
      style={{ maxHeight: maxHeightValue }}
    >
      {children}
    </div>
  );
}

/**
 * Responsive flex layout
 */
interface ResponsiveFlexProps {
  children: React.ReactNode;
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  align?: 'start' | 'center' | 'end' | 'stretch';
  wrap?: boolean;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ResponsiveFlex({
  children,
  justify = 'start',
  align = 'start',
  wrap = false,
  gap = 'md',
  className = ''
}: ResponsiveFlexProps) {
  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around'
  };

  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch'
  };

  const gapClasses = {
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6'
  };

  return (
    <div className={`
      flex
      ${justifyClasses[justify]}
      ${alignClasses[align]}
      ${wrap ? 'flex-wrap' : ''}
      ${gapClasses[gap]}
      ${className}
    `}>
      {children}
    </div>
  );
}
