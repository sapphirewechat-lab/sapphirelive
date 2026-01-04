import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  User as UserIcon,
  Camera,
  DollarSign,
  Settings,
  Bell,
  Lock,
  Trash2,
  AlertTriangle,
  Check,
  Star,
  TrendingUp,
  Award,
  Target
} from 'lucide-react';
import { toast } from 'sonner';
import { Progress } from '../ui/progress';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AgentProfileProps {
  user: User;
  onLogout: () => void;
}

export function AgentProfile({ user, onLogout }: AgentProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState('+1 234 567 8900');
  const [bio, setBio] = useState('Professional video call agent with 2+ years of experience');
  const [hourlyRate, setHourlyRate] = useState('25.00');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Mock agent data
  const agentData = {
    rating: 4.9,
    totalCalls: 1250,
    totalEarnings: 31250.50,
    thisMonthEarnings: 2450.80,
    completionRate: 98,
    responseTime: '< 30s',
    specialties: ['Business', 'Lifestyle', 'Travel'],
    memberSince: 'Jan 2023',
    verificationStatus: 'verified'
  };

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleDeleteAccount = () => {
    toast.error('Account deletion requested. You will receive a confirmation email.');
    setShowDeleteConfirm(false);
    setTimeout(() => onLogout(), 2000);
  };

  const handleWithdraw = () => {
    toast.success('Withdrawal request submitted! Funds will be transferred within 2-3 business days.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Profile & Settings</h2>
        <p className="text-gray-600">Manage your agent account and earnings</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="earnings">Earnings</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Agent Profile</CardTitle>
              <CardDescription>Your public profile information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <Button
                    size="sm"
                    className="absolute bottom-0 right-0 rounded-full w-8 h-8 p-0"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{user.name}</h3>
                  <p className="text-gray-600">{user.email}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge className="bg-green-600">
                      <Check className="w-3 h-3 mr-1" />
                      Verified Agent
                    </Badge>
                    <Badge variant="secondary">
                      <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                      {agentData.rating} Rating
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rate">Hourly Rate ($)</Label>
                  <Input
                    id="rate"
                    type="number"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  disabled={!isEditing}
                  className="w-full min-h-[100px] px-3 py-2 border rounded-md"
                />
              </div>

              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <Button onClick={handleSaveProfile}>
                      <Check className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => setIsEditing(true)}>
                    Edit Profile
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Performance Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Star className="w-8 h-8 mx-auto mb-2 text-yellow-600 fill-yellow-400" />
                  <p className="text-2xl font-bold">{agentData.rating}</p>
                  <p className="text-sm text-gray-600">Average Rating</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <TrendingUp className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-2xl font-bold">{agentData.totalCalls}</p>
                  <p className="text-sm text-gray-600">Total Calls</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Award className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <p className="text-2xl font-bold">{agentData.completionRate}%</p>
                  <p className="text-sm text-gray-600">Completion Rate</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Target className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <p className="text-2xl font-bold">{agentData.responseTime}</p>
                  <p className="text-sm text-gray-600">Response Time</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Earnings Tab */}
        <TabsContent value="earnings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                Earnings Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <p className="text-sm text-gray-600 mb-1">Total Earnings</p>
                  <p className="text-4xl font-bold text-green-700">
                    ${agentData.totalEarnings.toFixed(2)}
                  </p>
                  <p className="text-sm text-green-600 mt-2">All time</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-gray-600 mb-1">This Month</p>
                  <p className="text-4xl font-bold text-blue-700">
                    ${agentData.thisMonthEarnings.toFixed(2)}
                  </p>
                  <p className="text-sm text-blue-600 mt-2">+23% from last month</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Monthly Target Progress</span>
                  <span className="text-sm font-semibold">$2,450 / $3,000</span>
                </div>
                <Progress value={82} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payout Settings</CardTitle>
              <CardDescription>Manage your payment methods and withdrawals</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold">Available Balance</p>
                  <p className="text-2xl font-bold text-green-600">$1,245.80</p>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Minimum withdrawal amount: $50.00
                </p>
                <Button onClick={handleWithdraw} className="w-full">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Request Withdrawal
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Payment Method</Label>
                <div className="grid gap-2">
                  <div className="p-3 border rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-medium">Bank Account</p>
                      <p className="text-sm text-gray-600">****1234</p>
                    </div>
                    <Badge>Primary</Badge>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Add Payment Method
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">New Call Requests</p>
                  <p className="text-sm text-gray-600">Get notified when users request calls</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Messages</p>
                  <p className="text-sm text-gray-600">Notifications for new messages</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Earnings Updates</p>
                  <p className="text-sm text-gray-600">Weekly earnings summaries</p>
                </div>
                <input type="checkbox" className="toggle" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Specialties (Shown to users)</Label>
                <div className="flex flex-wrap gap-2">
                  {agentData.specialties.map((specialty) => (
                    <Badge key={specialty} variant="secondary">
                      {specialty}
                    </Badge>
                  ))}
                  <Button variant="outline" size="sm">+ Add</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Password & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button>Change Password</Button>
              <div className="pt-4 border-t">
                <h4 className="font-semibold mb-2">Two-Factor Authentication</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Add an extra layer of security to your account
                </p>
                <Button variant="outline">Enable 2FA</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="w-5 h-5" />
                Danger Zone
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!showDeleteConfirm ? (
                <div>
                  <p className="text-sm text-gray-600 mb-4">
                    Once you delete your account, there is no going back. All your earnings history and data will be permanently deleted.
                  </p>
                  <Button
                    variant="destructive"
                    onClick={() => setShowDeleteConfirm(true)}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              ) : (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="font-semibold text-red-900 mb-2">Are you absolutely sure?</p>
                  <p className="text-sm text-red-700 mb-4">
                    This action cannot be undone. This will permanently delete your agent account and remove all your data.
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="destructive"
                      onClick={handleDeleteAccount}
                    >
                      Yes, Delete My Account
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowDeleteConfirm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
