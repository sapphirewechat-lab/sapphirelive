import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Crown, 
  Coins, 
  Settings, 
  User as UserIcon,
  Mail,
  Phone,
  MapPin,
  Camera,
  CreditCard,
  Shield,
  Bell,
  Lock,
  Trash2,
  AlertTriangle,
  Check,
  Star,
  Zap,
  History,
  Languages,
  Globe
} from 'lucide-react';
import { toast } from 'sonner';
import { Progress } from '../ui/progress';
import { TransactionHistory } from '../TransactionHistory';
import { TranslationSettings } from '../TranslationSettings';
import { PaymentMethods } from '../PaymentMethods';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface UserProfileProps {
  user: User;
  onLogout: () => void;
}

export function UserProfile({ user, onLogout }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState('+1 234 567 8900');
  const [location, setLocation] = useState('New York, USA');
  const [dob, setDob] = useState('1995-03-15');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const calculateAge = (dateOfBirth: string): number => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Mock user data
  const profileData = {
    subscription: 'Premium',
    subscriptionExpiry: '2026-01-20',
    credits: 450,
    vipStatus: true,
    vipExpiry: '2025-12-31',
    memberSince: 'Jan 2024',
    totalCalls: 156,
    favoriteAgents: 12
  };

  const subscriptionPlans = [
    {
      name: 'Basic',
      price: 9.99,
      credits: 100,
      features: ['100 calling credits', 'Standard quality', 'Email support'],
      current: false
    },
    {
      name: 'Premium',
      price: 19.99,
      credits: 250,
      features: ['250 calling credits', 'HD quality', 'Priority support', '5 free gifts'],
      current: true
    },
    {
      name: 'VIP',
      price: 49.99,
      credits: 750,
      features: ['750 calling credits', '4K quality', '24/7 support', 'Unlimited gifts', 'Exclusive agents'],
      current: false
    }
  ];

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleDeleteAccount = () => {
    toast.error('Account deletion requested. You will receive a confirmation email.');
    setShowDeleteConfirm(false);
    setTimeout(() => onLogout(), 2000);
  };

  const handleUpgradeSubscription = (planName: string) => {
    toast.success(`Upgraded to ${planName} plan!`);
  };

  const handleBuyCredits = (amount: number) => {
    toast.success(`Added ${amount} credits to your account!`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Profile & Settings</h2>
        <p className="text-gray-600">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="vip">VIP & Credits</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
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
                    {profileData.vipStatus && (
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                        <Crown className="w-3 h-3 mr-1" />
                        VIP Member
                      </Badge>
                    )}
                    <Badge variant="secondary">
                      {profileData.subscription}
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
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <select
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'other')}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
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

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Coins className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                  <p className="text-2xl font-bold">{profileData.credits}</p>
                  <p className="text-sm text-gray-600">Credits</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Phone className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-2xl font-bold">{profileData.totalCalls}</p>
                  <p className="text-sm text-gray-600">Total Calls</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Star className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <p className="text-2xl font-bold">{profileData.favoriteAgents}</p>
                  <p className="text-sm text-gray-600">Favorites</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <UserIcon className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <p className="text-2xl font-bold">{profileData.memberSince}</p>
                  <p className="text-sm text-gray-600">Member Since</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* VIP & Credits Tab */}
        <TabsContent value="vip" className="space-y-6">
          {/* Current Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-yellow-600" />
                VIP Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              {profileData.vipStatus ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                    <div>
                      <p className="font-semibold">Active VIP Member</p>
                      <p className="text-sm text-gray-600">Expires: {profileData.vipExpiry}</p>
                    </div>
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                      Active
                    </Badge>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <Zap className="w-5 h-5 text-blue-600 mb-2" />
                      <p className="font-semibold">4K Video</p>
                      <p className="text-xs text-gray-600">Ultra HD quality</p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <Star className="w-5 h-5 text-purple-600 mb-2" />
                      <p className="font-semibold">Exclusive Agents</p>
                      <p className="text-xs text-gray-600">VIP-only access</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <Shield className="w-5 h-5 text-green-600 mb-2" />
                      <p className="font-semibold">24/7 Support</p>
                      <p className="text-xs text-gray-600">Priority assistance</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <Crown className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-600 mb-4">Upgrade to VIP for exclusive benefits</p>
                  <Button>Upgrade to VIP</Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Credits */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-600" />
                Call Credits
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div>
                  <p className="text-3xl font-bold text-yellow-700">{profileData.credits}</p>
                  <p className="text-sm text-gray-600">Available Credits</p>
                </div>
                <Coins className="w-12 h-12 text-yellow-600" />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => handleBuyCredits(100)}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-colors"
                >
                  <p className="text-2xl font-bold">100</p>
                  <p className="text-sm text-gray-600">Credits</p>
                  <p className="text-lg font-semibold mt-2">$10.00</p>
                </button>
                <button
                  onClick={() => handleBuyCredits(250)}
                  className="p-4 border-2 border-blue-500 rounded-lg bg-blue-50 relative"
                >
                  <Badge className="absolute top-2 right-2 text-xs">Popular</Badge>
                  <p className="text-2xl font-bold">250</p>
                  <p className="text-sm text-gray-600">Credits</p>
                  <p className="text-lg font-semibold mt-2">$22.00</p>
                </button>
                <button
                  onClick={() => handleBuyCredits(500)}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-colors"
                >
                  <p className="text-2xl font-bold">500</p>
                  <p className="text-sm text-gray-600">Credits</p>
                  <p className="text-lg font-semibold mt-2">$40.00</p>
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Subscription Plans */}
          <Card>
            <CardHeader>
              <CardTitle>Subscription Plans</CardTitle>
              <CardDescription>Choose the plan that fits your needs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {subscriptionPlans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`p-6 rounded-lg border-2 ${
                      plan.current
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-center mb-4">
                      <h3 className="text-xl font-bold">{plan.name}</h3>
                      <p className="text-3xl font-bold mt-2">
                        ${plan.price}
                        <span className="text-sm text-gray-600">/month</span>
                      </p>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {plan.current ? (
                      <Button variant="outline" className="w-full" disabled>
                        Current Plan
                      </Button>
                    ) : (
                      <Button
                        className="w-full"
                        onClick={() => handleUpgradeSubscription(plan.name)}
                      >
                        Upgrade
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Transaction History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Transaction History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <TransactionHistory userType="user" />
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
                  <p className="font-medium">New Messages</p>
                  <p className="text-sm text-gray-600">Get notified when you receive messages</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Call Requests</p>
                  <p className="text-sm text-gray-600">Notifications for incoming calls</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Promotional Offers</p>
                  <p className="text-sm text-gray-600">Receive special offers and promotions</p>
                </div>
                <input type="checkbox" className="toggle" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Privacy Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Show Online Status</p>
                  <p className="text-sm text-gray-600">Let others see when you're online</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Profile Visibility</p>
                  <p className="text-sm text-gray-600">Make your profile visible to agents</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="w-5 h-5" />
                Translation Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <TranslationSettings />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Methods
              </CardTitle>
            </CardHeader>
            <CardContent>
              <PaymentMethods 
                amount={19.99}
                onPaymentComplete={(paymentId) => {
                  toast.success('Payment method saved!', {
                    description: `Payment ID: ${paymentId}`,
                  });
                }}
              />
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
                    Once you delete your account, there is no going back. Please be certain.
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
                    This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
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