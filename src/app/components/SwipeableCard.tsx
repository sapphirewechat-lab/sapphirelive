import { ReactNode } from 'react';
import { motion, PanInfo, useMotionValue, useTransform } from 'motion/react';
import { Heart, X, Star, MessageCircle } from 'lucide-react';

interface SwipeableCardProps {
  children: ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  threshold?: number;
  disabled?: boolean;
  showHints?: boolean;
}

export function SwipeableCard({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  threshold = 100,
  disabled = false,
  showHints = true
}: SwipeableCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -threshold, 0, threshold, 200], [0.5, 1, 1, 1, 0.5]);
  
  const likeOpacity = useTransform(x, [0, threshold], [0, 1]);
  const nopeOpacity = useTransform(x, [-threshold, 0], [1, 0]);
  const superLikeOpacity = useTransform(y, [-threshold, 0], [1, 0]);
  const messageOpacity = useTransform(y, [0, threshold], [0, 1]);

  const handleDragEnd = (event: any, info: PanInfo) => {
    if (disabled) return;

    const offsetX = info.offset.x;
    const offsetY = info.offset.y;
    const velocityX = info.velocity.x;
    const velocityY = info.velocity.y;

    // Check if swipe is more horizontal or vertical
    if (Math.abs(offsetX) > Math.abs(offsetY)) {
      // Horizontal swipe
      if (offsetX > threshold || velocityX > 500) {
        // Swipe right
        onSwipeRight?.();
      } else if (offsetX < -threshold || velocityX < -500) {
        // Swipe left
        onSwipeLeft?.();
      } else {
        // Return to center
        x.set(0);
        y.set(0);
      }
    } else {
      // Vertical swipe
      if (offsetY < -threshold || velocityY < -500) {
        // Swipe up
        onSwipeUp?.();
      } else if (offsetY > threshold || velocityY > 500) {
        // Swipe down
        onSwipeDown?.();
      } else {
        // Return to center
        x.set(0);
        y.set(0);
      }
    }
  };

  return (
    <motion.div
      className="relative touch-none"
      style={{ x, y, rotate, opacity }}
      drag={!disabled}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      whileTap={{ scale: 0.95 }}
    >
      {/* Swipe Hints */}
      {showHints && (
        <>
          {/* Like (Right) */}
          {onSwipeRight && (
            <motion.div
              style={{ opacity: likeOpacity }}
              className="absolute top-8 right-8 z-10 pointer-events-none"
            >
              <div className="bg-green-500 rounded-full p-4 shadow-2xl rotate-12">
                <Heart className="w-8 h-8 text-white fill-white" />
              </div>
              <p className="text-green-500 font-black text-2xl mt-2 text-center">LIKE</p>
            </motion.div>
          )}

          {/* Nope (Left) */}
          {onSwipeLeft && (
            <motion.div
              style={{ opacity: nopeOpacity }}
              className="absolute top-8 left-8 z-10 pointer-events-none"
            >
              <div className="bg-red-500 rounded-full p-4 shadow-2xl -rotate-12">
                <X className="w-8 h-8 text-white" />
              </div>
              <p className="text-red-500 font-black text-2xl mt-2 text-center">NOPE</p>
            </motion.div>
          )}

          {/* Super Like (Up) */}
          {onSwipeUp && (
            <motion.div
              style={{ opacity: superLikeOpacity }}
              className="absolute top-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
            >
              <div className="bg-blue-500 rounded-full p-4 shadow-2xl">
                <Star className="w-8 h-8 text-white fill-white" />
              </div>
              <p className="text-blue-500 font-black text-xl mt-2 text-center whitespace-nowrap">SUPER LIKE</p>
            </motion.div>
          )}

          {/* Message (Down) */}
          {onSwipeDown && (
            <motion.div
              style={{ opacity: messageOpacity }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
            >
              <div className="bg-purple-500 rounded-full p-4 shadow-2xl">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <p className="text-purple-500 font-black text-xl mt-2 text-center">MESSAGE</p>
            </motion.div>
          )}
        </>
      )}

      {/* Card Content */}
      {children}
    </motion.div>
  );
}
