import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Crown,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Star,
  Zap,
  Gift,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  Check,
  Copy,
  CopyPlus,
  Eye,
  Package,
  Sparkles,
  Gem
} from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Badge } from '../../ui/badge';
import { Switch } from '../../ui/switch';
import { Textarea } from '../../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { toast } from 'sonner';

interface TariffPlan {
  id: string;
  name: string;
  displayName: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  currency: string;
  billingPeriod: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'lifetime';
  sapphires: number;
  bonusSapphires: number;
  discount: number;
  badge?: string;
  badgeColor?: string;
  icon: string;
  iconColor: string;
  category: 'starter' | 'popular' | 'premium' | 'vip' | 'exclusive';
  priority: number;
  features: string[];
  benefits: string[];
  isPopular: boolean;
  isBestValue: boolean;
  isLimited: boolean;
  active: boolean;
  validFrom?: string;
  validUntil?: string;
  maxPurchases?: number;
  purchaseCount: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export function TariffPlansMarketplace() {
  const [plans, setPlans] = useState<TariffPlan[]>([]);
  const [activeTab, setActiveTab] = useState('all-plans');
  const [selectedPlan, setSelectedPlan] = useState<TariffPlan | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const [formData, setFormData] = useState<Partial<TariffPlan>>({
    name: '',
    displayName: '',
    description: '',
    shortDescription: '',
    price: 0,
    originalPrice: 0,
    currency: 'USD',
    billingPeriod: 'monthly',
    sapphires: 0,
    bonusSapphires: 0,
    discount: 0,
    badge: '',
    badgeColor: '#8b5cf6',
    icon: 'crown',
    iconColor: '#8b5cf6',
    category: 'popular',
    priority: 1,
    features: [],
    benefits: [],
    isPopular: false,
    isBestValue: false,
    isLimited: false,
    active: true,
    imageUrl: '',
  });

  const [newFeature, setNewFeature] = useState('');
  const [newBenefit, setNewBenefit] = useState('');

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    setLoading(true);
    try {
      const mockPlans: TariffPlan[] = [
        {
          id: '1',
          name: 'starter_50',
          displayName: 'Starter Pack',
          description: 'Perfect for new users to get started',
          shortDescription: 'Get 50 Sapphires',
          price: 4.99,
          originalPrice: 5.99,
          currency: 'USD',
          billingPeriod: 'monthly',
          sapphires: 50,
          bonusSapphires: 10,
          discount: 17,
          badge: 'NEW',
          badgeColor: '#3b82f6',
          icon: 'star',
          iconColor: '#3b82f6',
          category: 'starter',
          priority: 1,
          features: ['50 Sapphires', '+10 Bonus', 'Instant Delivery'],
          benefits: ['No ads for 7 days', 'Profile badge'],
          isPopular: false,
          isBestValue: false,
          isLimited: false,
          active: true,
          purchaseCount: 1234,
          imageUrl: '',
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
        {
          id: '2',
          name: 'popular_200',
          displayName: 'Popular Pack',
          description: 'Most popular choice among users',
          shortDescription: 'Get 200 Sapphires + 50 Bonus',
          price: 14.99,
          originalPrice: 19.99,
          currency: 'USD',
          billingPeriod: 'monthly',
          sapphires: 200,
          bonusSapphires: 50,
          discount: 25,
          badge: 'POPULAR',
          badgeColor: '#8b5cf6',
          icon: 'crown',
          iconColor: '#8b5cf6',
          category: 'popular',
          priority: 2,
          features: ['200 Sapphires', '+50 Bonus', 'Instant Delivery', 'Priority Support'],
          benefits: ['No ads for 30 days', 'Exclusive badge', 'Profile boost'],
          isPopular: true,
          isBestValue: true,
          isLimited: false,
          active: true,
          purchaseCount: 5678,
          imageUrl: '',
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
        {
          id: '3',
          name: 'vip_500',
          displayName: 'VIP Pack',
          description: 'Exclusive VIP benefits and features',
          shortDescription: 'Get 500 Sapphires + 150 Bonus',
          price: 29.99,
          originalPrice: 39.99,
          currency: 'USD',
          billingPeriod: 'monthly',
          sapphires: 500,
          bonusSapphires: 150,
          discount: 25,
          badge: 'VIP',
          badgeColor: '#ec4899',
          icon: 'sparkles',
          iconColor: '#ec4899',
          category: 'vip',
          priority: 3,
          features: ['500 Sapphires', '+150 Bonus', 'Instant Delivery', 'VIP Support', 'Custom Badge'],
          benefits: ['No ads forever', 'VIP badge', 'Profile boost', 'Monthly gifts', 'Early access'],
          isPopular: false,
          isBestValue: false,
          isLimited: false,
          active: true,
          purchaseCount: 3456,
          imageUrl: '',
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
        {
          id: '4',
          name: 'exclusive_2000',
          displayName: 'Exclusive Pack',
          description: 'Ultimate package for power users',
          shortDescription: 'Get 2000 Sapphires + 800 Bonus',
          price: 99.99,
          originalPrice: 149.99,
          currency: 'USD',
          billingPeriod: 'monthly',
          sapphires: 2000,
          bonusSapphires: 800,
          discount: 33,
          badge: 'EXCLUSIVE',
          badgeColor: '#f59e0b',
          icon: 'gem',
          iconColor: '#f59e0b',
          category: 'exclusive',
          priority: 4,
          features: ['2000 Sapphires', '+800 Bonus', 'Instant Delivery', 'Dedicated Manager', 'All VIP Features'],
          benefits: ['Lifetime ad-free', 'Exclusive badge', 'Maximum boost', 'Weekly gifts', 'Beta access', 'Personal concierge'],
          isPopular: false,
          isBestValue: false,
          isLimited: true,
          active: true,
          maxPurchases: 100,
          purchaseCount: 45,
          validUntil: '2024-12-31',
          imageUrl: '',
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
      ];

      setPlans(mockPlans);
    } catch (error) {
      console.error('Error loading plans:', error);
      toast.error('Failed to load tariff plans');
    } finally {
      setLoading(false);
    }
  };

  const handleAddPlan = async () => {
    setLoading(true);
    try {
      const newPlan: TariffPlan = {
        ...formData as TariffPlan,
        id: Date.now().toString(),
        purchaseCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setPlans(prev => [...prev, newPlan]);
      toast.success(`✅ Tariff Plan "${newPlan.displayName}" created successfully!`);
      setShowAddDialog(false);
      resetForm();
    } catch (error) {
      console.error('Error adding plan:', error);
      toast.error('Failed to create tariff plan');
    } finally {
      setLoading(false);
    }
  };

  const handleEditPlan = async () => {
    if (!selectedPlan) return;

    setLoading(true);
    try {
      setPlans(prev =>
        prev.map(plan =>
          plan.id === selectedPlan.id
            ? { ...plan, ...formData, updatedAt: new Date().toISOString() }
            : plan
        )
      );

      toast.success(`✅ Plan "${formData.displayName}" updated successfully!`);
      setShowEditDialog(false);
      setSelectedPlan(null);
      resetForm();
    } catch (error) {
      console.error('Error updating plan:', error);
      toast.error('Failed to update plan');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePlan = async () => {
    if (!selectedPlan) return;

    setLoading(true);
    try {
      setPlans(prev => prev.filter(plan => plan.id !== selectedPlan.id));
      toast.success(`✅ Plan "${selectedPlan.displayName}" deleted successfully!`);
      setShowDeleteDialog(false);
      setSelectedPlan(null);
    } catch (error) {
      console.error('Error deleting plan:', error);
      toast.error('Failed to delete plan');
    } finally {
      setLoading(false);
    }
  };

  const handleDuplicatePlan = (plan: TariffPlan) => {
    const duplicated: TariffPlan = {
      ...plan,
      id: Date.now().toString(),
      name: `${plan.name}_copy`,
      displayName: `${plan.displayName} (Copy)`,
      purchaseCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setPlans(prev => [...prev, duplicated]);
    toast.success('Plan duplicated successfully!');
  };

  const openEditDialog = (plan: TariffPlan) => {
    setSelectedPlan(plan);
    setFormData(plan);
    setShowEditDialog(true);
  };

  const openDeleteDialog = (plan: TariffPlan) => {
    setSelectedPlan(plan);
    setShowDeleteDialog(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      displayName: '',
      description: '',
      shortDescription: '',
      price: 0,
      originalPrice: 0,
      currency: 'USD',
      billingPeriod: 'monthly',
      sapphires: 0,
      bonusSapphires: 0,
      discount: 0,
      badge: '',
      badgeColor: '#8b5cf6',
      icon: 'crown',
      iconColor: '#8b5cf6',
      category: 'popular',
      priority: 1,
      features: [],
      benefits: [],
      isPopular: false,
      isBestValue: false,
      isLimited: false,
      active: true,
      imageUrl: '',
    });
    setNewFeature('');
    setNewBenefit('');
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setFormData(prev => ({
        ...prev,
        features: [...(prev.features || []), newFeature.trim()]
      }));
      setNewFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features?.filter((_, i) => i !== index)
    }));
  };

  const addBenefit = () => {
    if (newBenefit.trim()) {
      setFormData(prev => ({
        ...prev,
        benefits: [...(prev.benefits || []), newBenefit.trim()]
      }));
      setNewBenefit('');
    }
  };

  const removeBenefit = (index: number) => {
    setFormData(prev => ({
      ...prev,
      benefits: prev.benefits?.filter((_, i) => i !== index)
    }));
  };

  const filteredPlans = plans.filter(plan => {
    const matchesSearch = 
      plan.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plan.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || plan.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  const stats = {
    totalPlans: plans.length,
    activePlans: plans.filter(p => p.active).length,
    totalRevenue: plans.reduce((sum, p) => sum + (p.price * p.purchaseCount), 0),
    totalPurchases: plans.reduce((sum, p) => sum + p.purchaseCount, 0),
  };

  const getIconComponent = (icon: string, className: string = "w-6 h-6") => {
    switch (icon) {
      case 'crown': return <Crown className={className} />;
      case 'star': return <Star className={className} />;
      case 'zap': return <Zap className={className} />;
      case 'sparkles': return <Sparkles className={className} />;
      case 'gem': return <Gem className={className} />;
      case 'gift': return <Gift className={className} />;
      default: return <Crown className={className} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">Marketplace - Tariff Plans</h2>
          <p className="text-gray-400">Manage sapphire packages and subscription plans</p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 w-full max-w-md">
          <TabsTrigger value="all-plans">All Plans</TabsTrigger>
          <TabsTrigger value="add-new">
            <Plus className="w-4 h-4 mr-2" />
            Add New Plan
          </TabsTrigger>
        </TabsList>

        {/* All Plans Tab */}
        <TabsContent value="all-plans" className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Plans</p>
                    <p className="text-2xl font-bold">{stats.totalPlans}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Package className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Active Plans</p>
                    <p className="text-2xl font-bold">{stats.activePlans}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                    <p className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Purchases</p>
                    <p className="text-2xl font-bold">{stats.totalPurchases.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-pink-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  placeholder="Search plans..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select
                  className="border rounded-md p-2"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="starter">Starter</option>
                  <option value="popular">Popular</option>
                  <option value="premium">Premium</option>
                  <option value="vip">VIP</option>
                  <option value="exclusive">Exclusive</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlans.map((plan) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={`relative overflow-hidden ${plan.isPopular || plan.isBestValue ? 'border-2 border-purple-500' : ''}`}>
                  {plan.badge && (
                    <div 
                      className="absolute top-0 right-0 px-3 py-1 text-xs font-bold text-white rounded-bl-lg"
                      style={{ backgroundColor: plan.badgeColor }}
                    >
                      {plan.badge}
                    </div>
                  )}
                  
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${plan.iconColor}20` }}
                      >
                        <div style={{ color: plan.iconColor }}>
                          {getIconComponent(plan.icon)}
                        </div>
                      </div>
                      {!plan.active && (
                        <Badge variant="secondary">Inactive</Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg">{plan.displayName}</CardTitle>
                    <CardDescription className="text-xs">{plan.shortDescription}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-bold">${plan.price}</span>
                          {plan.originalPrice && plan.originalPrice > plan.price && (
                            <span className="text-sm text-gray-500 line-through">${plan.originalPrice}</span>
                          )}
                        </div>
                        {plan.discount > 0 && (
                          <Badge className="mt-2 bg-green-500">{plan.discount}% OFF</Badge>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Sapphires:</span>
                          <span className="font-bold text-purple-600">{plan.sapphires}</span>
                        </div>
                        {plan.bonusSapphires > 0 && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Bonus:</span>
                            <span className="font-bold text-pink-600">+{plan.bonusSapphires}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Purchases:</span>
                          <span className="font-bold">{plan.purchaseCount}</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t space-y-2">
                        <p className="text-xs font-semibold text-gray-700">Features:</p>
                        {plan.features.slice(0, 3).map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs">
                            <Check className="w-3 h-3 text-green-600" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2 pt-4 border-t">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEditDialog(plan)}
                          className="flex-1"
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDuplicatePlan(plan)}
                        >
                          <CopyPlus className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openDeleteDialog(plan)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Add New Plan Tab */}
        <TabsContent value="add-new" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New Tariff Plan</CardTitle>
              <CardDescription>Add a new sapphire package to the marketplace</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                {/* Basic Info */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Basic Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Internal Name *</Label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., starter_50"
                      />
                    </div>
                    <div>
                      <Label>Display Name *</Label>
                      <Input
                        value={formData.displayName}
                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                        placeholder="e.g., Starter Pack"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Short Description *</Label>
                      <Input
                        value={formData.shortDescription}
                        onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                        placeholder="Brief description"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Full Description</Label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        placeholder="Detailed description..."
                      />
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Pricing & Sapphires</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Price *</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                      />
                    </div>
                    <div>
                      <Label>Original Price</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={formData.originalPrice}
                        onChange={(e) => setFormData({ ...formData, originalPrice: parseFloat(e.target.value) || 0 })}
                      />
                    </div>
                    <div>
                      <Label>Discount %</Label>
                      <Input
                        type="number"
                        value={formData.discount}
                        onChange={(e) => setFormData({ ...formData, discount: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div>
                      <Label>Sapphires *</Label>
                      <Input
                        type="number"
                        value={formData.sapphires}
                        onChange={(e) => setFormData({ ...formData, sapphires: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div>
                      <Label>Bonus Sapphires</Label>
                      <Input
                        type="number"
                        value={formData.bonusSapphires}
                        onChange={(e) => setFormData({ ...formData, bonusSapphires: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div>
                      <Label>Currency</Label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={formData.currency}
                        onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      >
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                        <option value="GBP">GBP</option>
                        <option value="INR">INR</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Category & Appearance */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Category & Appearance</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Category *</Label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      >
                        <option value="starter">Starter</option>
                        <option value="popular">Popular</option>
                        <option value="premium">Premium</option>
                        <option value="vip">VIP</option>
                        <option value="exclusive">Exclusive</option>
                      </select>
                    </div>
                    <div>
                      <Label>Icon</Label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={formData.icon}
                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      >
                        <option value="star">Star</option>
                        <option value="crown">Crown</option>
                        <option value="sparkles">Sparkles</option>
                        <option value="gem">Gem</option>
                        <option value="zap">Zap</option>
                        <option value="gift">Gift</option>
                      </select>
                    </div>
                    <div>
                      <Label>Icon Color</Label>
                      <Input
                        type="color"
                        value={formData.iconColor}
                        onChange={(e) => setFormData({ ...formData, iconColor: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Badge Text</Label>
                      <Input
                        value={formData.badge}
                        onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                        placeholder="e.g., POPULAR"
                      />
                    </div>
                    <div>
                      <Label>Badge Color</Label>
                      <Input
                        type="color"
                        value={formData.badgeColor}
                        onChange={(e) => setFormData({ ...formData, badgeColor: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Priority</Label>
                      <Input
                        type="number"
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 1 })}
                      />
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Features</h3>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <Input
                        value={newFeature}
                        onChange={(e) => setNewFeature(e.target.value)}
                        placeholder="Add a feature..."
                        onKeyPress={(e) => e.key === 'Enter' && addFeature()}
                      />
                      <Button onClick={addFeature}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {formData.features?.map((feature, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 border rounded-lg">
                          <span className="text-sm">{feature}</span>
                          <Button size="sm" variant="ghost" onClick={() => removeFeature(idx)}>
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Benefits</h3>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <Input
                        value={newBenefit}
                        onChange={(e) => setNewBenefit(e.target.value)}
                        placeholder="Add a benefit..."
                        onKeyPress={(e) => e.key === 'Enter' && addBenefit()}
                      />
                      <Button onClick={addBenefit}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {formData.benefits?.map((benefit, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 border rounded-lg">
                          <span className="text-sm">{benefit}</span>
                          <Button size="sm" variant="ghost" onClick={() => removeBenefit(idx)}>
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Settings */}
                <div className="col-span-2">
                  <h3 className="font-semibold mb-4">Settings</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Mark as Popular</Label>
                      <Switch
                        checked={formData.isPopular}
                        onCheckedChange={(checked) => setFormData({ ...formData, isPopular: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Mark as Best Value</Label>
                      <Switch
                        checked={formData.isBestValue}
                        onCheckedChange={(checked) => setFormData({ ...formData, isBestValue: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Limited Availability</Label>
                      <Switch
                        checked={formData.isLimited}
                        onCheckedChange={(checked) => setFormData({ ...formData, isLimited: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Active</Label>
                      <Switch
                        checked={formData.active}
                        onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
                      />
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="col-span-2 flex gap-3 pt-6 border-t">
                  <Button
                    onClick={handleAddPlan}
                    disabled={!formData.name || !formData.displayName || !formData.price || loading}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {loading ? 'Creating...' : 'Create Plan'}
                  </Button>
                  <Button variant="outline" onClick={resetForm}>
                    <X className="w-4 h-4 mr-2" />
                    Clear Form
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Tariff Plan</DialogTitle>
            <DialogDescription>Update plan details</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label>Display Name *</Label>
              <Input
                value={formData.displayName}
                onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
              />
            </div>
            <div>
              <Label>Price *</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div>
              <Label>Sapphires *</Label>
              <Input
                type="number"
                value={formData.sapphires}
                onChange={(e) => setFormData({ ...formData, sapphires: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div>
              <Label>Bonus Sapphires</Label>
              <Input
                type="number"
                value={formData.bonusSapphires}
                onChange={(e) => setFormData({ ...formData, bonusSapphires: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div>
              <Label>Discount %</Label>
              <Input
                type="number"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleEditPlan}
              disabled={!formData.displayName || loading}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {loading ? 'Updating...' : 'Update Plan'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">Delete Tariff Plan</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this plan? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {selectedPlan && (
            <div className="py-4">
              <div className="p-4 border rounded-lg bg-gray-50">
                <p className="font-medium">{selectedPlan.displayName}</p>
                <p className="text-sm text-gray-500">${selectedPlan.price} - {selectedPlan.sapphires} Sapphires</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDeletePlan}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {loading ? 'Deleting...' : 'Delete Plan'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}