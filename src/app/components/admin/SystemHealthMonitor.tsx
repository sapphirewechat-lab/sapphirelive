import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Button } from '../ui/button';
import {
  Activity,
  Server,
  Database,
  Wifi,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  TrendingUp,
  RefreshCw,
  Cpu,
  HardDrive,
  Zap,
} from 'lucide-react';

interface SystemMetrics {
  status: 'healthy' | 'degraded' | 'down';
  uptime: number;
  responseTime: number;
  activeUsers: number;
  activeCalls: number;
  activeStreams: number;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  networkLatency: number;
  errorRate: number;
  requestsPerMinute: number;
}

interface ServiceStatus {
  name: string;
  status: 'operational' | 'degraded' | 'down';
  responseTime: number;
  uptime: number;
  lastCheck: Date;
}

export function SystemHealthMonitor() {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    status: 'healthy',
    uptime: 99.98,
    responseTime: 145,
    activeUsers: 1247,
    activeCalls: 89,
    activeStreams: 23,
    cpuUsage: 45,
    memoryUsage: 62,
    diskUsage: 38,
    networkLatency: 23,
    errorRate: 0.02,
    requestsPerMinute: 3420,
  });

  const [services, setServices] = useState<ServiceStatus[]>([
    {
      name: 'Video Calling Service',
      status: 'operational',
      responseTime: 120,
      uptime: 99.99,
      lastCheck: new Date(),
    },
    {
      name: 'Live Streaming Service',
      status: 'operational',
      responseTime: 95,
      uptime: 99.95,
      lastCheck: new Date(),
    },
    {
      name: 'Payment Gateway',
      status: 'operational',
      responseTime: 180,
      uptime: 99.98,
      lastCheck: new Date(),
    },
    {
      name: 'Database',
      status: 'operational',
      responseTime: 15,
      uptime: 99.99,
      lastCheck: new Date(),
    },
    {
      name: 'Storage Service',
      status: 'operational',
      responseTime: 45,
      uptime: 99.97,
      lastCheck: new Date(),
    },
    {
      name: 'Authentication Service',
      status: 'operational',
      responseTime: 85,
      uptime: 99.99,
      lastCheck: new Date(),
    },
    {
      name: 'Notification Service',
      status: 'operational',
      responseTime: 110,
      uptime: 99.94,
      lastCheck: new Date(),
    },
    {
      name: 'Analytics Service',
      status: 'operational',
      responseTime: 200,
      uptime: 99.92,
      lastCheck: new Date(),
    },
  ]);

  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      updateMetrics();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const updateMetrics = () => {
    setMetrics(prev => ({
      ...prev,
      activeUsers: prev.activeUsers + Math.floor(Math.random() * 10 - 5),
      activeCalls: Math.max(0, prev.activeCalls + Math.floor(Math.random() * 4 - 2)),
      activeStreams: Math.max(0, prev.activeStreams + Math.floor(Math.random() * 3 - 1)),
      cpuUsage: Math.max(0, Math.min(100, prev.cpuUsage + Math.random() * 10 - 5)),
      memoryUsage: Math.max(0, Math.min(100, prev.memoryUsage + Math.random() * 5 - 2)),
      responseTime: Math.max(50, prev.responseTime + Math.random() * 20 - 10),
      networkLatency: Math.max(10, prev.networkLatency + Math.random() * 10 - 5),
      requestsPerMinute: Math.max(0, prev.requestsPerMinute + Math.floor(Math.random() * 200 - 100)),
    }));
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setServices(prev => prev.map(service => ({
      ...service,
      lastCheck: new Date(),
      responseTime: Math.max(10, service.responseTime + Math.random() * 50 - 25),
    })));

    setIsRefreshing(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
      case 'healthy':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'degraded':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'down':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Activity className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      operational: 'bg-green-100 text-green-800 border-green-300',
      healthy: 'bg-green-100 text-green-800 border-green-300',
      degraded: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      down: 'bg-red-100 text-red-800 border-red-300',
    };

    return (
      <Badge className={`${colors[status as keyof typeof colors]} border`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getUsageColor = (usage: number) => {
    if (usage < 50) return 'bg-green-500';
    if (usage < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6 p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">System Health Monitor</h2>
          <p className="text-sm text-gray-500 mt-1">Real-time system status and performance metrics</p>
        </div>
        <Button onClick={handleRefresh} disabled={isRefreshing} variant="outline">
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Overall Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {getStatusIcon(metrics.status)}
              <div>
                <CardTitle>System Status</CardTitle>
                <CardDescription>All systems operational</CardDescription>
              </div>
            </div>
            {getStatusBadge(metrics.status)}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
              <Users className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Active Users</p>
                <p className="text-2xl font-bold">{metrics.activeUsers.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
              <Activity className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Active Calls</p>
                <p className="text-2xl font-bold">{metrics.activeCalls}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-pink-50 rounded-lg">
              <Wifi className="w-8 h-8 text-pink-600" />
              <div>
                <p className="text-sm text-gray-600">Live Streams</p>
                <p className="text-2xl font-bold">{metrics.activeStreams}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Uptime</p>
                <p className="text-2xl font-bold">{metrics.uptime}%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="w-5 h-5" />
              Resource Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">CPU Usage</span>
                <span className="text-sm font-bold">{metrics.cpuUsage.toFixed(1)}%</span>
              </div>
              <Progress value={metrics.cpuUsage} className={getUsageColor(metrics.cpuUsage)} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Memory Usage</span>
                <span className="text-sm font-bold">{metrics.memoryUsage.toFixed(1)}%</span>
              </div>
              <Progress value={metrics.memoryUsage} className={getUsageColor(metrics.memoryUsage)} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Disk Usage</span>
                <span className="text-sm font-bold">{metrics.diskUsage.toFixed(1)}%</span>
              </div>
              <Progress value={metrics.diskUsage} className={getUsageColor(metrics.diskUsage)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">Response Time</span>
              </div>
              <span className="text-sm font-bold">{metrics.responseTime.toFixed(0)}ms</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">Network Latency</span>
              </div>
              <span className="text-sm font-bold">{metrics.networkLatency.toFixed(0)}ms</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">Requests/Min</span>
              </div>
              <span className="text-sm font-bold">{metrics.requestsPerMinute.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">Error Rate</span>
              </div>
              <span className="text-sm font-bold">{metrics.errorRate.toFixed(2)}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Service Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="w-5 h-5" />
            Service Status
          </CardTitle>
          <CardDescription>Status of all platform services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service) => (
              <div
                key={service.name}
                className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  {getStatusIcon(service.status)}
                  <div>
                    <p className="font-medium">{service.name}</p>
                    <p className="text-xs text-gray-500">
                      {service.responseTime}ms • {service.uptime}% uptime
                    </p>
                  </div>
                </div>
                {getStatusBadge(service.status)}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
