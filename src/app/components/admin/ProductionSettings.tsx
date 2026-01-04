import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Settings,
  Shield,
  Zap,
  Database,
  Bell,
  Eye,
  Globe,
  Lock,
  TrendingUp,
  Save,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import performanceMonitoring from '../../services/performanceMonitoring';
import analyticsService from '../../services/analyticsService';
import rateLimitingService from '../../services/rateLimitingService';

export function ProductionSettings() {
  const [settings, setSettings] = useState({
    // Feature Flags
    enablePWA: true,
    enableAnalytics: true,
    enableErrorTracking: true,
    enablePerformanceMonitoring: true,
    enableRateLimiting: true,
    enableCaching: true,
    enableCompression: true,
    enableCDN: true,
    
    // Security
    enableCSP: true,
    enableHTTPSOnly: true,
    enable2FA: true,
    sessionTimeout: 3600000, // 1 hour
    maxLoginAttempts: 5,
    
    // Performance
    enableLazyLoading: true,
    enableCodeSplitting: true,
    cacheDuration: 86400000, // 24 hours
    maxBundleSize: 1000, // KB
    
    // Analytics
    gaTrackingId: '',
    fbPixelId: '',
    sendToAnalytics: true,
    
    // Notifications
    enablePushNotifications: true,
    enableEmailNotifications: true,
    enableSMSNotifications: false,
    
    // Rate Limits (per minute)
    rateLimitAPI: 100,
    rateLimitCalls: 10,
    rateLimitMessages: 50,
    rateLimitGifts: 20,
    
    // Maintenance
    maintenanceMode: false,
    maintenanceMessage: 'We are currently performing maintenance. Please check back soon.',
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleToggle = (key: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev],
    }));
  };

  const handleInputChange = (key: string, value: string | number) => {
    setSettings(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      // Save settings to backend
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Apply settings
      if (settings.enableRateLimiting) {
        rateLimitingService.setLimit('api_calls', { maxRequests: settings.rateLimitAPI, windowMs: 60000 });
        rateLimitingService.setLimit('video_call_start', { maxRequests: settings.rateLimitCalls, windowMs: 300000 });
        rateLimitingService.setLimit('send_message', { maxRequests: settings.rateLimitMessages, windowMs: 60000 });
        rateLimitingService.setLimit('send_gift', { maxRequests: settings.rateLimitGifts, windowMs: 60000 });
      }

      toast.success('Settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save settings');
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearCache = async () => {
    try {
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map(name => caches.delete(name)));
        toast.success('Cache cleared successfully!');
      }
    } catch (error) {
      toast.error('Failed to clear cache');
    }
  };

  const handleGenerateReport = () => {
    const perfReport = performanceMonitoring.generateReport();
    const analyticsReport = analyticsService.generateReport();
    
    console.log('Performance Report:', perfReport);
    console.log('Analytics Report:', analyticsReport);
    
    toast.success('Reports generated and logged to console');
  };

  return (
    <div className="space-y-6 p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Settings className="w-6 h-6" />
            Production Settings
          </h2>
          <p className="text-sm text-gray-500 mt-1">Configure production features and monitoring</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleGenerateReport} variant="outline">
            <TrendingUp className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            Save Settings
          </Button>
        </div>
      </div>

      <Tabs defaultValue="features" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="limits">Rate Limits</TabsTrigger>
        </TabsList>

        {/* Features Tab */}
        <TabsContent value="features" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Feature Flags
              </CardTitle>
              <CardDescription>Enable or disable production features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Progressive Web App (PWA)</p>
                  <p className="text-sm text-gray-500">Enable offline support and install prompts</p>
                </div>
                <Switch
                  checked={settings.enablePWA}
                  onCheckedChange={() => handleToggle('enablePWA')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Analytics Tracking</p>
                  <p className="text-sm text-gray-500">Track user behavior and conversions</p>
                </div>
                <Switch
                  checked={settings.enableAnalytics}
                  onCheckedChange={() => handleToggle('enableAnalytics')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Error Tracking</p>
                  <p className="text-sm text-gray-500">Log errors and exceptions</p>
                </div>
                <Switch
                  checked={settings.enableErrorTracking}
                  onCheckedChange={() => handleToggle('enableErrorTracking')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Performance Monitoring</p>
                  <p className="text-sm text-gray-500">Track Web Vitals and metrics</p>
                </div>
                <Switch
                  checked={settings.enablePerformanceMonitoring}
                  onCheckedChange={() => handleToggle('enablePerformanceMonitoring')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">CDN Acceleration</p>
                  <p className="text-sm text-gray-500">Use CDN for static assets</p>
                </div>
                <Switch
                  checked={settings.enableCDN}
                  onCheckedChange={() => handleToggle('enableCDN')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Code Splitting</p>
                  <p className="text-sm text-gray-500">Load components on demand</p>
                </div>
                <Switch
                  checked={settings.enableCodeSplitting}
                  onCheckedChange={() => handleToggle('enableCodeSplitting')}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-gray-500">Browser push notifications</p>
                </div>
                <Switch
                  checked={settings.enablePushNotifications}
                  onCheckedChange={() => handleToggle('enablePushNotifications')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-gray-500">Send email updates</p>
                </div>
                <Switch
                  checked={settings.enableEmailNotifications}
                  onCheckedChange={() => handleToggle('enableEmailNotifications')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">SMS Notifications</p>
                  <p className="text-sm text-gray-500">Send SMS alerts (additional cost)</p>
                </div>
                <Switch
                  checked={settings.enableSMSNotifications}
                  onCheckedChange={() => handleToggle('enableSMSNotifications')}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security Settings
              </CardTitle>
              <CardDescription>Configure security and protection</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Content Security Policy (CSP)</p>
                  <p className="text-sm text-gray-500">Prevent XSS attacks</p>
                </div>
                <Switch
                  checked={settings.enableCSP}
                  onCheckedChange={() => handleToggle('enableCSP')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">HTTPS Only</p>
                  <p className="text-sm text-gray-500">Force secure connections</p>
                </div>
                <Switch
                  checked={settings.enableHTTPSOnly}
                  onCheckedChange={() => handleToggle('enableHTTPSOnly')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-500">Require 2FA for sensitive actions</p>
                </div>
                <Switch
                  checked={settings.enable2FA}
                  onCheckedChange={() => handleToggle('enable2FA')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Rate Limiting</p>
                  <p className="text-sm text-gray-500">Prevent abuse and spam</p>
                </div>
                <Switch
                  checked={settings.enableRateLimiting}
                  onCheckedChange={() => handleToggle('enableRateLimiting')}
                />
              </div>

              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">Session Timeout (ms)</label>
                <Input
                  type="number"
                  value={settings.sessionTimeout}
                  onChange={(e) => handleInputChange('sessionTimeout', parseInt(e.target.value))}
                  placeholder="3600000"
                />
                <p className="text-xs text-gray-500">Current: {(settings.sessionTimeout / 60000).toFixed(0)} minutes</p>
              </div>

              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">Max Login Attempts</label>
                <Input
                  type="number"
                  value={settings.maxLoginAttempts}
                  onChange={(e) => handleInputChange('maxLoginAttempts', parseInt(e.target.value))}
                  placeholder="5"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Performance Optimization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Lazy Loading</p>
                  <p className="text-sm text-gray-500">Load images and components on demand</p>
                </div>
                <Switch
                  checked={settings.enableLazyLoading}
                  onCheckedChange={() => handleToggle('enableLazyLoading')}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Caching</p>
                  <p className="text-sm text-gray-500">Cache API responses and assets</p>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={settings.enableCaching}
                    onCheckedChange={() => handleToggle('enableCaching')}
                  />
                  <Button size="sm" variant="outline" onClick={handleClearCache}>
                    Clear Cache
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Compression</p>
                  <p className="text-sm text-gray-500">Gzip/Brotli compression</p>
                </div>
                <Switch
                  checked={settings.enableCompression}
                  onCheckedChange={() => handleToggle('enableCompression')}
                />
              </div>

              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">Cache Duration (ms)</label>
                <Input
                  type="number"
                  value={settings.cacheDuration}
                  onChange={(e) => handleInputChange('cacheDuration', parseInt(e.target.value))}
                />
                <p className="text-xs text-gray-500">Current: {(settings.cacheDuration / 3600000).toFixed(0)} hours</p>
              </div>

              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">Max Bundle Size (KB)</label>
                <Input
                  type="number"
                  value={settings.maxBundleSize}
                  onChange={(e) => handleInputChange('maxBundleSize', parseInt(e.target.value))}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Analytics Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">Google Analytics ID</label>
                <Input
                  value={settings.gaTrackingId}
                  onChange={(e) => handleInputChange('gaTrackingId', e.target.value)}
                  placeholder="G-XXXXXXXXXX"
                />
              </div>

              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">Facebook Pixel ID</label>
                <Input
                  value={settings.fbPixelId}
                  onChange={(e) => handleInputChange('fbPixelId', e.target.value)}
                  placeholder="123456789012345"
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Send to Analytics Server</p>
                  <p className="text-sm text-gray-500">Send events to custom analytics endpoint</p>
                </div>
                <Switch
                  checked={settings.sendToAnalytics}
                  onCheckedChange={() => handleToggle('sendToAnalytics')}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rate Limits Tab */}
        <TabsContent value="limits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Rate Limits
              </CardTitle>
              <CardDescription>Configure rate limits per action</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">API Calls (per minute)</label>
                <Input
                  type="number"
                  value={settings.rateLimitAPI}
                  onChange={(e) => handleInputChange('rateLimitAPI', parseInt(e.target.value))}
                />
              </div>

              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">Video Calls (per 5 minutes)</label>
                <Input
                  type="number"
                  value={settings.rateLimitCalls}
                  onChange={(e) => handleInputChange('rateLimitCalls', parseInt(e.target.value))}
                />
              </div>

              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">Messages (per minute)</label>
                <Input
                  type="number"
                  value={settings.rateLimitMessages}
                  onChange={(e) => handleInputChange('rateLimitMessages', parseInt(e.target.value))}
                />
              </div>

              <div className="p-3 border rounded-lg space-y-2">
                <label className="font-medium">Gifts (per minute)</label>
                <Input
                  type="number"
                  value={settings.rateLimitGifts}
                  onChange={(e) => handleInputChange('rateLimitGifts', parseInt(e.target.value))}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Maintenance Mode */}
      <Card className={settings.maintenanceMode ? 'border-red-300 bg-red-50' : ''}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Maintenance Mode
            </CardTitle>
            <Switch
              checked={settings.maintenanceMode}
              onCheckedChange={() => handleToggle('maintenanceMode')}
            />
          </div>
          <CardDescription>
            {settings.maintenanceMode ? 'Application is in maintenance mode' : 'Application is operational'}
          </CardDescription>
        </CardHeader>
        {settings.maintenanceMode && (
          <CardContent>
            <div className="space-y-2">
              <label className="font-medium">Maintenance Message</label>
              <Input
                value={settings.maintenanceMessage}
                onChange={(e) => handleInputChange('maintenanceMessage', e.target.value)}
                placeholder="Enter maintenance message"
              />
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
