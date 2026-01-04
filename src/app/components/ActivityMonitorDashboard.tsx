import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Eye,
  ShieldAlert,
  Zap,
  Ban,
  DollarSign
} from 'lucide-react';
import { ActivityViolation, PenaltyRecord } from '../services/activityMonitor';
import { MonitoringReport } from '../services/aiMonitoringBot';
import { motion } from 'motion/react';

interface ActivityMonitorDashboardProps {
  agentId: string;
  currentStatus: 'online' | 'away' | 'offline';
  violations: ActivityViolation[];
  penalty?: PenaltyRecord | null;
  aiReport?: MonitoringReport | null;
  onPayPenalty?: () => void;
}

export function ActivityMonitorDashboard({
  agentId,
  currentStatus,
  violations,
  penalty,
  aiReport,
  onPayPenalty,
}: ActivityMonitorDashboardProps) {
  const [timeUntilPenaltyEnd, setTimeUntilPenaltyEnd] = useState<string>('');

  useEffect(() => {
    if (penalty && penalty.status === 'active') {
      const updateTimer = () => {
        const now = new Date().getTime();
        const end = new Date(penalty.penaltyEndDate).getTime();
        const diff = end - now;

        if (diff <= 0) {
          setTimeUntilPenaltyEnd('Penalty expired');
        } else {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          setTimeUntilPenaltyEnd(`${hours}h ${minutes}m remaining`);
        }
      };

      updateTimer();
      const interval = setInterval(updateTimer, 60000); // Update every minute

      return () => clearInterval(interval);
    }
  }, [penalty]);

  const statusColors = {
    online: 'bg-green-500',
    away: 'bg-yellow-500',
    offline: 'bg-gray-500',
  };

  const statusIcons = {
    online: <CheckCircle className="w-4 h-4" />,
    away: <Clock className="w-4 h-4" />,
    offline: <Ban className="w-4 h-4" />,
  };

  const riskColors = {
    low: 'text-green-600 bg-green-50 border-green-200',
    medium: 'text-yellow-600 bg-yellow-50 border-yellow-200',
    high: 'text-orange-600 bg-orange-50 border-orange-200',
    critical: 'text-red-600 bg-red-50 border-red-200',
  };

  const recentViolations = violations.slice(-5).reverse();

  return (
    <div className="space-y-6">
      {/* Current Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Activity Monitor
              </CardTitle>
              <CardDescription>Real-time activity tracking</CardDescription>
            </div>
            <Badge className={`${statusColors[currentStatus]} text-white border-0 gap-2`}>
              {statusIcons[currentStatus]}
              {currentStatus.toUpperCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-700">{violations.length}</p>
              <p className="text-xs text-gray-500">Total Violations</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-700">{recentViolations.length}</p>
              <p className="text-xs text-gray-500">Today's Violations</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-700">{3 - recentViolations.length}</p>
              <p className="text-xs text-gray-500">Violations Left</p>
            </div>
          </div>

          {recentViolations.length >= 2 && !penalty && (
            <Alert className="mt-4 border-yellow-300 bg-yellow-50">
              <AlertTriangle className="w-4 h-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                <strong>Warning:</strong> You have {recentViolations.length} violations today. 
                One more will result in a 72-hour suspension.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Active Penalty */}
      {penalty && penalty.status === 'active' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="border-2 border-red-500 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-700">
                <ShieldAlert className="w-5 h-5" />
                Account Suspended
              </CardTitle>
              <CardDescription className="text-red-600">
                Your account is temporarily offline due to activity violations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-white rounded-lg border border-red-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-red-700">Penalty Duration</span>
                  <Badge variant="destructive">{penalty.penaltyHours} hours</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">{timeUntilPenaltyEnd}</p>
                <Progress 
                  value={
                    ((new Date().getTime() - new Date(penalty.penaltyStartDate).getTime()) / 
                    (new Date(penalty.penaltyEndDate).getTime() - new Date(penalty.penaltyStartDate).getTime())) * 100
                  }
                  className="h-2"
                />
              </div>

              <div className="p-4 bg-white rounded-lg border border-red-200">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Early Release Option
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  Pay a penalty of <strong>{penalty.penaltyAmount} credits</strong> to go live immediately
                </p>
                <Button 
                  onClick={onPayPenalty}
                  variant="destructive"
                  className="w-full"
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  Pay {penalty.penaltyAmount} Credits & Go Live
                </Button>
              </div>

              <div className="p-4 bg-white rounded-lg border border-red-200">
                <h4 className="font-semibold mb-2">Violations Leading to Suspension</h4>
                <ul className="space-y-2">
                  {penalty.violations.map((v, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <AlertTriangle className="w-3 h-3 text-red-500" />
                      <span>{v.type} - {Math.round(v.duration)}s</span>
                      <span className="text-gray-500 ml-auto">
                        {new Date(v.timestamp).toLocaleTimeString()}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* AI Monitoring Report */}
      {aiReport && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              AI Monitoring Report
            </CardTitle>
            <CardDescription>
              Automated analysis powered by open-source AI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Activity Score */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Activity Score</span>
                <span className="text-2xl font-bold">{aiReport.activityScore}/100</span>
              </div>
              <Progress value={aiReport.activityScore} className="h-2" />
            </div>

            {/* Risk Level */}
            <div className={`p-3 rounded-lg border ${riskColors[aiReport.riskLevel]}`}>
              <div className="flex items-center gap-2 font-semibold mb-1">
                <Zap className="w-4 h-4" />
                Risk Level: {aiReport.riskLevel.toUpperCase()}
              </div>
              <p className="text-sm">AI Confidence: {(aiReport.aiConfidence * 100).toFixed(0)}%</p>
            </div>

            {/* Suspicious Patterns */}
            {aiReport.suspiciousPatterns.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  Suspicious Patterns Detected
                </h4>
                <ul className="space-y-1">
                  {aiReport.suspiciousPatterns.map((pattern, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-orange-500 mt-0.5">⚠</span>
                      {pattern}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommendations */}
            <div>
              <h4 className="font-semibold mb-2">AI Recommendations</h4>
              <ul className="space-y-1">
                {aiReport.recommendations.map((rec, idx) => (
                  <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Violations */}
      {recentViolations.length > 0 && !penalty && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Violations (Last 24 Hours)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentViolations.map((violation, idx) => (
                <div 
                  key={idx}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle className={`w-4 h-4 ${
                      violation.severity === 'critical' ? 'text-red-500' : 'text-yellow-500'
                    }`} />
                    <div>
                      <p className="font-medium text-sm">{violation.type.replace('_', ' ')}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(violation.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{Math.round(violation.duration)}s</p>
                    <Badge variant={violation.severity === 'critical' ? 'destructive' : 'secondary'}>
                      {violation.severity}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Guidelines */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Activity Guidelines</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-blue-800 space-y-2">
          <p>• Stay active on the platform when marked as "Online"</p>
          <p>• Maximum 300 seconds (5 minutes) away from screen</p>
          <p>• 3 violations in 24 hours = 72-hour suspension</p>
          <p>• AI monitors activity patterns for suspicious behavior</p>
          <p>• Early release requires penalty payment</p>
          <p>• Repeated violations result in escalating fines</p>
        </CardContent>
      </Card>
    </div>
  );
}
