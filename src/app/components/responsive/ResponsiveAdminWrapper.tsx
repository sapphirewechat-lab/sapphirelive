/**
 * 📱 RESPONSIVE ADMIN WRAPPER
 * Auto-fits all admin pages to mobile/tablet/desktop
 * Applies Chamet-style colors and responsive fonts
 */

import React, { ReactNode } from 'react';
import { useResponsive } from '../../hooks/useResponsive';
import { useColors } from '../../hooks/useColors';
import { ResponsiveHeading, ResponsiveBodyText } from '../typography/ResponsiveText';
import { ChevronLeft, Menu } from 'lucide-react';
import { Button } from '../ui/button';

interface ResponsiveAdminWrapperProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  actions?: ReactNode;
  className?: string;
}

export function ResponsiveAdminWrapper({
  children,
  title,
  subtitle,
  onBack,
  actions,
  className = ''
}: ResponsiveAdminWrapperProps) {
  const { isMobile, isTablet, isDesktop, viewport } = useResponsive();
  const colors = useColors();

  return (
    <div 
      className={`w-full h-full flex flex-col ${className}`}
      style={{
        background: colors.background.primary,
        color: colors.text.primary
      }}
    >
      {/* Header */}
      <div 
        className={`
          ${isMobile ? 'p-4' : 'p-6'}
          border-b
          flex-shrink-0
        `}
        style={{
          borderColor: colors.border.medium,
          background: colors.surface.base
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {onBack && isMobile && (
              <Button 
                variant="ghost" 
                size="icon"
                onClick={onBack}
                className="flex-shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
            )}
            
            <div className="flex-1 min-w-0">
              <ResponsiveHeading 
                level={isMobile ? 4 : 3} 
                gradient
                truncate
                className="mb-1"
              >
                {title}
              </ResponsiveHeading>
              {subtitle && (
                <ResponsiveBodyText 
                  variant="small" 
                  muted 
                  truncate
                >
                  {subtitle}
                </ResponsiveBodyText>
              )}
            </div>
          </div>

          {actions && (
            <div className={`flex items-center gap-2 flex-shrink-0 ${isMobile ? 'ml-2' : 'ml-4'}`}>
              {actions}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className={`
          ${isMobile ? 'p-3' : isTablet ? 'p-5' : 'p-6'}
          max-w-full
        `}>
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Responsive Card Component for Admin Pages
 */
interface ResponsiveCardProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function ResponsiveCard({
  children,
  title,
  subtitle,
  actions,
  className = '',
  noPadding = false
}: ResponsiveCardProps) {
  const { isMobile, isTablet } = useResponsive();
  const colors = useColors();

  return (
    <div 
      className={`
        rounded-xl border
        ${className}
      `}
      style={{
        background: colors.surface.card,
        borderColor: colors.border.medium
      }}
    >
      {(title || actions) && (
        <div 
          className={`
            ${isMobile ? 'p-4' : 'p-5'}
            ${!noPadding && 'border-b'}
          `}
          style={{
            borderColor: colors.border.light
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              {title && (
                <ResponsiveHeading 
                  level={isMobile ? 5 : 4} 
                  gradient={false}
                  color="text-white"
                  truncate
                  className="mb-1"
                >
                  {title}
                </ResponsiveHeading>
              )}
              {subtitle && (
                <ResponsiveBodyText 
                  variant="small" 
                  muted
                  truncate
                >
                  {subtitle}
                </ResponsiveBodyText>
              )}
            </div>
            {actions && (
              <div className="flex-shrink-0 ml-4">
                {actions}
              </div>
            )}
          </div>
        </div>
      )}
      <div className={noPadding ? '' : isMobile ? 'p-4' : 'p-5'}>
        {children}
      </div>
    </div>
  );
}

/**
 * Responsive Grid for Admin Pages
 */
interface ResponsiveGridProps {
  children: ReactNode;
  cols?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ResponsiveGrid({
  children,
  cols = 3,
  gap = 'md',
  className = ''
}: ResponsiveGridProps) {
  const { isMobile, isTablet } = useResponsive();

  const gapClasses = {
    sm: isMobile ? 'gap-2' : 'gap-3',
    md: isMobile ? 'gap-3' : 'gap-4',
    lg: isMobile ? 'gap-4' : 'gap-6'
  };

  const colClasses = {
    mobile: 'grid-cols-1',
    tablet: cols >= 3 ? 'sm:grid-cols-2' : `sm:grid-cols-${cols}`,
    desktop: `lg:grid-cols-${cols}`
  };

  return (
    <div className={`
      grid
      ${colClasses.mobile}
      ${colClasses.tablet}
      ${colClasses.desktop}
      ${gapClasses[gap]}
      ${className}
    `}>
      {children}
    </div>
  );
}

/**
 * Responsive Stat Card for Admin Dashboards
 */
interface ResponsiveStatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  gradient?: boolean;
}

export function ResponsiveStatCard({
  label,
  value,
  icon,
  trend,
  gradient = true
}: ResponsiveStatCardProps) {
  const { isMobile } = useResponsive();
  const colors = useColors();

  return (
    <ResponsiveCard className={`
      ${gradient ? 'bg-gradient-to-br from-purple-600/20 to-pink-600/20' : ''}
    `}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <ResponsiveBodyText variant="small" muted className="mb-2">
            {label}
          </ResponsiveBodyText>
          <ResponsiveHeading 
            level={isMobile ? 3 : 2} 
            gradient={gradient}
            className="mb-2"
          >
            {value}
          </ResponsiveHeading>
          {trend && (
            <div className={`
              inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold
              ${trend.isPositive 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
              }
            `}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </div>
          )}
        </div>
        {icon && (
          <div 
            className={`
              ${isMobile ? 'w-10 h-10' : 'w-12 h-12'}
              rounded-xl flex items-center justify-center
            `}
            style={{
              background: colors.surface.elevated
            }}
          >
            {icon}
          </div>
        )}
      </div>
    </ResponsiveCard>
  );
}

/**
 * Responsive Table Wrapper
 */
interface ResponsiveTableProps {
  children: ReactNode;
  headers: string[];
  className?: string;
}

export function ResponsiveTable({
  children,
  headers,
  className = ''
}: ResponsiveTableProps) {
  const { isMobile } = useResponsive();
  const colors = useColors();

  if (isMobile) {
    // Mobile: Stack view
    return (
      <div className={`space-y-3 ${className}`}>
        {children}
      </div>
    );
  }

  // Desktop: Table view
  return (
    <div className="overflow-x-auto">
      <table className={`w-full ${className}`}>
        <thead>
          <tr style={{ borderBottom: `2px solid ${colors.border.medium}` }}>
            {headers.map((header, index) => (
              <th 
                key={index} 
                className="text-left py-3 px-4"
                style={{ color: colors.text.secondary }}
              >
                <ResponsiveBodyText variant="small" className="font-semibold">
                  {header}
                </ResponsiveBodyText>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {children}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Responsive Button Group
 */
interface ResponsiveButtonGroupProps {
  buttons: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
    active?: boolean;
  }[];
  fullWidth?: boolean;
}

export function ResponsiveButtonGroup({
  buttons,
  fullWidth = false
}: ResponsiveButtonGroupProps) {
  const { isMobile } = useResponsive();
  const colors = useColors();

  return (
    <div className={`
      flex 
      ${isMobile ? 'flex-col' : 'flex-row'}
      gap-2
    `}>
      {buttons.map((button, index) => (
        <Button
          key={index}
          onClick={button.onClick}
          variant={button.active ? 'default' : 'outline'}
          className={`
            ${fullWidth || isMobile ? 'w-full' : ''}
            ${button.active ? 'bg-gradient-to-r from-purple-600 to-pink-600' : ''}
          `}
        >
          {button.icon && <span className="mr-2">{button.icon}</span>}
          {button.label}
        </Button>
      ))}
    </div>
  );
}

/**
 * Responsive Empty State
 */
interface ResponsiveEmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function ResponsiveEmptyState({
  icon,
  title,
  description,
  action
}: ResponsiveEmptyStateProps) {
  const { isMobile } = useResponsive();
  const colors = useColors();

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      {icon && (
        <div 
          className={`
            ${isMobile ? 'w-16 h-16' : 'w-20 h-20'}
            rounded-full flex items-center justify-center mb-4
          `}
          style={{
            background: colors.surface.elevated
          }}
        >
          {icon}
        </div>
      )}
      <ResponsiveHeading 
        level={isMobile ? 4 : 3}
        gradient={false}
        color="text-white"
        className="mb-2"
      >
        {title}
      </ResponsiveHeading>
      <ResponsiveBodyText 
        muted 
        align="center"
        className="mb-6 max-w-md"
      >
        {description}
      </ResponsiveBodyText>
      {action && (
        <Button 
          onClick={action.onClick}
          className="bg-gradient-to-r from-purple-600 to-pink-600"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}

/**
 * Responsive Section Divider
 */
interface ResponsiveDividerProps {
  label?: string;
  className?: string;
}

export function ResponsiveDivider({ label, className = '' }: ResponsiveDividerProps) {
  const colors = useColors();

  if (label) {
    return (
      <div className={`flex items-center gap-4 my-6 ${className}`}>
        <div 
          className="flex-1 h-px" 
          style={{ background: colors.border.medium }}
        />
        <ResponsiveBodyText variant="small" muted className="uppercase tracking-wider">
          {label}
        </ResponsiveBodyText>
        <div 
          className="flex-1 h-px" 
          style={{ background: colors.border.medium }}
        />
      </div>
    );
  }

  return (
    <div 
      className={`h-px my-6 ${className}`}
      style={{ background: colors.border.medium }}
    />
  );
}
