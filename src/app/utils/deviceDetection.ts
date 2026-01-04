/**
 * Device Detection Utility
 * Detects device type, OS, browser, and capabilities
 */

export interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isSafari: boolean;
  isChrome: boolean;
  isFirefox: boolean;
  isEdge: boolean;
  hasNotch: boolean;
  hasTouchScreen: boolean;
  hasHapticFeedback: boolean;
  devicePixelRatio: number;
  screenWidth: number;
  screenHeight: number;
  orientation: 'portrait' | 'landscape';
  platform: string;
  userAgent: string;
}

class DeviceDetector {
  private info: DeviceInfo;

  constructor() {
    this.info = this.detectDevice();
  }

  private detectDevice(): DeviceInfo {
    const ua = navigator.userAgent;
    const platform = navigator.platform;

    // Detect mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    
    // Detect tablet
    const isTablet = /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk|(puffin(?!.*(IP|AP|WP))))/i.test(ua);
    
    // Desktop if not mobile or tablet
    const isDesktop = !isMobile && !isTablet;

    // Detect OS
    const isIOS = /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream;
    const isAndroid = /Android/.test(ua);

    // Detect browser
    const isSafari = /Safari/.test(ua) && !/Chrome/.test(ua);
    const isChrome = /Chrome/.test(ua) && !/Edge/.test(ua);
    const isFirefox = /Firefox/.test(ua);
    const isEdge = /Edge/.test(ua);

    // Detect notch (iPhone X and newer)
    const hasNotch = isIOS && window.screen.width >= 375 && window.screen.height >= 812;

    // Detect touch screen
    const hasTouchScreen = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // Detect haptic feedback
    const hasHapticFeedback = 'vibrate' in navigator;

    // Screen info
    const devicePixelRatio = window.devicePixelRatio || 1;
    const screenWidth = window.screen.width;
    const screenHeight = window.screen.height;
    const orientation = screenWidth > screenHeight ? 'landscape' : 'portrait';

    return {
      isMobile,
      isTablet,
      isDesktop,
      isIOS,
      isAndroid,
      isSafari,
      isChrome,
      isFirefox,
      isEdge,
      hasNotch,
      hasTouchScreen,
      hasHapticFeedback,
      devicePixelRatio,
      screenWidth,
      screenHeight,
      orientation,
      platform,
      userAgent: ua,
    };
  }

  getInfo(): DeviceInfo {
    return this.info;
  }

  isMobile(): boolean {
    return this.info.isMobile;
  }

  isTablet(): boolean {
    return this.info.isTablet;
  }

  isDesktop(): boolean {
    return this.info.isDesktop;
  }

  isIOS(): boolean {
    return this.info.isIOS;
  }

  isAndroid(): boolean {
    return this.info.isAndroid;
  }

  hasNotch(): boolean {
    return this.info.hasNotch;
  }

  hasTouchScreen(): boolean {
    return this.info.hasTouchScreen;
  }

  getOrientation(): 'portrait' | 'landscape' {
    return this.info.orientation;
  }

  getDeviceClass(): 'mobile' | 'tablet' | 'desktop' {
    if (this.info.isMobile) return 'mobile';
    if (this.info.isTablet) return 'tablet';
    return 'desktop';
  }

  isIOSDevice(): boolean {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
  }

  isStandalone(): boolean {
    // Check if app is running as PWA (standalone mode)
    return window.matchMedia('(display-mode: standalone)').matches || 
           (window.navigator as any).standalone === true;
  }

  supportsWebRTC(): boolean {
    return !!(
      navigator.mediaDevices &&
      navigator.mediaDevices.getUserMedia &&
      window.RTCPeerConnection
    );
  }

  supportsServiceWorker(): boolean {
    return 'serviceWorker' in navigator;
  }

  supportsPushNotifications(): boolean {
    return 'PushManager' in window && 'Notification' in window;
  }

  supportsWebGL(): boolean {
    try {
      const canvas = document.createElement('canvas');
      return !!(
        canvas.getContext('webgl') || 
        canvas.getContext('experimental-webgl')
      );
    } catch (e) {
      return false;
    }
  }

  getBrowserName(): string {
    if (this.info.isChrome) return 'Chrome';
    if (this.info.isSafari) return 'Safari';
    if (this.info.isFirefox) return 'Firefox';
    if (this.info.isEdge) return 'Edge';
    return 'Unknown';
  }

  getOSName(): string {
    if (this.info.isIOS) return 'iOS';
    if (this.info.isAndroid) return 'Android';
    if (this.info.platform.includes('Mac')) return 'macOS';
    if (this.info.platform.includes('Win')) return 'Windows';
    if (this.info.platform.includes('Linux')) return 'Linux';
    return 'Unknown';
  }
}

// Singleton instance
export const device = new DeviceDetector();

// Convenience functions
export const isMobile = () => device.isMobile();
export const isTablet = () => device.isTablet();
export const isDesktop = () => device.isDesktop();
export const isIOS = () => device.isIOS();
export const isAndroid = () => device.isAndroid();
export const hasNotch = () => device.hasNotch();
export const hasTouchScreen = () => device.hasTouchScreen();
export const getDeviceInfo = () => device.getInfo();
export const getDeviceClass = () => device.getDeviceClass();
export const isStandalone = () => device.isStandalone();

/**
 * React Hook for device detection
 */
export function useDevice() {
  return {
    info: device.getInfo(),
    isMobile: device.isMobile(),
    isTablet: device.isTablet(),
    isDesktop: device.isDesktop(),
    isIOS: device.isIOS(),
    isAndroid: device.isAndroid(),
    hasNotch: device.hasNotch(),
    hasTouchScreen: device.hasTouchScreen(),
    deviceClass: device.getDeviceClass(),
    orientation: device.getOrientation(),
    browser: device.getBrowserName(),
    os: device.getOSName(),
    isStandalone: device.isStandalone(),
    supportsWebRTC: device.supportsWebRTC(),
    supportsPushNotifications: device.supportsPushNotifications(),
  };
}
