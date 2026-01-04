import { useState, useRef, useEffect, ReactNode } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { RefreshCw } from 'lucide-react';

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: ReactNode;
  threshold?: number;
  disabled?: boolean;
}

export function PullToRefresh({ 
  onRefresh, 
  children, 
  threshold = 80,
  disabled = false 
}: PullToRefreshProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  
  const rotate = useTransform(y, [0, threshold], [0, 360]);
  const opacity = useTransform(y, [0, threshold / 2, threshold], [0, 0.5, 1]);
  const scale = useTransform(y, [0, threshold / 2, threshold], [0.5, 0.8, 1]);

  const handlePanStart = () => {
    if (disabled || isRefreshing) return;
    const container = containerRef.current;
    if (container && container.scrollTop === 0) {
      setIsPulling(true);
    }
  };

  const handlePan = (event: any, info: PanInfo) => {
    if (disabled || isRefreshing || !isPulling) return;
    
    const container = containerRef.current;
    if (container && container.scrollTop === 0 && info.offset.y > 0) {
      y.set(Math.min(info.offset.y, threshold * 1.5));
    }
  };

  const handlePanEnd = async (event: any, info: PanInfo) => {
    if (disabled || isRefreshing || !isPulling) return;
    
    setIsPulling(false);
    
    if (info.offset.y >= threshold) {
      setIsRefreshing(true);
      y.set(threshold);
      
      try {
        await onRefresh();
      } catch (error) {
        console.error('Refresh error:', error);
      } finally {
        setTimeout(() => {
          y.set(0);
          setIsRefreshing(false);
        }, 500);
      }
    } else {
      y.set(0);
    }
  };

  return (
    <motion.div
      ref={containerRef}
      className="relative h-full overflow-y-auto overflow-x-hidden"
      onPanStart={handlePanStart}
      onPan={handlePan}
      onPanEnd={handlePanEnd}
    >
      {/* Pull to Refresh Indicator */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 right-0 z-50 pointer-events-none"
      >
        <motion.div 
          style={{ opacity, scale }}
          className="flex items-center justify-center py-4"
        >
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-3 shadow-lg">
            <motion.div style={{ rotate }}>
              <RefreshCw className={`w-6 h-6 text-white ${isRefreshing ? 'animate-spin' : ''}`} />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Content */}
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
