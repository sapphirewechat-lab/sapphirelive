import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { haptics } from '../utils/haptics';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

interface MobileToastProps {
  toast: ToastMessage;
  onDismiss: (id: string) => void;
}

export function MobileToast({ toast, onDismiss }: MobileToastProps) {
  const [progress, setProgress] = useState(100);
  const duration = toast.duration || 3000;

  useEffect(() => {
    // Trigger haptic feedback based on toast type
    switch (toast.type) {
      case 'success':
        haptics.notification('success');
        break;
      case 'error':
        haptics.notification('error');
        break;
      case 'warning':
        haptics.notification('warning');
        break;
      case 'info':
        haptics.impact('light');
        break;
    }

    // Progress bar animation
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
        onDismiss(toast.id);
      }
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [toast.id, toast.type, duration, onDismiss]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-400" />;
    }
  };

  const getColors = () => {
    switch (toast.type) {
      case 'success':
        return {
          bg: 'from-green-900/90 to-emerald-900/90',
          border: 'border-green-500/50',
          progress: 'bg-green-500',
        };
      case 'error':
        return {
          bg: 'from-red-900/90 to-rose-900/90',
          border: 'border-red-500/50',
          progress: 'bg-red-500',
        };
      case 'warning':
        return {
          bg: 'from-yellow-900/90 to-orange-900/90',
          border: 'border-yellow-500/50',
          progress: 'bg-yellow-500',
        };
      case 'info':
        return {
          bg: 'from-blue-900/90 to-cyan-900/90',
          border: 'border-blue-500/50',
          progress: 'bg-blue-500',
        };
    }
  };

  const colors = getColors();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className={`relative bg-gradient-to-r ${colors.bg} backdrop-blur-xl border ${colors.border} rounded-2xl shadow-2xl overflow-hidden max-w-md w-full mx-4`}
    >
      <div className="p-4 flex items-start gap-3">
        {/* Icon */}
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-white text-sm">{toast.title}</h4>
          {toast.message && (
            <p className="text-xs text-gray-300 mt-1 line-clamp-2">{toast.message}</p>
          )}
        </div>

        {/* Close Button */}
        <button
          onClick={() => {
            haptics.impact('light');
            onDismiss(toast.id);
          }}
          className="flex-shrink-0 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-white/10">
        <motion.div
          className={`h-full ${colors.progress}`}
          initial={{ width: '100%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.016, ease: 'linear' }}
        />
      </div>
    </motion.div>
  );
}

// Toast Container Component
interface MobileToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
  position?: 'top' | 'bottom';
}

export function MobileToastContainer({ 
  toasts, 
  onDismiss, 
  position = 'top' 
}: MobileToastContainerProps) {
  return (
    <div 
      className={`fixed left-0 right-0 z-[9999] pointer-events-none ${
        position === 'top' ? 'top-20' : 'bottom-20'
      }`}
    >
      <div className="flex flex-col gap-3 items-center pointer-events-auto">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <MobileToast
              key={toast.id}
              toast={toast}
              onDismiss={onDismiss}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Toast Manager Hook
let toastId = 0;

export function useMobileToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const show = (type: ToastType, title: string, message?: string, duration?: number) => {
    const id = `toast-${++toastId}`;
    const newToast: ToastMessage = { id, type, title, message, duration };
    
    setToasts((prev) => [...prev, newToast]);
    
    return id;
  };

  const dismiss = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const success = (title: string, message?: string, duration?: number) => 
    show('success', title, message, duration);

  const error = (title: string, message?: string, duration?: number) => 
    show('error', title, message, duration);

  const warning = (title: string, message?: string, duration?: number) => 
    show('warning', title, message, duration);

  const info = (title: string, message?: string, duration?: number) => 
    show('info', title, message, duration);

  return {
    toasts,
    success,
    error,
    warning,
    info,
    dismiss,
    Container: () => <MobileToastContainer toasts={toasts} onDismiss={dismiss} />,
  };
}
