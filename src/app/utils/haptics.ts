/**
 * Haptic Feedback Utility for Mobile Devices
 * Provides tactile feedback for user interactions
 */

export type HapticStyle = 
  | 'light'
  | 'medium'
  | 'heavy'
  | 'soft'
  | 'rigid'
  | 'success'
  | 'warning'
  | 'error'
  | 'selection';

class HapticEngine {
  private isSupported: boolean;

  constructor() {
    this.isSupported = this.checkSupport();
  }

  private checkSupport(): boolean {
    // Check if device supports vibration
    return 'vibrate' in navigator || 'Vibration' in window;
  }

  /**
   * Trigger haptic feedback
   * @param style - The type of haptic feedback
   */
  trigger(style: HapticStyle = 'light'): void {
    if (!this.isSupported) return;

    try {
      // iOS Haptic Feedback (if available)
      if ('Haptics' in window && typeof (window as any).Haptics?.impact === 'function') {
        (window as any).Haptics.impact(style);
        return;
      }

      // Web Vibration API fallback
      const patterns: Record<HapticStyle, number | number[]> = {
        light: 10,
        medium: 20,
        heavy: 30,
        soft: [5, 5],
        rigid: [10, 5, 10],
        success: [10, 50, 10],
        warning: [20, 50, 20],
        error: [30, 50, 30, 50, 30],
        selection: 5,
      };

      const pattern = patterns[style];
      navigator.vibrate(pattern);
    } catch (error) {
      console.warn('Haptic feedback not available:', error);
    }
  }

  /**
   * Impact feedback - for button taps, switches
   */
  impact(intensity: 'light' | 'medium' | 'heavy' = 'medium'): void {
    this.trigger(intensity);
  }

  /**
   * Selection feedback - for picking items in a list
   */
  selection(): void {
    this.trigger('selection');
  }

  /**
   * Notification feedback - for alerts and notifications
   */
  notification(type: 'success' | 'warning' | 'error' = 'success'): void {
    this.trigger(type);
  }

  /**
   * Custom vibration pattern
   */
  custom(pattern: number | number[]): void {
    if (!this.isSupported) return;
    try {
      navigator.vibrate(pattern);
    } catch (error) {
      console.warn('Custom vibration failed:', error);
    }
  }

  /**
   * Stop all vibrations
   */
  stop(): void {
    if (!this.isSupported) return;
    try {
      navigator.vibrate(0);
    } catch (error) {
      console.warn('Stop vibration failed:', error);
    }
  }
}

// Singleton instance
export const haptics = new HapticEngine();

// Convenience functions
export const hapticLight = () => haptics.impact('light');
export const hapticMedium = () => haptics.impact('medium');
export const hapticHeavy = () => haptics.impact('heavy');
export const hapticSuccess = () => haptics.notification('success');
export const hapticWarning = () => haptics.notification('warning');
export const hapticError = () => haptics.notification('error');
export const hapticSelection = () => haptics.selection();

/**
 * React Hook for haptic feedback
 */
export function useHaptics() {
  return {
    light: hapticLight,
    medium: hapticMedium,
    heavy: hapticHeavy,
    success: hapticSuccess,
    warning: hapticWarning,
    error: hapticError,
    selection: hapticSelection,
    custom: (pattern: number | number[]) => haptics.custom(pattern),
    stop: () => haptics.stop(),
  };
}
