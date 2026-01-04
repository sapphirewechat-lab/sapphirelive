import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Bell, Shield, Palette, Globe, Lock, Eye,
  Heart, Zap, Moon, Sun, Volume2, Vibrate
} from 'lucide-react';
import { notificationService } from '../services/notificationService';
import { toast } from 'sonner';

interface SettingsPanelProps {
  userId: string;
}

export function SettingsPanel({ userId }: SettingsPanelProps) {
  const preferences = notificationService.getPreferences(userId);
  const [notifPrefs, setNotifPrefs] = useState(preferences);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const handleSave = () => {
    notificationService.updatePreferences(userId, notifPrefs);
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="space-y-4">
      <Card className="border-purple-500/30 bg-gray-800/50">
        <CardHeader>
          <CardTitle className="text-2xl font-black text-white">⚙️ Settings</CardTitle>
        </CardHeader>
      </Card>

      <Tabs defaultValue="notifications">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="privacy">
            <Shield className="w-4 h-4 mr-2" />
            Privacy
          </TabsTrigger>
          <TabsTrigger value="preferences">
            <Palette className="w-4 h-4 mr-2" />
            Preferences
          </TabsTrigger>
          <TabsTrigger value="account">
            <Lock className="w-4 h-4 mr-2" />
            Account
          </TabsTrigger>
        </TabsList>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">In-App Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-purple-400" />
                  <Label>Enable Notifications</Label>
                </div>
                <Switch
                  checked={notifPrefs.inApp.enabled}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      inApp: { ...notifPrefs.inApp, enabled: checked }
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-cyan-400" />
                  <Label>Sound</Label>
                </div>
                <Switch
                  checked={notifPrefs.inApp.sound}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      inApp: { ...notifPrefs.inApp, sound: checked }
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Vibrate className="w-5 h-5 text-green-400" />
                  <Label>Vibration</Label>
                </div>
                <Switch
                  checked={notifPrefs.inApp.vibration}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      inApp: { ...notifPrefs.inApp, vibration: checked }
                    })
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">Push Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Matches</Label>
                <Switch
                  checked={notifPrefs.push.matches}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      push: { ...notifPrefs.push, matches: checked }
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Messages</Label>
                <Switch
                  checked={notifPrefs.push.messages}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      push: { ...notifPrefs.push, messages: checked }
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Calls</Label>
                <Switch
                  checked={notifPrefs.push.calls}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      push: { ...notifPrefs.push, calls: checked }
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Gifts</Label>
                <Switch
                  checked={notifPrefs.push.gifts}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      push: { ...notifPrefs.push, gifts: checked }
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Social (Likes, Follows)</Label>
                <Switch
                  checked={notifPrefs.push.social}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      push: { ...notifPrefs.push, social: checked }
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Achievements</Label>
                <Switch
                  checked={notifPrefs.push.achievements}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      push: { ...notifPrefs.push, achievements: checked }
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Payments</Label>
                <Switch
                  checked={notifPrefs.push.payments}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      push: { ...notifPrefs.push, payments: checked }
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Marketing</Label>
                <Switch
                  checked={notifPrefs.push.marketing}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      push: { ...notifPrefs.push, marketing: checked }
                    })
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Moon className="w-4 h-4 text-indigo-400" />
                Quiet Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Enable Quiet Hours</Label>
                <Switch
                  checked={notifPrefs.quietHours.enabled}
                  onCheckedChange={(checked) => 
                    setNotifPrefs({
                      ...notifPrefs,
                      quietHours: { ...notifPrefs.quietHours, enabled: checked }
                    })
                  }
                />
              </div>

              {notifPrefs.quietHours.enabled && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs text-gray-400">Start Time</Label>
                    <input
                      type="time"
                      value={notifPrefs.quietHours.startTime}
                      onChange={(e) => 
                        setNotifPrefs({
                          ...notifPrefs,
                          quietHours: { ...notifPrefs.quietHours, startTime: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-gray-400">End Time</Label>
                    <input
                      type="time"
                      value={notifPrefs.quietHours.endTime}
                      onChange={(e) => 
                        setNotifPrefs({
                          ...notifPrefs,
                          quietHours: { ...notifPrefs.quietHours, endTime: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Tab */}
        <TabsContent value="privacy" className="space-y-4">
          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">Profile Visibility</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Online Status</Label>
                  <p className="text-xs text-gray-400">Let others see when you're online</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Last Seen</Label>
                  <p className="text-xs text-gray-400">Display your last active time</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Discoverable</Label>
                  <p className="text-xs text-gray-400">Appear in random matching</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">Contact Permissions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Who can call me</Label>
                  <p className="text-xs text-gray-400">Control who can video call you</p>
                </div>
                <select className="px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white">
                  <option>Everyone</option>
                  <option>Followers Only</option>
                  <option>VIP Only</option>
                  <option>Nobody</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Who can message me</Label>
                  <p className="text-xs text-gray-400">Control who can send messages</p>
                </div>
                <select className="px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white">
                  <option>Everyone</option>
                  <option>Followers Only</option>
                  <option>Nobody</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Who can send gifts</Label>
                  <p className="text-xs text-gray-400">Control who can send you gifts</p>
                </div>
                <select className="px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white">
                  <option>Everyone</option>
                  <option>Verified Only</option>
                  <option>VIP Only</option>
                </select>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">Blocked Users</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400 mb-3">You have blocked 0 users</p>
              <Button variant="outline" className="w-full">
                Manage Blocked Users
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-4">
          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">Appearance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="mb-3 block">Theme</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setTheme('dark')}
                    className={`p-4 rounded border-2 ${
                      theme === 'dark' 
                        ? 'border-purple-500 bg-gray-800' 
                        : 'border-gray-700 bg-gray-900'
                    }`}
                  >
                    <Moon className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <p className="text-white font-bold">Dark</p>
                  </button>
                  <button
                    onClick={() => setTheme('light')}
                    className={`p-4 rounded border-2 ${
                      theme === 'light' 
                        ? 'border-purple-500 bg-gray-100' 
                        : 'border-gray-700 bg-gray-900'
                    }`}
                  >
                    <Sun className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <p className="text-white font-bold">Light</p>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label>Animations</Label>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <Label>Haptic Feedback</Label>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">Language & Region</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Language</Label>
                <select className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white mt-2">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                  <option>Chinese</option>
                  <option>Hindi</option>
                </select>
              </div>

              <div>
                <Label>Country</Label>
                <select className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white mt-2">
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>India</option>
                  <option>Australia</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Account Tab */}
        <TabsContent value="account" className="space-y-4">
          <Card className="border-gray-700 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm">Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Lock className="w-4 h-4 mr-2" />
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Two-Factor Authentication
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Eye className="w-4 h-4 mr-2" />
                Active Sessions
              </Button>
            </CardContent>
          </Card>

          <Card className="border-red-500/30 bg-gray-800/50">
            <CardHeader>
              <CardTitle className="text-sm text-red-400">Danger Zone</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start text-orange-400 border-orange-500/50">
                Deactivate Account
              </Button>
              <Button variant="destructive" className="w-full justify-start">
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <Button
        onClick={handleSave}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
      >
        Save Settings
      </Button>
    </div>
  );
}
