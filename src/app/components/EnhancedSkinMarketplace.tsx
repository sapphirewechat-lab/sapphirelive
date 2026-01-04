import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import {
  X,
  Sparkles,
  Crown,
  Star,
  Check,
  TrendingUp,
  Clock,
  ShoppingCart,
  Gem,
  Search,
  Filter,
  Download,
  Gift,
  Zap,
  Heart,
  Bell
} from 'lucide-react';
import { toast } from 'sonner';
import { useCredits } from '../contexts/CreditsContext';
import { 
  skinMarketplaceService, 
  Skin, 
  UserSkin,
  SkinPurchaseNotification 
} from '../services/skinMarketplaceService';

// Expanded Mock Skins
const MOCK_SKINS: Skin[] = [
  // Face Filters
  {
    id: 'face-1',
    name: 'Cute Puppy',
    thumbnail: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300',
    price: 50,
    category: 'face',
    isPremium: false,
    isNew: true,
    isTrending: true,
    isFree: false,
    isLimited: false,
    description: 'Adorable puppy ears and nose filter',
    rarity: 'common',
    tags: ['cute', 'animal', 'fun'],
    releaseDate: new Date('2024-01-15'),
  },
  {
    id: 'face-2',
    name: 'Bunny Ears',
    thumbnail: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=300',
    price: 0,
    category: 'face',
    isPremium: false,
    isNew: false,
    isTrending: true,
    isFree: true,
    isLimited: false,
    description: 'Free cute bunny ears and whiskers',
    rarity: 'common',
    tags: ['cute', 'animal', 'free'],
    releaseDate: new Date('2023-12-01'),
  },
  {
    id: 'face-3',
    name: 'Golden Crown',
    thumbnail: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300',
    price: 100,
    category: 'face',
    isPremium: true,
    isNew: true,
    isTrending: false,
    isFree: false,
    isLimited: true,
    description: 'Royal golden crown filter - Limited Edition!',
    rarity: 'legendary',
    tags: ['royal', 'premium', 'limited'],
    releaseDate: new Date('2024-01-20'),
    expiryDate: new Date('2024-02-20'),
  },
  // Backgrounds
  {
    id: 'bg-1',
    name: 'Beach Paradise',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300',
    price: 80,
    category: 'background',
    isPremium: false,
    isNew: true,
    isTrending: true,
    isFree: false,
    isLimited: false,
    description: 'Tropical beach background',
    rarity: 'rare',
    tags: ['beach', 'nature', 'summer'],
    releaseDate: new Date('2024-01-10'),
  },
  {
    id: 'bg-2',
    name: 'City Skyline',
    thumbnail: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300',
    price: 70,
    category: 'background',
    isPremium: false,
    isNew: false,
    isTrending: false,
    isFree: false,
    isLimited: false,
    description: 'Modern city skyline at night',
    rarity: 'common',
    tags: ['city', 'urban', 'night'],
    releaseDate: new Date('2023-11-15'),
  },
  {
    id: 'bg-3',
    name: 'Northern Lights',
    thumbnail: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=300',
    price: 150,
    category: 'background',
    isPremium: true,
    isNew: true,
    isTrending: true,
    isFree: false,
    isLimited: false,
    description: 'Magical aurora borealis',
    rarity: 'epic',
    tags: ['nature', 'aurora', 'premium'],
    releaseDate: new Date('2024-01-18'),
  },
  // Effects
  {
    id: 'effect-1',
    name: 'Sparkle Rain',
    thumbnail: 'https://images.unsplash.com/photo-1518331531904-cdd5d04d8e8b?w=300',
    price: 40,
    category: 'effect',
    isPremium: false,
    isNew: true,
    isTrending: true,
    isFree: false,
    isLimited: false,
    description: 'Sparkles falling effect',
    rarity: 'common',
    tags: ['sparkle', 'magic', 'effect'],
    releaseDate: new Date('2024-01-12'),
  },
  {
    id: 'effect-2',
    name: 'Heart Explosion',
    thumbnail: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=300',
    price: 0,
    category: 'effect',
    isPremium: false,
    isNew: false,
    isTrending: false,
    isFree: true,
    isLimited: false,
    description: 'Free hearts bursting effect',
    rarity: 'common',
    tags: ['love', 'heart', 'free'],
    releaseDate: new Date('2023-12-10'),
  },
  // Filters
  {
    id: 'filter-1',
    name: 'Vintage Film',
    thumbnail: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=300',
    price: 25,
    category: 'filter',
    isPremium: false,
    isNew: false,
    isTrending: false,
    isFree: false,
    isLimited: false,
    description: 'Classic vintage filter',
    rarity: 'common',
    tags: ['vintage', 'retro', 'classic'],
    releaseDate: new Date('2023-10-01'),
  },
  {
    id: 'filter-2',
    name: 'Neon Glow',
    thumbnail: 'https://images.unsplash.com/photo-1509266272358-7701da638078?w=300',
    price: 60,
    category: 'filter',
    isPremium: true,
    isNew: true,
    isTrending: true,
    isFree: false,
    isLimited: false,
    description: 'Cyberpunk neon glow filter',
    rarity: 'rare',
    tags: ['neon', 'cyberpunk', 'modern'],
    releaseDate: new Date('2024-01-16'),
  },
  // Frames
  {
    id: 'frame-1',
    name: 'Diamond Frame',
    thumbnail: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300',
    price: 120,
    category: 'frame',
    isPremium: true,
    isNew: true,
    isTrending: true,
    isFree: false,
    isLimited: true,
    description: 'Luxury diamond-studded frame',
    rarity: 'legendary',
    tags: ['luxury', 'diamond', 'premium'],
    releaseDate: new Date('2024-01-22'),
    expiryDate: new Date('2024-02-22'),
  },
];

interface EnhancedSkinMarketplaceProps {
  onClose: () => void;
  userId: string;
}

export function EnhancedSkinMarketplace({ onClose, userId }: EnhancedSkinMarketplaceProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [ownedSkins, setOwnedSkins] = useState<UserSkin[]>([]);
  const [selectedSkin, setSelectedSkin] = useState<Skin | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<SkinPurchaseNotification[]>([]);
  const { credits, deductCredits } = useCredits();

  useEffect(() => {
    // Subscribe to skin updates
    const unsubscribe = skinMarketplaceService.subscribe(userId, (skins) => {
      setOwnedSkins(skins);
    });

    // Subscribe to notifications
    const unsubscribeNotif = skinMarketplaceService.subscribeToNotifications((notification) => {
      if (notification.userId === userId) {
        setNotifications(prev => [notification, ...prev]);
        // Show toast
        toast.success(notification.message, {
          icon: notification.type === 'free_claim' ? '🎁' : '✨'
        });
      }
    });

    return () => {
      unsubscribe();
      unsubscribeNotif();
    };
  }, [userId]);

  const filteredSkins = MOCK_SKINS.filter(skin => {
    const categoryMatch = selectedCategory === 'all' || skin.category === selectedCategory;
    const rarityMatch = selectedRarity === 'all' || skin.rarity === selectedRarity;
    const searchMatch = searchQuery === '' || 
      skin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skin.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skin.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return categoryMatch && rarityMatch && searchMatch;
  });

  const handlePurchase = async (skin: Skin) => {
    if (skinMarketplaceService.ownsSkin(userId, skin.id)) {
      toast.info('You already own this skin!');
      return;
    }

    if (!skin.isFree && credits < skin.price) {
      toast.error('Insufficient Sapphires!', {
        description: 'Please purchase more Sapphires to continue'
      });
      return;
    }

    try {
      if (skin.isFree) {
        await skinMarketplaceService.claimFreeSkin(userId, skin);
      } else {
        await skinMarketplaceService.purchaseSkin(userId, skin, 'sapphires');
        deductCredits(skin.price);
      }
      
      // Close detail view
      setSelectedSkin(null);
    } catch (error: any) {
      toast.error('Purchase Failed', {
        description: error.message
      });
    }
  };

  const handleApply = (skin: Skin) => {
    if (!skinMarketplaceService.ownsSkin(userId, skin.id)) {
      toast.error('You must purchase this skin first!');
      return;
    }
    
    skinMarketplaceService.setActiveSkin(userId, skin.category, skin.id);
    toast.success(`${skin.name} applied!`, {
      description: 'Your new skin is now active',
      icon: '🎨'
    });
    setSelectedSkin(null);
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-400 to-gray-600';
      case 'rare': return 'from-blue-400 to-blue-600';
      case 'epic': return 'from-purple-400 to-purple-600';
      case 'legendary': return 'from-yellow-400 to-orange-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'face': return '😊';
      case 'background': return '🌄';
      case 'effect': return '✨';
      case 'filter': return '🎨';
      case 'frame': return '🖼️';
      default: return '🌟';
    }
  };

  const trendingSkins = skinMarketplaceService.getTrendingSkins(MOCK_SKINS).slice(0, 4);
  const freeSkins = skinMarketplaceService.getFreeSkins(MOCK_SKINS);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm overflow-y-auto">
      <div className="min-h-screen p-4 pb-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent flex items-center gap-3">
                <Sparkles className="w-10 h-10 text-purple-400" />
                Skin Marketplace
              </h1>
              <p className="text-gray-400 mt-2">Discover and collect amazing skins!</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Notifications */}
              <div className="relative">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="bg-gray-800/50 border-gray-700 relative"
                >
                  <Bell className="w-5 h-5" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                      {notifications.length}
                    </span>
                  )}
                </Button>
                
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 top-full mt-2 w-80 bg-gray-900 border border-gray-700 rounded-lg shadow-2xl max-h-96 overflow-y-auto"
                  >
                    <div className="p-4 border-b border-gray-700">
                      <h3 className="font-semibold text-white">Notifications</h3>
                    </div>
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-gray-500">
                        No notifications yet
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div key={notif.id} className="p-4 border-b border-gray-800 hover:bg-gray-800/50">
                          <p className="text-white text-sm">{notif.message}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {notif.timestamp.toLocaleString()}
                          </p>
                        </div>
                      ))
                    )}
                  </motion.div>
                )}
              </div>

              {/* Credits */}
              <div className="flex items-center gap-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full px-6 py-3">
                <Gem className="w-6 h-6 text-purple-400" />
                <span className="text-white font-bold text-lg">{credits.toLocaleString()}</span>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>

          {/* Trending Section */}
          {trendingSkins.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-orange-400" />
                Trending Now
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {trendingSkins.map((skin) => (
                  <motion.div
                    key={skin.id}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="cursor-pointer"
                    onClick={() => setSelectedSkin(skin)}
                  >
                    <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-orange-500/50 overflow-hidden">
                      <div className="relative aspect-square">
                        <img src={skin.thumbnail} alt={skin.name} className="w-full h-full object-cover" />
                        <Badge className="absolute top-2 right-2 bg-orange-500">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      </div>
                      <CardContent className="p-3">
                        <h3 className="text-white font-semibold truncate">{skin.name}</h3>
                        <div className="flex items-center justify-between mt-2">
                          <Badge className={`bg-gradient-to-r ${getRarityColor(skin.rarity)}`}>
                            {skin.rarity}
                          </Badge>
                          <span className="text-purple-400 font-bold flex items-center gap-1">
                            <Gem className="w-4 h-4" />
                            {skin.price}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Free Skins Section */}
          {freeSkins.length > 0 && (
            <div className="mb-8 p-6 bg-gradient-to-r from-green-900/20 to-emerald-900/20 border-2 border-green-500/30 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Gift className="w-6 h-6 text-green-400" />
                Free Skins - Claim Now!
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {freeSkins.map((skin) => (
                  <motion.div
                    key={skin.id}
                    whileHover={{ scale: 1.05 }}
                    className="cursor-pointer"
                    onClick={() => setSelectedSkin(skin)}
                  >
                    <Card className="bg-gray-800/50 border-2 border-green-500/50">
                      <div className="relative aspect-square">
                        <img src={skin.thumbnail} alt={skin.name} className="w-full h-full object-cover" />
                        <Badge className="absolute top-2 right-2 bg-green-500">FREE</Badge>
                      </div>
                      <CardContent className="p-3">
                        <h3 className="text-white font-semibold truncate">{skin.name}</h3>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Search and Filters */}
          <div className="mb-6 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search skins by name, description, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 bg-gray-800/50 border-gray-700 text-white h-14 text-lg"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar-slim">
              {['all', 'face', 'background', 'effect', 'filter', 'frame'].map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600'
                      : 'bg-gray-800/50 border-gray-700'
                  }`}
                >
                  {category !== 'all' && getCategoryIcon(category)}{' '}
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>

            {/* Rarity Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar-slim">
              {['all', 'common', 'rare', 'epic', 'legendary'].map((rarity) => (
                <Button
                  key={rarity}
                  variant={selectedRarity === rarity ? 'default' : 'outline'}
                  onClick={() => setSelectedRarity(rarity)}
                  className={`whitespace-nowrap ${
                    selectedRarity === rarity
                      ? `bg-gradient-to-r ${getRarityColor(rarity)}`
                      : 'bg-gray-800/50 border-gray-700'
                  }`}
                >
                  {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          {/* Skin Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {filteredSkins.map((skin, idx) => {
                const owned = skinMarketplaceService.ownsSkin(userId, skin.id);
                const isActive = skinMarketplaceService.getActiveSkin(userId, skin.category) === skin.id;

                return (
                  <motion.div
                    key={skin.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="cursor-pointer"
                    onClick={() => setSelectedSkin(skin)}
                  >
                    <Card className={`bg-gray-800/50 border-2 overflow-hidden relative ${
                      owned ? 'border-green-500/50' : 'border-gray-700'
                    }`}>
                      {/* Image */}
                      <div className="relative aspect-square overflow-hidden">
                        <img
                          src={skin.thumbnail}
                          alt={skin.name}
                          className="w-full h-full object-cover transition-transform hover:scale-110"
                        />
                        
                        {/* Badges */}
                        <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
                          <div className="space-y-1">
                            {skin.isNew && (
                              <Badge className="bg-blue-500">
                                <Sparkles className="w-3 h-3 mr-1" />
                                New
                              </Badge>
                            )}
                            {skin.isLimited && (
                              <Badge className="bg-red-500">
                                <Clock className="w-3 h-3 mr-1" />
                                Limited
                              </Badge>
                            )}
                            {skin.isFree && (
                              <Badge className="bg-green-500">
                                <Gift className="w-3 h-3 mr-1" />
                                Free
                              </Badge>
                            )}
                          </div>
                          
                          {skin.isPremium && (
                            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500">
                              <Crown className="w-3 h-3 mr-1" />
                              Premium
                            </Badge>
                          )}
                        </div>

                        {/* Owned/Active Badge */}
                        {owned && (
                          <div className="absolute bottom-2 right-2">
                            <Badge className={isActive ? 'bg-purple-500' : 'bg-green-500'}>
                              <Check className="w-3 h-3 mr-1" />
                              {isActive ? 'Active' : 'Owned'}
                            </Badge>
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <CardContent className="p-4">
                        <h3 className="text-white font-bold truncate mb-2">{skin.name}</h3>
                        
                        <div className="flex items-center justify-between">
                          <Badge className={`bg-gradient-to-r ${getRarityColor(skin.rarity)} text-xs`}>
                            {skin.rarity}
                          </Badge>
                          
                          <div className="flex items-center gap-1 text-purple-400 font-bold">
                            <Gem className="w-4 h-4" />
                            {skin.isFree ? 'FREE' : skin.price}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {filteredSkins.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-white mb-2">No skins found</h3>
              <p className="text-gray-400">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </div>

      {/* Skin Detail Modal */}
      <AnimatePresence>
        {selectedSkin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[60] p-4"
            onClick={() => setSelectedSkin(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl max-w-2xl w-full overflow-hidden border-2 border-purple-500/30"
            >
              <div className="grid md:grid-cols-2">
                {/* Image Side */}
                <div className="relative aspect-square md:aspect-auto">
                  <img
                    src={selectedSkin.thumbnail}
                    alt={selectedSkin.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 space-y-2">
                    <Badge className={`bg-gradient-to-r ${getRarityColor(selectedSkin.rarity)}`}>
                      {selectedSkin.rarity}
                    </Badge>
                    {selectedSkin.isPremium && (
                      <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 block w-fit">
                        <Crown className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Info Side */}
                <div className="p-6 space-y-4">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">{selectedSkin.name}</h2>
                    <p className="text-gray-400">{selectedSkin.description}</p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {selectedSkin.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-gray-600">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <p className="text-gray-400 text-sm">Category</p>
                      <p className="text-white font-semibold">{getCategoryIcon(selectedSkin.category)} {selectedSkin.category}</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <p className="text-gray-400 text-sm">Price</p>
                      <p className="text-purple-400 font-bold flex items-center gap-1">
                        <Gem className="w-4 h-4" />
                        {selectedSkin.isFree ? 'FREE' : selectedSkin.price}
                      </p>
                    </div>
                  </div>

                  {/* Limited Time */}
                  {selectedSkin.isLimited && selectedSkin.expiryDate && (
                    <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3">
                      <p className="text-red-400 text-sm flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Limited Time! Expires {selectedSkin.expiryDate.toLocaleDateString()}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="space-y-2">
                    {skinMarketplaceService.ownsSkin(userId, selectedSkin.id) ? (
                      <>
                        <Button
                          onClick={() => handleApply(selectedSkin)}
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                          size="lg"
                        >
                          <Zap className="w-5 h-5 mr-2" />
                          Apply Skin
                        </Button>
                        <Badge className="w-full justify-center py-2 bg-green-500">
                          <Check className="w-4 h-4 mr-2" />
                          Already Owned
                        </Badge>
                      </>
                    ) : (
                      <Button
                        onClick={() => handlePurchase(selectedSkin)}
                        className={`w-full ${
                          selectedSkin.isFree
                            ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700'
                            : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                        }`}
                        size="lg"
                      >
                        {selectedSkin.isFree ? (
                          <>
                            <Gift className="w-5 h-5 mr-2" />
                            Claim Free Skin
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-5 h-5 mr-2" />
                            Purchase for {selectedSkin.price} Sapphires
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
