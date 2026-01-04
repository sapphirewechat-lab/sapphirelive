import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Settings,
  Save,
  RotateCcw,
  Eye,
  EyeOff,
  Globe,
  Palette,
  Shield,
  Bell,
  Zap,
  Users,
  Video,
  MessageCircle,
  Gamepad2,
  Gift,
  Star,
  Crown,
  DollarSign,
  Lock,
  Unlock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner';

interface AppSettings {
  general: {
    appName: string;
    appVersion: string;
    maintenanceMode: boolean;
    maintenanceMessage: string;
    forceUpdate: boolean;
    minAppVersion: string;
  };
  features: {
    videoCallsEnabled: boolean;
    randomCallsEnabled: boolean;
    liveStreamingEnabled: boolean;
    partyRoomsEnabled: boolean;
    messagingEnabled: boolean;
    gamesEnabled: boolean;
    giftsEnabled: boolean;
    reelsEnabled: boolean;
    achievementsEnabled: boolean;
    referralProgramEnabled: boolean;
    dailyCheckInEnabled: boolean;
    skinMarketplaceEnabled: boolean;
  };
  limits: {
    maxCallDuration: number;
    maxPartyRoomSize: number;
    maxMessageLength: number;
    maxUploadSizeMB: number;
    dailyFreeCredits: number;
    minWithdrawalAmount: number;
    maxWithdrawalAmount: number;
  };
  safety: {
    profanityFilterEnabled: boolean;
    screenshotBlockEnabled: boolean;
    recordingBlockEnabled: boolean;
    contentModerationEnabled: boolean;
    autoSuspendEnabled: boolean;
    reportThreshold: number;
    verificationRequired: boolean;
    ageRestriction: number;
  };
  monetization: {
    creditsEnabled: boolean;
    subscriptionsEnabled: boolean;
    inAppPurchasesEnabled: boolean;
    withdrawalsEnabled: boolean;
    commissionRate: number;
    platformFee: number;
    referralBonus: number;
    signupBonus: number;
  };
  notifications: {
    pushNotificationsEnabled: boolean;
    emailNotificationsEnabled: boolean;
    smsNotificationsEnabled: boolean;
    inAppNotificationsEnabled: boolean;
    marketingEnabled: boolean;
  };
  appearance: {
    theme: 'light' | 'dark' | 'auto';
    primaryColor: string;
    secondaryColor: string;
    logoUrl: string;
    splashScreenUrl: string;
    customCss: string;
  };
  localization: {
    defaultLanguage: string;
    availableLanguages: string[];
    rtlSupport: boolean;
    currencySymbol: string;
    dateFormat: string;
  };
}

export function UserAppControl() {
  const [settings, setSettings] = useState<AppSettings>({
    general: {
      appName: 'Sapphire Live',
      appVersion: '2.0.0',
      maintenanceMode: false,
      maintenanceMessage: 'We are currently performing maintenance. Please check back soon.',
      forceUpdate: false,
      minAppVersion: '1.8.0'
    },
    features: {
      videoCallsEnabled: true,
      randomCallsEnabled: true,
      liveStreamingEnabled: true,
      partyRoomsEnabled: true,
      messagingEnabled: true,
      gamesEnabled: true,
      giftsEnabled: true,
      reelsEnabled: true,
      achievementsEnabled: true,
      referralProgramEnabled: true,
      dailyCheckInEnabled: true,
      skinMarketplaceEnabled: true
    },
    limits: {
      maxCallDuration: 180,
      maxPartyRoomSize: 8,
      maxMessageLength: 2000,
      maxUploadSizeMB: 10,
      dailyFreeCredits: 10,
      minWithdrawalAmount: 50,
      maxWithdrawalAmount: 10000
    },
    safety: {
      profanityFilterEnabled: true,
      screenshotBlockEnabled: true,
      recordingBlockEnabled: true,
      contentModerationEnabled: true,
      autoSuspendEnabled: true,
      reportThreshold: 3,
      verificationRequired: false,
      ageRestriction: 18
    },
    monetization: {
      creditsEnabled: true,
      subscriptionsEnabled: true,
      inAppPurchasesEnabled: true,
      withdrawalsEnabled: true,
      commissionRate: 30,
      platformFee: 5,
      referralBonus: 100,
      signupBonus: 50
    },
    notifications: {
      pushNotificationsEnabled: true,
      emailNotificationsEnabled: true,
      smsNotificationsEnabled: false,
      inAppNotificationsEnabled: true,
      marketingEnabled: true
    },
    appearance: {
      theme: 'dark',
      primaryColor: '#8b5cf6',
      secondaryColor: '#ec4899',
      logoUrl: '',
      splashScreenUrl: '',
      customCss: ''
    },
    localization: {
      defaultLanguage: 'en',
      availableLanguages: ['en', 'es', 'fr', 'de', 'zh', 'ja', 'ar', 'hi'],
      rtlSupport: true,
      currencySymbol: '$',
      dateFormat: 'MM/DD/YYYY'
    }
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    try {
      // In production, fetch from backend
      // const response = await fetch('/api/settings');
      // const data = await response.json();
      // setSettings(data);
    } catch (error) {
      console.error('Error loading settings:', error);
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // In production, send to backend
      // await fetch('/api/settings', {
      //   method: 'PUT',
      //   body: JSON.stringify(settings)
      // });

      toast.success('✅ Settings saved successfully!');
      setHasChanges(false);
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      loadSettings();
      setHasChanges(false);
      toast.success('Settings reset to default');
    }
  };

  const updateSetting = (category: keyof AppSettings, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
    setHasChanges(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">User App Control Panel</h2>
          <p className="text-gray-400">Configure user app settings, features, and behavior</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleReset}
            disabled={loading}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button
            onClick={handleSave}
            disabled={!hasChanges || loading}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Status Alert */}
      {hasChanges && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="font-medium text-yellow-900">Unsaved Changes</p>
                <p className="text-sm text-yellow-700">You have unsaved changes. Click "Save Changes" to apply them.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Settings Tabs */}
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid grid-cols-4 lg:grid-cols-8 gap-2">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="limits">Limits</TabsTrigger>
          <TabsTrigger value="safety">Safety</TabsTrigger>
          <TabsTrigger value="monetization">Money</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="localization">Localization</TabsTrigger>
        </TabsList>

        {/* General Tab */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                General Settings
              </CardTitle>
              <CardDescription>Basic app configuration and maintenance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>App Name</Label>
                  <Input
                    value={settings.general.appName}
                    onChange={(e) => updateSetting('general', 'appName', e.target.value)}
                  />
                </div>
                <div>
                  <Label>App Version</Label>
                  <Input
                    value={settings.general.appVersion}
                    onChange={(e) => updateSetting('general', 'appVersion', e.target.value)}
                  />
                </div>
                <div>
                  <Label>Minimum App Version (Force Update)</Label>
                  <Input
                    value={settings.general.minAppVersion}
                    onChange={(e) => updateSetting('general', 'minAppVersion', e.target.value)}
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-medium">Maintenance Mode</p>
                    <p className="text-sm text-gray-600">Temporarily disable app access</p>
                  </div>
                  <Switch
                    checked={settings.general.maintenanceMode}
                    onCheckedChange={(checked) => updateSetting('general', 'maintenanceMode', checked)}
                  />
                </div>

                {settings.general.maintenanceMode && (
                  <div>
                    <Label>Maintenance Message</Label>
                    <Textarea
                      value={settings.general.maintenanceMessage}
                      onChange={(e) => updateSetting('general', 'maintenanceMessage', e.target.value)}
                      rows={3}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Force Update</p>
                  <p className="text-sm text-gray-600">Require users to update to latest version</p>
                </div>
                <Switch
                  checked={settings.general.forceUpdate}
                  onCheckedChange={(checked) => updateSetting('general', 'forceUpdate', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Features Tab */}
        <TabsContent value="features">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Feature Toggles
              </CardTitle>
              <CardDescription>Enable or disable app features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { key: 'videoCallsEnabled', label: 'Video Calls', icon: Video },
                  { key: 'randomCallsEnabled', label: 'Random Calls', icon: Users },
                  { key: 'liveStreamingEnabled', label: 'Live Streaming', icon: Video },
                  { key: 'partyRoomsEnabled', label: 'Party Rooms', icon: Users },
                  { key: 'messagingEnabled', label: 'Messaging', icon: MessageCircle },
                  { key: 'gamesEnabled', label: 'Games', icon: Gamepad2 },
                  { key: 'giftsEnabled', label: 'Gifts', icon: Gift },
                  { key: 'reelsEnabled', label: 'Reels', icon: Video },
                  { key: 'achievementsEnabled', label: 'Achievements', icon: Star },
                  { key: 'referralProgramEnabled', label: 'Referral Program', icon: Users },
                  { key: 'dailyCheckInEnabled', label: 'Daily Check-in', icon: CheckCircle },
                  { key: 'skinMarketplaceEnabled', label: 'Skin Marketplace', icon: Crown }
                ].map(({ key, label, icon: Icon }) => (
                  <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="font-medium">{label}</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.features[key as keyof typeof settings.features] as boolean}
                      onCheckedChange={(checked) => updateSetting('features', key, checked)}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Limits Tab */}
        <TabsContent value="limits">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Usage Limits
              </CardTitle>
              <CardDescription>Set limits for user activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label>Max Call Duration (minutes)</Label>
                  <Input
                    type="number"
                    value={settings.limits.maxCallDuration}
                    onChange={(e) => updateSetting('limits', 'maxCallDuration', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Max Party Room Size</Label>
                  <Input
                    type="number"
                    value={settings.limits.maxPartyRoomSize}
                    onChange={(e) => updateSetting('limits', 'maxPartyRoomSize', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Max Message Length</Label>
                  <Input
                    type="number"
                    value={settings.limits.maxMessageLength}
                    onChange={(e) => updateSetting('limits', 'maxMessageLength', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Max Upload Size (MB)</Label>
                  <Input
                    type="number"
                    value={settings.limits.maxUploadSizeMB}
                    onChange={(e) => updateSetting('limits', 'maxUploadSizeMB', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Daily Free Credits</Label>
                  <Input
                    type="number"
                    value={settings.limits.dailyFreeCredits}
                    onChange={(e) => updateSetting('limits', 'dailyFreeCredits', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Min Withdrawal Amount ($)</Label>
                  <Input
                    type="number"
                    value={settings.limits.minWithdrawalAmount}
                    onChange={(e) => updateSetting('limits', 'minWithdrawalAmount', parseInt(e.target.value))}
                  />
                </div>
                <div className="col-span-2">
                  <Label>Max Withdrawal Amount ($)</Label>
                  <Input
                    type="number"
                    value={settings.limits.maxWithdrawalAmount}
                    onChange={(e) => updateSetting('limits', 'maxWithdrawalAmount', parseInt(e.target.value))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Safety Tab */}
        <TabsContent value="safety">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Safety & Security
              </CardTitle>
              <CardDescription>Configure safety features and content moderation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { key: 'profanityFilterEnabled', label: 'Profanity Filter', description: 'Filter inappropriate language' },
                  { key: 'screenshotBlockEnabled', label: 'Screenshot Block', description: 'Prevent screenshots during calls' },
                  { key: 'recordingBlockEnabled', label: 'Recording Block', description: 'Block screen recording' },
                  { key: 'contentModerationEnabled', label: 'Content Moderation', description: 'AI-powered content filtering' },
                  { key: 'autoSuspendEnabled', label: 'Auto Suspend', description: 'Auto-suspend reported users' },
                  { key: 'verificationRequired', label: 'Verification Required', description: 'Require ID verification for agents' }
                ].map(({ key, label, description }) => (
                  <div key={key} className="flex items-start justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{label}</p>
                      <p className="text-sm text-gray-600">{description}</p>
                    </div>
                    <Switch
                      checked={settings.safety[key as keyof typeof settings.safety] as boolean}
                      onCheckedChange={(checked) => updateSetting('safety', key, checked)}
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <Label>Report Threshold (Auto Actions)</Label>
                  <Input
                    type="number"
                    value={settings.safety.reportThreshold}
                    onChange={(e) => updateSetting('safety', 'reportThreshold', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Age Restriction</Label>
                  <Input
                    type="number"
                    value={settings.safety.ageRestriction}
                    onChange={(e) => updateSetting('safety', 'ageRestriction', parseInt(e.target.value))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Monetization Tab */}
        <TabsContent value="monetization">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Monetization Settings
              </CardTitle>
              <CardDescription>Configure revenue and payment settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { key: 'creditsEnabled', label: 'Credits System' },
                  { key: 'subscriptionsEnabled', label: 'Subscriptions' },
                  { key: 'inAppPurchasesEnabled', label: 'In-App Purchases' },
                  { key: 'withdrawalsEnabled', label: 'Withdrawals' }
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                    <p className="font-medium">{label}</p>
                    <Switch
                      checked={settings.monetization[key as keyof typeof settings.monetization] as boolean}
                      onCheckedChange={(checked) => updateSetting('monetization', key, checked)}
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <Label>Commission Rate (%)</Label>
                  <Input
                    type="number"
                    value={settings.monetization.commissionRate}
                    onChange={(e) => updateSetting('monetization', 'commissionRate', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Platform Fee (%)</Label>
                  <Input
                    type="number"
                    value={settings.monetization.platformFee}
                    onChange={(e) => updateSetting('monetization', 'platformFee', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Referral Bonus (Sapphires)</Label>
                  <Input
                    type="number"
                    value={settings.monetization.referralBonus}
                    onChange={(e) => updateSetting('monetization', 'referralBonus', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Signup Bonus (Sapphires)</Label>
                  <Input
                    type="number"
                    value={settings.monetization.signupBonus}
                    onChange={(e) => updateSetting('monetization', 'signupBonus', parseInt(e.target.value))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>Configure notification channels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { key: 'pushNotificationsEnabled', label: 'Push Notifications', description: 'Mobile push notifications' },
                  { key: 'emailNotificationsEnabled', label: 'Email Notifications', description: 'Send emails to users' },
                  { key: 'smsNotificationsEnabled', label: 'SMS Notifications', description: 'Text message alerts' },
                  { key: 'inAppNotificationsEnabled', label: 'In-App Notifications', description: 'Show in-app alerts' },
                  { key: 'marketingEnabled', label: 'Marketing Communications', description: 'Promotional emails and offers' }
                ].map(({ key, label, description }) => (
                  <div key={key} className="flex items-start justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{label}</p>
                      <p className="text-sm text-gray-600">{description}</p>
                    </div>
                    <Switch
                      checked={settings.notifications[key as keyof typeof settings.notifications] as boolean}
                      onCheckedChange={(checked) => updateSetting('notifications', key, checked)}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Appearance & Branding
              </CardTitle>
              <CardDescription>Customize app appearance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Theme</Label>
                <select
                  className="w-full border rounded-md p-2 mt-1"
                  value={settings.appearance.theme}
                  onChange={(e) => updateSetting('appearance', 'theme', e.target.value)}
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto (System)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Primary Color</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      type="color"
                      value={settings.appearance.primaryColor}
                      onChange={(e) => updateSetting('appearance', 'primaryColor', e.target.value)}
                      className="w-20"
                    />
                    <Input
                      value={settings.appearance.primaryColor}
                      onChange={(e) => updateSetting('appearance', 'primaryColor', e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <Label>Secondary Color</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      type="color"
                      value={settings.appearance.secondaryColor}
                      onChange={(e) => updateSetting('appearance', 'secondaryColor', e.target.value)}
                      className="w-20"
                    />
                    <Input
                      value={settings.appearance.secondaryColor}
                      onChange={(e) => updateSetting('appearance', 'secondaryColor', e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label>Logo URL</Label>
                <Input
                  value={settings.appearance.logoUrl}
                  onChange={(e) => updateSetting('appearance', 'logoUrl', e.target.value)}
                  placeholder="https://example.com/logo.png"
                />
              </div>

              <div>
                <Label>Splash Screen URL</Label>
                <Input
                  value={settings.appearance.splashScreenUrl}
                  onChange={(e) => updateSetting('appearance', 'splashScreenUrl', e.target.value)}
                  placeholder="https://example.com/splash.png"
                />
              </div>

              <div>
                <Label>Custom CSS (Advanced)</Label>
                <Textarea
                  value={settings.appearance.customCss}
                  onChange={(e) => updateSetting('appearance', 'customCss', e.target.value)}
                  rows={5}
                  placeholder="/* Add custom CSS here */"
                  className="font-mono text-sm"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Localization Tab */}
        <TabsContent value="localization">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Localization & Regional Settings
              </CardTitle>
              <CardDescription>Configure language and regional preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Default Language</Label>
                <select
                  className="w-full border rounded-md p-2 mt-1"
                  value={settings.localization.defaultLanguage}
                  onChange={(e) => updateSetting('localization', 'defaultLanguage', e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="zh">Chinese</option>
                  <option value="ja">Japanese</option>
                  <option value="ar">Arabic</option>
                  <option value="hi">Hindi</option>
                </select>
              </div>

              <div>
                <Label>Currency Symbol</Label>
                <Input
                  value={settings.localization.currencySymbol}
                  onChange={(e) => updateSetting('localization', 'currencySymbol', e.target.value)}
                  placeholder="$"
                />
              </div>

              <div>
                <Label>Date Format</Label>
                <select
                  className="w-full border rounded-md p-2 mt-1"
                  value={settings.localization.dateFormat}
                  onChange={(e) => updateSetting('localization', 'dateFormat', e.target.value)}
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY (US)</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY (EU)</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD (ISO)</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">RTL Support</p>
                  <p className="text-sm text-gray-600">Right-to-left language support</p>
                </div>
                <Switch
                  checked={settings.localization.rtlSupport}
                  onCheckedChange={(checked) => updateSetting('localization', 'rtlSupport', checked)}
                />
              </div>

              <div>
                <Label>Available Languages</Label>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {['en', 'es', 'fr', 'de', 'zh', 'ja', 'ar', 'hi', 'pt', 'ru', 'ko', 'it'].map(lang => (
                    <label key={lang} className="flex items-center gap-2 p-2 border rounded cursor-pointer hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={settings.localization.availableLanguages.includes(lang)}
                        onChange={(e) => {
                          const langs = settings.localization.availableLanguages;
                          if (e.target.checked) {
                            updateSetting('localization', 'availableLanguages', [...langs, lang]);
                          } else {
                            updateSetting('localization', 'availableLanguages', langs.filter(l => l !== lang));
                          }
                        }}
                      />
                      <span className="text-sm uppercase">{lang}</span>
                    </label>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
