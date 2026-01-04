import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Gift,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Heart,
  Sparkles,
  Star,
  Crown,
  Flame,
  Zap,
  Rocket,
  TrendingUp,
  Upload,
  Eye,
  Package,
  DollarSign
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

interface GiftItem {
  id: string;
  name: string;
  displayName: string;
  description: string;
  category: 'romantic' | 'luxury' | 'fun' | 'special' | 'exclusive' | 'seasonal';
  price: number;
  sapphires: number;
  imageUrl: string;
  animationUrl?: string;
  iconType: string;
  iconColor: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
  tags: string[];
  isPopular: boolean;
  isNew: boolean;
  isFeatured: boolean;
  isLimited: boolean;
  active: boolean;
  stock?: number;
  soldCount: number;
  validFrom?: string;
  validUntil?: string;
  receiverBonus?: number;
  senderReward?: number;
  level: number;
  createdAt: string;
  updatedAt: string;
}

export function GiftStoreMarketplace() {
  const [gifts, setGifts] = useState<GiftItem[]>([]);
  const [activeTab, setActiveTab] = useState('all-gifts');
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterRarity, setFilterRarity] = useState('all');

  const [formData, setFormData] = useState<Partial<GiftItem>>({
    name: '',
    displayName: '',
    description: '',
    category: 'fun',
    price: 0,
    sapphires: 0,
    imageUrl: '',
    animationUrl: '',
    iconType: 'gift',
    iconColor: '#ec4899',
    rarity: 'common',
    tags: [],
    isPopular: false,
    isNew: true,
    isFeatured: false,
    isLimited: false,
    active: true,
    stock: undefined,
    receiverBonus: 0,
    senderReward: 0,
    level: 1,
  });

  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    loadGifts();
  }, []);

  const loadGifts = async () => {
    setLoading(true);
    try {
      const mockGifts: GiftItem[] = [
        {
          id: '1',
          name: 'rose',
          displayName: 'Red Rose',
          description: 'Show your love with a beautiful red rose',
          category: 'romantic',
          price: 0.99,
          sapphires: 10,
          imageUrl: '🌹',
          iconType: 'heart',
          iconColor: '#ef4444',
          rarity: 'common',
          tags: ['love', 'romantic', 'flower'],
          isPopular: true,
          isNew: false,
          isFeatured: false,
          isLimited: false,
          active: true,
          soldCount: 15678,
          level: 1,
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
        {
          id: '2',
          name: 'diamond_ring',
          displayName: 'Diamond Ring',
          description: 'Luxurious diamond ring for special moments',
          category: 'luxury',
          price: 49.99,
          sapphires: 500,
          imageUrl: '💍',
          iconType: 'crown',
          iconColor: '#8b5cf6',
          rarity: 'legendary',
          tags: ['luxury', 'diamond', 'exclusive'],
          isPopular: true,
          isNew: false,
          isFeatured: true,
          isLimited: false,
          active: true,
          soldCount: 1234,
          receiverBonus: 50,
          senderReward: 25,
          level: 10,
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
        {
          id: '3',
          name: 'fireworks',
          displayName: 'Fireworks',
          description: 'Celebrate with stunning fireworks display',
          category: 'fun',
          price: 4.99,
          sapphires: 50,
          imageUrl: '🎆',
          animationUrl: 'fireworks_animation',
          iconType: 'sparkles',
          iconColor: '#f59e0b',
          rarity: 'rare',
          tags: ['celebration', 'fun', 'party'],
          isPopular: true,
          isNew: false,
          isFeatured: false,
          isLimited: false,
          active: true,
          soldCount: 8945,
          level: 3,
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
        {
          id: '4',
          name: 'unicorn',
          displayName: 'Magic Unicorn',
          description: 'Rare magical unicorn gift',
          category: 'special',
          price: 99.99,
          sapphires: 1000,
          imageUrl: '🦄',
          animationUrl: 'unicorn_magic',
          iconType: 'sparkles',
          iconColor: '#ec4899',
          rarity: 'mythic',
          tags: ['magic', 'rare', 'special'],
          isPopular: false,
          isNew: true,
          isFeatured: true,
          isLimited: true,
          active: true,
          stock: 100,
          soldCount: 45,
          receiverBonus: 100,
          senderReward: 50,
          level: 15,
          validUntil: '2024-12-31',
          createdAt: '2024-12-01',
          updatedAt: '2024-12-01',
        },
        {
          id: '5',
          name: 'rocket',
          displayName: 'Rocket Ship',
          description: 'Send your love to the moon and back',
          category: 'fun',
          price: 9.99,
          sapphires: 100,
          imageUrl: '🚀',
          animationUrl: 'rocket_launch',
          iconType: 'rocket',
          iconColor: '#3b82f6',
          rarity: 'epic',
          tags: ['space', 'fun', 'cool'],
          isPopular: true,
          isNew: false,
          isFeatured: false,
          isLimited: false,
          active: true,
          soldCount: 5432,
          level: 5,
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
      ];

      setGifts(mockGifts);
    } catch (error) {
      console.error('Error loading gifts:', error);
      toast.error('Failed to load gifts');
    } finally {
      setLoading(false);
    }
  };

  const handleAddGift = async () => {
    setLoading(true);
    try {
      const newGift: GiftItem = {
        ...formData as GiftItem,
        id: Date.now().toString(),
        soldCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setGifts(prev => [...prev, newGift]);
      toast.success(`✅ Gift "${newGift.displayName}" created successfully!`);
      resetForm();
    } catch (error) {
      console.error('Error adding gift:', error);
      toast.error('Failed to create gift');
    } finally {
      setLoading(false);
    }
  };

  const handleEditGift = async () => {
    if (!selectedGift) return;

    setLoading(true);
    try {
      setGifts(prev =>
        prev.map(gift =>
          gift.id === selectedGift.id
            ? { ...gift, ...formData, updatedAt: new Date().toISOString() }
            : gift
        )
      );

      toast.success(`✅ Gift "${formData.displayName}" updated successfully!`);
      setShowEditDialog(false);
      setSelectedGift(null);
      resetForm();
    } catch (error) {
      console.error('Error updating gift:', error);
      toast.error('Failed to update gift');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteGift = async () => {
    if (!selectedGift) return;

    setLoading(true);
    try {
      setGifts(prev => prev.filter(gift => gift.id !== selectedGift.id));
      toast.success(`✅ Gift "${selectedGift.displayName}" deleted successfully!`);
      setShowDeleteDialog(false);
      setSelectedGift(null);
    } catch (error) {
      console.error('Error deleting gift:', error);
      toast.error('Failed to delete gift');
    } finally {
      setLoading(false);
    }
  };

  const openEditDialog = (gift: GiftItem) => {
    setSelectedGift(gift);
    setFormData(gift);
    setShowEditDialog(true);
  };

  const openDeleteDialog = (gift: GiftItem) => {
    setSelectedGift(gift);
    setShowDeleteDialog(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      displayName: '',
      description: '',
      category: 'fun',
      price: 0,
      sapphires: 0,
      imageUrl: '',
      animationUrl: '',
      iconType: 'gift',
      iconColor: '#ec4899',
      rarity: 'common',
      tags: [],
      isPopular: false,
      isNew: true,
      isFeatured: false,
      isLimited: false,
      active: true,
      stock: undefined,
      receiverBonus: 0,
      senderReward: 0,
      level: 1,
    });
    setNewTag('');
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags?.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...(prev.tags || []), newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags?.filter(tag => tag !== tagToRemove)
    }));
  };

  const filteredGifts = gifts.filter(gift => {
    const matchesSearch = 
      gift.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gift.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gift.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = filterCategory === 'all' || gift.category === filterCategory;
    const matchesRarity = filterRarity === 'all' || gift.rarity === filterRarity;

    return matchesSearch && matchesCategory && matchesRarity;
  });

  const stats = {
    totalGifts: gifts.length,
    activeGifts: gifts.filter(g => g.active).length,
    totalRevenue: gifts.reduce((sum, g) => sum + (g.price * g.soldCount), 0),
    totalSold: gifts.reduce((sum, g) => sum + g.soldCount, 0),
  };

  const getRarityColor = (rarity: GiftItem['rarity']) => {
    const colors = {
      common: '#6b7280',
      rare: '#3b82f6',
      epic: '#8b5cf6',
      legendary: '#f59e0b',
      mythic: '#ec4899',
    };
    return colors[rarity];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">Marketplace - Gift Store</h2>
          <p className="text-gray-400">Manage virtual gifts and presents</p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 w-full max-w-md">
          <TabsTrigger value="all-gifts">All Gifts</TabsTrigger>
          <TabsTrigger value="add-new">
            <Plus className="w-4 h-4 mr-2" />
            Add New Gift
          </TabsTrigger>
        </TabsList>

        {/* All Gifts Tab */}
        <TabsContent value="all-gifts" className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Gifts</p>
                    <p className="text-2xl font-bold">{stats.totalGifts}</p>
                  </div>
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                    <Gift className="w-6 h-6 text-pink-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Active Gifts</p>
                    <p className="text-2xl font-bold">{stats.activeGifts}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Package className="w-6 h-6 text-green-600" />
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
                    <p className="text-sm text-gray-600 mb-1">Total Sold</p>
                    <p className="text-2xl font-bold">{stats.totalSold.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  placeholder="Search gifts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select
                  className="border rounded-md p-2"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="romantic">Romantic</option>
                  <option value="luxury">Luxury</option>
                  <option value="fun">Fun</option>
                  <option value="special">Special</option>
                  <option value="exclusive">Exclusive</option>
                  <option value="seasonal">Seasonal</option>
                </select>
                <select
                  className="border rounded-md p-2"
                  value={filterRarity}
                  onChange={(e) => setFilterRarity(e.target.value)}
                >
                  <option value="all">All Rarities</option>
                  <option value="common">Common</option>
                  <option value="rare">Rare</option>
                  <option value="epic">Epic</option>
                  <option value="legendary">Legendary</option>
                  <option value="mythic">Mythic</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Gifts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredGifts.map((gift) => (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="relative overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Badges */}
                  <div className="absolute top-2 right-2 flex flex-col gap-1">
                    {gift.isNew && (
                      <Badge className="bg-blue-500 text-white text-xs">NEW</Badge>
                    )}
                    {gift.isFeatured && (
                      <Badge className="bg-yellow-500 text-white text-xs">FEATURED</Badge>
                    )}
                    {gift.isLimited && (
                      <Badge className="bg-red-500 text-white text-xs">LIMITED</Badge>
                    )}
                  </div>

                  <CardContent className="p-4">
                    {/* Gift Icon/Emoji */}
                    <div className="text-6xl text-center mb-3">{gift.imageUrl}</div>

                    {/* Name */}
                    <h3 className="font-bold text-center mb-2">{gift.displayName}</h3>

                    {/* Rarity Badge */}
                    <div className="flex justify-center mb-3">
                      <Badge 
                        className="text-white text-xs"
                        style={{ backgroundColor: getRarityColor(gift.rarity) }}
                      >
                        {gift.rarity.toUpperCase()}
                      </Badge>
                    </div>

                    {/* Price & Sapphires */}
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Price:</span>
                        <span className="font-bold">${gift.price}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Sapphires:</span>
                        <span className="font-bold text-purple-600">{gift.sapphires}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Sold:</span>
                        <span className="font-bold">{gift.soldCount}</span>
                      </div>
                      {gift.isLimited && gift.stock !== undefined && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Stock:</span>
                          <span className="font-bold text-orange-600">{gift.stock}</span>
                        </div>
                      )}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {gift.tags.slice(0, 2).map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditDialog(gift)}
                        className="flex-1"
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openDeleteDialog(gift)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>

                    {/* Status */}
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">Status:</span>
                        <Badge variant={gift.active ? 'default' : 'secondary'} className="text-xs">
                          {gift.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Add New Gift Tab */}
        <TabsContent value="add-new" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New Gift</CardTitle>
              <CardDescription>Add a new virtual gift to the marketplace</CardDescription>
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
                        placeholder="e.g., rose"
                      />
                    </div>
                    <div>
                      <Label>Display Name *</Label>
                      <Input
                        value={formData.displayName}
                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                        placeholder="e.g., Red Rose"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Description</Label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        placeholder="Gift description..."
                      />
                    </div>
                  </div>
                </div>

                {/* Appearance */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Appearance</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Icon/Emoji URL *</Label>
                      <Input
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        placeholder="🌹 or image URL"
                      />
                      {formData.imageUrl && (
                        <div className="mt-2 text-4xl text-center p-4 border rounded">
                          {formData.imageUrl}
                        </div>
                      )}
                    </div>
                    <div>
                      <Label>Animation URL</Label>
                      <Input
                        value={formData.animationUrl}
                        onChange={(e) => setFormData({ ...formData, animationUrl: e.target.value })}
                        placeholder="Optional animation URL"
                      />
                    </div>
                    <div>
                      <Label>Icon Type</Label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={formData.iconType}
                        onChange={(e) => setFormData({ ...formData, iconType: e.target.value })}
                      >
                        <option value="gift">Gift</option>
                        <option value="heart">Heart</option>
                        <option value="star">Star</option>
                        <option value="crown">Crown</option>
                        <option value="sparkles">Sparkles</option>
                        <option value="flame">Flame</option>
                        <option value="zap">Zap</option>
                        <option value="rocket">Rocket</option>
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
                  </div>
                </div>

                {/* Pricing */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Pricing & Value</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Price (USD) *</Label>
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
                      <Label>Level Requirement</Label>
                      <Input
                        type="number"
                        value={formData.level}
                        onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) || 1 })}
                      />
                    </div>
                    <div>
                      <Label>Receiver Bonus</Label>
                      <Input
                        type="number"
                        value={formData.receiverBonus}
                        onChange={(e) => setFormData({ ...formData, receiverBonus: parseInt(e.target.value) || 0 })}
                        placeholder="Extra sapphires"
                      />
                    </div>
                    <div>
                      <Label>Sender Reward</Label>
                      <Input
                        type="number"
                        value={formData.senderReward}
                        onChange={(e) => setFormData({ ...formData, senderReward: parseInt(e.target.value) || 0 })}
                        placeholder="Reward points"
                      />
                    </div>
                  </div>
                </div>

                {/* Category & Rarity */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Category & Rarity</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Category *</Label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      >
                        <option value="romantic">Romantic</option>
                        <option value="luxury">Luxury</option>
                        <option value="fun">Fun</option>
                        <option value="special">Special</option>
                        <option value="exclusive">Exclusive</option>
                        <option value="seasonal">Seasonal</option>
                      </select>
                    </div>
                    <div>
                      <Label>Rarity *</Label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={formData.rarity}
                        onChange={(e) => setFormData({ ...formData, rarity: e.target.value as any })}
                      >
                        <option value="common">Common</option>
                        <option value="rare">Rare</option>
                        <option value="epic">Epic</option>
                        <option value="legendary">Legendary</option>
                        <option value="mythic">Mythic</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Tags</h3>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <Input
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder="Add a tag..."
                        onKeyPress={(e) => e.key === 'Enter' && addTag()}
                      />
                      <Button onClick={addTag}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags?.map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="cursor-pointer" onClick={() => removeTag(tag)}>
                          {tag}
                          <X className="w-3 h-3 ml-1" />
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Settings */}
                <div className="col-span-2 border-b pb-6">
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
                      <Label>Mark as New</Label>
                      <Switch
                        checked={formData.isNew}
                        onCheckedChange={(checked) => setFormData({ ...formData, isNew: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Mark as Featured</Label>
                      <Switch
                        checked={formData.isFeatured}
                        onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Limited Edition</Label>
                      <Switch
                        checked={formData.isLimited}
                        onCheckedChange={(checked) => setFormData({ ...formData, isLimited: checked })}
                      />
                    </div>
                    {formData.isLimited && (
                      <div>
                        <Label>Stock Quantity</Label>
                        <Input
                          type="number"
                          value={formData.stock || ''}
                          onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || undefined })}
                          placeholder="Total available"
                        />
                      </div>
                    )}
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
                <div className="col-span-2 flex gap-3 pt-6">
                  <Button
                    onClick={handleAddGift}
                    disabled={!formData.name || !formData.displayName || !formData.imageUrl || loading}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {loading ? 'Creating...' : 'Create Gift'}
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
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Gift</DialogTitle>
            <DialogDescription>Update gift details</DialogDescription>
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
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleEditGift}
              disabled={!formData.displayName || loading}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {loading ? 'Updating...' : 'Update Gift'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">Delete Gift</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this gift? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {selectedGift && (
            <div className="py-4">
              <div className="p-4 border rounded-lg bg-gray-50 text-center">
                <div className="text-4xl mb-2">{selectedGift.imageUrl}</div>
                <p className="font-medium">{selectedGift.displayName}</p>
                <p className="text-sm text-gray-500">${selectedGift.price} - {selectedGift.sapphires} Sapphires</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDeleteGift}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {loading ? 'Deleting...' : 'Delete Gift'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
