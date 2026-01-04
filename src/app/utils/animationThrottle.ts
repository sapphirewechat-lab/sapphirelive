/**
 * 🎯 ANIMATION THROTTLE UTILITY
 * 
 * Reduces performance violations by throttling requestAnimationFrame calls
 * to a target FPS (default 30fps instead of 60fps)
 */

const TARGET_FPS = 30;
const FRAME_INTERVAL = 1000 / TARGET_FPS;

/**
 * Throttled requestAnimationFrame
 * Use this instead of regular requestAnimationFrame to reduce violations
 */
export function throttledRAF(callback: (time: number) => void): number {
  let lastFrameTime = 0;
  let rafId: number;

  const wrappedCallback = (time: number) => {
    if (time - lastFrameTime >= FRAME_INTERVAL) {
      lastFrameTime = time;
      callback(time);
    } else {
      rafId = requestAnimationFrame(wrappedCallback);
    }
  };

  rafId = requestAnimationFrame(wrappedCallback);
  return rafId;
}

/**
 * Debounced function executor
 * Prevents function from running too frequently
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttled function executor
 * Ensures function runs at most once per interval
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
