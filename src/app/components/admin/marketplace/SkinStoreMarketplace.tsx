import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Palette,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Star,
  Crown,
  Sparkles,
  TrendingUp,
  Eye,
  Package,
  DollarSign,
  Copy,
  CopyPlus,
  Zap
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

interface SkinItem {
  id: string;
  name: string;
  displayName: string;
  description: string;
  category: 'chat' | 'profile' | 'call' | 'room' | 'frame' | 'effect';
  type: 'theme' | 'background' | 'frame' | 'animation' | 'filter' | 'sticker';
  price: number;
  sapphires: number;
  previewImage: string;
  thumbnailImage: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  gradientStart?: string;
  gradientEnd?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'exclusive';
  tags: string[];
  isPopular: boolean;
  isNew: boolean;
  isFeatured: boolean;
  isLimited: boolean;
  isAnimated: boolean;
  active: boolean;
  stock?: number;
  soldCount: number;
  level: number;
  validFrom?: string;
  validUntil?: string;
  createdAt: string;
  updatedAt: string;
}

export function SkinStoreMarketplace() {
  const [skins, setSkins] = useState<SkinItem[]>([]);
  const [activeTab, setActiveTab] = useState('all-skins');
  const [selectedSkin, setSelectedSkin] = useState<SkinItem | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const [formData, setFormData] = useState<Partial<SkinItem>>({
    name: '',
    displayName: '',
    description: '',
    category: 'chat',
    type: 'theme',
    price: 0,
    sapphires: 0,
    previewImage: '',
    thumbnailImage: '',
    primaryColor: '#8b5cf6',
    secondaryColor: '#ec4899',
    accentColor: '#f59e0b',
    gradientStart: '#8b5cf6',
    gradientEnd: '#ec4899',
    rarity: 'common',
    tags: [],
    isPopular: false,
    isNew: true,
    isFeatured: false,
    isLimited: false,
    isAnimated: false,
    active: true,
    stock: undefined,
    level: 1,
  });

  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    loadSkins();
  }, []);

  const loadSkins = async () => {
    setLoading(true);
    try {
      const mockSkins: SkinItem[] = [
        {
          id: '1',
          name: 'galaxy_theme',
          displayName: 'Galaxy Theme',
          description: 'Beautiful cosmic galaxy theme with stars',
          category: 'chat',
          type: 'theme',
          price: 4.99,
          sapphires: 50,
          previewImage: '🌌',
          thumbnailImage: '🌌',
          primaryColor: '#1e1b4b',
          secondaryColor: '#7c3aed',
          accentColor: '#a855f7',
          gradientStart: '#1e1b4b',
          gradientEnd: '#7c3aed',
          rarity: 'rare',
          tags: ['space', 'cosmic', 'purple'],
          isPopular: true,
          isNew: false,
          isFeatured: false,
          isLimited: false,
          isAnimated: true,
          active: true,
          soldCount: 3456,
          level: 3,
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
        {
          id: '2',
          name: 'gold_frame',
          displayName: 'Golden Crown Frame',
          description: 'Luxury golden frame for VIP users',
          category: 'profile',
          type: 'frame',
          price: 19.99,
          sapphires: 200,
          previewImage: '👑',
          thumbnailImage: '👑',
          primaryColor: '#f59e0b',
          secondaryColor: '#fbbf24',
          accentColor: '#fde047',
          rarity: 'legendary',
          tags: ['gold', 'vip', 'luxury'],
          isPopular: true,
          isNew: false,
          isFeatured: true,
          isLimited: false,
          isAnimated: false,
          active: true,
          soldCount: 1234,
          level: 10,
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
        {
          id: '3',
          name: 'sakura_background',
          displayName: 'Cherry Blossom',
          description: 'Peaceful cherry blossom background',
          category: 'call',
          type: 'background',
          price: 2.99,
          sapphires: 30,
          previewImage: '🌸',
          thumbnailImage: '🌸',
          primaryColor: '#fce7f3',
          secondaryColor: '#fbcfe8',
          accentColor: '#f9a8d4',
          gradientStart: '#fce7f3',
          gradientEnd: '#fbcfe8',
          rarity: 'common',
          tags: ['nature', 'pink', 'japan'],
          isPopular: true,
          isNew: false,
          isFeatured: false,
          isLimited: false,
          isAnimated: true,
          active: true,
          soldCount: 5678,
          level: 1,
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
        {
          id: '4',
          name: 'neon_effect',
          displayName: 'Neon Glow Effect',
          description: 'Cyberpunk neon glow visual effect',
          category: 'call',
          type: 'effect',
          price: 9.99,
          sapphires: 100,
          previewImage: '⚡',
          thumbnailImage: '⚡',
          primaryColor: '#06b6d4',
          secondaryColor: '#ec4899',
          accentColor: '#f59e0b',
          rarity: 'epic',
          tags: ['neon', 'cyberpunk', 'glow'],
          isPopular: false,
          isNew: true,
          isFeatured: true,
          isLimited: true,
          isAnimated: true,
          active: true,
          stock: 500,
          soldCount: 234,
          level: 5,
          validUntil: '2024-12-31',
          createdAt: '2024-12-01',
          updatedAt: '2024-12-01',
        },
        {
          id: '5',
          name: 'diamond_room',
          displayName: 'Diamond Party Room',
          description: 'Exclusive diamond-themed party room skin',
          category: 'room',
          type: 'theme',
          price: 49.99,
          sapphires: 500,
          previewImage: '💎',
          thumbnailImage: '💎',
          primaryColor: '#dbeafe',
          secondaryColor: '#93c5fd',
          accentColor: '#3b82f6',
          gradientStart: '#dbeafe',
          gradientEnd: '#3b82f6',
          rarity: 'exclusive',
          tags: ['diamond', 'luxury', 'party'],
          isPopular: false,
          isNew: true,
          isFeatured: true,
          isLimited: true,
          isAnimated: true,
          active: true,
          stock: 100,
          soldCount: 45,
          level: 15,
          validUntil: '2024-12-31',
          createdAt: '2024-12-01',
          updatedAt: '2024-12-01',
        },
      ];

      setSkins(mockSkins);
    } catch (error) {
      console.error('Error loading skins:', error);
      toast.error('Failed to load skins');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkin = async () => {
    setLoading(true);
    try {
      const newSkin: SkinItem = {
        ...formData as SkinItem,
        id: Date.now().toString(),
        soldCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setSkins(prev => [...prev, newSkin]);
      toast.success(`✅ Skin "${newSkin.displayName}" created successfully!`);
      resetForm();
    } catch (error) {
      console.error('Error adding skin:', error);
      toast.error('Failed to create skin');
    } finally {
      setLoading(false);
    }
  };

  const handleEditSkin = async () => {
    if (!selectedSkin) return;

    setLoading(true);
    try {
      setSkins(prev =>
        prev.map(skin =>
          skin.id === selectedSkin.id
            ? { ...skin, ...formData, updatedAt: new Date().toISOString() }
            : skin
        )
      );

      toast.success(`✅ Skin "${formData.displayName}" updated successfully!`);
      setShowEditDialog(false);
      setSelectedSkin(null);
      resetForm();
    } catch (error) {
      console.error('Error updating skin:', error);
      toast.error('Failed to update skin');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSkin = async () => {
    if (!selectedSkin) return;

    setLoading(true);
    try {
      setSkins(prev => prev.filter(skin => skin.id !== selectedSkin.id));
      toast.success(`✅ Skin "${selectedSkin.displayName}" deleted successfully!`);
      setShowDeleteDialog(false);
      setSelectedSkin(null);
    } catch (error) {
      console.error('Error deleting skin:', error);
      toast.error('Failed to delete skin');
    } finally {
      setLoading(false);
    }
  };

  const handleDuplicateSkin = (skin: SkinItem) => {
    const duplicated: SkinItem = {
      ...skin,
      id: Date.now().toString(),
      name: `${skin.name}_copy`,
      displayName: `${skin.displayName} (Copy)`,
      soldCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setSkins(prev => [...prev, duplicated]);
    toast.success('Skin duplicated successfully!');
  };

  const openEditDialog = (skin: SkinItem) => {
    setSelectedSkin(skin);
    setFormData(skin);
    setShowEditDialog(true);
  };

  const openDeleteDialog = (skin: SkinItem) => {
    setSelectedSkin(skin);
    setShowDeleteDialog(true);
  };

  const openPreviewDialog = (skin: SkinItem) => {
    setSelectedSkin(skin);
    setShowPreviewDialog(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      displayName: '',
      description: '',
      category: 'chat',
      type: 'theme',
      price: 0,
      sapphires: 0,
      previewImage: '',
      thumbnailImage: '',
      primaryColor: '#8b5cf6',
      secondaryColor: '#ec4899',
      accentColor: '#f59e0b',
      gradientStart: '#8b5cf6',
      gradientEnd: '#ec4899',
      rarity: 'common',
      tags: [],
      isPopular: false,
      isNew: true,
      isFeatured: false,
      isLimited: false,
      isAnimated: false,
      active: true,
      stock: undefined,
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

  const filteredSkins = skins.filter(skin => {
    const matchesSearch = 
      skin.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skin.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skin.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = filterCategory === 'all' || skin.category === filterCategory;
    const matchesType = filterType === 'all' || skin.type === filterType;

    return matchesSearch && matchesCategory && matchesType;
  });

  const stats = {
    totalSkins: skins.length,
    activeSkins: skins.filter(s => s.active).length,
    totalRevenue: skins.reduce((sum, s) => sum + (s.price * s.soldCount), 0),
    totalSold: skins.reduce((sum, s) => sum + s.soldCount, 0),
  };

  const getRarityColor = (rarity: SkinItem['rarity']) => {
    const colors = {
      common: '#6b7280',
      rare: '#3b82f6',
      epic: '#8b5cf6',
      legendary: '#f59e0b',
      exclusive: '#ec4899',
    };
    return colors[rarity];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">Marketplace - Skin Store</h2>
          <p className="text-gray-400">Manage themes, frames, backgrounds and visual effects</p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 w-full max-w-md">
          <TabsTrigger value="all-skins">All Skins</TabsTrigger>
          <TabsTrigger value="add-new">
            <Plus className="w-4 h-4 mr-2" />
            Add New Skin
          </TabsTrigger>
        </TabsList>

        {/* All Skins Tab */}
        <TabsContent value="all-skins" className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Skins</p>
                    <p className="text-2xl font-bold">{stats.totalSkins}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Palette className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Active Skins</p>
                    <p className="text-2xl font-bold">{stats.activeSkins}</p>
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
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-blue-600" />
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  placeholder="Search skins..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select
                  className="border rounded-md p-2"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="chat">Chat</option>
                  <option value="profile">Profile</option>
                  <option value="call">Call</option>
                  <option value="room">Room</option>
                  <option value="frame">Frame</option>
                  <option value="effect">Effect</option>
                </select>
                <select
                  className="border rounded-md p-2"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="theme">Theme</option>
                  <option value="background">Background</option>
                  <option value="frame">Frame</option>
                  <option value="animation">Animation</option>
                  <option value="filter">Filter</option>
                  <option value="sticker">Sticker</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Skins Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSkins.map((skin) => (
              <motion.div
                key={skin.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="relative overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Badges */}
                  <div className="absolute top-2 right-2 flex flex-col gap-1 z-10">
                    {skin.isNew && (
                      <Badge className="bg-blue-500 text-white text-xs">NEW</Badge>
                    )}
                    {skin.isFeatured && (
                      <Badge className="bg-yellow-500 text-white text-xs">FEATURED</Badge>
                    )}
                    {skin.isAnimated && (
                      <Badge className="bg-green-500 text-white text-xs">ANIMATED</Badge>
                    )}
                  </div>

                  {/* Preview Card */}
                  <div 
                    className="h-48 relative"
                    style={{
                      background: skin.gradientStart && skin.gradientEnd
                        ? `linear-gradient(135deg, ${skin.gradientStart}, ${skin.gradientEnd})`
                        : skin.primaryColor
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center text-6xl">
                      {skin.previewImage}
                    </div>
                  </div>

                  <CardContent className="p-4">
                    {/* Name */}
                    <h3 className="font-bold mb-2">{skin.displayName}</h3>

                    {/* Rarity & Category */}
                    <div className="flex gap-2 mb-3">
                      <Badge 
                        className="text-white text-xs"
                        style={{ backgroundColor: getRarityColor(skin.rarity) }}
                      >
                        {skin.rarity.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {skin.category}
                      </Badge>
                    </div>

                    {/* Price & Details */}
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Price:</span>
                        <span className="font-bold">${skin.price}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Sapphires:</span>
                        <span className="font-bold text-purple-600">{skin.sapphires}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Sold:</span>
                        <span className="font-bold">{skin.soldCount}</span>
                      </div>
                    </div>

                    {/* Color Preview */}
                    <div className="flex gap-1 mb-3">
                      <div 
                        className="w-8 h-8 rounded border"
                        style={{ backgroundColor: skin.primaryColor }}
                        title="Primary"
                      />
                      <div 
                        className="w-8 h-8 rounded border"
                        style={{ backgroundColor: skin.secondaryColor }}
                        title="Secondary"
                      />
                      <div 
                        className="w-8 h-8 rounded border"
                        style={{ backgroundColor: skin.accentColor }}
                        title="Accent"
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openPreviewDialog(skin)}
                        className="flex-1"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Preview
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditDialog(skin)}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDuplicateSkin(skin)}
                      >
                        <CopyPlus className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openDeleteDialog(skin)}
                        className="text-red-600"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Add New Skin Tab */}
        <TabsContent value="add-new" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New Skin</CardTitle>
              <CardDescription>Add a new skin, theme or visual effect</CardDescription>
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
                        placeholder="e.g., galaxy_theme"
                      />
                    </div>
                    <div>
                      <Label>Display Name *</Label>
                      <Input
                        value={formData.displayName}
                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                        placeholder="e.g., Galaxy Theme"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Description</Label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={2}
                        placeholder="Skin description..."
                      />
                    </div>
                  </div>
                </div>

                {/* Category & Type */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Category & Type</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Category *</Label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      >
                        <option value="chat">Chat</option>
                        <option value="profile">Profile</option>
                        <option value="call">Call</option>
                        <option value="room">Room</option>
                        <option value="frame">Frame</option>
                        <option value="effect">Effect</option>
                      </select>
                    </div>
                    <div>
                      <Label>Type *</Label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                      >
                        <option value="theme">Theme</option>
                        <option value="background">Background</option>
                        <option value="frame">Frame</option>
                        <option value="animation">Animation</option>
                        <option value="filter">Filter</option>
                        <option value="sticker">Sticker</option>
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
                        <option value="exclusive">Exclusive</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Pricing & Requirements</h3>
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
                  </div>
                </div>

                {/* Colors */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Colors</h3>
                  <div className="grid grid-cols-5 gap-4">
                    <div>
                      <Label>Primary Color</Label>
                      <Input
                        type="color"
                        value={formData.primaryColor}
                        onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Secondary Color</Label>
                      <Input
                        type="color"
                        value={formData.secondaryColor}
                        onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Accent Color</Label>
                      <Input
                        type="color"
                        value={formData.accentColor}
                        onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Gradient Start</Label>
                      <Input
                        type="color"
                        value={formData.gradientStart}
                        onChange={(e) => setFormData({ ...formData, gradientStart: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Gradient End</Label>
                      <Input
                        type="color"
                        value={formData.gradientEnd}
                        onChange={(e) => setFormData({ ...formData, gradientEnd: e.target.value })}
                      />
                    </div>
                  </div>
                  {/* Color Preview */}
                  <div className="mt-4 p-8 rounded-lg" style={{
                    background: formData.gradientStart && formData.gradientEnd
                      ? `linear-gradient(135deg, ${formData.gradientStart}, ${formData.gradientEnd})`
                      : formData.primaryColor
                  }}>
                    <p className="text-center text-white font-bold drop-shadow-lg">Preview</p>
                  </div>
                </div>

                {/* Images */}
                <div className="col-span-2 border-b pb-6">
                  <h3 className="font-semibold mb-4">Images</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Preview Image/Emoji *</Label>
                      <Input
                        value={formData.previewImage}
                        onChange={(e) => setFormData({ ...formData, previewImage: e.target.value })}
                        placeholder="🌌 or image URL"
                      />
                      {formData.previewImage && (
                        <div className="mt-2 text-4xl text-center p-4 border rounded">
                          {formData.previewImage}
                        </div>
                      )}
                    </div>
                    <div>
                      <Label>Thumbnail</Label>
                      <Input
                        value={formData.thumbnailImage}
                        onChange={(e) => setFormData({ ...formData, thumbnailImage: e.target.value })}
                        placeholder="Thumbnail URL"
                      />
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
                <div className="col-span-2">
                  <h3 className="font-semibold mb-4">Settings</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Popular</Label>
                      <Switch
                        checked={formData.isPopular}
                        onCheckedChange={(checked) => setFormData({ ...formData, isPopular: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>New</Label>
                      <Switch
                        checked={formData.isNew}
                        onCheckedChange={(checked) => setFormData({ ...formData, isNew: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Featured</Label>
                      <Switch
                        checked={formData.isFeatured}
                        onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Limited</Label>
                      <Switch
                        checked={formData.isLimited}
                        onCheckedChange={(checked) => setFormData({ ...formData, isLimited: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label>Animated</Label>
                      <Switch
                        checked={formData.isAnimated}
                        onCheckedChange={(checked) => setFormData({ ...formData, isAnimated: checked })}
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
                    onClick={handleAddSkin}
                    disabled={!formData.name || !formData.displayName || !formData.previewImage || loading}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {loading ? 'Creating...' : 'Create Skin'}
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

      {/* Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Preview: {selectedSkin?.displayName}</DialogTitle>
          </DialogHeader>

          {selectedSkin && (
            <div className="space-y-4">
              <div 
                className="h-64 rounded-lg flex items-center justify-center text-8xl"
                style={{
                  background: selectedSkin.gradientStart && selectedSkin.gradientEnd
                    ? `linear-gradient(135deg, ${selectedSkin.gradientStart}, ${selectedSkin.gradientEnd})`
                    : selectedSkin.primaryColor
                }}
              >
                {selectedSkin.previewImage}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Category</Label>
                  <p className="font-medium">{selectedSkin.category}</p>
                </div>
                <div>
                  <Label>Type</Label>
                  <p className="font-medium">{selectedSkin.type}</p>
                </div>
                <div>
                  <Label>Price</Label>
                  <p className="font-medium">${selectedSkin.price}</p>
                </div>
                <div>
                  <Label>Sapphires</Label>
                  <p className="font-medium text-purple-600">{selectedSkin.sapphires}</p>
                </div>
              </div>

              <div>
                <Label>Color Palette</Label>
                <div className="flex gap-2 mt-2">
                  <div className="flex-1 h-12 rounded border" style={{ backgroundColor: selectedSkin.primaryColor }} />
                  <div className="flex-1 h-12 rounded border" style={{ backgroundColor: selectedSkin.secondaryColor }} />
                  <div className="flex-1 h-12 rounded border" style={{ backgroundColor: selectedSkin.accentColor }} />
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setShowPreviewDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit & Delete Dialogs - Similar to previous implementation */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Skin</DialogTitle>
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
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
            <Button onClick={handleEditSkin} className="bg-gradient-to-r from-purple-600 to-pink-600">
              Update Skin
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">Delete Skin</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this skin? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {selectedSkin && (
            <div className="py-4">
              <div className="p-4 border rounded-lg bg-gray-50 text-center">
                <div className="text-4xl mb-2">{selectedSkin.previewImage}</div>
                <p className="font-medium">{selectedSkin.displayName}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
            <Button onClick={handleDeleteSkin} className="bg-red-600 hover:bg-red-700 text-white">
              Delete Skin
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}