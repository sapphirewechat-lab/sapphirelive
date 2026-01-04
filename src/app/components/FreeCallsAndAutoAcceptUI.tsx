import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Phone, 
  Video, 
  Gift, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Settings,
  TrendingUp,
  Award,
  Zap,
  Info,
} from 'lucide-react';
import { toast } from 'sonner';
import { freeCallsService, FreeCallAllocation, AutoAcceptStatus } from '../services/freeCallsService';
import { AGENT_LEVELS } from '../services/agentLevels';

// ===== USER FREE CALLS COMPONENT =====

interface FreeCallsDisplayProps {
  userId: string;
}

export function FreeCallsDisplay({ userId }: FreeCallsDisplayProps) {
  const [allocation, setAllocation] = useState<FreeCallAllocation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAllocation();
  }, [userId]);

  const loadAllocation = async () => {
    setLoading(true);
    const alloc = await freeCallsService.getFreeCallAllocation(userId);
    setAllocation(alloc);
    setLoading(false);
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!allocation) {
    return null;
  }

  const percentageUsed = (allocation.freeCallsUsed / allocation.totalFreeCallsAllowed) * 100;
  const daysUntilExpiry = allocation.expiryDate 
    ? Math.ceil((allocation.expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-green-600" />
              Free Calls Welcome Bonus
            </CardTitle>
            <CardDescription>
              Make your first calls for free!
            </CardDescription>
          </div>
          <Badge className="bg-green-500 text-white">
            New User Gift
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Free Calls Counter */}
        <div className="text-center py-6 bg-white rounded-lg border-2 border-green-200">
          <div className="text-5xl font-bold text-green-600 mb-2">
            {allocation.freeCallsRemaining}
          </div>
          <div className="text-sm text-gray-600">
            Free Calls Remaining
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {allocation.callDurationPerCall} seconds each
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Used</span>
            <span className="font-semibold">
              {allocation.freeCallsUsed} / {allocation.totalFreeCallsAllowed}
            </span>
          </div>
          <Progress value={percentageUsed} className="h-3" />
        </div>

        {/* Call Type Buttons */}
        {allocation.freeCallsRemaining > 0 && (
          <div className="grid grid-cols-2 gap-3">
            <Button
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
            >
              <Video className="w-4 h-4 mr-2" />
              Video Call
            </Button>
            <Button
              variant="outline"
              className="border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
            >
              <Phone className="w-4 h-4 mr-2" />
              Voice Call
            </Button>
          </div>
        )}

        {/* Expiry Notice */}
        {allocation.isEligible && daysUntilExpiry > 0 && (
          <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span className="text-sm text-amber-800">
              Free calls expire in <strong>{daysUntilExpiry} days</strong>
            </span>
          </div>
        )}

        {/* All Used Message */}
        {allocation.freeCallsRemaining === 0 && (
          <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <Info className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <span className="text-sm text-blue-800">
              You've used all your free calls! Purchase coins to continue chatting.
            </span>
          </div>
        )}

        {/* How It Works */}
        <div className="space-y-2 pt-4 border-t">
          <h4 className="text-sm font-semibold text-gray-700">How it works:</h4>
          <ul className="space-y-1 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span>Each free call lasts 60 seconds</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span>Calls auto-disconnect at 60 seconds</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span>No coins required for free calls</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

// ===== AGENT AUTO-ACCEPT COMPONENT =====

interface AutoAcceptDisplayProps {
  agentId: string;
  agentLevel: number;
}

export function AutoAcceptDisplay({ agentId, agentLevel }: AutoAcceptDisplayProps) {
  const [status, setStatus] = useState<AutoAcceptStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatus();
  }, [agentId]);

  const loadStatus = async () => {
    setLoading(true);
    let autoStatus = await freeCallsService.getAutoAcceptStatus(agentId);
    
    if (!autoStatus) {
      // Initialize if not exists
      autoStatus = await freeCallsService.initializeAutoAcceptForAgent(agentId, agentLevel);
    }
    
    setStatus(autoStatus);
    setLoading(false);
  };

  const handleDisableAutoAccept = async () => {
    if (!status) return;

    const result = await freeCallsService.disableAutoAccept(agentId);
    
    if (result.success) {
      toast.success('Auto-accept disabled successfully!');
      await loadStatus();
    } else {
      toast.error(result.error || 'Failed to disable auto-accept');
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!status || !status.autoAcceptEnabled) {
    return (
      <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Auto-Accept Status
              </CardTitle>
              <CardDescription>
                You have full call control
              </CardDescription>
            </div>
            <Badge className="bg-green-500 text-white">
              <CheckCircle className="w-3 h-3 mr-1" />
              Optional
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <Award className="w-12 h-12 mx-auto mb-3 text-green-600" />
            <h3 className="text-lg font-semibold mb-2">Congratulations!</h3>
            <p className="text-sm text-gray-600">
              You've unlocked manual call control. You can choose which calls to accept.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const levelInfo = AGENT_LEVELS.find(l => l.id === status.agentLevel);
  const percentageCompleted = (status.autoAcceptCompleted / status.autoAcceptRequired) * 100;

  return (
    <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-600" />
              Auto-Accept Calls
            </CardTitle>
            <CardDescription>
              Required for {levelInfo?.name} level
            </CardDescription>
          </div>
          <Badge className="bg-blue-500 text-white">
            {levelInfo?.badge} {levelInfo?.name}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Section */}
        <div className="text-center py-6 bg-white rounded-lg border-2 border-blue-200">
          <div className="text-5xl font-bold text-blue-600 mb-2">
            {status.autoAcceptRemaining}
          </div>
          <div className="text-sm text-gray-600">
            Calls Remaining
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {status.autoAcceptCompleted} of {status.autoAcceptRequired} completed
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Progress</span>
            <span className="font-semibold">
              {Math.round(percentageCompleted)}%
            </span>
          </div>
          <Progress value={percentageCompleted} className="h-3" />
        </div>

        {/* Status Info */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <span className="text-sm font-medium text-blue-900">Status</span>
            <Badge className="bg-blue-600">
              <Zap className="w-3 h-3 mr-1" />
              Auto-Accept Active
            </Badge>
          </div>

          <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
            <span className="text-sm font-medium text-gray-700">Can Disable</span>
            <span className="text-sm">
              {status.canDisable ? (
                <Badge className="bg-green-500">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Yes
                </Badge>
              ) : (
                <Badge variant="secondary">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Not Yet
                </Badge>
              )}
            </span>
          </div>
        </div>

        {/* Disable Button */}
        {status.canDisable && (
          <Button
            onClick={handleDisableAutoAccept}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
          >
            <Settings className="w-4 h-4 mr-2" />
            Disable Auto-Accept
          </Button>
        )}

        {/* Info Box */}
        <div className="space-y-2 pt-4 border-t">
          <h4 className="text-sm font-semibold text-gray-700">What is Auto-Accept?</h4>
          <ul className="space-y-1 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <Zap className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <span>Incoming calls are automatically accepted</span>
            </li>
            <li className="flex items-start gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <span>Helps you get more calls as a beginner</span>
            </li>
            <li className="flex items-start gap-2">
              <Award className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <span>Complete {status.autoAcceptRequired} calls to unlock manual control</span>
            </li>
          </ul>
        </div>

        {/* Next Level Preview */}
        {status.agentLevel === 1 && (
          <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-900">
                Next Level: Rising Star
              </span>
            </div>
            <p className="text-xs text-purple-700">
              At Rising Star level, you'll only need to auto-accept 5 calls instead of 10!
            </p>
          </div>
        )}

        {status.agentLevel === 2 && (
          <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-900">
                Next Level: Professional
              </span>
            </div>
            <p className="text-xs text-purple-700">
              At Professional level and above, auto-accept becomes completely optional!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ===== COMBINED DASHBOARD =====

interface CallFeaturesProps {
  userId: string;
  userType: 'user' | 'agent';
  agentLevel?: number;
}

export function CallFeaturesDashboard({ userId, userType, agentLevel }: CallFeaturesProps) {
  return (
    <div className="space-y-6">
      {/* User Free Calls */}
      {userType === 'user' && (
        <FreeCallsDisplay userId={userId} />
      )}

      {/* Agent Auto-Accept */}
      {userType === 'agent' && agentLevel && (
        <AutoAcceptDisplay agentId={userId} agentLevel={agentLevel} />
      )}
    </div>
  );
}
