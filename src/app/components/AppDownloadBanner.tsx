/**
 * 📱 SMART APP DOWNLOAD BANNER
 * Detects iOS/Android and shows appropriate download option
 * Only appears on mobile browsers when app is not installed
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Apple, Smartphone } from 'lucide-react';
import { useResponsive } from '../hooks/useResponsive';
import { useColors } from '../hooks/useColors';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { toast } from 'sonner';

interface DeviceInfo {
  isIOS: boolean;
  isAndroid: boolean;
  isMobile: boolean;
  isStandalone: boolean;
}

export function AppDownloadBanner() {
  const { isMobile } = useResponsive();
  const colors = useColors();
  const { canInstall, isInstalled, install } = usePWAInstall();
  const [showBanner, setShowBanner] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>({
    isIOS: false,
    isAndroid: false,
    isMobile: false,
    isStandalone: false
  });

  useEffect(() => {
    // Detect device and browser environment
    const detectDevice = () => {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
      
      // Check if app is already installed (running in standalone mode)
      const isStandalone = 
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as any).standalone === true ||
        document.referrer.includes('android-app://');
      
      // Detect iOS
      const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream;
      
      // Detect Android
      const isAndroid = /android/i.test(userAgent);
      
      // Check if mobile browser
      const isMobileBrowser = isMobile || isIOS || isAndroid;
      
      return {
        isIOS,
        isAndroid,
        isMobile: isMobileBrowser,
        isStandalone
      };
    };

    const info = detectDevice();
    setDeviceInfo(info);

    // Check if user has already dismissed the banner
    const dismissed = localStorage.getItem('appBannerDismissed');
    const dismissedTime = dismissed ? parseInt(dismissed) : 0;
    const oneDayInMs = 24 * 60 * 60 * 1000;
    const shouldShow = !dismissed || (Date.now() - dismissedTime > oneDayInMs);

    // Show banner only if:
    // 1. It's a mobile device (iOS or Android)
    // 2. NOT running in standalone mode (app not installed)
    // 3. User hasn't dismissed it recently
    if (info.isMobile && !info.isStandalone && shouldShow) {
      // Delay showing banner by 2 seconds for better UX
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [isMobile]);

  const handleDismiss = () => {
    setShowBanner(false);
    // Remember dismissal for 1 day
    localStorage.setItem('appBannerDismissed', Date.now().toString());
  };

  const handleDownload = async () => {
    setIsInstalling(true);

    try {
      // Priority 1: Try PWA installation (works on Android Chrome, Edge, etc.)
      if (canInstall) {
        const success = await install();
        
        if (success) {
          toast.success('✅ App installed successfully!');
          setShowBanner(false);
          localStorage.setItem('appBannerDismissed', Date.now().toString());
          setIsInstalling(false);
          return;
        }
      }

      // Priority 2: iOS Safari - Show instructions for "Add to Home Screen"
      if (deviceInfo.isIOS) {
        toast.info(
          '📱 Tap the Share button (⬆️) and select "Add to Home Screen" to install the app',
          { duration: 8000 }
        );
        setIsInstalling(false);
        return;
      }

      // Priority 3: Try opening external app store links (if available)
      // Note: Replace these URLs with your actual app store URLs when published
      const iosAppUrl = process.env.REACT_APP_IOS_APP_URL || null;
      const androidAppUrl = process.env.REACT_APP_ANDROID_APP_URL || null;

      if (deviceInfo.isIOS && iosAppUrl) {
        window.open(iosAppUrl, '_blank');
        setIsInstalling(false);
        return;
      }

      if (deviceInfo.isAndroid && androidAppUrl) {
        window.open(androidAppUrl, '_blank');
        setIsInstalling(false);
        return;
      }

      // Priority 4: Fallback - Show info message
      toast.info(
        '📱 This app can be used directly in your browser or added to your home screen for a better experience!',
        { duration: 6000 }
      );
      
      setIsInstalling(false);
    } catch (error) {
      console.error('[AppBanner] Installation error:', error);
      toast.error('Unable to install app. Please try again later.');
      setIsInstalling(false);
    }
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-safe"
          style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
        >
          <div
            className="rounded-2xl shadow-2xl backdrop-blur-xl border overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${colors.primary[600]}15 0%, ${colors.primary[800]}25 100%)`,
              borderColor: colors.border.medium,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1)'
            }}
          >
            {/* Header Row - Sapphire Live App + Close Button */}
            <div className="flex items-center justify-between p-4 pb-2 border-b" style={{ borderColor: colors.border.light }}>
              <h3 
                className="font-bold text-lg leading-tight"
                style={{ color: colors.text.primary }}
              >
                Sapphire Live App
              </h3>
              
              {/* Close Button */}
              <button
                onClick={handleDismiss}
                className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:bg-white/10 active:scale-95"
                style={{ color: colors.text.secondary }}
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content - Icon and Button */}
            <div className="flex flex-col items-center p-6 space-y-4">
              {/* App Icon */}
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary[500]} 0%, ${colors.primary[700]} 100%)`,
                  boxShadow: `0 8px 24px ${colors.primary[500]}60`
                }}
              >
                {deviceInfo.isIOS ? (
                  <Apple className="w-11 h-11 text-white" />
                ) : (
                  <Smartphone className="w-11 h-11 text-white" />
                )}
              </div>

              {/* Subtitle Text */}
              <p 
                className="text-sm text-center leading-tight"
                style={{ color: colors.text.secondary }}
              >
                {canInstall 
                  ? 'Install app for better experience' 
                  : deviceInfo.isIOS 
                    ? 'Add to Home Screen for quick access' 
                    : 'Get the app for offline access'}
              </p>

              {/* Download Button */}
              <button
                onClick={handleDownload}
                disabled={isInstalling}
                className="w-full px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary[500]} 0%, ${colors.primary[600]} 100%)`,
                  color: 'white',
                  boxShadow: `0 6px 20px ${colors.primary[500]}50`
                }}
              >
                {isInstalling ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Download className="w-5 h-5" />
                    </motion.div>
                    <span>Installing...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    <span>{canInstall ? 'Install Now' : deviceInfo.isIOS ? 'Get Instructions' : 'Get App'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}