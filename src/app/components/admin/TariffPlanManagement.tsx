import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Crown,
  Edit,
  Trash2,
  Plus,
  Save,
  X,
  Check,
  Star,
  Zap,
  Gift,
  Users,
  Video,
  MessageCircle,
  Gem,
  Shield,
  Sparkles,
  TrendingUp,
  DollarSign,
  Copy,
  Eye,
  EyeOff
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner';

interface TariffPlan {
  id: string;
  name: string;
  displayName: string;
  description: string;
  price: number;
  currency: string;
  billingPeriod: 'monthly' | 'yearly' | 'lifetime';
  tier: 'free' | 'basic' | 'premium' | 'vip' | 'elite' | 'ultimate';
  features: {
    videoMinutes: number | 'unlimited';
    audioMinutes: number | 'unlimited';
    messagingEnabled: boolean;
    liveStreamEnabled: boolean;
    partyRoomEnabled: boolean;
    gamesEnabled: boolean;
    prioritySupport: boolean;
    adFree: boolean;
    customBadge: boolean;
    profileBoost: boolean;
    giftDrops: number;
    sapphireBonus: number;
    discountPercentage: number;
  };
  active: boolean;
  popular: boolean;
  icon: string;
  color: string;
  maxUsers?: number;
  createdAt: string;
  updatedAt: string;
}

export function TariffPlanManagement() {
  const [plans, setPlans] = useState<TariffPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<TariffPlan | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Partial<TariffPlan>>({
    name: '',
    displayName: '',
    description: '',
    price: 0,
    currency: 'USD',
    billingPeriod: 'monthly',
    tier: 'basic',
    features: {
      videoMinutes: 0,
      audioMinutes: 0,
      messagingEnabled: true,
      liveStreamEnabled: false,
      partyRoomEnabled: false,
      gamesEnabled: false,
      prioritySupport: false,
      adFree: false,
      customBadge: false,
      profileBoost: false,
      giftDrops: 0,
      sapphireBonus: 0,
      discountPercentage: 0
    },
    active: true,
    popular: false,
    icon: 'star',
    color: '#8b5cf6'
  });

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    setLoading(true);
    try {
      // Mock data - replace with API call
      const mockPlans: TariffPlan[] = [
        {
          id: '1',
          name: 'free',
          displayName: 'Free',
          description: 'Get started with basic features',
          price: 0,
          currency: 'USD',
          billingPeriod: 'monthly',
          tier: 'free',
          features: {
            videoMinutes: 30,
            audioMinutes: 60,
            messagingEnabled: true,
            liveStreamEnabled: false,
            partyRoomEnabled: false,
            gamesEnabled: false,
            prioritySupport: false,
            adFree: false,
            customBadge: false,
            profileBoost: false,
            giftDrops: 0,
            sapphireBonus: 0,
            discountPercentage: 0
          },
          active: true,
          popular: false,
          icon: 'star',
          color: '#6b7280',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01'
        },
        {
          id: '2',
          name: 'basic',
          displayName: 'Basic',
          description: 'Perfect for casual users',
          price: 9.99,
          currency: 'USD',
          billingPeriod: 'monthly',
          tier: 'basic',
          features: {
            videoMinutes: 300,
            audioMinutes: 600,
            messagingEnabled: true,
            liveStreamEnabled: true,
            partyRoomEnabled: false,
            gamesEnabled: true,
            prioritySupport: false,
            adFree: true,
            customBadge: false,
            profileBoost: false,
            giftDrops: 5,
            sapphireBonus: 100,
            discountPercentage: 0
          },
          active: true,
          popular: false,
          icon: 'star',
          color: '#3b82f6',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01'
        },
        {
          id: '3',
          name: 'premium',
          displayName: 'Premium',
          description: 'Most popular choice for active users',
          price: 19.99,
          currency: 'USD',
          billingPeriod: 'monthly',
          tier: 'premium',
          features: {
            videoMinutes: 1000,
            audioMinutes: 2000,
            messagingEnabled: true,
            liveStreamEnabled: true,
            partyRoomEnabled: true,
            gamesEnabled: true,
            prioritySupport: true,
            adFree: true,
            customBadge: true,
            profileBoost: true,
            giftDrops: 15,
            sapphireBonus: 500,
            discountPercentage: 10
          },
          active: true,
          popular: true,
          icon: 'crown',
          color: '#8b5cf6',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01'
        },
        {
          id: '4',
          name: 'vip',
          displayName: 'VIP',
          description: 'Exclusive features for power users',
          price: 49.99,
          currency: 'USD',
          billingPeriod: 'monthly',
          tier: 'vip',
          features: {
            videoMinutes: 'unlimited',
            audioMinutes: 'unlimited',
            messagingEnabled: true,
            liveStreamEnabled: true,
            partyRoomEnabled: true,
            gamesEnabled: true,
            prioritySupport: true,
            adFree: true,
            customBadge: true,
            profileBoost: true,
            giftDrops: 50,
            sapphireBonus: 2000,
            discountPercentage: 20
          },
          active: true,
          popular: false,
          icon: 'crown',
          color: '#ec4899',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01'
        },
        {
          id: '5',
          name: 'elite',
          displayName: 'Elite',
          description: 'Ultimate experience with all features',
          price: 99.99,
          currency: 'USD',
          billingPeriod: 'monthly',
          tier: 'elite',
          features: {
            videoMinutes: 'unlimited',
            audioMinutes: 'unlimited',
            messagingEnabled: true,
            liveStreamEnabled: true,
            partyRoomEnabled: true,
            gamesEnabled: true,
            prioritySupport: true,
            adFree: true,
            customBadge: true,
            profileBoost: true,
            giftDrops: 100,
            sapphireBonus: 5000,
            discountPercentage: 30
          },
          active: true,
          popular: false,
          icon: 'sparkles',
          color: '#f59e0b',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01'
        }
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
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      setPlans(prev => [...prev, newPlan]);
      toast.success(`✅ Plan "${newPlan.displayName}" created successfully!`);
      setShowAddDialog(false);
      resetForm();
    } catch (error) {
      console.error('Error adding plan:', error);
      toast.error('Failed to create plan');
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

  const handleToggleActive = async (planId: string) => {
    setPlans(prev =>
      prev.map(plan =>
        plan.id === planId ? { ...plan, active: !plan.active } : plan
      )
    );
    toast.success('Plan status updated!');
  };

  const handleTogglePopular = async (planId: string) => {
    setPlans(prev =>
      prev.map(plan =>
        plan.id === planId ? { ...plan, popular: !plan.popular } : plan
      )
    );
    toast.success('Popular status updated!');
  };

  const handleDuplicatePlan = (plan: TariffPlan) => {
    const duplicated: TariffPlan = {
      ...plan,
      id: Date.now().toString(),
      name: `${plan.name}_copy`,
      displayName: `${plan.displayName} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setPlans(prev => [...prev, duplicated]);
    toast.success(`Plan duplicated successfully!`);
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
      price: 0,
      currency: 'USD',
      billingPeriod: 'monthly',
      tier: 'basic',
      features: {
        videoMinutes: 0,
        audioMinutes: 0,
        messagingEnabled: true,
        liveStreamEnabled: false,
        partyRoomEnabled: false,
        gamesEnabled: false,
        prioritySupport: false,
        adFree: false,
        customBadge: false,
        profileBoost: false,
        giftDrops: 0,
        sapphireBonus: 0,
        discountPercentage: 0
      },
      active: true,
      popular: false,
      icon: 'star',
      color: '#8b5cf6'
    });
  };

  const stats = {
    totalPlans: plans.length,
    activePlans: plans.filter(p => p.active).length,
    totalRevenue: plans.reduce((sum, p) => sum + (p.price * (p.maxUsers || 0)), 0),
    avgPrice: plans.length > 0 ? plans.reduce((sum, p) => sum + p.price, 0) / plans.length : 0
  };

  const getIconComponent = (icon: string) => {
    switch (icon) {
      case 'crown': return <Crown className="w-6 h-6" />;
      case 'star': return <Star className="w-6 h-6" />;
      case 'zap': return <Zap className="w-6 h-6" />;
      case 'sparkles': return <Sparkles className="w-6 h-6" />;
      case 'gem': return <Gem className="w-6 h-6" />;
      default: return <Star className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">Tariff Plan Management</h2>
          <p className="text-gray-400">Create and manage subscription plans for your platform</p>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create New Plan
        </Button>
      </div>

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
                <Crown className="w-6 h-6 text-blue-600" />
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
                <p className="text-sm text-gray-600 mb-1">Avg Price</p>
                <p className="text-2xl font-bold">${stats.avgPrice.toFixed(2)}</p>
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
                <p className="text-sm text-gray-600 mb-1">Popular Plans</p>
                <p className="text-2xl font-bold">{plans.filter(p => p.popular).length}</p>
              </div>
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-pink-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className={`relative overflow-hidden ${plan.popular ? 'border-2 border-purple-500' : ''}`}>
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 text-xs font-bold rounded-bl-lg">
                  POPULAR
                </div>
              )}
              
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${plan.color}20` }}
                    >
                      <div style={{ color: plan.color }}>
                        {getIconComponent(plan.icon)}
                      </div>
                    </div>
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {plan.displayName}
                        {!plan.active && (
                          <Badge variant="secondary" className="text-xs">Inactive</Badge>
                        )}
                      </CardTitle>
                      <CardDescription className="text-xs">{plan.tier.toUpperCase()}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">${plan.price}</span>
                      <span className="text-gray-500">/{plan.billingPeriod}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{plan.description}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-semibold">Features:</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4 text-gray-500" />
                        <span>
                          {plan.features.videoMinutes === 'unlimited' 
                            ? 'Unlimited' 
                            : plan.features.videoMinutes} video mins
                        </span>
                      </div>
                      {plan.features.liveStreamEnabled && (
                        <div className="flex items-center gap-2 text-purple-600">
                          <Zap className="w-4 h-4" />
                          <span>Live Streaming</span>
                        </div>
                      )}
                      {plan.features.prioritySupport && (
                        <div className="flex items-center gap-2 text-blue-600">
                          <Shield className="w-4 h-4" />
                          <span>Priority Support</span>
                        </div>
                      )}
                      {plan.features.sapphireBonus > 0 && (
                        <div className="flex items-center gap-2 text-pink-600">
                          <Gem className="w-4 h-4" />
                          <span>+{plan.features.sapphireBonus} Sapphires</span>
                        </div>
                      )}
                      {plan.features.discountPercentage > 0 && (
                        <div className="flex items-center gap-2 text-green-600">
                          <Gift className="w-4 h-4" />
                          <span>{plan.features.discountPercentage}% Discount</span>
                        </div>
                      )}
                    </div>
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
                      <Copy className="w-4 h-4" />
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

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={plan.active}
                        onCheckedChange={() => handleToggleActive(plan.id)}
                      />
                      <span className="text-sm">Active</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={plan.popular}
                        onCheckedChange={() => handleTogglePopular(plan.id)}
                      />
                      <span className="text-sm">Popular</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Add/Edit Plan Dialog */}
      <Dialog open={showAddDialog || showEditDialog} onOpenChange={(open) => {
        if (!open) {
          setShowAddDialog(false);
          setShowEditDialog(false);
          resetForm();
        }
      }}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{showEditDialog ? 'Edit Plan' : 'Create New Plan'}</DialogTitle>
            <DialogDescription>
              {showEditDialog ? 'Update plan details and features' : 'Configure your new tariff plan'}
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label>Display Name *</Label>
              <Input
                value={formData.displayName}
                onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                placeholder="Premium"
              />
            </div>

            <div className="col-span-2">
              <Label>Internal Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="premium"
              />
            </div>

            <div className="col-span-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Plan description..."
                rows={3}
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
              <Label>Currency</Label>
              <Input
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                placeholder="USD"
              />
            </div>

            <div>
              <Label>Billing Period</Label>
              <select
                className="w-full border rounded-md p-2"
                value={formData.billingPeriod}
                onChange={(e) => setFormData({ ...formData, billingPeriod: e.target.value as any })}
              >
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
                <option value="lifetime">Lifetime</option>
              </select>
            </div>

            <div>
              <Label>Tier</Label>
              <select
                className="w-full border rounded-md p-2"
                value={formData.tier}
                onChange={(e) => setFormData({ ...formData, tier: e.target.value as any })}
              >
                <option value="free">Free</option>
                <option value="basic">Basic</option>
                <option value="premium">Premium</option>
                <option value="vip">VIP</option>
                <option value="elite">Elite</option>
                <option value="ultimate">Ultimate</option>
              </select>
            </div>

            <div className="col-span-2 border-t pt-4 mt-2">
              <h3 className="font-semibold mb-3">Features</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Video Minutes</Label>
                  <Input
                    type="number"
                    value={formData.features?.videoMinutes === 'unlimited' ? '' : formData.features?.videoMinutes}
                    onChange={(e) => setFormData({
                      ...formData,
                      features: {
                        ...formData.features!,
                        videoMinutes: e.target.value ? parseInt(e.target.value) : 0
                      }
                    })}
                    placeholder="Enter number or leave blank for unlimited"
                  />
                </div>

                <div>
                  <Label>Audio Minutes</Label>
                  <Input
                    type="number"
                    value={formData.features?.audioMinutes === 'unlimited' ? '' : formData.features?.audioMinutes}
                    onChange={(e) => setFormData({
                      ...formData,
                      features: {
                        ...formData.features!,
                        audioMinutes: e.target.value ? parseInt(e.target.value) : 0
                      }
                    })}
                  />
                </div>

                <div>
                  <Label>Gift Drops</Label>
                  <Input
                    type="number"
                    value={formData.features?.giftDrops}
                    onChange={(e) => setFormData({
                      ...formData,
                      features: {
                        ...formData.features!,
                        giftDrops: parseInt(e.target.value) || 0
                      }
                    })}
                  />
                </div>

                <div>
                  <Label>Sapphire Bonus</Label>
                  <Input
                    type="number"
                    value={formData.features?.sapphireBonus}
                    onChange={(e) => setFormData({
                      ...formData,
                      features: {
                        ...formData.features!,
                        sapphireBonus: parseInt(e.target.value) || 0
                      }
                    })}
                  />
                </div>

                <div>
                  <Label>Discount %</Label>
                  <Input
                    type="number"
                    value={formData.features?.discountPercentage}
                    onChange={(e) => setFormData({
                      ...formData,
                      features: {
                        ...formData.features!,
                        discountPercentage: parseInt(e.target.value) || 0
                      }
                    })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                {[
                  { key: 'messagingEnabled', label: 'Messaging' },
                  { key: 'liveStreamEnabled', label: 'Live Streaming' },
                  { key: 'partyRoomEnabled', label: 'Party Rooms' },
                  { key: 'gamesEnabled', label: 'Games' },
                  { key: 'prioritySupport', label: 'Priority Support' },
                  { key: 'adFree', label: 'Ad Free' },
                  { key: 'customBadge', label: 'Custom Badge' },
                  { key: 'profileBoost', label: 'Profile Boost' }
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center gap-2">
                    <Switch
                      checked={formData.features?.[key as keyof typeof formData.features] as boolean}
                      onCheckedChange={(checked) => setFormData({
                        ...formData,
                        features: {
                          ...formData.features!,
                          [key]: checked
                        }
                      })}
                    />
                    <Label>{label}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowAddDialog(false);
              setShowEditDialog(false);
              resetForm();
            }}>
              Cancel
            </Button>
            <Button
              onClick={showEditDialog ? handleEditPlan : handleAddPlan}
              disabled={!formData.name || !formData.displayName || loading}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {loading ? 'Saving...' : showEditDialog ? 'Update Plan' : 'Create Plan'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">Delete Plan</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this plan? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {selectedPlan && (
            <div className="py-4">
              <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
                <p className="font-medium">{selectedPlan.displayName}</p>
                <p className="text-sm text-gray-500">${selectedPlan.price}/{selectedPlan.billingPeriod}</p>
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
