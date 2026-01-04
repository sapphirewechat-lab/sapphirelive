import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  X,
  Gift,
  Video,
  MessageCircle,
  Star,
  TrendingUp,
  DollarSign,
  Users,
  Check,
  Trash2
} from 'lucide-react';
import { Button } from '../ui/button';
import { projectId, publicAnonKey } from '../../lib/supabase';

interface Notification {
  id: string;
  type: 'gift' | 'call' | 'message' | 'earning' | 'follow' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  data?: any;
  icon?: string;
}

interface NotificationSystemProps {
  userId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationSystem: React.FC<NotificationSystemProps> = ({
  userId,
  isOpen,
  onClose
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
      // Poll for new notifications every 10 seconds
      const interval = setInterval(fetchNotifications, 10000);
      return () => clearInterval(interval);
    }
  }, [isOpen, userId]);

  const fetchNotifications = async () => {
    try {
      // In production, fetch from backend
      // For demo, use mock data
      const mockNotifications: Notification[] = [
        {
          id: '1',
          type: 'gift',
          title: 'Gift Received!',
          message: 'Sarah sent you a Diamond 💎',
          timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
          read: false,
          icon: '💎',
          data: { giftId: 'diamond', senderId: 'user123' }
        },
        {
          id: '2',
          type: 'call',
          title: 'Missed Call',
          message: 'You missed a call from Alex',
          timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
          read: false
        },
        {
          id: '3',
          type: 'message',
          title: 'New Message',
          message: 'Emily: Hey! How are you?',
          timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
          read: true
        },
        {
          id: '4',
          type: 'earning',
          title: 'Earnings Update',
          message: 'You earned 500 Sapphires today! 🎉',
          timestamp: new Date(Date.now() - 2 * 60 * 60000).toISOString(),
          read: true
        },
        {
          id: '5',
          type: 'follow',
          title: 'New Follower',
          message: 'Mike started following you',
          timestamp: new Date(Date.now() - 24 * 60 * 60000).toISOString(),
          read: true
        }
      ];

      setNotifications(mockNotifications);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
    
    // In production, send to backend
    // await fetch(`/api/notifications/${notificationId}/read`, { method: 'POST' });
  };

  const markAllAsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    
    // In production, send to backend
    // await fetch(`/api/notifications/mark-all-read`, { method: 'POST' });
  };

  const deleteNotification = async (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
    
    // In production, send to backend
    // await fetch(`/api/notifications/${notificationId}`, { method: 'DELETE' });
  };

  const getNotificationIcon = (notification: Notification) => {
    switch (notification.type) {
      case 'gift':
        return <Gift className="w-5 h-5 text-pink-500" />;
      case 'call':
        return <Video className="w-5 h-5 text-blue-500" />;
      case 'message':
        return <MessageCircle className="w-5 h-5 text-green-500" />;
      case 'earning':
        return <DollarSign className="w-5 h-5 text-yellow-500" />;
      case 'follow':
        return <Users className="w-5 h-5 text-purple-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => !n.read);

  const unreadCount = notifications.filter(n => !n.read).length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-md h-[600px] flex flex-col"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white rounded-t-3xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Notifications</h2>
                {unreadCount > 0 && (
                  <p className="text-sm text-purple-100">{unreadCount} unread</p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-white text-purple-600'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'unread'
                  ? 'bg-white text-purple-600'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              Unread
              {unreadCount > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Actions */}
        {unreadCount > 0 && (
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <Button
              onClick={markAllAsRead}
              variant="ghost"
              size="sm"
              className="w-full gap-2"
            >
              <Check className="w-4 h-4" />
              Mark all as read
            </Button>
          </div>
        )}

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full"
              />
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Bell className="w-16 h-16 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                No notifications
              </h3>
              <p className="text-gray-500">
                {filter === 'unread' ? "You're all caught up!" : "You'll see notifications here"}
              </p>
            </div>
          ) : (
            <AnimatePresence>
              {filteredNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => !notification.read && markAsRead(notification.id)}
                  className={`relative p-4 rounded-xl transition-all cursor-pointer group ${
                    notification.read
                      ? 'bg-gray-50 dark:bg-gray-700/50'
                      : 'bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-600'
                  }`}
                >
                  <div className="flex gap-3">
                    {/* Icon */}
                    <div className="flex-shrink-0 mt-1">
                      {notification.icon ? (
                        <div className="text-3xl">{notification.icon}</div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                          {getNotificationIcon(notification)}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-semibold text-sm">{notification.title}</h4>
                        <span className="text-xs text-gray-500 flex-shrink-0">
                          {getTimeAgo(notification.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {notification.message}
                      </p>
                    </div>

                    {/* Delete Button (appears on hover) */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification.id);
                      }}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>

                    {/* Unread Indicator */}
                    {!notification.read && (
                      <div className="absolute top-4 left-2 w-2 h-2 bg-purple-600 rounded-full" />
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </motion.div>
    </div>
  );
};