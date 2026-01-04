import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { 
  Building2, 
  Users, 
  DollarSign, 
  FileText, 
  Calendar,
  TrendingUp,
  Search,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  RefreshCw,
  CreditCard,
  UserCheck
} from 'lucide-react';

interface Agency {
  id: string;
  name: string;
  owner: string;
  email: string;
  phone: string;
  agentCount: number;
  activeAgents: number;
  contractStart: string;
  contractEnd: string;
  status: 'active' | 'expiring' | 'expired' | 'suspended';
  monthlyRevenue: number;
  totalPayout: number;
  commissionRate: number;
}

interface AgencyContract {
  id: string;
  agencyId: string;
  agencyName: string;
  contractType: 'monthly' | 'quarterly' | 'yearly';
  startDate: string;
  endDate: string;
  renewalDate: string;
  commissionRate: number;
  minimumAgents: number;
  currentAgents: number;
  status: 'active' | 'pending-renewal' | 'expired';
  autoRenew: boolean;
  totalValue: number;
}

interface AgencyPayout {
  id: string;
  agencyId: string;
  agencyName: string;
  period: string;
  amount: number;
  agentCount: number;
  totalCalls: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  requestDate: string;
  processedDate?: string;
  paymentMethod: string;
}

interface AgentInAgency {
  id: string;
  name: string;
  email: string;
  agencyId: string;
  agencyName: string;
  joinDate: string;
  status: 'active' | 'inactive' | 'suspended';
  totalCalls: number;
  totalEarnings: number;
  rating: number;
  commissionRate: number;
}

export function AgencyManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgency, setSelectedAgency] = useState<string | null>(null);
  const [showContractDialog, setShowContractDialog] = useState(false);
  const [showPayoutDialog, setShowPayoutDialog] = useState(false);

  // Mock data for agencies
  const agencies: Agency[] = [
    {
      id: 'AGN-001',
      name: 'Elite Agency Network',
      owner: 'John Smith',
      email: 'john@eliteagency.com',
      phone: '+1-234-567-8901',
      agentCount: 45,
      activeAgents: 38,
      contractStart: '2024-01-01',
      contractEnd: '2024-12-31',
      status: 'active',
      monthlyRevenue: 45680.50,
      totalPayout: 123456.78,
      commissionRate: 70
    },
    {
      id: 'AGN-002',
      name: 'Star Connect Agency',
      owner: 'Sarah Johnson',
      email: 'sarah@starconnect.com',
      phone: '+1-234-567-8902',
      agentCount: 32,
      activeAgents: 28,
      contractStart: '2024-02-15',
      contractEnd: '2025-01-20',
      status: 'expiring',
      monthlyRevenue: 38920.00,
      totalPayout: 98765.43,
      commissionRate: 65
    },
    {
      id: 'AGN-003',
      name: 'Global Talent Hub',
      owner: 'Michael Chen',
      email: 'michael@globaltalent.com',
      phone: '+1-234-567-8903',
      agentCount: 28,
      activeAgents: 25,
      contractStart: '2023-11-01',
      contractEnd: '2024-10-31',
      status: 'expired',
      monthlyRevenue: 0,
      totalPayout: 234567.89,
      commissionRate: 60
    },
    {
      id: 'AGN-004',
      name: 'Premium Voice Agency',
      owner: 'Emma Wilson',
      email: 'emma@premiumvoice.com',
      phone: '+1-234-567-8904',
      agentCount: 52,
      activeAgents: 49,
      contractStart: '2024-03-01',
      contractEnd: '2025-02-28',
      status: 'active',
      monthlyRevenue: 52340.75,
      totalPayout: 156789.50,
      commissionRate: 75
    }
  ];

  // Mock contracts
  const contracts: AgencyContract[] = [
    {
      id: 'CNT-001',
      agencyId: 'AGN-001',
      agencyName: 'Elite Agency Network',
      contractType: 'yearly',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      renewalDate: '2024-12-01',
      commissionRate: 70,
      minimumAgents: 30,
      currentAgents: 45,
      status: 'active',
      autoRenew: true,
      totalValue: 548166.00
    },
    {
      id: 'CNT-002',
      agencyId: 'AGN-002',
      agencyName: 'Star Connect Agency',
      contractType: 'yearly',
      startDate: '2024-02-15',
      endDate: '2025-01-20',
      renewalDate: '2024-12-20',
      commissionRate: 65,
      minimumAgents: 25,
      currentAgents: 32,
      status: 'pending-renewal',
      autoRenew: false,
      totalValue: 467040.00
    },
    {
      id: 'CNT-003',
      agencyId: 'AGN-003',
      agencyName: 'Global Talent Hub',
      contractType: 'yearly',
      startDate: '2023-11-01',
      endDate: '2024-10-31',
      renewalDate: '2024-10-01',
      commissionRate: 60,
      minimumAgents: 20,
      currentAgents: 28,
      status: 'expired',
      autoRenew: false,
      totalValue: 420000.00
    }
  ];

  // Mock payouts
  const payouts: AgencyPayout[] = [
    {
      id: 'PAY-001',
      agencyId: 'AGN-001',
      agencyName: 'Elite Agency Network',
      period: 'December 2024',
      amount: 45680.50,
      agentCount: 38,
      totalCalls: 1245,
      status: 'pending',
      requestDate: '2024-12-20',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 'PAY-002',
      agencyId: 'AGN-002',
      agencyName: 'Star Connect Agency',
      period: 'December 2024',
      amount: 38920.00,
      agentCount: 28,
      totalCalls: 1089,
      status: 'processing',
      requestDate: '2024-12-19',
      paymentMethod: 'PayPal'
    },
    {
      id: 'PAY-003',
      agencyId: 'AGN-004',
      agencyName: 'Premium Voice Agency',
      period: 'November 2024',
      amount: 49234.25,
      agentCount: 49,
      totalCalls: 1456,
      status: 'completed',
      requestDate: '2024-11-30',
      processedDate: '2024-12-05',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 'PAY-004',
      agencyId: 'AGN-001',
      agencyName: 'Elite Agency Network',
      period: 'November 2024',
      amount: 43125.75,
      agentCount: 38,
      totalCalls: 1198,
      status: 'completed',
      requestDate: '2024-11-30',
      processedDate: '2024-12-03',
      paymentMethod: 'Bank Transfer'
    }
  ];

  // Mock agents
  const agentsInAgencies: AgentInAgency[] = [
    {
      id: 'AGT-20241220-A3F9-B2',
      name: 'Jessica Parker',
      email: 'jessica@example.com',
      agencyId: 'AGN-001',
      agencyName: 'Elite Agency Network',
      joinDate: '2024-03-15',
      status: 'active',
      totalCalls: 342,
      totalEarnings: 12450.50,
      rating: 4.8,
      commissionRate: 70
    },
    {
      id: 'AGT-20241220-K8M4-C7',
      name: 'Amanda Rodriguez',
      email: 'amanda@example.com',
      agencyId: 'AGN-001',
      agencyName: 'Elite Agency Network',
      joinDate: '2024-04-20',
      status: 'active',
      totalCalls: 289,
      totalEarnings: 10523.25,
      rating: 4.9,
      commissionRate: 70
    },
    {
      id: 'AGT-20241220-X1Y5-D3',
      name: 'Sophie Bennett',
      email: 'sophie@example.com',
      agencyId: 'AGN-002',
      agencyName: 'Star Connect Agency',
      joinDate: '2024-05-10',
      status: 'active',
      totalCalls: 256,
      totalEarnings: 9345.00,
      rating: 4.7,
      commissionRate: 65
    },
    {
      id: 'AGT-20241220-P9Q2-E8',
      name: 'Lisa Thompson',
      email: 'lisa@example.com',
      agencyId: 'AGN-004',
      agencyName: 'Premium Voice Agency',
      joinDate: '2024-06-01',
      status: 'active',
      totalCalls: 412,
      totalEarnings: 15678.90,
      rating: 4.9,
      commissionRate: 75
    }
  ];

  // Calculate stats
  const stats = {
    totalAgencies: agencies.length,
    activeAgencies: agencies.filter(a => a.status === 'active').length,
    totalAgents: agencies.reduce((sum, a) => sum + a.agentCount, 0),
    activeAgents: agencies.reduce((sum, a) => sum + a.activeAgents, 0),
    pendingPayouts: payouts.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0),
    monthlyRevenue: agencies.reduce((sum, a) => sum + a.monthlyRevenue, 0),
    expiringContracts: contracts.filter(c => c.status === 'pending-renewal').length,
    expiredContracts: contracts.filter(c => c.status === 'expired').length
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'expiring': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      case 'suspended': return 'bg-gray-100 text-gray-800';
      case 'pending': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'pending-renewal': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Agency Management</h2>
          <p className="text-gray-600">Manage agency contracts, payouts, and agent assignments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Dialog open={showContractDialog} onOpenChange={setShowContractDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Agency Contract
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Agency Contract</DialogTitle>
                <DialogDescription>Set up a new agency partnership contract</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="agency-name">Agency Name</Label>
                    <Input id="agency-name" placeholder="Enter agency name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="owner-name">Owner Name</Label>
                    <Input id="owner-name" placeholder="Enter owner name" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="agency@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" placeholder="+1-234-567-8900" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contract-type">Contract Type</Label>
                    <select id="contract-type" className="w-full px-3 py-2 border rounded-md">
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="yearly">Yearly</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="commission">Commission Rate (%)</Label>
                    <Input id="commission" type="number" placeholder="70" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="min-agents">Minimum Agents</Label>
                    <Input id="min-agents" type="number" placeholder="20" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Start Date</Label>
                    <Input id="start-date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end-date">End Date</Label>
                    <Input id="end-date" type="date" />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="auto-renew" className="rounded" />
                  <Label htmlFor="auto-renew" className="cursor-pointer">Enable automatic renewal</Label>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowContractDialog(false)}>Cancel</Button>
                <Button onClick={() => setShowContractDialog(false)}>Create Contract</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Agencies</p>
                <p className="text-3xl font-bold">{stats.totalAgencies}</p>
                <p className="text-xs text-green-600 mt-1">{stats.activeAgencies} active</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Agents</p>
                <p className="text-3xl font-bold">{stats.totalAgents}</p>
                <p className="text-xs text-green-600 mt-1">{stats.activeAgents} active</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Payouts</p>
                <p className="text-3xl font-bold">${stats.pendingPayouts.toLocaleString()}</p>
                <p className="text-xs text-orange-600 mt-1">{payouts.filter(p => p.status === 'pending').length} requests</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Contract Alerts</p>
                <p className="text-3xl font-bold">{stats.expiringContracts + stats.expiredContracts}</p>
                <p className="text-xs text-red-600 mt-1">{stats.expiredContracts} expired</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="agencies" className="space-y-4">
        <TabsList>
          <TabsTrigger value="agencies">
            <Building2 className="w-4 h-4 mr-2" />
            Agencies
          </TabsTrigger>
          <TabsTrigger value="contracts">
            <FileText className="w-4 h-4 mr-2" />
            Contracts
          </TabsTrigger>
          <TabsTrigger value="payouts">
            <DollarSign className="w-4 h-4 mr-2" />
            Payouts
          </TabsTrigger>
          <TabsTrigger value="agents">
            <UserCheck className="w-4 h-4 mr-2" />
            Agents by Agency
          </TabsTrigger>
        </TabsList>

        {/* Agencies Tab */}
        <TabsContent value="agencies" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>All Agencies</CardTitle>
                  <CardDescription>Overview of all partner agencies</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search agencies..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Agency</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Agents</TableHead>
                    <TableHead>Contract</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Monthly Revenue</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {agencies.map((agency) => (
                    <TableRow key={agency.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{agency.name}</p>
                          <p className="text-xs text-gray-500">{agency.id}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{agency.owner}</p>
                          <p className="text-xs text-gray-500">{agency.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="font-medium">{agency.activeAgents}</span>
                          <span className="text-gray-400">/ {agency.agentCount}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <p>{new Date(agency.contractStart).toLocaleDateString()}</p>
                          <p className="text-gray-500">to {new Date(agency.contractEnd).toLocaleDateString()}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(agency.status)}>
                          {agency.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-bold text-green-600">
                        ${agency.monthlyRevenue.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{agency.commissionRate}%</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contracts Tab */}
        <TabsContent value="contracts" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Agency Contracts</CardTitle>
                  <CardDescription>Manage and renew agency partnership contracts</CardDescription>
                </div>
                <Button variant="outline">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Process Renewals
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contract ID</TableHead>
                    <TableHead>Agency</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Agents</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Total Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell className="font-medium">{contract.id}</TableCell>
                      <TableCell>{contract.agencyName}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {contract.contractType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <p>{new Date(contract.startDate).toLocaleDateString()}</p>
                          <p className="text-gray-500">to {new Date(contract.endDate).toLocaleDateString()}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span className="font-medium">{contract.currentAgents}</span>
                          <span className="text-gray-400">/ {contract.minimumAgents} min</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{contract.commissionRate}%</Badge>
                      </TableCell>
                      <TableCell className="font-bold text-green-600">
                        ${contract.totalValue.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(contract.status)}>
                            {contract.status}
                          </Badge>
                          {contract.autoRenew && (
                            <RefreshCw className="w-3 h-3 text-green-600" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {contract.status === 'pending-renewal' && (
                            <Button size="sm">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Renew
                            </Button>
                          )}
                          {contract.status === 'expired' && (
                            <Button size="sm" variant="outline">
                              <RefreshCw className="w-3 h-3 mr-1" />
                              Restart
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Renewal Alerts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-yellow-200 bg-yellow-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.expiringContracts}</p>
                    <p className="text-sm text-gray-600">Pending Renewals</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.expiredContracts}</p>
                    <p className="text-sm text-gray-600">Expired Contracts</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{contracts.filter(c => c.autoRenew).length}</p>
                    <p className="text-sm text-gray-600">Auto-Renewal Enabled</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Payouts Tab */}
        <TabsContent value="payouts" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Agency Payouts</CardTitle>
                  <CardDescription>Process and track agency commission payouts</CardDescription>
                </div>
                <Button>
                  <CreditCard className="w-4 h-4 mr-2" />
                  Process Pending Payouts
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payout ID</TableHead>
                    <TableHead>Agency</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Agents</TableHead>
                    <TableHead>Total Calls</TableHead>
                    <TableHead>Payment Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payouts.map((payout) => (
                    <TableRow key={payout.id}>
                      <TableCell className="font-medium">{payout.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{payout.agencyName}</p>
                          <p className="text-xs text-gray-500">{payout.agencyId}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-gray-400" />
                          <span className="text-sm">{payout.period}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-bold text-green-600">
                        ${payout.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3 text-gray-400" />
                          <span>{payout.agentCount}</span>
                        </div>
                      </TableCell>
                      <TableCell>{payout.totalCalls}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{payout.paymentMethod}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(payout.status)}>
                          {payout.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {payout.status === 'pending' && (
                            <Button size="sm">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Approve
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Payout Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Pending</p>
                  <p className="text-2xl font-bold text-orange-600">
                    ${payouts.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Processing</p>
                  <p className="text-2xl font-bold text-blue-600">
                    ${payouts.filter(p => p.status === 'processing').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Completed</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${payouts.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Total Payouts</p>
                  <p className="text-2xl font-bold">
                    ${payouts.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Agents by Agency Tab */}
        <TabsContent value="agents" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Agents by Agency</CardTitle>
                  <CardDescription>View all agents assigned to each agency</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <select className="px-3 py-2 border rounded-md">
                    <option value="">All Agencies</option>
                    {agencies.map(agency => (
                      <option key={agency.id} value={agency.id}>{agency.name}</option>
                    ))}
                  </select>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Agent</TableHead>
                    <TableHead>Agency</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Total Calls</TableHead>
                    <TableHead>Earnings</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {agentsInAgencies.map((agent) => (
                    <TableRow key={agent.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{agent.name}</p>
                            <p className="text-xs text-gray-500">{agent.email}</p>
                            <p className="text-xs text-gray-400">{agent.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">{agent.agencyName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {new Date(agent.joinDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(agent.status)}>
                          {agent.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{agent.totalCalls}</TableCell>
                      <TableCell className="font-bold text-green-600">
                        ${agent.totalEarnings.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500">★</span>
                          <span className="font-medium">{agent.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{agent.commissionRate}%</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Agency Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {agencies.map(agency => (
              <Card key={agency.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{agency.name}</p>
                      <Badge className={`${getStatusColor(agency.status)} text-xs`}>
                        {agency.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Agents:</span>
                      <span className="font-medium">{agency.activeAgents} / {agency.agentCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Commission:</span>
                      <Badge variant="outline">{agency.commissionRate}%</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Revenue:</span>
                      <span className="font-bold text-green-600">${agency.monthlyRevenue.toLocaleString()}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-3" size="sm" variant="outline">
                    View Agents
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
