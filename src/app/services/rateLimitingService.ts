// Rate Limiting Service - Prevent abuse and ensure fair usage

interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
  message?: string;
}

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

class RateLimitingService {
  private limits: Map<string, RateLimitEntry> = new Map();
  private configs: Map<string, RateLimitConfig> = new Map();

  constructor() {
    this.initializeDefaultLimits();
    this.startCleanupInterval();
  }

  private initializeDefaultLimits() {
    // API calls
    this.setLimit('api_calls', { maxRequests: 100, windowMs: 60000 }); // 100 per minute
    
    // Video calls
    this.setLimit('video_call_start', { maxRequests: 10, windowMs: 300000 }); // 10 per 5 minutes
    
    // Messaging
    this.setLimit('send_message', { maxRequests: 50, windowMs: 60000 }); // 50 per minute
    
    // Gift sending
    this.setLimit('send_gift', { maxRequests: 20, windowMs: 60000 }); // 20 per minute
    
    // Live streaming
    this.setLimit('start_stream', { maxRequests: 5, windowMs: 3600000 }); // 5 per hour
    
    // Authentication
    this.setLimit('login_attempt', { maxRequests: 5, windowMs: 300000 }); // 5 per 5 minutes
    this.setLimit('signup_attempt', { maxRequests: 3, windowMs: 3600000 }); // 3 per hour
    this.setLimit('otp_request', { maxRequests: 3, windowMs: 300000 }); // 3 per 5 minutes
    
    // Purchases
    this.setLimit('purchase', { maxRequests: 10, windowMs: 60000 }); // 10 per minute
    
    // Game actions
    this.setLimit('place_bet', { maxRequests: 30, windowMs: 60000 }); // 30 per minute
    
    // Profile updates
    this.setLimit('update_profile', { maxRequests: 10, windowMs: 300000 }); // 10 per 5 minutes
    
    // Follow/Unfollow
    this.setLimit('follow_action', { maxRequests: 20, windowMs: 60000 }); // 20 per minute
    
    // Reports/Flags
    this.setLimit('report_user', { maxRequests: 5, windowMs: 3600000 }); // 5 per hour
    
    // Search queries
    this.setLimit('search', { maxRequests: 30, windowMs: 60000 }); // 30 per minute
  }

  private startCleanupInterval() {
    // Clean up expired entries every minute
    setInterval(() => {
      const now = Date.now();
      this.limits.forEach((entry, key) => {
        if (now > entry.resetTime) {
          this.limits.delete(key);
        }
      });
    }, 60000);
  }

  // Set custom rate limit
  setLimit(key: string, config: RateLimitConfig) {
    this.configs.set(key, {
      message: `Rate limit exceeded for ${key}. Please try again later.`,
      ...config,
    });
  }

  // Check if action is allowed
  checkLimit(key: string, identifier?: string): { allowed: boolean; remaining: number; resetTime: number; message?: string } {
    const config = this.configs.get(key);
    
    if (!config) {
      // No limit configured, allow by default
      return { allowed: true, remaining: Infinity, resetTime: 0 };
    }

    const limitKey = identifier ? `${key}:${identifier}` : key;
    const now = Date.now();
    let entry = this.limits.get(limitKey);

    // Initialize or reset if window expired
    if (!entry || now > entry.resetTime) {
      entry = {
        count: 0,
        resetTime: now + config.windowMs,
      };
      this.limits.set(limitKey, entry);
    }

    // Check if limit exceeded
    if (entry.count >= config.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: entry.resetTime,
        message: config.message,
      };
    }

    // Increment counter
    entry.count++;
    
    return {
      allowed: true,
      remaining: config.maxRequests - entry.count,
      resetTime: entry.resetTime,
    };
  }

  // Consume a token (increment counter)
  consume(key: string, identifier?: string): boolean {
    const result = this.checkLimit(key, identifier);
    return result.allowed;
  }

  // Reset limit for a specific key
  reset(key: string, identifier?: string) {
    const limitKey = identifier ? `${key}:${identifier}` : key;
    this.limits.delete(limitKey);
  }

  // Reset all limits
  resetAll() {
    this.limits.clear();
  }

  // Get current usage
  getUsage(key: string, identifier?: string): { count: number; limit: number; resetTime: number } | null {
    const config = this.configs.get(key);
    if (!config) return null;

    const limitKey = identifier ? `${key}:${identifier}` : key;
    const entry = this.limits.get(limitKey);

    if (!entry) {
      return {
        count: 0,
        limit: config.maxRequests,
        resetTime: Date.now() + config.windowMs,
      };
    }

    return {
      count: entry.count,
      limit: config.maxRequests,
      resetTime: entry.resetTime,
    };
  }

  // Get time until reset
  getTimeUntilReset(key: string, identifier?: string): number {
    const limitKey = identifier ? `${key}:${identifier}` : key;
    const entry = this.limits.get(limitKey);

    if (!entry) return 0;

    const timeLeft = entry.resetTime - Date.now();
    return Math.max(0, timeLeft);
  }

  // Format reset time as human-readable
  formatResetTime(resetTime: number): string {
    const now = Date.now();
    const diff = resetTime - now;

    if (diff <= 0) return 'now';

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
    return `${seconds}s`;
  }

  // Wrapper function for rate-limited actions
  async throttle<T>(
    key: string,
    action: () => Promise<T>,
    identifier?: string
  ): Promise<T> {
    const result = this.checkLimit(key, identifier);

    if (!result.allowed) {
      const resetIn = this.formatResetTime(result.resetTime);
      throw new Error(`${result.message} Try again in ${resetIn}.`);
    }

    return await action();
  }

  // Decorator for rate-limited methods
  withRateLimit(key: string, identifier?: string) {
    return (target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
      const originalMethod = descriptor.value;

      descriptor.value = async function (...args: any[]) {
        const result = rateLimitingService.checkLimit(key, identifier);

        if (!result.allowed) {
          const resetIn = rateLimitingService.formatResetTime(result.resetTime);
          throw new Error(`${result.message} Try again in ${resetIn}.`);
        }

        return await originalMethod.apply(this, args);
      };

      return descriptor;
    };
  }
}

export const rateLimitingService = new RateLimitingService();
export default rateLimitingService;

// Usage examples:
/*
// Check before performing action
const { allowed, message } = rateLimitingService.checkLimit('video_call_start', userId);
if (!allowed) {
  toast.error(message);
  return;
}

// Use throttle wrapper
try {
  await rateLimitingService.throttle('send_message', async () => {
    await sendMessage(content);
  }, userId);
} catch (error) {
  toast.error(error.message);
}

// Check usage
const usage = rateLimitingService.getUsage('send_gift', userId);
console.log(`Gifts sent: ${usage.count}/${usage.limit}`);
*/
