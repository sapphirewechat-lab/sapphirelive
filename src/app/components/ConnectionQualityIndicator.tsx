import { useEffect, useState } from 'react';
import { useConnectionQuality } from '../hooks/useNetworkStatus';
import { Badge } from './ui/badge';
import { Wifi, WifiOff, Signal, SignalLow, SignalMedium, SignalHigh } from 'lucide-react';
import { toast } from 'sonner';

export function ConnectionQualityIndicator() {
  const { quality, online, effectiveType, rtt, downlink } = useConnectionQuality();
  const [showDetail, setShowDetail] = useState(false);
  const [previousOnline, setPreviousOnline] = useState(online);

  useEffect(() => {
    // Notify user when connection status changes
    if (previousOnline && !online) {
      toast.error('You are offline. Some features may not work.', {
        duration: 5000,
        icon: <WifiOff className="w-4 h-4" />,
      });
    } else if (!previousOnline && online) {
      toast.success('You are back online!', {
        duration: 3000,
        icon: <Wifi className="w-4 h-4" />,
      });
    }

    setPreviousOnline(online);
  }, [online, previousOnline]);

  const getQualityIcon = () => {
    if (!online) return <WifiOff className="w-4 h-4" />;
    
    switch (quality) {
      case 'excellent':
        return <SignalHigh className="w-4 h-4" />;
      case 'good':
        return <SignalMedium className="w-4 h-4" />;
      case 'fair':
        return <SignalLow className="w-4 h-4" />;
      case 'poor':
        return <Signal className="w-4 h-4" />;
      default:
        return <Wifi className="w-4 h-4" />;
    }
  };

  const getQualityColor = () => {
    if (!online) return 'bg-gray-100 text-gray-800 border-gray-300';
    
    switch (quality) {
      case 'excellent':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'good':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'fair':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'poor':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getQualityText = () => {
    if (!online) return 'Offline';
    
    switch (quality) {
      case 'excellent':
        return 'Excellent';
      case 'good':
        return 'Good';
      case 'fair':
        return 'Fair';
      case 'poor':
        return 'Poor';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="relative">
      <Badge
        className={`${getQualityColor()} border cursor-pointer hover:opacity-80 transition-opacity`}
        onClick={() => setShowDetail(!showDetail)}
      >
        {getQualityIcon()}
        <span className="ml-1.5 text-xs font-medium">{getQualityText()}</span>
      </Badge>

      {showDetail && (
        <div className="absolute top-full right-0 mt-2 w-64 p-4 bg-white border rounded-lg shadow-lg z-50">
          <h4 className="font-semibold mb-3 text-sm">Connection Details</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-medium">{online ? 'Online' : 'Offline'}</span>
            </div>
            {effectiveType && (
              <div className="flex justify-between">
                <span className="text-gray-600">Network Type:</span>
                <span className="font-medium uppercase">{effectiveType}</span>
              </div>
            )}
            {rtt !== undefined && (
              <div className="flex justify-between">
                <span className="text-gray-600">Latency (RTT):</span>
                <span className="font-medium">{rtt}ms</span>
              </div>
            )}
            {downlink !== undefined && (
              <div className="flex justify-between">
                <span className="text-gray-600">Download Speed:</span>
                <span className="font-medium">{downlink.toFixed(1)} Mbps</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">Quality:</span>
              <span className="font-medium">{getQualityText()}</span>
            </div>
          </div>
          
          {quality === 'poor' && online && (
            <div className="mt-3 pt-3 border-t text-xs text-yellow-700 bg-yellow-50 p-2 rounded">
              ⚠️ Video calls may experience quality issues
            </div>
          )}
          
          {!online && (
            <div className="mt-3 pt-3 border-t text-xs text-red-700 bg-red-50 p-2 rounded">
              ❌ You are currently offline
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Simplified version for top bar
export function ConnectionStatusDot() {
  const { online, quality } = useConnectionQuality();

  const getColor = () => {
    if (!online) return 'bg-gray-400';
    
    switch (quality) {
      case 'excellent':
        return 'bg-green-500';
      case 'good':
        return 'bg-blue-500';
      case 'fair':
        return 'bg-yellow-500';
      case 'poor':
        return 'bg-red-500';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <div className="relative">
      <div className={`w-2 h-2 rounded-full ${getColor()}`} />
      {online && quality === 'excellent' && (
        <div className={`absolute inset-0 w-2 h-2 rounded-full ${getColor()} animate-ping opacity-75`} />
      )}
    </div>
  );
}
