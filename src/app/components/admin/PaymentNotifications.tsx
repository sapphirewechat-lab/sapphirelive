import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  User,
  Calendar,
  Filter,
  Search,
  Gem,
  AlertCircle
} from 'lucide-react';
import { Input } from '../ui/input';
import { toast } from 'sonner';

interface PaymentNotification {
  id: string;
  type: 'payment_initiated' | 'payment_completed' | 'payment_failed';
  title: string;
  message: string;
  transactionId: string;
  userId: string;
  amount?: number;
  timestamp: string;
  read: boolean;
}

export function PaymentNotifications() {
  const [notifications, setNotifications] = useState<PaymentNotification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread' | 'completed' | 'pending'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadNotifications();
    
    // Poll for new notifications every 5 seconds
    const interval = setInterval(loadNotifications, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadNotifications = () => {
    const stored = localStorage.getItem('admin_notifications') || '[]';
    const parsed = JSON.parse(stored);
    setNotifications(parsed);
  };

  const markAsRead = (id: string) => {
    const updated = notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    );
    setNotifications(updated);
    localStorage.setItem('admin_notifications', JSON.stringify(updated));
  };

  const markAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    localStorage.setItem('admin_notifications', JSON.stringify(updated));
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id: string) => {
    const updated = notifications.filter(n => n.id !== id);
    setNotifications(updated);
    localStorage.setItem('admin_notifications', JSON.stringify(updated));
    toast.success('Notification deleted');
  };

  const viewTransaction = (transactionId: string) => {
    const transactions = JSON.parse(localStorage.getItem('sapphire_transactions') || '[]');
    const transaction = transactions.find((t: any) => t.id === transactionId);
    
    if (transaction) {
      // Show transaction details
      toast.info('Transaction Details', {
        description: `Amount: $${transaction.amount} | Sapphires: ${transaction.totalSapphires} | Status: ${transaction.status}`,
        duration: 5000,
      });
    }
  };

  const creditSapphires = (notification: PaymentNotification) => {
    const transactions = JSON.parse(localStorage.getItem('sapphire_transactions') || '[]');
    const transaction = transactions.find((t: any) => t.id === notification.transactionId);
    
    if (transaction && transaction.status === 'pending') {
      // Update transaction to completed
      const updatedTransactions = transactions.map((t: any) =>
        t.id === notification.transactionId
          ? { ...t, status: 'completed', completedAt: new Date().toISOString() }
          : t
      );
      localStorage.setItem('sapphire_transactions', JSON.stringify(updatedTransactions));

      // Notify user
      const userNotifications = JSON.parse(
        localStorage.getItem(`user_notifications_${notification.userId}`) || '[]'
      );
      userNotifications.unshift({
        id: `notif_${Date.now()}`,
        type: 'payment_success',
        title: 'Payment Approved! 🎉',
        message: `${transaction.totalSapphires.toLocaleString()} Sapphires have been credited to your account`,
        transactionId: transaction.id,
        timestamp: new Date().toISOString(),
        read: false,
      });
      localStorage.setItem(
        `user_notifications_${notification.userId}`,
        JSON.stringify(userNotifications)
      );

      // Update notification
      const updatedNotification: PaymentNotification = {
        ...notification,
        type: 'payment_completed',
        title: 'Payment Approved',
        message: `Payment approved. ${transaction.totalSapphires} Sapphires credited to user.`,
      };

      const updatedNotifications = notifications.map(n =>
        n.id === notification.id ? updatedNotification : n
      );
      setNotifications(updatedNotifications);
      localStorage.setItem('admin_notifications', JSON.stringify(updatedNotifications));

      toast.success('Sapphires credited successfully!');
    }
  };

  const filteredNotifications = notifications
    .filter(n => {
      if (filter === 'unread') return !n.read;
      if (filter === 'completed') return n.type === 'payment_completed';
      if (filter === 'pending') return n.type === 'payment_initiated';
      return true;
    })
    .filter(n =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.transactionId.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const unreadCount = notifications.filter(n => !n.read).length;
  const pendingCount = notifications.filter(n => n.type === 'payment_initiated').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Payment Notifications</h2>
          <p className="text-gray-600">Monitor and manage payment transactions</p>
        </div>
        <Button onClick={markAllAsRead} variant="outline">
          <CheckCircle className="w-4 h-4 mr-2" />
          Mark All Read
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Notifications</p>
                <p className="text-2xl font-bold">{notifications.length}</p>
              </div>
              <Bell className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Unread</p>
                <p className="text-2xl font-bold text-orange-600">{unreadCount}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Approval</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed Today</p>
                <p className="text-2xl font-bold text-green-600">
                  {notifications.filter(n => {
                    const today = new Date().toDateString();
                    return n.type === 'payment_completed' && 
                           new Date(n.timestamp).toDateString() === today;
                  }).length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search notifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={filter === 'unread' ? 'default' : 'outline'}
                onClick={() => setFilter('unread')}
                size="sm"
              >
                Unread ({unreadCount})
              </Button>
              <Button
                variant={filter === 'pending' ? 'default' : 'outline'}
                onClick={() => setFilter('pending')}
                size="sm"
              >
                Pending ({pendingCount})
              </Button>
              <Button
                variant={filter === 'completed' ? 'default' : 'outline'}
                onClick={() => setFilter('completed')}
                size="sm"
              >
                Completed
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        <AnimatePresence>
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No notifications found</p>
              </CardContent>
            </Card>
          ) : (
            filteredNotifications.map((notification) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                layout
              >
                <Card
                  className={`border-l-4 ${
                    notification.type === 'payment_completed'
                      ? 'border-l-green-500'
                      : notification.type === 'payment_initiated'
                      ? 'border-l-yellow-500'
                      : 'border-l-red-500'
                  } ${!notification.read ? 'bg-blue-50' : ''}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          notification.type === 'payment_completed'
                            ? 'bg-green-100'
                            : notification.type === 'payment_initiated'
                            ? 'bg-yellow-100'
                            : 'bg-red-100'
                        }`}
                      >
                        {notification.type === 'payment_completed' ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : notification.type === 'payment_initiated' ? (
                          <Clock className="w-6 h-6 text-yellow-600" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-600" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1">
                              {notification.title}
                            </h4>
                            <p className="text-sm text-gray-600">{notification.message}</p>
                          </div>
                          {!notification.read && (
                            <Badge className="bg-blue-500 ml-2">New</Badge>
                          )}
                        </div>

                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(notification.timestamp).toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            User ID: {notification.userId}
                          </span>
                          {notification.amount && (
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3" />
                              ${notification.amount}
                            </span>
                          )}
                        </div>

                        {/* Transaction ID */}
                        <div className="mb-3">
                          <Badge variant="outline" className="text-xs font-mono">
                            {notification.transactionId}
                          </Badge>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          {notification.type === 'payment_initiated' && (
                            <Button
                              size="sm"
                              onClick={() => creditSapphires(notification)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Gem className="w-4 h-4 mr-2" />
                              Approve & Credit
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => viewTransaction(notification.transactionId)}
                          >
                            View Details
                          </Button>
                          {!notification.read && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => markAsRead(notification.id)}
                            >
                              Mark Read
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => deleteNotification(notification.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
