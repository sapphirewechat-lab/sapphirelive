/**
 * 📱 RESPONSIVE LAYOUT WRAPPER
 * Chamet-style main layout with auto-adaptation
 */

import React, { ReactNode } from 'react';
import { useResponsive, useViewportHeight } from '../../hooks/useResponsive';
import { motion, AnimatePresence } from 'motion/react';

interface ResponsiveLayoutProps {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  sidebar?: ReactNode;
  className?: string;
  sidebarPosition?: 'left' | 'right';
  sidebarCollapsed?: boolean;
  noHeader?: boolean;
  noFooter?: boolean;
  backgroundColor?: string;
}

/**
 * Main responsive layout component
 * Adapts header/footer/sidebar based on device
 */
export function ResponsiveLayout({
  children,
  header,
  footer,
  sidebar,
  className = '',
  sidebarPosition = 'left',
  sidebarCollapsed = false,
  noHeader = false,
  noFooter = false,
  backgroundColor = 'from-gray-900 via-purple-900 to-gray-900'
}: ResponsiveLayoutProps) {
  const { isMobile, isTablet, deviceType, viewport } = useResponsive();
  const { safeHeight, availableHeight } = useViewportHeight();

  // Calculate content height
  const headerHeight = noHeader ? 0 : isMobile ? 56 : 64;
  const footerHeight = noFooter ? 0 : isMobile ? 60 : 0; // Footer only on mobile
  const contentHeight = viewport.height - headerHeight - footerHeight;

  return (
    <div 
      className={`
        fixed inset-0 
        bg-gradient-to-b ${backgroundColor}
        overflow-hidden
        ${className}
      `}
      style={{
        height: safeHeight,
        width: '100vw'
      }}
    >
      {/* Header */}
      {!noHeader && header && (
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative z-50 border-b border-white/10 backdrop-blur-lg bg-gray-900/80"
          style={{ height: `${headerHeight}px` }}
        >
          {header}
        </motion.header>
      )}

      {/* Main Content Area */}
      <div 
        className="relative flex"
        style={{ height: `${contentHeight}px` }}
      >
        {/* Sidebar (Desktop/Tablet only) */}
        {sidebar && !isMobile && (
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.aside
                initial={{ x: sidebarPosition === 'left' ? -300 : 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: sidebarPosition === 'left' ? -300 : 300, opacity: 0 }}
                transition={{ type: 'spring', damping: 20 }}
                className={`
                  relative
                  border-${sidebarPosition === 'left' ? 'r' : 'l'}
                  border-white/10
                  backdrop-blur-lg
                  bg-gray-900/50
                  overflow-y-auto
                  ${sidebarPosition === 'left' ? 'order-1' : 'order-3'}
                `}
                style={{
                  width: isTablet ? '240px' : '280px',
                  height: '100%'
                }}
              >
                {sidebar}
              </motion.aside>
            )}
          </AnimatePresence>
        )}

        {/* Main Content */}
        <main 
          className={`
            flex-1
            overflow-y-auto
            overflow-x-hidden
            order-2
            ${isMobile ? 'w-full' : ''}
          `}
          style={{
            height: '100%',
            maxHeight: '100%'
          }}
        >
          <div className="h-full w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      {!noFooter && isMobile && footer && (
        <motion.footer
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative z-50 border-t border-white/10 backdrop-blur-lg bg-gray-900/90"
          style={{ height: `${footerHeight}px` }}
        >
          {footer}
        </motion.footer>
      )}
    </div>
  );
}

/**
 * Responsive page wrapper with padding
 */
interface ResponsivePageProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
  noPadding?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export function ResponsivePage({
  children,
  title,
  subtitle,
  actions,
  className = '',
  noPadding = false,
  maxWidth = 'full'
}: ResponsivePageProps) {
  const { isMobile, isTablet } = useResponsive();

  const maxWidthClasses = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full'
  };

  const paddingClass = noPadding ? '' : isMobile ? 'p-3' : isTablet ? 'p-4' : 'p-6';

  return (
    <div className={`min-h-full w-full ${paddingClass} ${className}`}>
      <div className={`w-full mx-auto ${maxWidthClasses[maxWidth]}`}>
        {/* Page Header */}
        {(title || actions) && (
          <div className={`
            flex 
            ${isMobile ? 'flex-col gap-3' : 'flex-row items-center justify-between'}
            mb-4
          `}>
            {title && (
              <div>
                <h1 className={`
                  font-bold
                  bg-gradient-to-r from-purple-400 to-pink-400 
                  bg-clip-text text-transparent
                  ${isMobile ? 'text-xl' : isTablet ? 'text-2xl' : 'text-3xl'}
                `}>
                  {title}
                </h1>
                {subtitle && (
                  <p className={`
                    text-gray-400 mt-1
                    ${isMobile ? 'text-xs' : 'text-sm'}
                  `}>
                    {subtitle}
                  </p>
                )}
              </div>
            )}
            {actions && (
              <div className={isMobile ? 'w-full' : ''}>
                {actions}
              </div>
            )}
          </div>
        )}

        {/* Page Content */}
        {children}
      </div>
    </div>
  );
}

/**
 * Responsive modal/dialog
 */
interface ResponsiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'full';
  className?: string;
}

export function ResponsiveModal({
  isOpen,
  onClose,
  children,
  title,
  size = 'md',
  className = ''
}: ResponsiveModalProps) {
  const { isMobile, viewport } = useResponsive();

  const sizeClasses = isMobile ? 'w-full h-full' : {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    full: 'max-w-full'
  }[size];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={isMobile ? { y: '100%' } : { scale: 0.9, opacity: 0 }}
              animate={isMobile ? { y: 0 } : { scale: 1, opacity: 1 }}
              exit={isMobile ? { y: '100%' } : { scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className={`
                ${sizeClasses}
                ${isMobile ? 'rounded-t-3xl' : 'rounded-2xl'}
                bg-gray-900
                border border-purple-500/30
                shadow-2xl
                overflow-hidden
                ${className}
              `}
              style={{
                maxHeight: isMobile ? viewport.height : `${viewport.height - 100}px`
              }}
            >
              {/* Modal Header */}
              {title && (
                <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white">{title}</h2>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}

              {/* Modal Content */}
              <div className="overflow-y-auto" style={{ maxHeight: isMobile ? '85vh' : '70vh' }}>
                {children}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Responsive bottom sheet (mobile only)
 */
interface ResponsiveBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  snapPoints?: number[]; // Percentage heights
}

export function ResponsiveBottomSheet({
  isOpen,
  onClose,
  children,
  title,
  snapPoints = [90]
}: ResponsiveBottomSheetProps) {
  const { isMobile, viewport } = useResponsive();

  if (!isMobile) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100) {
                onClose();
              }
            }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 rounded-t-3xl shadow-2xl"
            style={{ maxHeight: `${snapPoints[0]}%` }}
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1 bg-gray-700 rounded-full" />
            </div>

            {/* Title */}
            {title && (
              <div className="px-6 py-3 border-b border-white/10">
                <h2 className="text-lg font-bold text-white">{title}</h2>
              </div>
            )}

            {/* Content */}
            <div className="overflow-y-auto p-6" style={{ maxHeight: `${viewport.height * 0.8}px` }}>
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
