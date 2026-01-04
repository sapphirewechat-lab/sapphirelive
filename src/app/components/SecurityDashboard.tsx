import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Ban,
  Activity,
  Eye,
  Flag,
  Lock,
  Unlock,
  Users,
  Bot,
  Globe,
} from 'lucide-react';
import { securityService } from '../services/securityService';

export function SecurityDashboard() {
  const [securityStats, setSecurityStats] = useState({
    totalUsers: 15234,
    blockedIPs: 45,
    blockedDevices: 23,
    suspiciousActivity: 12,
    botDetections: 8,
    scamAttempts: 3,
    averageTrustScore: 87,
  });

  const [recentFlags, setRecentFlags] = useState([
    {
      userId: 'user_123',
      userName: 'John Doe',
      type: 'bot' as const,
      severity: 'warning' as const,
      description: 'Suspicious user agent detected',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      action: 'monitoring',
    },
    {
      userId: 'user_456',
      userName: 'Jane Smith',
      type: 'scam' as const,
      severity: 'critical' as const,
      description: 'Potential scam detected: send money',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      action: 'blocked',
    },
    {
      userId: 'user_789',
      userName: 'Bob Wilson',
      type: 'multiple_accounts' as const,
      severity: 'warning' as const,
      description: '3 accounts detected on this device',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      action: 'flagged',
    },
  ]);

  const severityColors = {
    info: 'bg-blue-50 text-blue-700 border-blue-300',
    warning: 'bg-yellow-50 text-yellow-700 border-yellow-300',
    critical: 'bg-red-50 text-red-700 border-red-300',
  };

  const typeIcons = {
    bot: Bot,
    scam: AlertTriangle,
    suspicious: Flag,
    banned: Ban,
    vpn: Globe,
    multiple_accounts: Users,
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Security Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700 mb-1">Trust Score</p>
                <p className="text-3xl font-bold text-green-900">
                  {securityStats.averageTrustScore}
                </p>
              </div>
              <Shield className="w-10 h-10 text-green-600 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-700 mb-1">Blocked</p>
                <p className="text-3xl font-bold text-red-900">
                  {securityStats.blockedIPs + securityStats.blockedDevices}
                </p>
              </div>
              <Ban className="w-10 h-10 text-red-600 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-700 mb-1">Bot Detected</p>
                <p className="text-3xl font-bold text-yellow-900">
                  {securityStats.botDetections}
                </p>
              </div>
              <Bot className="w-10 h-10 text-yellow-600 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700 mb-1">Scam Attempts</p>
                <p className="text-3xl font-bold text-purple-900">
                  {securityStats.scamAttempts}
                </p>
              </div>
              <AlertTriangle className="w-10 h-10 text-purple-600 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="threats" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="threats">Active Threats</TabsTrigger>
          <TabsTrigger value="blocked">Blocked</TabsTrigger>
          <TabsTrigger value="settings">Security Settings</TabsTrigger>
        </TabsList>

        {/* Active Threats */}
        <TabsContent value="threats">
          <Card>
            <CardHeader>
              <CardTitle>Security Flags & Alerts</CardTitle>
              <CardDescription>
                Recent security concerns detected across the platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentFlags.map((flag, index) => {
                  const Icon = typeIcons[flag.type];
                  return (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${severityColors[flag.severity]}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Icon className="w-5 h-5" />
                          <div>
                            <div className="font-semibold">{flag.userName}</div>
                            <div className="text-xs opacity-75">{flag.userId}</div>
                          </div>
                        </div>
                        <Badge
                          className={`${
                            flag.action === 'blocked'
                              ? 'bg-red-600'
                              : flag.action === 'flagged'
                              ? 'bg-yellow-600'
                              : 'bg-blue-600'
                          }`}
                        >
                          {flag.action}
                        </Badge>
                      </div>

                      <p className="text-sm mb-2">{flag.description}</p>

                      <div className="flex items-center justify-between text-xs">
                        <span>
                          {new Date(flag.timestamp).toLocaleString()}
                        </span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3 mr-1" />
                            Review
                          </Button>
                          {flag.action !== 'blocked' && (
                            <Button size="sm" variant="destructive">
                              <Ban className="w-3 h-3 mr-1" />
                              Block
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Blocked Items */}
        <TabsContent value="blocked">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ban className="w-5 h-5" />
                  Blocked IPs ({securityStats.blockedIPs})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['192.168.1.1', '10.0.0.1', '172.16.0.1'].map((ip, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-mono font-semibold">{ip}</div>
                        <div className="text-xs text-gray-500">
                          Blocked 2 days ago
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Unlock className="w-3 h-3 mr-1" />
                        Unblock
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ban className="w-5 h-5" />
                  Blocked Devices ({securityStats.blockedDevices})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['Device A', 'Device B', 'Device C'].map((device, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold">{device}</div>
                        <div className="text-xs text-gray-500">
                          Blocked 5 days ago
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Unlock className="w-3 h-3 mr-1" />
                        Unblock
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Security Configuration</CardTitle>
              <CardDescription>
                Configure platform-wide security settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Bot Detection */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-semibold">Bot Detection</h4>
                    <p className="text-sm text-gray-600">
                      Automatically detect and block bot accounts
                    </p>
                  </div>
                  <Badge className="bg-green-600">Enabled</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Detection Sensitivity</span>
                    <select className="px-3 py-1 border rounded">
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Scam Detection */}
              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-semibold">Scam Detection</h4>
                    <p className="text-sm text-gray-600">
                      AI-powered scam message detection
                    </p>
                  </div>
                  <Badge className="bg-green-600">Enabled</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    Block messages with external links
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    Flag payment requests
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    Detect suspicious keywords
                  </label>
                </div>
              </div>

              {/* Rate Limiting */}
              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-semibold">Rate Limiting</h4>
                    <p className="text-sm text-gray-600">
                      Prevent abuse and spam
                    </p>
                  </div>
                  <Badge className="bg-green-600">Enabled</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block mb-1">Max login attempts</label>
                    <input
                      type="number"
                      defaultValue={5}
                      className="w-full px-3 py-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block mb-1">Max API calls/minute</label>
                    <input
                      type="number"
                      defaultValue={60}
                      className="w-full px-3 py-2 border rounded"
                    />
                  </div>
                </div>
              </div>

              {/* VPN Detection */}
              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-semibold">VPN/Proxy Detection</h4>
                    <p className="text-sm text-gray-600">
                      Flag users connecting through VPNs
                    </p>
                  </div>
                  <Badge variant="outline">Optional</Badge>
                </div>
              </div>

              <Button className="w-full">
                <CheckCircle className="w-4 h-4 mr-2" />
                Save Security Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
