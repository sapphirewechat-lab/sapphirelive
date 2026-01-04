/**
 * 📱 APP VERSION & PLATFORM CONTROL PANEL
 * Complete app download, version management, and platform control for admin
 * Supports iOS, Android, Web, PWA with version tracking, forced updates, and download links
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Globe,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  Plus,
  ExternalLink,
  Copy,
  QrCode,
  Apple,
  Chrome,
  Tablet,
  Monitor,
  Settings,
  Bell,
  Lock,
  Unlock,
  TrendingUp,
  Users,
  Calendar,
  Activity,
  Shield,
  Zap,
  Package
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { toast } from 'sonner';

interface AppVersion {
  id: string;
  platform: 'iOS' | 'Android' | 'Web' | 'PWA';
  appType: 'user' | 'influencer' | 'admin';
  version: string;
  buildNumber: number;
  releaseDate: string;
  status: 'active' | 'deprecated' | 'beta' | 'maintenance';
  forceUpdate: boolean;
  downloadUrl: string;
  storeUrl?: string;
  fileSize: string;
  minOsVersion: string;
  downloads: number;
  activeUsers: number;
  releaseNotes: string[];
  checksum: string;
}

interface PlatformStats {
  platform: 'iOS' | 'Android' | 'Web' | 'PWA';
  totalDownloads: number;
  activeUsers: number;
  latestVersion: string;
  updateRate: number;
  crashRate: number;
  avgRating: number;
}

export function AppVersionControl() {
  const [selectedPlatform, setSelectedPlatform] = useState<'iOS' | 'Android' | 'Web' | 'PWA' | 'all'>('all');
  const [selectedAppType, setSelectedAppType] = useState<'user' | 'influencer' | 'admin' | 'all'>('all');
  const [showAddVersion, setShowAddVersion] = useState(false);
  const [editingVersion, setEditingVersion] = useState<AppVersion | null>(null);

  // Mock app versions data
  const [appVersions, setAppVersions] = useState<AppVersion[]>([
    {
      id: '1',
      platform: 'iOS',
      appType: 'user',
      version: '2.5.0',
      buildNumber: 250,
      releaseDate: '2024-12-25',
      status: 'active',
      forceUpdate: false,
      downloadUrl: 'https://apps.apple.com/app/sapphire-live-user/id123456789',
      storeUrl: 'https://apps.apple.com/app/sapphire-live-user/id123456789',
      fileSize: '85.4 MB',
      minOsVersion: 'iOS 13.0+',
      downloads: 45230,
      activeUsers: 32100,
      releaseNotes: [
        'New party room features',
        'Enhanced video quality',
        'Bug fixes and performance improvements',
        'Added 3 new games'
      ],
      checksum: 'sha256:a3b4c5d6e7f8...'
    },
    {
      id: '2',
      platform: 'Android',
      appType: 'user',
      version: '2.5.1',
      buildNumber: 251,
      releaseDate: '2024-12-26',
      status: 'active',
      forceUpdate: true,
      downloadUrl: 'https://play.google.com/store/apps/details?id=com.sapphire.live.user',
      storeUrl: 'https://play.google.com/store/apps/details?id=com.sapphire.live.user',
      fileSize: '72.8 MB',
      minOsVersion: 'Android 8.0+',
      downloads: 67890,
      activeUsers: 48200,
      releaseNotes: [
        'Critical security update',
        'Fixed payment gateway issue',
        'Improved live streaming stability',
        'New achievement system'
      ],
      checksum: 'sha256:b4c5d6e7f8g9...'
    },
    {
      id: '3',
      platform: 'Web',
      appType: 'user',
      version: '2.5.2',
      buildNumber: 252,
      releaseDate: '2024-12-30',
      status: 'active',
      forceUpdate: false,
      downloadUrl: 'https://app.sapphirelive.com',
      fileSize: '12.3 MB',
      minOsVersion: 'Chrome 90+, Firefox 88+, Safari 14+',
      downloads: 125340,
      activeUsers: 89700,
      releaseNotes: [
        'PWA support enabled',
        'Offline mode improvements',
        'Faster load times',
        'Enhanced mobile web experience'
      ],
      checksum: 'sha256:c5d6e7f8g9h0...'
    },
    {
      id: '4',
      platform: 'iOS',
      appType: 'influencer',
      version: '2.4.5',
      buildNumber: 245,
      releaseDate: '2024-12-20',
      status: 'active',
      forceUpdate: false,
      downloadUrl: 'https://apps.apple.com/app/sapphire-live-influencer/id987654321',
      storeUrl: 'https://apps.apple.com/app/sapphire-live-influencer/id987654321',
      fileSize: '92.1 MB',
      minOsVersion: 'iOS 13.0+',
      downloads: 12450,
      activeUsers: 8900,
      releaseNotes: [
        'Enhanced streaming tools',
        'New analytics dashboard',
        'Improved earnings tracking',
        'Blog system updates'
      ],
      checksum: 'sha256:d6e7f8g9h0i1...'
    },
    {
      id: '5',
      platform: 'Android',
      appType: 'influencer',
      version: '2.4.6',
      buildNumber: 246,
      releaseDate: '2024-12-22',
      status: 'active',
      forceUpdate: false,
      downloadUrl: 'https://play.google.com/store/apps/details?id=com.sapphire.live.influencer',
      storeUrl: 'https://play.google.com/store/apps/details?id=com.sapphire.live.influencer',
      fileSize: '78.5 MB',
      minOsVersion: 'Android 8.0+',
      downloads: 15670,
      activeUsers: 11200,
      releaseNotes: [
        'Live streaming optimization',
        'Revenue sharing improvements',
        'New content moderation tools',
        'Performance enhancements'
      ],
      checksum: 'sha256:e7f8g9h0i1j2...'
    },
    {
      id: '6',
      platform: 'PWA',
      appType: 'user',
      version: '2.5.2',
      buildNumber: 252,
      releaseDate: '2024-12-30',
      status: 'active',
      forceUpdate: false,
      downloadUrl: 'https://app.sapphirelive.com/install',
      fileSize: '15.7 MB',
      minOsVersion: 'All modern browsers',
      downloads: 34560,
      activeUsers: 23400,
      releaseNotes: [
        'Install as app on any device',
        'Push notifications support',
        'Offline capabilities',
        'Native-like experience'
      ],
      checksum: 'sha256:f8g9h0i1j2k3...'
    },
    {
      id: '7',
      platform: 'Web',
      appType: 'admin',
      version: '2.6.0',
      buildNumber: 260,
      releaseDate: '2024-12-31',
      status: 'active',
      forceUpdate: false,
      downloadUrl: 'https://admin.sapphirelive.com',
      fileSize: '18.9 MB',
      minOsVersion: 'Chrome 90+, Firefox 88+',
      downloads: 850,
      activeUsers: 125,
      releaseNotes: [
        'Complete admin dashboard redesign',
        'Advanced analytics',
        'System health monitoring',
        'Production settings panel'
      ],
      checksum: 'sha256:g9h0i1j2k3l4...'
    }
  ]);

  // Platform statistics
  const platformStats: PlatformStats[] = [
    {
      platform: 'iOS',
      totalDownloads: 57680,
      activeUsers: 41000,
      latestVersion: '2.5.0',
      updateRate: 78.5,
      crashRate: 0.12,
      avgRating: 4.6
    },
    {
      platform: 'Android',
      totalDownloads: 83560,
      activeUsers: 59400,
      latestVersion: '2.5.1',
      updateRate: 82.3,
      crashRate: 0.18,
      avgRating: 4.5
    },
    {
      platform: 'Web',
      totalDownloads: 126190,
      activeUsers: 89825,
      latestVersion: '2.5.2',
      updateRate: 95.2,
      crashRate: 0.05,
      avgRating: 4.7
    },
    {
      platform: 'PWA',
      totalDownloads: 34560,
      activeUsers: 23400,
      latestVersion: '2.5.2',
      updateRate: 88.7,
      crashRate: 0.08,
      avgRating: 4.6
    }
  ];

  const filteredVersions = appVersions.filter(version => {
    const platformMatch = selectedPlatform === 'all' || version.platform === selectedPlatform;
    const appTypeMatch = selectedAppType === 'all' || version.appType === selectedAppType;
    return platformMatch && appTypeMatch;
  });

  const handleForceUpdate = (versionId: string) => {
    setAppVersions(prev => prev.map(v => 
      v.id === versionId ? { ...v, forceUpdate: !v.forceUpdate } : v
    ));
    toast.success('Force update setting changed');
  };

  const handleDeleteVersion = (versionId: string) => {
    setAppVersions(prev => prev.filter(v => v.id !== versionId));
    toast.success('Version deleted successfully');
  };

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success('Download link copied to clipboard');
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'iOS': return Apple;
      case 'Android': return Smartphone;
      case 'Web': return Globe;
      case 'PWA': return Monitor;
      default: return Package;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'deprecated': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'beta': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'maintenance': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getAppTypeColor = (appType: string) => {
    switch (appType) {
      case 'user': return 'bg-purple-500/20 text-purple-400';
      case 'influencer': return 'bg-pink-500/20 text-pink-400';
      case 'admin': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              App Version & Platform Control
            </h1>
            <p className="text-gray-400">
              Manage app versions, downloads, and platform distribution
            </p>
          </div>
          <Button
            onClick={() => setShowAddVersion(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Version
          </Button>
        </motion.div>

        {/* Platform Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {platformStats.map((stat, index) => {
              const Icon = getPlatformIcon(stat.platform);
              return (
                <motion.div
                  key={stat.platform}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <Badge className="bg-green-500/20 text-green-400 text-xs">
                          v{stat.latestVersion}
                        </Badge>
                      </div>
                      <h3 className="text-white font-bold text-lg mb-1">{stat.platform}</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Downloads</span>
                          <span className="text-white font-semibold">{stat.totalDownloads.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Active Users</span>
                          <span className="text-green-400 font-semibold">{stat.activeUsers.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Update Rate</span>
                          <span className="text-blue-400 font-semibold">{stat.updateRate}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Crash Rate</span>
                          <span className={`font-semibold ${stat.crashRate < 0.15 ? 'text-green-400' : 'text-red-400'}`}>
                            {stat.crashRate}%
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Avg Rating</span>
                          <span className="text-yellow-400 font-semibold">⭐ {stat.avgRating}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4"
        >
          <Card className="bg-white/5 border-white/10 flex-1">
            <CardContent className="p-4">
              <label className="text-sm text-gray-400 mb-2 block">Filter by Platform</label>
              <div className="flex flex-wrap gap-2">
                {['all', 'iOS', 'Android', 'Web', 'PWA'].map((platform) => (
                  <Button
                    key={platform}
                    variant={selectedPlatform === platform ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedPlatform(platform as any)}
                    className={selectedPlatform === platform 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                      : 'border-white/20 text-gray-300 hover:bg-white/10'}
                  >
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 flex-1">
            <CardContent className="p-4">
              <label className="text-sm text-gray-400 mb-2 block">Filter by App Type</label>
              <div className="flex flex-wrap gap-2">
                {['all', 'user', 'influencer', 'admin'].map((type) => (
                  <Button
                    key={type}
                    variant={selectedAppType === type ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedAppType(type as any)}
                    className={selectedAppType === type 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                      : 'border-white/20 text-gray-300 hover:bg-white/10'}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Version List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          {filteredVersions.map((version, index) => {
            const Icon = getPlatformIcon(version.platform);
            return (
              <motion.div
                key={version.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Left Section - Platform & Version Info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-xl font-bold text-white">
                                {version.platform} - v{version.version}
                              </h3>
                              <Badge className={getAppTypeColor(version.appType)}>
                                {version.appType}
                              </Badge>
                              <Badge className={getStatusColor(version.status)}>
                                {version.status}
                              </Badge>
                              {version.forceUpdate && (
                                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                                  <AlertTriangle className="w-3 h-3 mr-1" />
                                  Force Update
                                </Badge>
                              )}
                            </div>
                            <p className="text-gray-400 text-sm mb-2">
                              Build {version.buildNumber} • Released {new Date(version.releaseDate).toLocaleDateString()}
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm">
                              <span className="text-gray-400">
                                <Download className="w-4 h-4 inline mr-1" />
                                {version.downloads.toLocaleString()} downloads
                              </span>
                              <span className="text-green-400">
                                <Users className="w-4 h-4 inline mr-1" />
                                {version.activeUsers.toLocaleString()} active
                              </span>
                              <span className="text-blue-400">
                                <Package className="w-4 h-4 inline mr-1" />
                                {version.fileSize}
                              </span>
                              <span className="text-purple-400">
                                <Shield className="w-4 h-4 inline mr-1" />
                                {version.minOsVersion}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Release Notes */}
                        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                          <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                            <Activity className="w-4 h-4" />
                            Release Notes
                          </h4>
                          <ul className="space-y-1">
                            {version.releaseNotes.map((note, i) => (
                              <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                                {note}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right Section - Actions & Links */}
                      <div className="lg:w-80 space-y-3">
                        {/* Download Links */}
                        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl p-4 border border-blue-500/20">
                          <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                            <Download className="w-4 h-4" />
                            Download Links
                          </h4>
                          <div className="space-y-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full justify-between border-white/20 hover:bg-white/10"
                              onClick={() => window.open(version.downloadUrl, '_blank')}
                            >
                              <span className="text-sm">Direct Download</span>
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                            {version.storeUrl && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="w-full justify-between border-white/20 hover:bg-white/10"
                                onClick={() => window.open(version.storeUrl, '_blank')}
                              >
                                <span className="text-sm">App Store</span>
                                <ExternalLink className="w-4 h-4" />
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full justify-between border-white/20 hover:bg-white/10"
                              onClick={() => handleCopyLink(version.downloadUrl)}
                            >
                              <span className="text-sm">Copy Link</span>
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full justify-between border-white/20 hover:bg-white/10"
                            >
                              <span className="text-sm">Generate QR</span>
                              <QrCode className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Version Controls */}
                        <div className="space-y-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className={`w-full justify-between ${
                              version.forceUpdate 
                                ? 'border-orange-500/50 bg-orange-500/10 text-orange-400' 
                                : 'border-white/20 hover:bg-white/10'
                            }`}
                            onClick={() => handleForceUpdate(version.id)}
                          >
                            <span className="text-sm">
                              {version.forceUpdate ? 'Disable' : 'Enable'} Force Update
                            </span>
                            {version.forceUpdate ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full justify-between border-white/20 hover:bg-white/10"
                            onClick={() => setEditingVersion(version)}
                          >
                            <span className="text-sm">Edit Version</span>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full justify-between border-red-500/50 text-red-400 hover:bg-red-500/10"
                            onClick={() => handleDeleteVersion(version.id)}
                          >
                            <span className="text-sm">Delete Version</span>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Checksum */}
                        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                          <p className="text-xs text-gray-400 mb-1">Checksum (SHA256)</p>
                          <p className="text-xs text-gray-500 font-mono break-all">{version.checksum}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Empty State */}
        {filteredVersions.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No versions found for selected filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
