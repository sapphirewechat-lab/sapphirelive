import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Bell,
  Plus,
  Send,
  Users,
  Target,
  Calendar,
  Clock,
  Eye,
  Trash2,
  Edit,
  Copy,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  Gift,
  Star,
  Zap,
  Heart,
  TrendingUp,
  Filter
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { toast } from 'sonner';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'promo' | 'update' | 'gift';
  icon: string;
  targetAudience: 'all' | 'users' | 'influencers' | 'vip' | 'custom';
  customAudience?: string[];
  status: 'draft' | 'scheduled' | 'sent' | 'failed';
  scheduledFor?: string;
  sentAt?: string;
  recipients: number;
  opened: number;
  clicked: number;
  actionUrl?: string;
  actionText?: string;
  imageUrl?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  expiresAt?: string;
  createdBy: string;
  createdAt: string;
}

export function NotificationManagement() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Partial<Notification>>({
    title: '',
    message: '',
    type: 'info',
    icon: 'bell',
    targetAudience: 'all',
    status: 'draft',
    priority: 'medium',
    actionText: '',
    actionUrl: '',
    imageUrl: '',
  });

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const mockNotifications: Notification[] = [
        {
          id: '1',
          title: 'New VIP Tier Available! 👑',
          message: 'Upgrade to Diamond VIP and get exclusive benefits',
          type: 'promo',
          icon: 'crown',
          targetAudience: 'users',
          status: 'sent',
          sentAt: new Date().toISOString(),
          recipients: 15432,
          opened: 8932,
          clicked: 3421,
          actionUrl: '/vip-upgrade',
          actionText: 'Upgrade Now',
          priority: 'high',
          createdBy: 'Admin',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: '2',
          title: 'Daily Login Bonus 🎁',
          message: 'Claim your free 50 Sapphires for logging in today!',
          type: 'gift',
          icon: 'gift',
          targetAudience: 'all',
          status: 'sent',
          sentAt: new Date().toISOString(),
          recipients: 28453,
          opened: 18932,
          clicked: 12421,
          actionUrl: '/claim-bonus',
          actionText: 'Claim Now',
          priority: 'medium',
          expiresAt: new Date(Date.now() + 86400000).toISOString(),
          createdBy: 'System',
          createdAt: new Date().toISOString(),
        },
        {
          id: '3',
          title: 'Scheduled Maintenance',
          message: 'Platform will be under maintenance tomorrow from 2 AM to 4 AM',
          type: 'warning',
          icon: 'alert',
          targetAudience: 'all',
          status: 'scheduled',
          scheduledFor: new Date(Date.now() + 43200000).toISOString(),
          recipients: 0,
          opened: 0,
          clicked: 0,
          priority: 'urgent',
          createdBy: 'Admin',
          createdAt: new Date().toISOString(),
        },
        {
          id: '4',
          title: 'New Features Released! ✨',
          message: 'Check out the new party room features and special effects',
          type: 'update',
          icon: 'sparkles',
          targetAudience: 'all',
          status: 'draft',
          recipients: 0,
          opened: 0,
          clicked: 0,
          actionUrl: '/features',
          actionText: 'Explore',
          priority: 'medium',
          createdBy: 'Admin',
          createdAt: new Date().toISOString(),
        },
      ];

      setNotifications(mockNotifications);
    } catch (error) {
      console.error('Error loading notifications:', error);
      toast.error('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNotification = async () => {
    setLoading(true);
    try {
      const newNotification: Notification = {
        ...formData as Notification,
        id: Date.now().toString(),
        recipients: 0,
        opened: 0,
        clicked: 0,
        createdBy: 'Admin',
        createdAt: new Date().toISOString(),
      };

      setNotifications(prev => [...prev, newNotification]);
      toast.success('Notification created successfully!');
      setShowCreateDialog(false);
      resetForm();
    } catch (error) {
      console.error('Error creating notification:', error);
      toast.error('Failed to create notification');
    } finally {
      setLoading(false);
    }
  };

  const handleSendNotification = async (notification: Notification) => {
    setLoading(true);
    try {
      const recipientCount = getRecipientCount(notification.targetAudience);
      
      setNotifications(prev =>
        prev.map(n =>
          n.id === notification.id
            ? { 
                ...n, 
                status: 'sent' as const, 
                sentAt: new Date().toISOString(),
                recipients: recipientCount
              }
            : n
        )
      );

      toast.success(`Notification sent to ${recipientCount.toLocaleString()} users!`);
    } catch (error) {
      console.error('Error sending notification:', error);
      toast.error('Failed to send notification');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNotification = async () => {
    if (!selectedNotification) return;

    setLoading(true);
    try {
      setNotifications(prev => prev.filter(n => n.id !== selectedNotification.id));
      toast.success('Notification deleted successfully!');
      setShowDeleteDialog(false);
      setSelectedNotification(null);
    } catch (error) {
      console.error('Error deleting notification:', error);
      toast.error('Failed to delete notification');
    } finally {
      setLoading(false);
    }
  };

  const handleDuplicateNotification = (notification: Notification) => {
    const duplicated: Notification = {
      ...notification,
      id: Date.now().toString(),
      title: `${notification.title} (Copy)`,
      status: 'draft',
      recipients: 0,
      opened: 0,
      clicked: 0,
      sentAt: undefined,
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [...prev, duplicated]);
    toast.success('Notification duplicated!');
  };

  const getRecipientCount = (audience: Notification['targetAudience']): number => {
    const counts = {
      all: 28453,
      users: 15432,
      influencers: 3521,
      vip: 1243,
      custom: 500,
    };
    return counts[audience] || 0;
  };

  const openPreviewDialog = (notification: Notification) => {
    setSelectedNotification(notification);
    setShowPreviewDialog(true);
  };

  const openDeleteDialog = (notification: Notification) => {
    setSelectedNotification(notification);
    setShowDeleteDialog(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      message: '',
      type: 'info',
      icon: 'bell',
      targetAudience: 'all',
      status: 'draft',
      priority: 'medium',
      actionText: '',
      actionUrl: '',
      imageUrl: '',
    });
  };

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch =
      notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTab =
      activeTab === 'all' ||
      (activeTab === 'sent' && notification.status === 'sent') ||
      (activeTab === 'scheduled' && notification.status === 'scheduled') ||
      (activeTab === 'draft' && notification.status === 'draft');

    return matchesSearch && matchesTab;
  });

  const stats = {
    total: notifications.length,
    sent: notifications.filter(n => n.status === 'sent').length,
    scheduled: notifications.filter(n => n.status === 'scheduled').length,
    totalRecipients: notifications.reduce((sum, n) => sum + n.recipients, 0),
    totalOpened: notifications.reduce((sum, n) => sum + n.opened, 0),
    avgOpenRate: notifications.length > 0
      ? ((notifications.reduce((sum, n) => sum + (n.recipients > 0 ? (n.opened / n.recipients) * 100 : 0), 0)) / notifications.filter(n => n.recipients > 0).length).toFixed(1)
      : 0,
  };

  const getTypeIcon = (type: Notification['type']) => {
    const icons = {
      info: Info,
      success: CheckCircle,
      warning: AlertTriangle,
      promo: Star,
      update: Zap,
      gift: Gift,
    };
    return icons[type];
  };

  const getTypeColor = (type: Notification['type']) => {
    const colors = {
      info: 'bg-blue-100 text-blue-700',
      success: 'bg-green-100 text-green-700',
      warning: 'bg-yellow-100 text-yellow-700',
      promo: 'bg-purple-100 text-purple-700',
      update: 'bg-indigo-100 text-indigo-700',
      gift: 'bg-pink-100 text-pink-700',
    };
    return colors[type];
  };

  const getPriorityBadge = (priority: Notification['priority']) => {
    const config = {
      low: { color: 'bg-gray-500', text: 'Low' },
      medium: { color: 'bg-blue-500', text: 'Medium' },
      high: { color: 'bg-orange-500', text: 'High' },
      urgent: { color: 'bg-red-500', text: 'Urgent' },
    };
    const { color, text } = config[priority];
    return <Badge className={`${color} text-white`}>{text}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">Notification Management</h2>
          <p className="text-gray-400">Send push notifications and in-app messages to users</p>
        </div>
        <Button
          onClick={() => setShowCreateDialog(true)}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Notification
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Sent</p>
                <p className="text-2xl font-bold">{stats.sent}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Send className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Recipients</p>
                <p className="text-2xl font-bold">{stats.totalRecipients.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Opened</p>
                <p className="text-2xl font-bold">{stats.totalOpened.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg Open Rate</p>
                <p className="text-2xl font-bold">{stats.avgOpenRate}%</p>
              </div>
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-pink-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <Input
            placeholder="Search notifications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
          <TabsTrigger value="sent">Sent ({stats.sent})</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled ({stats.scheduled})</TabsTrigger>
          <TabsTrigger value="draft">Drafts</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Audience</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Open Rate</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredNotifications.map((notification) => {
                    const TypeIcon = getTypeIcon(notification.type);
                    const openRate = notification.recipients > 0 
                      ? ((notification.opened / notification.recipients) * 100).toFixed(1)
                      : 0;

                    return (
                      <TableRow key={notification.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(notification.type)}`}>
                              <TypeIcon className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium">{notification.title}</p>
                              <p className="text-xs text-gray-500">{notification.message.slice(0, 50)}...</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{notification.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{notification.targetAudience}</Badge>
                        </TableCell>
                        <TableCell>{getPriorityBadge(notification.priority)}</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              notification.status === 'sent' ? 'bg-green-500 text-white' :
                              notification.status === 'scheduled' ? 'bg-blue-500 text-white' :
                              notification.status === 'draft' ? 'bg-gray-500 text-white' :
                              'bg-red-500 text-white'
                            }
                          >
                            {notification.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-gray-500" />
                            {notification.recipients.toLocaleString()}
                          </div>
                        </TableCell>
                        <TableCell>
                          {notification.recipients > 0 ? (
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                                <div
                                  className="bg-green-500 h-2 rounded-full"
                                  style={{ width: `${openRate}%` }}
                                />
                              </div>
                              <span className="text-xs font-medium">{openRate}%</span>
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => openPreviewDialog(notification)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            {notification.status === 'draft' && (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleSendNotification(notification)}
                                className="text-green-600"
                              >
                                <Send className="w-4 h-4" />
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDuplicateNotification(notification)}
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => openDeleteDialog(notification)}
                              className="text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Notification</DialogTitle>
            <DialogDescription>Send a notification to your users</DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Basic Info */}
            <div className="space-y-4">
              <div>
                <Label>Title *</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter notification title"
                />
              </div>

              <div>
                <Label>Message *</Label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Enter notification message"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Type</Label>
                  <select
                    className="w-full border rounded-md p-2"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  >
                    <option value="info">Info</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="promo">Promo</option>
                    <option value="update">Update</option>
                    <option value="gift">Gift</option>
                  </select>
                </div>

                <div>
                  <Label>Priority</Label>
                  <select
                    className="w-full border rounded-md p-2"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <Label>Target Audience</Label>
                <select
                  className="w-full border rounded-md p-2"
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value as any })}
                >
                  <option value="all">All Users</option>
                  <option value="users">Regular Users</option>
                  <option value="influencers">Influencers</option>
                  <option value="vip">VIP Members</option>
                  <option value="custom">Custom Audience</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Estimated recipients: {getRecipientCount(formData.targetAudience || 'all').toLocaleString()}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Action Text (Optional)</Label>
                  <Input
                    value={formData.actionText}
                    onChange={(e) => setFormData({ ...formData, actionText: e.target.value })}
                    placeholder="e.g., Learn More"
                  />
                </div>

                <div>
                  <Label>Action URL (Optional)</Label>
                  <Input
                    value={formData.actionUrl}
                    onChange={(e) => setFormData({ ...formData, actionUrl: e.target.value })}
                    placeholder="/path/to/page"
                  />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleCreateNotification}
              disabled={!formData.title || !formData.message || loading}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {loading ? 'Creating...' : 'Create Notification'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Notification Preview</DialogTitle>
            <DialogDescription>Preview how this notification will appear to users</DialogDescription>
          </DialogHeader>

          {selectedNotification && (
            <div className="space-y-4">
              {/* Mobile Preview */}
              <div className="border-4 border-gray-800 rounded-3xl p-4 bg-gray-100">
                <div className="bg-white rounded-2xl shadow-lg p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getTypeColor(selectedNotification.type)}`}>
                      {React.createElement(getTypeIcon(selectedNotification.type), { className: 'w-6 h-6' })}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm mb-1">{selectedNotification.title}</p>
                      <p className="text-sm text-gray-600">{selectedNotification.message}</p>
                    </div>
                  </div>

                  {selectedNotification.actionText && (
                    <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                      {selectedNotification.actionText}
                    </Button>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Recipients</p>
                  <p className="text-xl font-bold">{selectedNotification.recipients.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Opened</p>
                  <p className="text-xl font-bold">{selectedNotification.opened.toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setShowPreviewDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">Delete Notification</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this notification? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {selectedNotification && (
            <div className="py-4">
              <div className="p-4 border rounded-lg bg-gray-50">
                <p className="font-medium">{selectedNotification.title}</p>
                <p className="text-sm text-gray-500">{selectedNotification.message}</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDeleteNotification}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {loading ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}