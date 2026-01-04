import { useState, useEffect, ReactNode } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Home,
  User,
  Settings,
  Bell,
} from 'lucide-react';
import { Badge } from './ui/badge';

interface MobileResponsiveLayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  notifications?: number;
}

export function MobileResponsiveLayout({
  children,
  sidebar,
  header,
  footer,
  notifications = 0,
}: MobileResponsiveLayoutProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Monitor online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Offline Banner */}
      {!isOnline && (
        <div className="fixed top-0 inset-x-0 z-50 bg-red-600 text-white text-center py-2 text-sm">
          ⚠️ You're offline. Some features may not work.
        </div>
      )}

      {/* Desktop Sidebar */}
      {sidebar && !isMobile && (
        <aside className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
          {sidebar}
        </aside>
      )}

      {/* Mobile Sidebar */}
      {sidebar && isMobile && (
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="w-72 p-0">
            {sidebar}
          </SheetContent>
        </Sheet>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header/Top Bar */}
        {(header || isMobile) && (
          <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
            {/* Mobile Menu Button */}
            {isMobile && sidebar && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(true)}
                className="md:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
            )}

            {/* Custom Header or Default */}
            {header || (
              <div className="flex-1 flex items-center justify-between">
                <h1 className="text-lg font-semibold">Sapphire Chat</h1>
                {notifications > 0 && (
                  <Button variant="ghost" size="sm" className="relative">
                    <Bell className="w-5 h-5" />
                    <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs">
                      {notifications}
                    </Badge>
                  </Button>
                )}
              </div>
            )}
          </header>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className={`${
            isMobile ? 'pb-16' : ''
          } min-h-full`}>
            {children}
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        {footer && isMobile && (
          <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 safe-area-inset-bottom z-40">
            {footer}
          </nav>
        )}

        {/* Desktop Footer */}
        {footer && !isMobile && (
          <footer className="hidden md:block bg-white border-t border-gray-200">
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}

// Mobile Bottom Navigation Component
export function MobileBottomNav({ items }: { items: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  badge?: number;
  onClick: () => void;
}[] }) {
  return (
    <div className="flex items-center justify-around px-2 py-2">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <button
            key={index}
            onClick={item.onClick}
            className={`flex flex-col items-center justify-center min-w-[60px] py-2 px-3 rounded-lg transition-colors ${
              item.active
                ? 'text-purple-600 bg-purple-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <div className="relative">
              <Icon className="w-6 h-6" />
              {item.badge && item.badge > 0 && (
                <Badge className="absolute -top-2 -right-2 w-4 h-4 p-0 flex items-center justify-center text-[10px]">
                  {item.badge > 9 ? '9+' : item.badge}
                </Badge>
              )}
            </div>
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// Pull to Refresh Component
export function PullToRefresh({ onRefresh, children }: {
  onRefresh: () => Promise<void>;
  children: ReactNode;
}) {
  const [isPulling, setIsPulling] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [startY, setStartY] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartY(e.touches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (window.scrollY === 0) {
      const currentY = e.touches[0].clientY;
      const distance = currentY - startY;
      
      if (distance > 0) {
        setPullDistance(Math.min(distance, 100));
        setIsPulling(distance > 60);
      }
    }
  };

  const handleTouchEnd = async () => {
    if (isPulling && pullDistance > 60) {
      await onRefresh();
    }
    setPullDistance(0);
    setIsPulling(false);
    setStartY(0);
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative"
    >
      {pullDistance > 0 && (
        <div
          className="absolute top-0 inset-x-0 flex items-center justify-center bg-gray-50 transition-all"
          style={{ height: `${pullDistance}px` }}
        >
          <div className={`transition-transform ${pullDistance > 60 ? 'rotate-180' : ''}`}>
            <ChevronDown className="w-6 h-6 text-gray-600" />
          </div>
        </div>
      )}
      <div style={{ transform: `translateY(${pullDistance}px)`, transition: 'transform 0.2s' }}>
        {children}
      </div>
    </div>
  );
}

// Mobile Safe Area Component
export function SafeArea({ children, className = '' }: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`safe-area-inset ${className}`}>
      {children}
      <style jsx>{`
        .safe-area-inset {
          padding-top: env(safe-area-inset-top);
          padding-bottom: env(safe-area-inset-bottom);
          padding-left: env(safe-area-inset-left);
          padding-right: env(safe-area-inset-right);
        }
      `}</style>
    </div>
  );
}

// Responsive Container
export function ResponsiveContainer({ children, className = '' }: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`
      container mx-auto 
      px-4 sm:px-6 lg:px-8 
      py-4 sm:py-6 lg:py-8
      ${className}
    `}>
      {children}
    </div>
  );
}

// Mobile Swipeable Card
export function SwipeableCard({ children, onSwipeLeft, onSwipeRight }: {
  children: ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}) {
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
    setIsSwiping(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isSwiping) {
      setCurrentX(e.touches[0].clientX - startX);
    }
  };

  const handleTouchEnd = () => {
    if (Math.abs(currentX) > 100) {
      if (currentX > 0 && onSwipeRight) {
        onSwipeRight();
      } else if (currentX < 0 && onSwipeLeft) {
        onSwipeLeft();
      }
    }
    setCurrentX(0);
    setIsSwiping(false);
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        transform: `translateX(${currentX}px)`,
        transition: isSwiping ? 'none' : 'transform 0.3s',
      }}
      className="touch-pan-y"
    >
      {children}
    </div>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path d="M19 9l-7 7-7-7"></path>
    </svg>
  );
}
