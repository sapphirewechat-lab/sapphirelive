import { toast } from 'sonner';
import { UniqueIdService } from '../../utils/uniqueId';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import {
  Search,
  MoreVertical,
  Eye,
  Edit,
  Ban,
  CheckCircle,
  XCircle,
  DollarSign,
  Video,
  Gift,
  TrendingUp,
  Calendar,
  Star,
  MessageCircle,
  Shield,
  AlertTriangle,
  Trash2,
  Unlock,
  Lock,
  Crown,
  Gamepad2,
  Clock,
  Users,
  Radio
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'agent';
  status: 'Active' | 'Suspended' | 'Banned';
  verified: boolean;
  joinedDate: string;
  lastActive: string;
  // Stats
  totalCalls: number;
  totalSpent?: number;
  totalEarned?: number;
  rating?: number;
  reviews?: number;
  followers?: number;
  gamesPlayed?: number;
  gamesWon?: number;
  // Permissions
  canCall: boolean;
  canMessage: boolean;
  canLivestream: boolean;
  canPlayGames: boolean;
  canReceiveGifts: boolean;
}

export function ProfileManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<'all' | 'user' | 'agent'>('all');
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  // Mock data
  const profiles: UserProfile[] = [
    {
      id: UniqueIdService.generate('user'),
      name: 'John Doe',
      email: 'john@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
      role: 'user',
      status: 'Active',
      verified: true,
      joinedDate: '2024-01-15',
      lastActive: '2024-12-22 10:30 AM',
      totalCalls: 234,
      totalSpent: 1234.50,
      gamesPlayed: 156,
      gamesWon: 89,
      canCall: true,
      canMessage: true,
      canLivestream: false,
      canPlayGames: true,
      canReceiveGifts: true,
    },
    {
      id: UniqueIdService.generate('agent'),
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      role: 'agent',
      status: 'Active',
      verified: true,
      joinedDate: '2024-02-20',
      lastActive: '2024-12-22 11:45 AM',
      totalCalls: 567,
      totalEarned: 2450.00,
      rating: 4.8,
      reviews: 234,
      followers: 1234,
      gamesPlayed: 45,
      gamesWon: 28,
      canCall: true,
      canMessage: true,
      canLivestream: true,
      canPlayGames: true,
      canReceiveGifts: true,
    },
    {
      id: UniqueIdService.generate('user'),
      name: 'Mike Chen',
      email: 'mike@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
      role: 'user',
      status: 'Active',
      verified: true,
      joinedDate: '2024-03-10',
      lastActive: '2024-12-22 09:15 AM',
      totalCalls: 89,
      totalSpent: 567.00,
      gamesPlayed: 234,
      gamesWon: 145,
      canCall: true,
      canMessage: true,
      canLivestream: false,
      canPlayGames: true,
      canReceiveGifts: true,
    },
    {
      id: UniqueIdService.generate('agent'),
      name: 'Emma Wilson',
      email: 'emma@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      role: 'agent',
      status: 'Active',
      verified: true,
      joinedDate: '2024-04-05',
      lastActive: '2024-12-22 08:30 AM',
      totalCalls: 892,
      totalEarned: 3680.00,
      rating: 4.9,
      reviews: 456,
      followers: 2345,
      gamesPlayed: 67,
      gamesWon: 42,
      canCall: true,
      canMessage: true,
      canLivestream: true,
      canPlayGames: true,
      canReceiveGifts: true,
    },
    {
      id: UniqueIdService.generate('user'),
      name: 'Alex Brown',
      email: 'alex@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      role: 'user',
      status: 'Suspended',
      verified: false,
      joinedDate: '2024-05-12',
      lastActive: '2024-12-20 04:20 PM',
      totalCalls: 12,
      totalSpent: 45.00,
      gamesPlayed: 8,
      gamesWon: 2,
      canCall: false,
      canMessage: false,
      canLivestream: false,
      canPlayGames: false,
      canReceiveGifts: false,
    },
  ];

  const filteredProfiles = profiles.filter(profile => {
    const matchesSearch = profile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         profile.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === 'all' || profile.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleViewDetails = (profile: UserProfile) => {
    setSelectedProfile(profile);
    setShowDetailsDialog(true);
  };

  const handleEditProfile = (profile: UserProfile) => {
    setSelectedProfile(profile);
    setShowEditDialog(true);
  };

  const handleSuspend = (profileId: string) => {
    console.log('Suspend profile:', profileId);
  };

  const handleActivate = (profileId: string) => {
    console.log('Activate profile:', profileId);
  };

  const handleBan = (profileId: string) => {
    console.log('Ban profile:', profileId);
  };

  const handleDelete = (profileId: string) => {
    console.log('Delete profile:', profileId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold">Profile Management</h2>
        <p className="text-gray-600">Manage user and agent profiles, permissions, and access control</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedRole} onValueChange={(value: any) => setSelectedRole(value)}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="user">Users Only</SelectItem>
                <SelectItem value="agent">Agents Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Profiles Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            {filteredProfiles.length} Profile{filteredProfiles.length !== 1 ? 's' : ''} Found
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead>Stats</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProfiles.map((profile) => (
                <TableRow key={profile.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={profile.avatar} />
                        <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{profile.name}</p>
                          {profile.verified && (
                            <CheckCircle className="w-4 h-4 text-blue-500" />
                          )}
                        </div>
                        <p className="text-sm text-gray-500">{profile.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={profile.role === 'agent' ? 'default' : 'secondary'}
                      className={profile.role === 'agent' ? 'bg-purple-600' : ''}
                    >
                      {profile.role === 'agent' ? <Crown className="w-3 h-3 mr-1" /> : null}
                      {profile.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        profile.status === 'Active' ? 'default' :
                        profile.status === 'Suspended' ? 'secondary' : 'destructive'
                      }
                    >
                      {profile.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {new Date(profile.joinedDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {profile.lastActive}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-xs">
                        <Video className="w-3 h-3 mr-1" />
                        {profile.totalCalls}
                      </Badge>
                      {profile.gamesPlayed !== undefined && (
                        <Badge variant="outline" className="text-xs">
                          <Gamepad2 className="w-3 h-3 mr-1" />
                          {profile.gamesPlayed}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewDetails(profile)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditProfile(profile)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      {profile.status === 'Active' ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleSuspend(profile.id)}
                        >
                          <Ban className="w-4 h-4 text-orange-500" />
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleActivate(profile.id)}
                        >
                          <Unlock className="w-4 h-4 text-green-500" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Profile Details</DialogTitle>
            <DialogDescription>
              Complete profile information and statistics
            </DialogDescription>
          </DialogHeader>

          {selectedProfile && (
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="stats">Statistics</TabsTrigger>
                <TabsTrigger value="permissions">Permissions</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={selectedProfile.avatar} />
                    <AvatarFallback className="text-2xl">
                      {selectedProfile.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-2xl font-bold">{selectedProfile.name}</h3>
                      {selectedProfile.verified && (
                        <CheckCircle className="w-5 h-5 text-blue-500" />
                      )}
                    </div>
                    <p className="text-gray-600">{selectedProfile.email}</p>
                    <code className="text-xs text-gray-500 font-mono mt-1 block">ID: {selectedProfile.id}</code>
                    <div className="flex gap-2 mt-2">
                      <Badge variant={selectedProfile.role === 'agent' ? 'default' : 'secondary'}>
                        {selectedProfile.role}
                      </Badge>
                      <Badge variant={
                        selectedProfile.status === 'Active' ? 'default' :
                        selectedProfile.status === 'Suspended' ? 'secondary' : 'destructive'
                      }>
                        {selectedProfile.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 mb-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Joined</span>
                    </div>
                    <p className="font-semibold">
                      {new Date(selectedProfile.joinedDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 mb-1">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Last Active</span>
                    </div>
                    <p className="font-semibold">{selectedProfile.lastActive}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="stats" className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Video className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Total Calls</p>
                          <p className="text-2xl font-bold">{selectedProfile.totalCalls}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {selectedProfile.role === 'user' && (
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-green-600" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Total Spent</p>
                            <p className="text-2xl font-bold">${selectedProfile.totalSpent?.toFixed(2)}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {selectedProfile.role === 'agent' && (
                    <>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                              <DollarSign className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Total Earned</p>
                              <p className="text-2xl font-bold">${selectedProfile.totalEarned?.toFixed(2)}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="pt-6">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                              <Star className="w-6 h-6 text-yellow-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Rating</p>
                              <p className="text-2xl font-bold">{selectedProfile.rating} ⭐</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="pt-6">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                              <Users className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Followers</p>
                              <p className="text-2xl font-bold">{selectedProfile.followers}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </>
                  )}

                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                          <Gamepad2 className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Games Played</p>
                          <p className="text-2xl font-bold">{selectedProfile.gamesPlayed}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-6 h-6 text-pink-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Games Won</p>
                          <p className="text-2xl font-bold">{selectedProfile.gamesWon}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="permissions" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Access Control</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Video className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium">Video Calling</p>
                          <p className="text-sm text-gray-600">Allow making and receiving video calls</p>
                        </div>
                      </div>
                      <Switch checked={selectedProfile.canCall} />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <MessageCircle className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium">Messaging</p>
                          <p className="text-sm text-gray-600">Allow sending and receiving messages</p>
                        </div>
                      </div>
                      <Switch checked={selectedProfile.canMessage} />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Radio className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium">Live Streaming</p>
                          <p className="text-sm text-gray-600">Allow broadcasting live streams</p>
                        </div>
                      </div>
                      <Switch checked={selectedProfile.canLivestream} />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg bg-blue-50">
                      <div className="flex items-center gap-3">
                        <Gamepad2 className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium">Gaming Access</p>
                          <p className="text-sm text-gray-600">Allow participating in games and betting</p>
                        </div>
                      </div>
                      <Switch checked={selectedProfile.canPlayGames} />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Gift className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium">Gifts</p>
                          <p className="text-sm text-gray-600">Allow receiving gifts during calls</p>
                        </div>
                      </div>
                      <Switch checked={selectedProfile.canReceiveGifts} />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailsDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Profile Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>
              Update profile information and permissions
            </DialogDescription>
          </DialogHeader>

          {selectedProfile && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Name</Label>
                  <Input defaultValue={selectedProfile.name} />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input defaultValue={selectedProfile.email} type="email" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Role</Label>
                  <Select defaultValue={selectedProfile.role}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">User</SelectItem>
                      <SelectItem value="agent">Agent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Status</Label>
                  <Select defaultValue={selectedProfile.status}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Suspended">Suspended</SelectItem>
                      <SelectItem value="Banned">Banned</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold mb-4">Permissions</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Video Calling</Label>
                    <Switch defaultChecked={selectedProfile.canCall} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Messaging</Label>
                    <Switch defaultChecked={selectedProfile.canMessage} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Live Streaming</Label>
                    <Switch defaultChecked={selectedProfile.canLivestream} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-blue-600">Gaming Access</Label>
                    <Switch defaultChecked={selectedProfile.canPlayGames} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Receive Gifts</Label>
                    <Switch defaultChecked={selectedProfile.canReceiveGifts} />
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowEditDialog(false)}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}