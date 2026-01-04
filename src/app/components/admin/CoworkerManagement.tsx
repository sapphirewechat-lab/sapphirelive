import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  UserPlus,
  Edit,
  Trash2,
  Shield,
  Lock,
  Unlock,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
  Crown,
  Settings,
  Eye,
  Users,
  Key,
  AlertTriangle,
  Search
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { toast } from 'sonner';

interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'users' | 'content' | 'finance' | 'system' | 'reports';
}

interface CoworkerRole {
  id: string;
  name: string;
  displayName: string;
  permissions: string[];
  level: number;
}

interface Coworker {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  avatar?: string;
  status: 'active' | 'suspended' | 'pending';
  lastLogin?: string;
  createdAt: string;
  createdBy: string;
  permissions: string[];
  twoFactorEnabled: boolean;
}

const AVAILABLE_PERMISSIONS: Permission[] = [
  // Users
  { id: 'users.view', name: 'View Users', description: 'View user list and details', category: 'users' },
  { id: 'users.create', name: 'Create Users', description: 'Add new users', category: 'users' },
  { id: 'users.edit', name: 'Edit Users', description: 'Modify user information', category: 'users' },
  { id: 'users.delete', name: 'Delete Users', description: 'Remove users from platform', category: 'users' },
  { id: 'users.suspend', name: 'Suspend Users', description: 'Suspend/ban users', category: 'users' },
  
  // Content
  { id: 'content.view', name: 'View Content', description: 'View all content', category: 'content' },
  { id: 'content.moderate', name: 'Moderate Content', description: 'Review and moderate content', category: 'content' },
  { id: 'content.delete', name: 'Delete Content', description: 'Remove inappropriate content', category: 'content' },
  
  // Finance
  { id: 'finance.view', name: 'View Financials', description: 'View revenue and transactions', category: 'finance' },
  { id: 'finance.manage', name: 'Manage Payments', description: 'Process payments and refunds', category: 'finance' },
  { id: 'finance.payouts', name: 'Manage Payouts', description: 'Approve agent payouts', category: 'finance' },
  
  // System
  { id: 'system.settings', name: 'System Settings', description: 'Modify system configuration', category: 'system' },
  { id: 'system.api', name: 'API Settings', description: 'Manage API keys and integrations', category: 'system' },
  { id: 'system.security', name: 'Security Settings', description: 'Manage security policies', category: 'system' },
  
  // Reports
  { id: 'reports.view', name: 'View Reports', description: 'Access analytics and reports', category: 'reports' },
  { id: 'reports.export', name: 'Export Reports', description: 'Export data and reports', category: 'reports' }
];

const DEFAULT_ROLES: CoworkerRole[] = [
  {
    id: 'super_admin',
    name: 'super_admin',
    displayName: 'Super Admin',
    permissions: AVAILABLE_PERMISSIONS.map(p => p.id),
    level: 100
  },
  {
    id: 'admin',
    name: 'admin',
    displayName: 'Administrator',
    permissions: [
      'users.view', 'users.create', 'users.edit', 'users.suspend',
      'content.view', 'content.moderate', 'content.delete',
      'finance.view', 'finance.manage',
      'reports.view', 'reports.export'
    ],
    level: 80
  },
  {
    id: 'moderator',
    name: 'moderator',
    displayName: 'Moderator',
    permissions: [
      'users.view', 'users.suspend',
      'content.view', 'content.moderate', 'content.delete',
      'reports.view'
    ],
    level: 50
  },
  {
    id: 'support',
    name: 'support',
    displayName: 'Support Agent',
    permissions: [
      'users.view',
      'content.view',
      'finance.view',
      'reports.view'
    ],
    level: 30
  },
  {
    id: 'analyst',
    name: 'analyst',
    displayName: 'Data Analyst',
    permissions: [
      'users.view',
      'finance.view',
      'reports.view',
      'reports.export'
    ],
    level: 40
  }
];

export function CoworkerManagement() {
  const [coworkers, setCoworkers] = useState<Coworker[]>([]);
  const [roles] = useState<CoworkerRole[]>(DEFAULT_ROLES);
  const [selectedCoworker, setSelectedCoworker] = useState<Coworker | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showPermissionsDialog, setShowPermissionsDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Partial<Coworker>>({
    name: '',
    email: '',
    phone: '',
    role: 'support',
    status: 'pending',
    permissions: [],
    twoFactorEnabled: false
  });

  useEffect(() => {
    loadCoworkers();
  }, []);

  const loadCoworkers = async () => {
    setLoading(true);
    try {
      // Mock data
      const mockCoworkers: Coworker[] = [
        {
          id: '1',
          name: 'Sarah Johnson',
          email: 'sarah@sapphirelive.com',
          phone: '+1234567890',
          role: 'admin',
          status: 'active',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
          lastLogin: '2024-12-30 14:30',
          createdAt: '2024-01-15',
          createdBy: 'System',
          permissions: DEFAULT_ROLES.find(r => r.id === 'admin')?.permissions || [],
          twoFactorEnabled: true
        },
        {
          id: '2',
          name: 'Mike Chen',
          email: 'mike@sapphirelive.com',
          phone: '+1234567891',
          role: 'moderator',
          status: 'active',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
          lastLogin: '2024-12-30 12:15',
          createdAt: '2024-02-20',
          createdBy: 'Sarah Johnson',
          permissions: DEFAULT_ROLES.find(r => r.id === 'moderator')?.permissions || [],
          twoFactorEnabled: false
        },
        {
          id: '3',
          name: 'Emma Wilson',
          email: 'emma@sapphirelive.com',
          role: 'support',
          status: 'active',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
          lastLogin: '2024-12-30 10:00',
          createdAt: '2024-03-10',
          createdBy: 'Sarah Johnson',
          permissions: DEFAULT_ROLES.find(r => r.id === 'support')?.permissions || [],
          twoFactorEnabled: true
        }
      ];

      setCoworkers(mockCoworkers);
    } catch (error) {
      console.error('Error loading coworkers:', error);
      toast.error('Failed to load coworkers');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCoworker = async () => {
    setLoading(true);
    try {
      const roleData = roles.find(r => r.id === formData.role);
      
      const newCoworker: Coworker = {
        ...formData as Coworker,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
        createdBy: 'Current Admin',
        permissions: roleData?.permissions || [],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`
      };

      setCoworkers(prev => [...prev, newCoworker]);
      toast.success(`✅ Coworker ${newCoworker.name} added successfully!`);
      setShowAddDialog(false);
      resetForm();
    } catch (error) {
      console.error('Error adding coworker:', error);
      toast.error('Failed to add coworker');
    } finally {
      setLoading(false);
    }
  };

  const handleEditCoworker = async () => {
    if (!selectedCoworker) return;

    setLoading(true);
    try {
      setCoworkers(prev =>
        prev.map(worker =>
          worker.id === selectedCoworker.id
            ? { ...worker, ...formData }
            : worker
        )
      );

      toast.success(`✅ Coworker ${formData.name} updated successfully!`);
      setShowEditDialog(false);
      setSelectedCoworker(null);
      resetForm();
    } catch (error) {
      console.error('Error updating coworker:', error);
      toast.error('Failed to update coworker');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCoworker = async () => {
    if (!selectedCoworker) return;

    setLoading(true);
    try {
      setCoworkers(prev => prev.filter(worker => worker.id !== selectedCoworker.id));
      toast.success(`✅ Coworker ${selectedCoworker.name} removed successfully!`);
      setShowDeleteDialog(false);
      setSelectedCoworker(null);
    } catch (error) {
      console.error('Error deleting coworker:', error);
      toast.error('Failed to remove coworker');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (workerId: string, newStatus: Coworker['status']) => {
    setCoworkers(prev =>
      prev.map(worker =>
        worker.id === workerId ? { ...worker, status: newStatus } : worker
      )
    );
    toast.success('Status updated successfully!');
  };

  const handleToggle2FA = async (workerId: string) => {
    setCoworkers(prev =>
      prev.map(worker =>
        worker.id === workerId
          ? { ...worker, twoFactorEnabled: !worker.twoFactorEnabled }
          : worker
      )
    );
    toast.success('2FA setting updated!');
  };

  const openEditDialog = (worker: Coworker) => {
    setSelectedCoworker(worker);
    setFormData(worker);
    setShowEditDialog(true);
  };

  const openDeleteDialog = (worker: Coworker) => {
    setSelectedCoworker(worker);
    setShowDeleteDialog(true);
  };

  const openPermissionsDialog = (worker: Coworker) => {
    setSelectedCoworker(worker);
    setShowPermissionsDialog(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'support',
      status: 'pending',
      permissions: [],
      twoFactorEnabled: false
    });
  };

  const filteredCoworkers = coworkers.filter(worker => {
    const matchesSearch = 
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = filterRole === 'all' || worker.role === filterRole;

    return matchesSearch && matchesRole;
  });

  const stats = {
    total: coworkers.length,
    active: coworkers.filter(w => w.status === 'active').length,
    suspended: coworkers.filter(w => w.status === 'suspended').length,
    with2FA: coworkers.filter(w => w.twoFactorEnabled).length
  };

  const getRoleBadge = (roleId: string) => {
    const role = roles.find(r => r.id === roleId);
    if (!role) return null;

    const colors = {
      super_admin: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white',
      admin: 'bg-blue-600 text-white',
      moderator: 'bg-green-600 text-white',
      support: 'bg-gray-600 text-white',
      analyst: 'bg-orange-600 text-white'
    };

    return (
      <Badge className={colors[roleId as keyof typeof colors] || 'bg-gray-600 text-white'}>
        {role.displayName}
      </Badge>
    );
  };

  const getStatusBadge = (status: Coworker['status']) => {
    const colors = {
      active: 'bg-green-500 text-white',
      suspended: 'bg-red-500 text-white',
      pending: 'bg-yellow-500 text-white'
    };

    return <Badge className={colors[status]}>{status.toUpperCase()}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">Coworker Management</h2>
          <p className="text-gray-400">Manage admin team members and their permissions</p>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Add Coworker
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Coworkers</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active</p>
                <p className="text-2xl font-bold">{stats.active}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Suspended</p>
                <p className="text-2xl font-bold">{stats.suspended}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">With 2FA</p>
                <p className="text-2xl font-bold">{stats.with2FA}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div>
              <select
                className="w-full border rounded-md p-2"
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
              >
                <option value="all">All Roles</option>
                {roles.map(role => (
                  <option key={role.id} value={role.id}>{role.displayName}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Coworkers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Team Members ({filteredCoworkers.length})</CardTitle>
          <CardDescription>Manage your admin team and their access levels</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>2FA</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCoworkers.map((worker) => (
                <TableRow key={worker.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={worker.avatar} />
                        <AvatarFallback>{worker.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{worker.name}</p>
                        <p className="text-sm text-gray-500">ID: {worker.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <p className="text-sm flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {worker.email}
                      </p>
                      {worker.phone && (
                        <p className="text-sm flex items-center gap-1 text-gray-500">
                          <Phone className="w-3 h-3" />
                          {worker.phone}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{getRoleBadge(worker.role)}</TableCell>
                  <TableCell>{getStatusBadge(worker.status)}</TableCell>
                  <TableCell>
                    <Switch
                      checked={worker.twoFactorEnabled}
                      onCheckedChange={() => handleToggle2FA(worker.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {worker.lastLogin ? (
                        <>
                          <p>{worker.lastLogin.split(' ')[0]}</p>
                          <p className="text-gray-500">{worker.lastLogin.split(' ')[1]}</p>
                        </>
                      ) : (
                        <span className="text-gray-400">Never</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openPermissionsDialog(worker)}
                        title="View Permissions"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditDialog(worker)}
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      {worker.status === 'active' ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusChange(worker.id, 'suspended')}
                          className="text-yellow-600 hover:text-yellow-700"
                          title="Suspend"
                        >
                          <Lock className="w-4 h-4" />
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusChange(worker.id, 'active')}
                          className="text-green-600 hover:text-green-700"
                          title="Activate"
                        >
                          <Unlock className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openDeleteDialog(worker)}
                        className="text-red-600 hover:text-red-700"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredCoworkers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 text-lg">No coworkers found</p>
              <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Coworker Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Coworker</DialogTitle>
            <DialogDescription>Add a new team member to your admin panel</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label>Full Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
              />
            </div>

            <div>
              <Label>Email *</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@sapphirelive.com"
              />
            </div>

            <div>
              <Label>Phone</Label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1234567890"
              />
            </div>

            <div>
              <Label>Role *</Label>
              <select
                className="w-full border rounded-md p-2"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                {roles.map(role => (
                  <option key={role.id} value={role.id}>{role.displayName}</option>
                ))}
              </select>
            </div>

            <div>
              <Label>Status *</Label>
              <select
                className="w-full border rounded-md p-2"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              >
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>

            <div className="col-span-2">
              <div className="flex items-center gap-2">
                <Switch
                  checked={formData.twoFactorEnabled}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, twoFactorEnabled: checked })
                  }
                />
                <Label>Require Two-Factor Authentication</Label>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleAddCoworker}
              disabled={!formData.name || !formData.email || loading}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {loading ? 'Adding...' : 'Add Coworker'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Coworker</DialogTitle>
            <DialogDescription>Update coworker information and permissions</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label>Full Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <Label>Email *</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <Label>Phone</Label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div>
              <Label>Role *</Label>
              <select
                className="w-full border rounded-md p-2"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                {roles.map(role => (
                  <option key={role.id} value={role.id}>{role.displayName}</option>
                ))}
              </select>
            </div>

            <div>
              <Label>Status *</Label>
              <select
                className="w-full border rounded-md p-2"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              >
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>

            <div className="col-span-2">
              <div className="flex items-center gap-2">
                <Switch
                  checked={formData.twoFactorEnabled}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, twoFactorEnabled: checked })
                  }
                />
                <Label>Require Two-Factor Authentication</Label>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleEditCoworker}
              disabled={!formData.name || !formData.email || loading}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {loading ? 'Updating...' : 'Update Coworker'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-5 h-5" />
              Remove Coworker
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to remove this team member? They will lose all access immediately.
            </DialogDescription>
          </DialogHeader>

          {selectedCoworker && (
            <div className="py-4">
              <div className="flex items-center space-x-3 p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
                <Avatar>
                  <AvatarImage src={selectedCoworker.avatar} />
                  <AvatarFallback>{selectedCoworker.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedCoworker.name}</p>
                  <p className="text-sm text-gray-500">{selectedCoworker.email}</p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDeleteCoworker}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {loading ? 'Removing...' : 'Remove Coworker'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Permissions Dialog */}
      <Dialog open={showPermissionsDialog} onOpenChange={setShowPermissionsDialog}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Permissions</DialogTitle>
            <DialogDescription>
              {selectedCoworker && `Viewing permissions for ${selectedCoworker.name}`}
            </DialogDescription>
          </DialogHeader>

          {selectedCoworker && (
            <div className="space-y-6">
              {['users', 'content', 'finance', 'system', 'reports'].map(category => {
                const categoryPerms = AVAILABLE_PERMISSIONS.filter(p => p.category === category);
                const hasPerms = categoryPerms.filter(p =>
                  selectedCoworker.permissions.includes(p.id)
                );

                return (
                  <div key={category}>
                    <h3 className="font-semibold mb-3 capitalize flex items-center gap-2">
                      <Key className="w-4 h-4" />
                      {category} Permissions ({hasPerms.length}/{categoryPerms.length})
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {categoryPerms.map(perm => {
                        const hasPermission = selectedCoworker.permissions.includes(perm.id);
                        return (
                          <div
                            key={perm.id}
                            className={`p-3 border rounded-lg ${
                              hasPermission ? 'bg-green-50 border-green-200' : 'bg-gray-50'
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              {hasPermission ? (
                                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                              ) : (
                                <XCircle className="w-5 h-5 text-gray-400 mt-0.5" />
                              )}
                              <div>
                                <p className="font-medium text-sm">{perm.name}</p>
                                <p className="text-xs text-gray-600">{perm.description}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setShowPermissionsDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
