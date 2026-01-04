import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Award,
  Target,
  Activity,
  Send,
  Pause,
  Play,
  FileText,
  Filter,
} from 'lucide-react';
import { toast } from 'sonner';
import { adminRevenueService, DAILY_TASKS } from '../services/adminRevenueService';

// Admin Revenue Tab - Mobile Optimized v1.1
export function AdminRevenueTab() {
  const [revenue, setRevenue] = useState<any>(null);
  const [paymentSchedule, setPaymentSchedule] = useState<any[]>([]);
  const [underperformers, setUnderperformers] = useState<any[]>([]);
  const [topPerformers, setTopPerformers] = useState<any[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<any>(null);
  const [showTargetDialog, setShowTargetDialog] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 1);

    const revenueData = await adminRevenueService.calculateRevenue(startDate, endDate);
    setRevenue(revenueData);

    const schedule = await adminRevenueService.getPaymentSchedule();
    setPaymentSchedule(schedule);

    const underperforming = await adminRevenueService.getUnderperformingAgents();
    setUnderperformers(underperforming);

    const top = await adminRevenueService.getTopPerformingAgents();
    setTopPerformers(top);
  };

  const handleProcessPayment = async (paymentId: string) => {
    const result = await adminRevenueService.processPayment(paymentId);
    if (result.success) {
      toast.success('Payment processed successfully!', {
        description: `Transaction ID: ${result.transactionId}`,
      });
      loadData();
    } else {
      toast.error('Payment failed', {
        description: result.error,
      });
    }
  };

  const handleHoldPayment = async (paymentId: string, reason: string) => {
    const result = await adminRevenueService.holdPayment(paymentId, reason);
    if (result.success) {
      toast.warning('Payment held', {
        description: reason,
      });
      loadData();
    }
  };

  const handleReleasePayment = async (paymentId: string) => {
    const result = await adminRevenueService.releasePayment(paymentId);
    if (result.success) {
      toast.success('Payment released!');
      loadData();
    }
  };

  const statusColors = {
    scheduled: 'bg-blue-50 text-blue-700 border-blue-300',
    processing: 'bg-yellow-50 text-yellow-700 border-yellow-300',
    paid: 'bg-green-50 text-green-700 border-green-300',
    held: 'bg-red-50 text-red-700 border-red-300',
    cancelled: 'bg-gray-50 text-gray-700 border-gray-300',
  };

  const statusIcons = {
    scheduled: <Clock className="w-4 h-4" />,
    processing: <Activity className="w-4 h-4" />,
    paid: <CheckCircle className="w-4 h-4" />,
    held: <Pause className="w-4 h-4" />,
    cancelled: <XCircle className="w-4 h-4" />,
  };

  const filteredPayments = paymentSchedule.filter(
    p => filterStatus === 'all' || p.status === filterStatus
  );

  if (!revenue) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <div className="space-y-6 p-2 sm:p-4 md:p-6 w-full overflow-x-hidden">
      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700 mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-green-900">
                  ${revenue.totalRevenue.toLocaleString()}
                </p>
                <p className="text-xs text-green-600 mt-1">This month</p>
              </div>
              <DollarSign className="w-10 h-10 text-green-600 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700 mb-1">Platform Share</p>
                <p className="text-3xl font-bold text-blue-900">
                  ${revenue.platformShare.toLocaleString()}
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  {revenue.profitMargin.toFixed(1)}% margin
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-blue-600 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700 mb-1">Agents Pending</p>
                <p className="text-3xl font-bold text-purple-900">
                  ${revenue.agentsPending.toLocaleString()}
                </p>
                <p className="text-xs text-purple-600 mt-1">To be paid</p>
              </div>
              <Users className="w-10 h-10 text-purple-600 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700 mb-1">Agents Paid</p>
                <p className="text-3xl font-bold text-orange-900">
                  ${revenue.agentsPaid.toLocaleString()}
                </p>
                <p className="text-xs text-orange-600 mt-1">This month</p>
              </div>
              <CheckCircle className="w-10 h-10 text-orange-600 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="schedule" className="w-full overflow-x-hidden">
        <TabsList className="grid w-full grid-cols-3 overflow-x-auto">
          <TabsTrigger value="schedule" className="text-xs sm:text-sm">Payment Schedule</TabsTrigger>
          <TabsTrigger value="performance" className="text-xs sm:text-sm">Performance</TabsTrigger>
          <TabsTrigger value="settings" className="text-xs sm:text-sm">Payment Rules</TabsTrigger>
        </TabsList>

        {/* Payment Schedule Tab */}
        <TabsContent value="schedule" className="space-y-4 overflow-x-hidden">
          <Card className="overflow-x-hidden">
            <CardHeader className="px-3 sm:px-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <CardTitle className="text-base md:text-lg">Agent Payment Schedule</CardTitle>
                <div className="flex gap-2 w-full sm:w-auto">
                  <select
                    className="px-3 py-2 border rounded-lg text-sm w-full sm:w-auto"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="processing">Processing</option>
                    <option value="paid">Paid</option>
                    <option value="held">Held</option>
                  </select>
                </div>
              </div>
              <CardDescription className="text-xs md:text-sm">
                {filteredPayments.length} payment(s) {filterStatus !== 'all' && `with status: ${filterStatus}`}
              </CardDescription>
            </CardHeader>
            <CardContent className="px-3 sm:px-6 overflow-x-hidden">
              <div className="space-y-3 w-full max-w-full">
                {filteredPayments.map((payment) => (
                  <div
                    key={payment.id}
                    className="p-3 md:p-4 border rounded-lg bg-white hover:shadow-md transition-shadow w-full max-w-full overflow-hidden"
                  >
                    <div className="flex flex-col gap-3 w-full">
                      {/* Header: Name and Status */}
                      <div className="flex items-start justify-between gap-2 w-full">
                        <div className="flex-1 min-w-0 overflow-hidden">
                          <h4 className="font-semibold text-sm md:text-base truncate">{payment.agentName}</h4>
                        </div>
                        <Badge className={`${statusColors[payment.status]} border flex-shrink-0 text-xs whitespace-nowrap`}>
                          {statusIcons[payment.status]}
                          <span className="ml-1 capitalize">{payment.status}</span>
                        </Badge>
                      </div>

                      {/* Payment Details - Mobile Optimized */}
                      <div className="grid grid-cols-1 gap-2 text-xs md:text-sm w-full">
                        <div className="flex items-center gap-2 text-gray-600">
                          <span className="font-medium">Earnings:</span>
                          <span className="font-semibold text-gray-900">${payment.earnings.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <span className="font-medium">Payment:</span>
                          <span className="font-semibold text-gray-900">${payment.amount.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Target className="w-3 h-3 flex-shrink-0" />
                          <span className="font-medium">Score:</span>
                          <span className="font-semibold text-gray-900">{payment.performanceScore}%</span>
                        </div>
                      </div>

                      {/* Reason Alert */}
                      {payment.reason && (
                        <div className="p-2 bg-red-50 border border-red-200 rounded text-xs md:text-sm text-red-700 w-full">
                          <div className="flex items-start gap-1">
                            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            <span className="break-words flex-1">{payment.reason}</span>
                          </div>
                        </div>
                      )}

                      {/* Targets Status */}
                      <div className="flex flex-col gap-2 text-xs md:text-sm w-full">
                        <div className={`px-2 py-1 rounded text-center ${
                          payment.targetsMet ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                        }`}>
                          {payment.targetsMet ? '✓ Targets Met' : '✗ Targets Not Met'}
                        </div>
                        <div className="text-gray-500 text-center">
                          Scheduled: {payment.scheduledDate.toLocaleDateString()}
                        </div>
                      </div>

                      {/* Action Buttons - Full Width on Mobile */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                        {payment.status === 'scheduled' && payment.targetsMet && (
                          <Button
                            size="sm"
                            onClick={() => handleProcessPayment(payment.id)}
                            className="bg-green-600 hover:bg-green-700 w-full text-xs md:text-sm"
                          >
                            <Send className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                            Process Payment
                          </Button>
                        )}

                        {payment.status === 'scheduled' && !payment.targetsMet && (
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleHoldPayment(payment.id, payment.reason || 'Targets not met')}
                            className="w-full text-xs md:text-sm"
                          >
                            <Pause className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                            Hold Payment
                          </Button>
                        )}

                        {payment.status === 'held' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleReleasePayment(payment.id)}
                            className="w-full text-xs md:text-sm"
                          >
                            <Play className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                            Release Payment
                          </Button>
                        )}

                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => setSelectedAgent(payment)}
                          className="w-full text-xs md:text-sm"
                        >
                          <FileText className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Top Performers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  Top Performers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topPerformers.map((agent, index) => (
                    <div key={agent.agentId} className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                      <div className="w-8 h-8 rounded-full bg-yellow-500 text-white font-bold flex items-center justify-center">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">{agent.agentName}</div>
                        <div className="text-sm text-gray-600">
                          {agent.callsCompleted} calls • ${agent.earnings.toLocaleString()}
                        </div>
                      </div>
                      <Badge className="bg-green-500">
                        ⭐ {agent.averageRating.toFixed(1)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Underperformers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Needs Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {underperformers.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                      <p>All agents meeting targets!</p>
                    </div>
                  ) : (
                    underperformers.map((agent) => (
                      <div key={agent.agentId} className="p-3 bg-red-50 rounded-lg border border-red-200">
                        <div className="font-semibold">{agent.agentName}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          {agent.callsCompleted}/{agent.targetCalls} calls
                        </div>
                        <Progress 
                          value={(agent.callsCompleted / agent.targetCalls) * 100} 
                          className="h-2 mt-2"
                        />
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Daily Tasks Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Required Daily Tasks</CardTitle>
              <CardDescription>
                All agents must complete these tasks to be eligible for payment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {DAILY_TASKS.map((task) => (
                  <div
                    key={task.id}
                    className={`p-4 rounded-lg border ${
                      task.required
                        ? 'bg-blue-50 border-blue-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">{task.title}</h4>
                      {task.required && (
                        <Badge variant="destructive" className="text-xs">Required</Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{task.description}</p>
                    <div className="mt-2 text-xs text-gray-500">
                      {task.points} points
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Global Payment Rules</CardTitle>
              <CardDescription>
                Set minimum targets for all agents to receive payments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Minimum Daily Calls</label>
                  <Input type="number" defaultValue={5} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Minimum Weekly Calls</label>
                  <Input type="number" defaultValue={30} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Minimum Monthly Calls</label>
                  <Input type="number" defaultValue={120} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Minimum Rating</label>
                  <Input type="number" step="0.1" defaultValue={4.0} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Required Daily Tasks</label>
                  <Input type="number" defaultValue={3} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Payment Frequency</label>
                  <select className="w-full px-3 py-2 border rounded-lg">
                    <option value="weekly">Weekly</option>
                    <option value="biweekly">Bi-weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              </div>

              <Button className="w-full">
                <CheckCircle className="w-4 h-4 mr-2" />
                Save Payment Rules
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}