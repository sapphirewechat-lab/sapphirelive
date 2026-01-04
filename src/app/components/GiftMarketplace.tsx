import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
  Gift,
  Heart,
  Sparkles,
  Star,
  Crown,
  Flame,
  Rocket,
  Trophy,
  Diamond,
  Coins,
  Search,
  TrendingUp,
  Package,
  ShoppingCart,
  History
} from 'lucide-react';
import { useCredits } from '../contexts/CreditsContext';
import { toast } from 'sonner';

interface GiftItem {
  id: string;
  name: string;
  icon: any;
  price: number;
  category: 'popular' | 'premium' | 'exclusive' | 'seasonal';
  description: string;
  color: string;
  gradient: string;
  popularity: number;
}

interface GiftMarketplaceProps {
  onPurchaseGift?: (gift: GiftItem, quantity: number) => void;
  isInCall?: boolean;
  recipientName?: string;
}

export function GiftMarketplace({ onPurchaseGift, isInCall = false, recipientName }: GiftMarketplaceProps) {
  const { credits, deductCredits } = useCredits();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [quantity, setQuantity] = useState(1);

  const gifts: GiftItem[] = [
    {
      id: '1',
      name: 'Rose',
      icon: Heart,
      price: 5,
      category: 'popular',
      description: 'A beautiful rose to show appreciation',
      color: 'text-pink-500',
      gradient: 'from-pink-400 to-red-500',
      popularity: 95
    },
    {
      id: '2',
      name: 'Star',
      icon: Star,
      price: 10,
      category: 'popular',
      description: 'Make them shine like a star',
      color: 'text-yellow-500',
      gradient: 'from-yellow-400 to-orange-500',
      popularity: 88
    },
    {
      id: '3',
      name: 'Sparkles',
      icon: Sparkles,
      price: 15,
      category: 'popular',
      description: 'Add some magical sparkle',
      color: 'text-purple-500',
      gradient: 'from-purple-400 to-pink-500',
      popularity: 82
    },
    {
      id: '4',
      name: 'Fire',
      icon: Flame,
      price: 25,
      category: 'premium',
      description: 'You are on fire!',
      color: 'text-orange-500',
      gradient: 'from-orange-400 to-red-600',
      popularity: 76
    },
    {
      id: '5',
      name: 'Trophy',
      icon: Trophy,
      price: 50,
      category: 'premium',
      description: 'Award them for excellence',
      color: 'text-yellow-600',
      gradient: 'from-yellow-500 to-amber-600',
      popularity: 71
    },
    {
      id: '6',
      name: 'Rocket',
      icon: Rocket,
      price: 75,
      category: 'premium',
      description: 'Send them to the moon!',
      color: 'text-blue-500',
      gradient: 'from-blue-400 to-indigo-600',
      popularity: 68
    },
    {
      id: '7',
      name: 'Crown',
      icon: Crown,
      price: 100,
      category: 'exclusive',
      description: 'Treat them like royalty',
      color: 'text-yellow-500',
      gradient: 'from-yellow-400 via-amber-500 to-orange-600',
      popularity: 92
    },
    {
      id: '8',
      name: 'Diamond',
      icon: Diamond,
      price: 200,
      category: 'exclusive',
      description: 'The ultimate luxury gift',
      color: 'text-cyan-400',
      gradient: 'from-cyan-300 via-blue-400 to-purple-500',
      popularity: 85
    },
  ];

  const categories = [
    { id: 'all', label: 'All Gifts' },
    { id: 'popular', label: 'Popular' },
    { id: 'premium', label: 'Premium' },
    { id: 'exclusive', label: 'Exclusive' },
  ];

  const filteredGifts = gifts.filter(gift => {
    const matchesSearch = gift.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gift.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || gift.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handlePurchaseGift = () => {
    if (!selectedGift) return;

    const totalCost = selectedGift.price * quantity;
    
    if (credits < totalCost) {
      toast.error(`Insufficient credits! You need ${totalCost} credits.`);
      return;
    }

    const success = deductCredits(totalCost);
    if (success) {
      toast.success(
        `${quantity}x ${selectedGift.name} sent${recipientName ? ` to ${recipientName}` : ''}! 🎁`
      );
      if (onPurchaseGift) {
        onPurchaseGift(selectedGift, quantity);
      }
      setSelectedGift(null);
      setQuantity(1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
            <Gift className="w-6 h-6 text-white" />
          </div>
          Gift Marketplace
        </h2>
        <p className="text-gray-600">
          {isInCall && recipientName 
            ? `Send gifts to ${recipientName} during your call`
            : 'Send amazing gifts to your favorite agents'
          }
        </p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <Coins className="w-6 h-6 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-blue-900">{credits}</p>
              <p className="text-sm text-blue-700">Your Credits</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <Gift className="w-6 h-6 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-900">{gifts.length}</p>
              <p className="text-sm text-purple-700">Available Gifts</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <TrendingUp className="w-6 h-6 mx-auto mb-2 text-pink-600" />
              <p className="text-2xl font-bold text-pink-900">127</p>
              <p className="text-sm text-pink-700">Gifts Sent</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <Package className="w-6 h-6 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-green-900">$845</p>
              <p className="text-sm text-green-700">Total Value</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search gifts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(cat.id)}
              className="whitespace-nowrap"
            >
              {cat.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Gift Grid - 3D Styled Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredGifts.map((gift) => {
          const Icon = gift.icon;
          const isSelected = selectedGift?.id === gift.id;
          
          return (
            <Card
              key={gift.id}
              onClick={() => setSelectedGift(gift)}
              className={`relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl group ${
                isSelected ? 'ring-4 ring-blue-500 scale-105 shadow-2xl' : 'hover:shadow-xl'
              }`}
              style={{
                transform: isSelected ? 'translateY(-8px)' : undefined,
              }}
            >
              {/* 3D Background Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${gift.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
              
              {/* Popularity Badge */}
              {gift.popularity > 80 && (
                <Badge className="absolute top-2 right-2 bg-gradient-to-r from-orange-500 to-red-500 z-10">
                  🔥 Hot
                </Badge>
              )}

              <CardContent className="pt-6 pb-4 relative">
                {/* Icon with 3D effect */}
                <div className={`relative mx-auto mb-4 w-20 h-20 bg-gradient-to-br ${gift.gradient} rounded-2xl flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                  <div className="absolute inset-0 bg-white/20 rounded-2xl"></div>
                  <Icon className="w-10 h-10 text-white relative z-10" />
                  
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Gift Details */}
                <div className="text-center space-y-2">
                  <h3 className="font-bold text-lg">{gift.name}</h3>
                  <p className="text-xs text-gray-600 line-clamp-2 min-h-[2rem]">
                    {gift.description}
                  </p>
                  
                  {/* Price */}
                  <div className="flex items-center justify-center gap-2 pt-2">
                    <Coins className="w-5 h-5 text-yellow-600" />
                    <span className="font-bold text-xl">{gift.price}</span>
                  </div>

                  {/* Popularity Bar */}
                  <div className="pt-2">
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full bg-gradient-to-r ${gift.gradient}`}
                        style={{ width: `${gift.popularity}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{gift.popularity}% popularity</p>
                  </div>
                </div>

                {/* Selection Indicator */}
                {isSelected && (
                  <div className="absolute top-2 left-2">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Purchase Panel */}
      {selectedGift && (
        <Card className="border-2 border-blue-500 shadow-xl sticky bottom-0 bg-white z-20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Selected Gift Preview */}
              <div className="flex items-center gap-4 flex-1">
                <div className={`w-16 h-16 bg-gradient-to-br ${selectedGift.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                  {<selectedGift.icon className="w-8 h-8 text-white" />}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{selectedGift.name}</h3>
                  <p className="text-sm text-gray-600">{selectedGift.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Coins className="w-4 h-4 text-yellow-600" />
                    <span className="font-bold">{selectedGift.price} credits each</span>
                  </div>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium">Quantity:</label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </Button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Purchase Button */}
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total:</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedGift.price * quantity} <span className="text-sm">credits</span>
                  </p>
                </div>
                <Button
                  size="lg"
                  onClick={handlePurchaseGift}
                  disabled={credits < selectedGift.price * quantity}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Send Gift
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {filteredGifts.length === 0 && (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-gray-600">
              <Gift className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>No gifts found</p>
              <p className="text-sm">Try a different search or category</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
