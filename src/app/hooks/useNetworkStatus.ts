import { useState, useEffect, useCallback } from 'react';

interface NetworkInformation extends EventTarget {
  downlink?: number;
  effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
  rtt?: number;
  saveData?: boolean;
  type?: 'bluetooth' | 'cellular' | 'ethernet' | 'none' | 'wifi' | 'wimax' | 'other' | 'unknown';
}

interface NetworkStatus {
  online: boolean;
  since?: Date;
  downlink?: number;
  effectiveType?: string;
  rtt?: number;
  saveData?: boolean;
  type?: string;
}

export function useNetworkStatus() {
  const [status, setStatus] = useState<NetworkStatus>({
    online: typeof navigator !== 'undefined' ? navigator.onLine : true,
    since: new Date(),
  });

  const updateNetworkStatus = useCallback(() => {
    const isOnline = navigator.onLine;
    const connection = (navigator as any).connection as NetworkInformation | undefined;

    setStatus({
      online: isOnline,
      since: new Date(),
      downlink: connection?.downlink,
      effectiveType: connection?.effectiveType,
      rtt: connection?.rtt,
      saveData: connection?.saveData,
      type: connection?.type,
    });
  }, []);

  useEffect(() => {
    // Initial status
    updateNetworkStatus();

    // Listen for online/offline events
    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);

    // Listen for connection changes
    const connection = (navigator as any).connection;
    if (connection) {
      connection.addEventListener('change', updateNetworkStatus);
    }

    return () => {
      window.removeEventListener('online', updateNetworkStatus);
      window.removeEventListener('offline', updateNetworkStatus);
      if (connection) {
        connection.removeEventListener('change', updateNetworkStatus);
      }
    };
  }, [updateNetworkStatus]);

  return status;
}

// Hook for retry logic with exponential backoff
export function useRetry(maxRetries = 3, initialDelay = 1000) {
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);

  const retry = useCallback(async <T>(
    fn: () => Promise<T>,
    onError?: (error: Error, attempt: number) => void
  ): Promise<T> => {
    setIsRetrying(true);
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const result = await fn();
        setRetryCount(0);
        setIsRetrying(false);
        return result;
      } catch (error) {
        setRetryCount(attempt + 1);
        
        if (attempt === maxRetries) {
          setIsRetrying(false);
          throw error;
        }

        if (onError) {
          onError(error as Error, attempt + 1);
        }

        // Exponential backoff
        const delay = initialDelay * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }

    setIsRetrying(false);
    throw new Error('Max retries exceeded');
  }, [maxRetries, initialDelay]);

  const reset = useCallback(() => {
    setRetryCount(0);
    setIsRetrying(false);
  }, []);

  return { retry, retryCount, isRetrying, reset };
}

// Connection quality assessment
export function useConnectionQuality() {
  const networkStatus = useNetworkStatus();

  const getQuality = useCallback((): 'excellent' | 'good' | 'fair' | 'poor' | 'offline' => {
    if (!networkStatus.online) return 'offline';

    const { effectiveType, rtt, downlink } = networkStatus;

    // Based on effective type
    if (effectiveType === '4g' && (rtt ?? 0) < 100 && (downlink ?? 0) > 5) {
      return 'excellent';
    }
    if (effectiveType === '4g' || (effectiveType === '3g' && (rtt ?? 0) < 200)) {
      return 'good';
    }
    if (effectiveType === '3g' || effectiveType === '2g') {
      return 'fair';
    }

    return 'poor';
  }, [networkStatus]);

  return {
    quality: getQuality(),
    ...networkStatus,
  };
}
