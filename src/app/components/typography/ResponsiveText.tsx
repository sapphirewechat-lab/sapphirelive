/**
 * 🔤 RESPONSIVE TEXT COMPONENTS
 * Chamet-style auto-adaptive typography
 */

import React, { ReactNode } from 'react';
import { useTypography, useHeadingStyle, useBodyStyle, useTextAlign, useTextOverflow } from '../../hooks/useTypography';
import { useResponsive } from '../../hooks/useResponsive';

interface BaseTextProps {
  children: ReactNode;
  className?: string;
  gradient?: boolean;
  truncate?: boolean;
  lines?: number;
  align?: 'left' | 'center' | 'right' | 'justify' | 'start' | 'end' | 'responsive';
  weight?: 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
  color?: string;
  glow?: boolean;
  animate?: boolean;
}

/**
 * Responsive Heading Component
 * Auto-scales font size based on device
 */
interface HeadingProps extends BaseTextProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export function ResponsiveHeading({
  children,
  level = 1,
  as,
  className = '',
  gradient = true,
  truncate = false,
  lines,
  align = 'responsive',
  weight,
  color,
  glow = false,
  animate = false
}: HeadingProps) {
  const style = useHeadingStyle(level);
  const textAlign = useTextAlign();
  const overflow = useTextOverflow();
  const typography = useTypography();

  const Tag = as || `h${level}` as keyof JSX.IntrinsicElements;

  const alignClass = align === 'responsive' ? textAlign.responsive : textAlign[align];
  const truncateClass = truncate ? overflow.ellipsis : '';
  const gradientClass = gradient
    ? `bg-gradient-to-r ${style.gradient} bg-clip-text text-transparent`
    : color || 'text-white';
  const glowClass = glow ? 'drop-shadow-lg' : '';
  const animateClass = animate ? 'transition-all duration-300 ease-out' : '';
  const weightValue = weight ? typography.fontWeight[weight] : style.fontWeight;

  const inlineStyle = {
    fontSize: style.fontSize,
    fontWeight: weightValue,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
    ...(lines ? overflow.clamp(lines) : {})
  };

  return (
    <Tag
      className={`font-display ${alignClass} ${truncateClass} ${gradientClass} ${glowClass} ${animateClass} ${className}`}
      style={inlineStyle}
    >
      {children}
    </Tag>
  );
}

/**
 * Responsive Body Text Component
 */
interface BodyTextProps extends BaseTextProps {
  variant?: 'default' | 'large' | 'small';
  muted?: boolean;
}

export function ResponsiveBodyText({
  children,
  variant = 'default',
  className = '',
  truncate = false,
  lines,
  align = 'left',
  weight = 'normal',
  color,
  muted = false,
  glow = false,
  animate = false
}: BodyTextProps) {
  const style = useBodyStyle(variant);
  const textAlign = useTextAlign();
  const overflow = useTextOverflow();
  const typography = useTypography();

  const alignClass = align === 'responsive' ? textAlign.responsive : textAlign[align];
  const truncateClass = truncate ? overflow.ellipsis : '';
  const colorClass = color || (muted ? 'text-gray-400' : 'text-white');
  const glowClass = glow ? 'drop-shadow-md' : '';
  const animateClass = animate ? 'transition-all duration-300 ease-out' : '';

  const inlineStyle = {
    fontSize: style.fontSize,
    fontWeight: typography.fontWeight[weight],
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
    ...(lines ? overflow.clamp(lines) : {})
  };

  return (
    <p
      className={`${alignClass} ${truncateClass} ${colorClass} ${glowClass} ${animateClass} ${className}`}
      style={inlineStyle}
    >
      {children}
    </p>
  );
}

/**
 * Responsive Label Component
 */
interface LabelProps extends BaseTextProps {
  uppercase?: boolean;
  bold?: boolean;
}

export function ResponsiveLabel({
  children,
  className = '',
  uppercase = false,
  bold = false,
  color,
  weight = 'medium',
  align = 'left'
}: LabelProps) {
  const typography = useTypography();
  const textAlign = useTextAlign();

  const alignClass = align === 'responsive' ? textAlign.responsive : textAlign[align];
  const uppercaseClass = uppercase ? 'uppercase' : '';
  const colorClass = color || 'text-gray-300';
  const fontWeight = bold ? typography.fontWeight.bold : typography.fontWeight[weight];

  return (
    <label
      className={`${alignClass} ${uppercaseClass} ${colorClass} tracking-wide ${className}`}
      style={{
        fontSize: typography.fontSize.sm,
        fontWeight,
        lineHeight: typography.lineHeight.sm,
        letterSpacing: uppercase ? '0.05em' : typography.letterSpacing.sm
      }}
    >
      {children}
    </label>
  );
}

/**
 * Responsive Caption/Small Text Component
 */
interface CaptionProps extends BaseTextProps {
  muted?: boolean;
}

export function ResponsiveCaption({
  children,
  className = '',
  muted = true,
  color,
  align = 'left',
  weight = 'normal',
  truncate = false
}: CaptionProps) {
  const typography = useTypography();
  const textAlign = useTextAlign();
  const overflow = useTextOverflow();

  const alignClass = align === 'responsive' ? textAlign.responsive : textAlign[align];
  const truncateClass = truncate ? overflow.ellipsis : '';
  const colorClass = color || (muted ? 'text-gray-500' : 'text-gray-300');

  return (
    <span
      className={`${alignClass} ${truncateClass} ${colorClass} ${className}`}
      style={{
        fontSize: typography.fontSize.xs,
        fontWeight: typography.fontWeight[weight],
        lineHeight: typography.lineHeight.xs,
        letterSpacing: typography.letterSpacing.xs
      }}
    >
      {children}
    </span>
  );
}

/**
 * Responsive Display Text (Large Hero Text)
 */
interface DisplayTextProps extends BaseTextProps {
  size?: 'md' | 'lg' | 'xl';
}

export function ResponsiveDisplayText({
  children,
  size = 'lg',
  className = '',
  gradient = true,
  align = 'center',
  weight = 'black',
  glow = true,
  animate = true
}: DisplayTextProps) {
  const typography = useTypography();
  const textAlign = useTextAlign();
  const { isMobile } = useResponsive();

  const fontSizes = {
    md: typography.fontSize['4xl'],
    lg: typography.fontSize['5xl'],
    xl: typography.fontSize['6xl']
  };

  const alignClass = align === 'responsive' ? textAlign.responsive : textAlign[align];
  const gradientClass = gradient
    ? 'bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent'
    : 'text-white';
  const glowClass = glow ? 'drop-shadow-2xl' : '';
  const animateClass = animate ? 'transition-all duration-500 ease-out' : '';

  return (
    <h1
      className={`font-display ${alignClass} ${gradientClass} ${glowClass} ${animateClass} ${className}`}
      style={{
        fontSize: fontSizes[size],
        fontWeight: typography.fontWeight[weight],
        lineHeight: 1.1,
        letterSpacing: '-0.04em'
      }}
    >
      {children}
    </h1>
  );
}

/**
 * Gradient Text Component (Chamet style)
 */
interface GradientTextProps {
  children: ReactNode;
  from?: string;
  via?: string;
  to?: string;
  className?: string;
  animate?: boolean;
}

export function GradientText({
  children,
  from = 'purple-400',
  via = 'pink-400',
  to = 'purple-400',
  className = '',
  animate = false
}: GradientTextProps) {
  const animateClass = animate ? 'bg-animate' : '';

  return (
    <span
      className={`bg-gradient-to-r from-${from} ${via ? `via-${via}` : ''} to-${to} bg-clip-text text-transparent ${animateClass} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Truncated Text with Tooltip (auto-fits)
 */
interface TruncatedTextProps {
  children: string;
  maxLength?: number;
  showTooltip?: boolean;
  className?: string;
}

export function TruncatedText({
  children,
  maxLength,
  showTooltip = true,
  className = ''
}: TruncatedTextProps) {
  const { viewport } = useResponsive();
  const overflow = useTextOverflow();

  const defaultMaxLength = viewport.width < 640 ? 30 : viewport.width < 1024 ? 50 : 80;
  const max = maxLength || defaultMaxLength;
  const isTruncated = children.length > max;
  const displayText = isTruncated ? children.slice(0, max) + '...' : children;

  return (
    <span
      className={`${overflow.ellipsis} ${className}`}
      title={showTooltip && isTruncated ? children : undefined}
    >
      {displayText}
    </span>
  );
}

/**
 * Auto-fit Text (scales to fit container)
 */
interface AutoFitTextProps {
  children: string;
  maxSize?: number;
  minSize?: number;
  className?: string;
}

export function AutoFitText({
  children,
  maxSize = 48,
  minSize = 12,
  className = ''
}: AutoFitTextProps) {
  const [fontSize, setFontSize] = React.useState(maxSize);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      const estimatedWidth = children.length * fontSize * 0.6;
      
      if (estimatedWidth > containerWidth) {
        const newSize = Math.floor((containerWidth / (children.length * 0.6)) * 0.9);
        setFontSize(Math.min(Math.max(newSize, minSize), maxSize));
      }
    }
  }, [children, fontSize, maxSize, minSize]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <span style={{ fontSize: `${fontSize}px` }}>
        {children}
      </span>
    </div>
  );
}

/**
 * Reading Width Container (optimal line length)
 */
interface ReadingWidthProps {
  children: ReactNode;
  width?: 'narrow' | 'normal' | 'wide' | 'full';
  className?: string;
}

export function ReadingWidth({
  children,
  width = 'normal',
  className = ''
}: ReadingWidthProps) {
  const { isMobile } = useResponsive();

  const widths = {
    narrow: isMobile ? '100%' : 'min(100%, 40ch)',
    normal: isMobile ? '100%' : 'min(100%, 65ch)',
    wide: isMobile ? '100%' : 'min(100%, 80ch)',
    full: '100%'
  };

  return (
    <div className={className} style={{ maxWidth: widths[width] }}>
      {children}
    </div>
  );
}

/**
 * Animated Counter Text
 */
interface CounterTextProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  decimals?: number;
}

export function CounterText({
  value,
  duration = 1000,
  prefix = '',
  suffix = '',
  className = '',
  decimals = 0
}: CounterTextProps) {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const startValue = count;
    const endValue = value;
    const startTime = Date.now();
    let animationFrame: number;

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Use easing function
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(startValue + (endValue - startValue) * eased);

      if (progress < 1) {
        // Throttle to ~30fps instead of 60fps to reduce violations
        setTimeout(() => {
          animationFrame = requestAnimationFrame(animate);
        }, 33); // ~30fps
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return (
    <span className={className}>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/**
 * Highlight Text (search highlighting)
 */
interface HighlightTextProps {
  text: string;
  highlight: string;
  className?: string;
  highlightClassName?: string;
}

export function HighlightText({
  text,
  highlight,
  className = '',
  highlightClassName = 'bg-yellow-500/30 text-yellow-200'
}: HighlightTextProps) {
  if (!highlight.trim()) {
    return <span className={className}>{text}</span>;
  }

  const regex = new RegExp(`(${highlight})`, 'gi');
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <mark key={index} className={highlightClassName}>
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </span>
  );
}