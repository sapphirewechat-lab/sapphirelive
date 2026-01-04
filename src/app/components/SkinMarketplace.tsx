import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import {
  X,
  Sparkles,
  Crown,
  Star,
  Check,
  TrendingUp,
  Clock,
  ShoppingCart,
  Gem
} from 'lucide-react';
import { toast } from 'sonner';
import { useCredits } from '../contexts/CreditsContext';

interface Skin {
  id: string;
  name: string;
  thumbnail: string;
  price: number;
  category: 'face' | 'background' | 'effect' | 'filter';
  isPremium: boolean;
  isNew: boolean;
  isTrending: boolean;
  description: string;
  previewUrl?: string;
}

const MOCK_SKINS: Skin[] = [
  {
    id: 'face-1',
    name: 'Cute Puppy',
    thumbnail: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300',
    price: 50,
    category: 'face',
    isPremium: false,
    isNew: true,
    isTrending: true,
    description: 'Adorable puppy ears and nose filter'
  },
  {
    id: 'face-2',
    name: 'Bunny Ears',
    thumbnail: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=300',
    price: 30,
    category: 'face',
    isPremium: false,
    isNew: false,
    isTrending: true,
    description: 'Cute bunny ears and whiskers'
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
    description: 'Royal golden crown filter'
  },
  {
    id: 'bg-1',
    name: 'Beach Paradise',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300',
    price: 80,
    category: 'background',
    isPremium: false,
    isNew: true,
    isTrending: true,
    description: 'Tropical beach background'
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
    description: 'Modern city skyline at night'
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
    description: 'Magical aurora borealis'
  },
  {
    id: 'effect-1',
    name: 'Sparkle Rain',
    thumbnail: 'https://images.unsplash.com/photo-1518331531904-cdd5d04d8e8b?w=300',
    price: 40,
    category: 'effect',
    isPremium: false,
    isNew: true,
    isTrending: true,
    description: 'Sparkles falling effect'
  },
  {
    id: 'filter-1',
    name: 'Vintage Film',
    thumbnail: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=300',
    price: 25,
    category: 'filter',
    isPremium: false,
    isNew: false,
    isTrending: false,
    description: 'Classic vintage filter'
  },
];

interface SkinMarketplaceProps {
  onClose: () => void;
}

export function SkinMarketplace({ onClose }: SkinMarketplaceProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'face' | 'background' | 'effect' | 'filter'>('all');
  const [ownedSkins, setOwnedSkins] = useState<string[]>(['face-2', 'bg-2', 'filter-1']);
  const [selectedSkin, setSelectedSkin] = useState<Skin | null>(null);
  const { credits, deductCredits } = useCredits();

  const filteredSkins = MOCK_SKINS.filter(skin => 
    selectedCategory === 'all' || skin.category === selectedCategory
  );

  const handlePurchase = (skin: Skin) => {
    if (ownedSkins.includes(skin.id)) {
      toast.info('You already own this skin!');
      return;
    }

    if (credits < skin.price) {
      toast.error('Insufficient Sapphires!', {
        description: 'Please purchase more Sapphires to continue'
      });
      return;
    }

    deductCredits(skin.price);
    setOwnedSkins([...ownedSkins, skin.id]);
    toast.success(`Purchased ${skin.name}!`, {
      description: `${skin.price} Sapphires deducted`,
      icon: '✨'
    });
  };

  const handleApply = (skin: Skin) => {
    if (!ownedSkins.includes(skin.id)) {
      toast.error('You must purchase this skin first!');
      return;
    }
    
    toast.success(`${skin.name} applied!`, {
      description: 'Your new skin is now active',
      icon: '🎨'
    });
    onClose();
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'face': return '😊';
      case 'background': return '🌄';
      case 'effect': return '✨';
      case 'filter': return '🎨';
      default: return '🌟';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm overflow-y-auto">
      <div className="min-h-screen p-4 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                <Sparkles className="w-8 h-8 text-purple-400" />
                Skin Marketplace
              </h1>
              <p className="text-gray-400 mt-1">Purchase and apply amazing skins!</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full px-4 py-2">
                <Gem className="w-5 h-5 text-purple-400" />
                <span className="text-white font-bold">{credits}</span>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 custom-scrollbar-slim">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('all')}
              className={`whitespace-nowrap ${selectedCategory === 'all' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-800/50 border-gray-700'}`}
            >
              <Star className="w-4 h-4 mr-2" />
              All Skins
            </Button>
            <Button
              variant={selectedCategory === 'face' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('face')}
              className={`whitespace-nowrap ${selectedCategory === 'face' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-800/50 border-gray-700'}`}
            >
              {getCategoryIcon('face')} Face Filters
            </Button>
            <Button
              variant={selectedCategory === 'background' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('background')}
              className={`whitespace-nowrap ${selectedCategory === 'background' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-800/50 border-gray-700'}`}
            >
              {getCategoryIcon('background')} Backgrounds
            </Button>
            <Button
              variant={selectedCategory === 'effect' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('effect')}
              className={`whitespace-nowrap ${selectedCategory === 'effect' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-800/50 border-gray-700'}`}
            >
              {getCategoryIcon('effect')} Effects
            </Button>
            <Button
              variant={selectedCategory === 'filter' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('filter')}
              className={`whitespace-nowrap ${selectedCategory === 'filter' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-800/50 border-gray-700'}`}
            >
              {getCategoryIcon('filter')} Filters
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSkins.map((skin) => {
                const isOwned = ownedSkins.includes(skin.id);
                
                return (
                  <motion.div
                    key={skin.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className="bg-gray-800/50 border-purple-500/30 hover:border-purple-400/50 transition-all overflow-hidden group cursor-pointer"
                      onClick={() => setSelectedSkin(skin)}
                    >
                      <CardContent className="p-0">
                        <div className="relative aspect-square">
                          <img
                            src={skin.thumbnail}
                            alt={skin.name}
                            className="w-full h-full object-cover"
                          />
                          
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                          
                          <div className="absolute top-2 left-2 flex flex-col gap-1">
                            {skin.isNew && (
                              <Badge className="bg-green-600 text-white text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                New
                              </Badge>
                            )}
                            {skin.isTrending && (
                              <Badge className="bg-orange-600 text-white text-xs">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                Trending
                              </Badge>
                            )}
                            {skin.isPremium && (
                              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs">
                                <Crown className="w-3 h-3 mr-1" />
                                Premium
                              </Badge>
                            )}
                          </div>

                          {isOwned && (
                            <div className="absolute top-2 right-2">
                              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                <Check className="w-5 h-5 text-white" />
                              </div>
                            </div>
                          )}

                          <div className="absolute bottom-0 left-0 right-0 p-3">
                            <h3 className="text-white font-bold text-sm mb-1">{skin.name}</h3>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1 text-purple-400">
                                <Gem className="w-3 h-3" />
                                <span className="font-bold text-sm">{skin.price}</span>
                              </div>
                              <span className="text-xs text-gray-400">{getCategoryIcon(skin.category)}</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-3 bg-gray-900/50">
                          {isOwned ? (
                            <Button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleApply(skin);
                              }}
                              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                              size="sm"
                            >
                              <Check className="w-4 h-4 mr-2" />
                              Apply
                            </Button>
                          ) : (
                            <Button
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePurchase(skin);
                              }}
                              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                              size="sm"
                            >
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Buy
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {selectedSkin && (
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedSkin(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-gray-900 border border-purple-500/30 rounded-2xl overflow-hidden max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-square">
                  <img
                    src={selectedSkin.thumbnail}
                    alt={selectedSkin.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedSkin(null)}
                    className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur rounded-full flex items-center justify-center"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-white mb-2">{selectedSkin.name}</h2>
                  <p className="text-gray-400 mb-4">{selectedSkin.description}</p>
                  <div className="flex items-center gap-2 mb-4">
                    {selectedSkin.isPremium && (
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                        <Crown className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                    <Badge className="bg-purple-600 text-white">
                      {getCategoryIcon(selectedSkin.category)} {selectedSkin.category}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-purple-400">
                      <Gem className="w-5 h-5" />
                      <span className="text-2xl font-bold">{selectedSkin.price}</span>
                      <span className="text-sm">Sapphires</span>
                    </div>
                  </div>
                  {ownedSkins.includes(selectedSkin.id) ? (
                    <Button
                      onClick={() => handleApply(selectedSkin)}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                    >
                      <Check className="w-5 h-5 mr-2" />
                      Apply Skin
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handlePurchase(selectedSkin)}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Purchase Now
                    </Button>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}