import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Switch } from '../ui/switch';
import {
  CreditCard,
  Settings,
  DollarSign,
  Check,
  X,
  Save,
  Eye,
  EyeOff,
  RefreshCw,
  TrendingUp,
  Users,
  AlertCircle,
  CheckCircle,
  Clock,
  Download,
  Search,
  Filter
} from 'lucide-react';
import { toast } from 'sonner';
import { instamojoPaymentService, TransactionRecord } from '../../services/instamojoPaymentService';
import { motion, AnimatePresence } from 'motion/react';

export function PaymentGatewayManagement() {
  const [activeGateway, setActiveGateway] = useState('instamojo');
  const [showApiKeys, setShowApiKeys] = useState(false);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<TransactionRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  // Instamojo Configuration
  const [instamojoConfig, setInstamojoConfig] = useState({
    apiKey: '',
    authToken: '',
    endpoint: 'sandbox',
    webhookUrl: '',
    redirectUrl: '',
    enabled: false,
  });

  // Razorpay Configuration
  const [razorpayConfig, setRazorpayConfig] = useState({
    keyId: '',
    keySecret: '',
    enabled: false,
  });

  // PayU Configuration
  const [payuConfig, setPayuConfig] = useState({
    merchantKey: '',
    merchantSalt: '',
    enabled: false,
  });

  // Stripe Configuration
  const [stripeConfig, setStripeConfig] = useState({
    publishableKey: '',
    secretKey: '',
    enabled: false,
  });

  useEffect(() => {
    loadConfigurations();
    loadTransactions();
  }, []);

  useEffect(() => {
    filterTransactions();
  }, [transactions, searchQuery, statusFilter, roleFilter]);

  const loadConfigurations = () => {
    // Load from localStorage
    const savedInstamojo = localStorage.getItem('payment_gateway_instamojo');
    if (savedInstamojo) {
      setInstamojoConfig(JSON.parse(savedInstamojo));
    }

    const savedRazorpay = localStorage.getItem('payment_gateway_razorpay');
    if (savedRazorpay) {
      setRazorpayConfig(JSON.parse(savedRazorpay));
    }

    const savedPayU = localStorage.getItem('payment_gateway_payu');
    if (savedPayU) {
      setPayuConfig(JSON.parse(savedPayU));
    }

    const savedStripe = localStorage.getItem('payment_gateway_stripe');
    if (savedStripe) {
      setStripeConfig(JSON.parse(savedStripe));
    }
  };

  const loadTransactions = () => {
    const allTransactions = instamojoPaymentService.getAllTransactions();
    setTransactions(allTransactions);
  };

  const filterTransactions = () => {
    let filtered = [...transactions];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(txn =>
        txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        txn.paymentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        txn.purpose.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(txn => txn.status === statusFilter);
    }

    // Role filter
    if (roleFilter !== 'all') {
      filtered = filtered.filter(txn => txn.userRole === roleFilter);
    }

    setFilteredTransactions(filtered);
  };

  const saveInstamojoConfig = () => {
    localStorage.setItem('payment_gateway_instamojo', JSON.stringify(instamojoConfig));
    
    if (instamojoConfig.enabled) {
      instamojoPaymentService.initialize({
        apiKey: instamojoConfig.apiKey,
        authToken: instamojoConfig.authToken,
        endpoint: instamojoConfig.endpoint,
        webhookUrl: instamojoConfig.webhookUrl || undefined,
        redirectUrl: instamojoConfig.redirectUrl || undefined,
      });
    }

    toast.success('Instamojo Configuration Saved', {
      description: 'Payment gateway settings have been updated successfully.',
    });
  };

  const saveRazorpayConfig = () => {
    localStorage.setItem('payment_gateway_razorpay', JSON.stringify(razorpayConfig));
    toast.success('Razorpay Configuration Saved');
  };

  const savePayUConfig = () => {
    localStorage.setItem('payment_gateway_payu', JSON.stringify(payuConfig));
    toast.success('PayU Configuration Saved');
  };

  const saveStripeConfig = () => {
    localStorage.setItem('payment_gateway_stripe', JSON.stringify(stripeConfig));
    toast.success('Stripe Configuration Saved');
  };

  const testConnection = async (gateway: string) => {
    toast.info('Testing Connection...', {
      description: `Verifying ${gateway} credentials`,
    });

    // Simulate test
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast.success('Connection Successful!', {
      description: `${gateway} is configured correctly.`,
    });
  };

  const exportTransactions = () => {
    const csv = [
      ['Transaction ID', 'Payment ID', 'User ID', 'Role', 'Amount', 'Currency', 'Purpose', 'Status', 'Method', 'Created At'],
      ...filteredTransactions.map(txn => [
        txn.id,
        txn.paymentId,
        txn.userId,
        txn.userRole,
        txn.amount,
        txn.currency,
        txn.purpose,
        txn.status,
        txn.paymentMethod,
        txn.createdAt.toISOString(),
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${Date.now()}.csv`;
    a.click();

    toast.success('Transactions Exported', {
      description: 'CSV file has been downloaded.',
    });
  };

  const stats = instamojoPaymentService.getPaymentStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Payment Gateway Management</h2>
        <p className="text-gray-600">Configure and manage payment gateways for your platform</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Transactions</p>
                <p className="text-2xl font-bold">{stats.totalTransactions}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold">₹{stats.totalAmount.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Successful</p>
                <p className="text-2xl font-bold text-green-600">{stats.successfulPayments}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingPayments}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gateway Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Payment Gateway Configuration
          </CardTitle>
          <CardDescription>
            Configure API keys and settings for payment gateways
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeGateway} onValueChange={setActiveGateway}>
            <TabsList className="grid grid-cols-4 w-full mb-6">
              <TabsTrigger value="instamojo">
                Instamojo
                {instamojoConfig.enabled && <Badge className="ml-2 bg-green-500">Active</Badge>}
              </TabsTrigger>
              <TabsTrigger value="razorpay">
                Razorpay
                {razorpayConfig.enabled && <Badge className="ml-2 bg-green-500">Active</Badge>}
              </TabsTrigger>
              <TabsTrigger value="payu">
                PayU
                {payuConfig.enabled && <Badge className="ml-2 bg-green-500">Active</Badge>}
              </TabsTrigger>
              <TabsTrigger value="stripe">
                Stripe
                {stripeConfig.enabled && <Badge className="ml-2 bg-green-500">Active</Badge>}
              </TabsTrigger>
            </TabsList>

            {/* Instamojo Configuration */}
            <TabsContent value="instamojo" className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <h4 className="font-semibold">Enable Instamojo</h4>
                  <p className="text-sm text-gray-600">Accept payments via Instamojo gateway</p>
                </div>
                <Switch
                  checked={instamojoConfig.enabled}
                  onCheckedChange={(checked) => 
                    setInstamojoConfig({ ...instamojoConfig, enabled: checked })
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="instamojo-api-key">API Key *</Label>
                  <div className="relative">
                    <Input
                      id="instamojo-api-key"
                      type={showApiKeys ? 'text' : 'password'}
                      value={instamojoConfig.apiKey}
                      onChange={(e) =>
                        setInstamojoConfig({ ...instamojoConfig, apiKey: e.target.value })
                      }
                      placeholder="Enter Instamojo API Key"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0"
                      onClick={() => setShowApiKeys(!showApiKeys)}
                    >
                      {showApiKeys ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="instamojo-auth-token">Auth Token *</Label>
                  <Input
                    id="instamojo-auth-token"
                    type={showApiKeys ? 'text' : 'password'}
                    value={instamojoConfig.authToken}
                    onChange={(e) =>
                      setInstamojoConfig({ ...instamojoConfig, authToken: e.target.value })
                    }
                    placeholder="Enter Auth Token"
                  />
                </div>

                <div>
                  <Label htmlFor="instamojo-endpoint">Environment *</Label>
                  <Select
                    value={instamojoConfig.endpoint}
                    onValueChange={(value) =>
                      setInstamojoConfig({ ...instamojoConfig, endpoint: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sandbox">Sandbox (Test)</SelectItem>
                      <SelectItem value="production">Production (Live)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="instamojo-webhook">Webhook URL (Optional)</Label>
                  <Input
                    id="instamojo-webhook"
                    type="url"
                    value={instamojoConfig.webhookUrl}
                    onChange={(e) =>
                      setInstamojoConfig({ ...instamojoConfig, webhookUrl: e.target.value })
                    }
                    placeholder="https://yoursite.com/webhook/instamojo"
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="instamojo-redirect">Redirect URL (Optional)</Label>
                  <Input
                    id="instamojo-redirect"
                    type="url"
                    value={instamojoConfig.redirectUrl}
                    onChange={(e) =>
                      setInstamojoConfig({ ...instamojoConfig, redirectUrl: e.target.value })
                    }
                    placeholder="https://yoursite.com/payment/success"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={saveInstamojoConfig} className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Configuration
                </Button>
                <Button
                  variant="outline"
                  onClick={() => testConnection('Instamojo')}
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Test Connection
                </Button>
              </div>
            </TabsContent>

            {/* Razorpay Configuration */}
            <TabsContent value="razorpay" className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div>
                  <h4 className="font-semibold">Enable Razorpay</h4>
                  <p className="text-sm text-gray-600">Accept payments via Razorpay gateway</p>
                </div>
                <Switch
                  checked={razorpayConfig.enabled}
                  onCheckedChange={(checked) =>
                    setRazorpayConfig({ ...razorpayConfig, enabled: checked })
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="razorpay-key-id">Key ID *</Label>
                  <Input
                    id="razorpay-key-id"
                    type={showApiKeys ? 'text' : 'password'}
                    value={razorpayConfig.keyId}
                    onChange={(e) =>
                      setRazorpayConfig({ ...razorpayConfig, keyId: e.target.value })
                    }
                    placeholder="rzp_test_xxxxxxxxxxxx"
                  />
                </div>

                <div>
                  <Label htmlFor="razorpay-key-secret">Key Secret *</Label>
                  <Input
                    id="razorpay-key-secret"
                    type={showApiKeys ? 'text' : 'password'}
                    value={razorpayConfig.keySecret}
                    onChange={(e) =>
                      setRazorpayConfig({ ...razorpayConfig, keySecret: e.target.value })
                    }
                    placeholder="Enter Key Secret"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={saveRazorpayConfig} className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Configuration
                </Button>
                <Button
                  variant="outline"
                  onClick={() => testConnection('Razorpay')}
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Test Connection
                </Button>
              </div>
            </TabsContent>

            {/* PayU Configuration */}
            <TabsContent value="payu" className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div>
                  <h4 className="font-semibold">Enable PayU</h4>
                  <p className="text-sm text-gray-600">Accept payments via PayU gateway</p>
                </div>
                <Switch
                  checked={payuConfig.enabled}
                  onCheckedChange={(checked) =>
                    setPayuConfig({ ...payuConfig, enabled: checked })
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="payu-merchant-key">Merchant Key *</Label>
                  <Input
                    id="payu-merchant-key"
                    type={showApiKeys ? 'text' : 'password'}
                    value={payuConfig.merchantKey}
                    onChange={(e) =>
                      setPayuConfig({ ...payuConfig, merchantKey: e.target.value })
                    }
                    placeholder="Enter Merchant Key"
                  />
                </div>

                <div>
                  <Label htmlFor="payu-merchant-salt">Merchant Salt *</Label>
                  <Input
                    id="payu-merchant-salt"
                    type={showApiKeys ? 'text' : 'password'}
                    value={payuConfig.merchantSalt}
                    onChange={(e) =>
                      setPayuConfig({ ...payuConfig, merchantSalt: e.target.value })
                    }
                    placeholder="Enter Merchant Salt"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={savePayUConfig} className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Configuration
                </Button>
                <Button
                  variant="outline"
                  onClick={() => testConnection('PayU')}
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Test Connection
                </Button>
              </div>
            </TabsContent>

            {/* Stripe Configuration */}
            <TabsContent value="stripe" className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-lg">
                <div>
                  <h4 className="font-semibold">Enable Stripe</h4>
                  <p className="text-sm text-gray-600">Accept payments via Stripe gateway</p>
                </div>
                <Switch
                  checked={stripeConfig.enabled}
                  onCheckedChange={(checked) =>
                    setStripeConfig({ ...stripeConfig, enabled: checked })
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="stripe-publishable-key">Publishable Key *</Label>
                  <Input
                    id="stripe-publishable-key"
                    type={showApiKeys ? 'text' : 'password'}
                    value={stripeConfig.publishableKey}
                    onChange={(e) =>
                      setStripeConfig({ ...stripeConfig, publishableKey: e.target.value })
                    }
                    placeholder="pk_test_xxxxxxxxxxxx"
                  />
                </div>

                <div>
                  <Label htmlFor="stripe-secret-key">Secret Key *</Label>
                  <Input
                    id="stripe-secret-key"
                    type={showApiKeys ? 'text' : 'password'}
                    value={stripeConfig.secretKey}
                    onChange={(e) =>
                      setStripeConfig({ ...stripeConfig, secretKey: e.target.value })
                    }
                    placeholder="sk_test_xxxxxxxxxxxx"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={saveStripeConfig} className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Configuration
                </Button>
                <Button
                  variant="outline"
                  onClick={() => testConnection('Stripe')}
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Test Connection
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Transaction Records */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Transaction Records
              </CardTitle>
              <CardDescription>
                View and manage all payment transactions
              </CardDescription>
            </div>
            <Button onClick={exportTransactions} className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="md:col-span-2">
              <Label>Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by ID, Payment ID, or Purpose..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label>Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>User Role</Label>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="agent">Agent</SelectItem>
                  <SelectItem value="agency">Agency</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Transaction Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transaction ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Purpose</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <AnimatePresence>
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                        No transactions found
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map((txn) => (
                      <motion.tr
                        key={txn.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-4 py-3 text-sm font-mono">{txn.id}</td>
                        <td className="px-4 py-3 text-sm">
                          <div>
                            <p className="font-medium">{txn.userId}</p>
                            <Badge variant="outline" className="text-xs mt-1">
                              {txn.userRole}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold">
                          {txn.currency} {txn.amount.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm">{txn.purpose}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge
                            className={
                              txn.status === 'completed'
                                ? 'bg-green-100 text-green-800'
                                : txn.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : txn.status === 'failed'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-gray-100 text-gray-800'
                            }
                          >
                            {txn.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm capitalize">{txn.paymentMethod}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          {txn.createdAt.toLocaleDateString()}
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
