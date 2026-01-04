import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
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
  Gift,
  Zap,
  Music,
  PartyPopper,
  Cherry,
  Cake,
  Wine,
  Coffee,
  IceCream,
  Candy,
  Apple,
  Drumstick,
  Pizza,
  Car,
  Plane,
  Ship,
  Castle,
  Home,
  Watch,
  Bike,
  Gem,
  CircleDollarSign,
  Wallet,
  CreditCard,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Send,
  Lock,
  ChevronRight,
  TrendingUp,
  Check
} from 'lucide-react';
import { useCredits } from '../contexts/CreditsContext';
import { toast } from 'sonner';

interface GiftItem {
  id: string;
  name: string;
  icon: any;
  image?: string;
  price: number;
  currency: 'coins' | 'sapphires';
  category: 'all' | 'popular' | 'vip' | 'luxury' | 'love' | 'fun' | 'food' | 'vehicle' | 'property';
  vipOnly?: boolean;
  level?: number;
  effect?: string;
  animation?: string;
  hot?: boolean;
  new?: boolean;
  limited?: boolean;
}

interface GiftBundle {
  id: string;
  name: string;
  gifts: number;
  price: number;
  originalPrice: number;
  discount: number;
  popular?: boolean;
}

export function ChametGiftStore({ 
  onSendGift, 
  isInCall = false,
  recipientName = 'User',
  onClose 
}: { 
  onSendGift?: (gift: GiftItem, quantity: number) => void;
  isInCall?: boolean;
  recipientName?: string;
  onClose?: () => void;
}) {
  const { credits, deductCredits } = useCredits();
  const [activeTab, setActiveTab] = useState<'gifts' | 'bundles' | 'vip' | 'lucky'>('gifts');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const gifts: GiftItem[] = [
    // Popular Gifts
    { id: '1', name: 'Rose', icon: Heart, price: 1, currency: 'coins', category: 'love', hot: true, effect: '💖' },
    { id: '2', name: 'Bouquet', icon: Heart, price: 9, currency: 'coins', category: 'love', effect: '💐' },
    { id: '3', name: 'Love Letter', icon: Heart, price: 19, currency: 'coins', category: 'love', new: true, effect: '💌' },
    { id: '4', name: 'Heart Ring', icon: Heart, price: 99, currency: 'coins', category: 'love', effect: '💍' },
    { id: '5', name: 'Kiss', icon: Heart, price: 5, currency: 'coins', category: 'love', hot: true, effect: '💋' },
    
    // Fun & Party
    { id: '6', name: 'Party Hat', icon: PartyPopper, price: 10, currency: 'coins', category: 'fun', effect: '🎉' },
    { id: '7', name: 'Fireworks', icon: Sparkles, price: 50, currency: 'coins', category: 'fun', hot: true, effect: '🎆', animation: 'explode' },
    { id: '8', name: 'Music Note', icon: Music, price: 15, currency: 'coins', category: 'fun', effect: '🎵' },
    { id: '9', name: 'Microphone', icon: Music, price: 30, currency: 'coins', category: 'fun', effect: '🎤' },
    { id: '10', name: 'Guitar', icon: Music, price: 88, currency: 'coins', category: 'fun', effect: '🎸' },
    
    // Food & Drinks
    { id: '11', name: 'Ice Cream', icon: IceCream, price: 6, currency: 'coins', category: 'food', effect: '🍦' },
    { id: '12', name: 'Birthday Cake', icon: Cake, price: 66, currency: 'coins', category: 'food', hot: true, effect: '🎂' },
    { id: '13', name: 'Candy', icon: Candy, price: 3, currency: 'coins', category: 'food', effect: '🍬' },
    { id: '14', name: 'Pizza', icon: Pizza, price: 25, currency: 'coins', category: 'food', effect: '🍕' },
    { id: '15', name: 'Coffee', icon: Coffee, price: 8, currency: 'coins', category: 'food', effect: '☕' },
    { id: '16', name: 'Wine', icon: Wine, price: 120, currency: 'coins', category: 'food', effect: '🍷' },
    { id: '17', name: 'Champagne', icon: Wine, price: 188, currency: 'coins', category: 'food', vipOnly: true, level: 3, effect: '🍾' },
    
    // Luxury Items
    { id: '18', name: 'Diamond', icon: Diamond, price: 10, currency: 'diamonds', category: 'luxury', vipOnly: true, effect: '💎', animation: 'shine' },
    { id: '19', name: 'Crown', icon: Crown, price: 500, currency: 'coins', category: 'luxury', vipOnly: true, level: 5, effect: '👑' },
    { id: '20', name: 'Trophy', icon: Trophy, price: 200, currency: 'coins', category: 'luxury', effect: '🏆' },
    { id: '21', name: 'Golden Star', icon: Star, price: 50, currency: 'diamonds', category: 'luxury', vipOnly: true, level: 10, effect: '⭐', animation: 'twinkle' },
    { id: '22', name: 'Sports Car', icon: Car, price: 999, currency: 'coins', category: 'vehicle', vipOnly: true, level: 8, effect: '🏎️', hot: true },
    { id: '23', name: 'Yacht', icon: Ship, price: 5000, currency: 'coins', category: 'vehicle', vipOnly: true, level: 10, effect: '🛥️', limited: true },
    { id: '24', name: 'Private Jet', icon: Plane, price: 9999, currency: 'coins', category: 'vehicle', vipOnly: true, level: 15, effect: '✈️', limited: true },
    { id: '25', name: 'Mansion', icon: Castle, price: 88888, currency: 'coins', category: 'property', vipOnly: true, level: 20, effect: '🏰', limited: true },
    
    // VIP Exclusive
    { id: '26', name: 'VIP Badge', icon: Crown, price: 100, currency: 'diamonds', category: 'vip', vipOnly: true, level: 1, effect: '👑' },
    { id: '27', name: 'Super Like', icon: Zap, price: 20, currency: 'diamonds', category: 'vip', vipOnly: true, effect: '⚡' },
    { id: '28', name: 'Rocket', icon: Rocket, price: 300, currency: 'coins', category: 'vip', vipOnly: true, level: 5, effect: '🚀', animation: 'launch' },
    { id: '29', name: 'Rainbow', icon: Sparkles, price: 150, currency: 'diamonds', category: 'vip', vipOnly: true, level: 8, effect: '🌈', animation: 'rainbow' },
    { id: '30', name: 'Galaxy', icon: Sparkles, price: 500, currency: 'diamonds', category: 'vip', vipOnly: true, level: 15, effect: '🌌', animation: 'galaxy', limited: true },
  ];

  const bundles: GiftBundle[] = [
    { id: 'b1', name: 'Starter Pack', gifts: 100, price: 99, originalPrice: 150, discount: 34, popular: true },
    { id: 'b2', name: 'Popular Pack', gifts: 500, price: 399, originalPrice: 600, discount: 33, popular: true },
    { id: 'b3', name: 'VIP Pack', gifts: 1000, price: 699, originalPrice: 1200, discount: 42 },
    { id: 'b4', name: 'Mega Pack', gifts: 2500, price: 1499, originalPrice: 3000, discount: 50, popular: true },
    { id: 'b5', name: 'Ultimate Pack', gifts: 5000, price: 2499, originalPrice: 6000, discount: 58 },
    { id: 'b6', name: 'Legend Pack', gifts: 10000, price: 3999, originalPrice: 12000, discount: 67 },
  ];

  const categories = [
    { id: 'all', name: 'All', icon: Gift },
    { id: 'popular', name: 'Popular', icon: TrendingUp },
    { id: 'love', name: 'Love', icon: Heart },
    { id: 'fun', name: 'Fun', icon: PartyPopper },
    { id: 'food', name: 'Food', icon: Pizza },
    { id: 'luxury', name: 'Luxury', icon: Diamond },
    { id: 'vehicle', name: 'Vehicle', icon: Car },
    { id: 'property', name: 'Property', icon: Castle },
    { id: 'vip', name: 'VIP', icon: Crown },
  ];

  const filteredGifts = gifts.filter(gift => {
    const matchesCategory = selectedCategory === 'all' || gift.category === selectedCategory;
    const matchesSearch = gift.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPopular = selectedCategory === 'popular' ? gift.hot || gift.new : true;
    return matchesCategory && matchesSearch && matchesPopular;
  });

  const handleSendGift = () => {
    if (!selectedGift) return;

    const totalCost = selectedGift.price * quantity;
    const currencyNeeded = selectedGift.currency === 'coins' ? 'coins' : 'diamonds';

    if (credits < totalCost) {
      toast.error('Insufficient Balance', {
        description: `You need ${totalCost} ${currencyNeeded} to send this gift`,
      });
      return;
    }

    deductCredits(totalCost);
    toast.success('Gift Sent!', {
      description: `${quantity}x ${selectedGift.name} sent to ${recipientName}`,
      icon: selectedGift.effect,
    });

    onSendGift?.(selectedGift, quantity);
    setSelectedGift(null);
    setQuantity(1);
  };

  const handlePurchaseBundle = (bundle: GiftBundle) => {
    toast.success('Bundle Purchased!', {
      description: `You received ${bundle.gifts} coins!`,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end md:items-center md:justify-center">
      {/* Mobile: Bottom Sheet Style */}
      <div className="w-full md:w-[900px] md:max-w-[90vw] bg-gradient-to-b from-purple-900 via-purple-800 to-gray-900 md:rounded-2xl rounded-t-3xl max-h-[85vh] md:max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300 md:slide-in-from-bottom-0">
        
        {/* Header */}
        <div className="relative px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          
          <div className="flex items-center justify-between pr-10">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Gift className="w-6 h-6" />
                Gift Store
              </h2>
              {isInCall && (
                <p className="text-sm text-purple-100 mt-1">
                  Send to <span className="font-semibold">{recipientName}</span>
                </p>
              )}
            </div>
            
            <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full">
              <Coins className="w-5 h-5 text-yellow-400" />
              <span className="font-bold text-white">{credits}</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-1 scrollbar-hide">
            {['gifts', 'bundles', 'vip', 'lucky'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-white text-purple-600 shadow-lg'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab === 'vip' && <Lock className="inline w-3 h-3 ml-1" />}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'gifts' && (
            <>
              {/* Search */}
              <div className="px-4 py-3 bg-purple-900/50 sticky top-0 z-10">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search gifts..."
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Category Filters */}
              <div className="px-4 py-3 overflow-x-auto">
                <div className="flex gap-2 pb-2">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                          selectedCategory === cat.id
                            ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
                            : 'bg-white/5 text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Gift Grid */}
              <div className="px-4 pb-24">
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {filteredGifts.map((gift) => {
                    const Icon = gift.icon;
                    const isSelected = selectedGift?.id === gift.id;
                    
                    return (
                      <button
                        key={gift.id}
                        onClick={() => setSelectedGift(gift)}
                        className={`relative group ${
                          isSelected
                            ? 'ring-2 ring-pink-500 ring-offset-2 ring-offset-purple-900'
                            : ''
                        }`}
                      >
                        <div className={`relative bg-gradient-to-br from-purple-800/50 to-purple-900/50 hover:from-purple-700/60 hover:to-purple-800/60 rounded-2xl p-3 transition-all duration-300 ${
                          isSelected ? 'scale-105 shadow-xl shadow-pink-500/50' : 'hover:scale-105'
                        }`}>
                          {/* Badges */}
                          <div className="absolute top-1 right-1 flex flex-col gap-1">
                            {gift.hot && (
                              <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] px-1.5 py-0">
                                🔥 HOT
                              </Badge>
                            )}
                            {gift.new && (
                              <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-[10px] px-1.5 py-0">
                                NEW
                              </Badge>
                            )}
                            {gift.limited && (
                              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-[10px] px-1.5 py-0">
                                LIMITED
                              </Badge>
                            )}
                          </div>

                          {/* VIP Lock */}
                          {gift.vipOnly && (
                            <div className="absolute top-1 left-1">
                              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full p-1">
                                <Lock className="w-3 h-3 text-white" />
                              </div>
                            </div>
                          )}

                          {/* Gift Icon */}
                          <div className="relative w-full aspect-square flex items-center justify-center mb-2">
                            <div className={`text-4xl md:text-5xl ${gift.animation ? 'animate-bounce' : ''}`}>
                              {gift.effect}
                            </div>
                            {isSelected && (
                              <div className="absolute inset-0 bg-pink-500/20 rounded-full animate-ping"></div>
                            )}
                          </div>

                          {/* Gift Name */}
                          <p className="text-white text-xs font-semibold text-center truncate mb-1">
                            {gift.name}
                          </p>

                          {/* Price */}
                          <div className="flex items-center justify-center gap-1 bg-white/10 rounded-full px-2 py-1">
                            {gift.currency === 'coins' ? (
                              <Coins className="w-3 h-3 text-yellow-400" />
                            ) : (
                              <Diamond className="w-3 h-3 text-blue-400" />
                            )}
                            <span className="text-white text-xs font-bold">{gift.price}</span>
                          </div>

                          {/* VIP Level */}
                          {gift.level && (
                            <p className="text-[10px] text-yellow-400 text-center mt-1">
                              VIP {gift.level}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {activeTab === 'bundles' && (
            <div className="px-4 py-6 space-y-4">
              {bundles.map((bundle) => (
                <div
                  key={bundle.id}
                  className={`relative bg-gradient-to-r from-purple-800/50 to-purple-900/50 rounded-2xl p-5 border-2 ${
                    bundle.popular ? 'border-yellow-500' : 'border-purple-700'
                  }`}
                >
                  {bundle.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-1">
                        ⭐ POPULAR
                      </Badge>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{bundle.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <Coins className="w-5 h-5 text-yellow-400" />
                        <span className="text-2xl font-bold text-white">{bundle.gifts}</span>
                        <span className="text-gray-400">coins</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <CircleDollarSign className="w-4 h-4 text-green-400" />
                          <span className="text-lg font-bold text-white">${bundle.price}</span>
                        </div>
                        <span className="text-gray-400 line-through text-sm">${bundle.originalPrice}</span>
                        <Badge className="bg-red-500 text-white">-{bundle.discount}%</Badge>
                      </div>
                    </div>

                    <Button
                      onClick={() => handlePurchaseBundle(bundle)}
                      className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold px-6 py-6 rounded-xl shadow-lg"
                    >
                      Buy Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'vip' && (
            <div className="px-4 py-6">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-8 text-center mb-6">
                <Crown className="w-16 h-16 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Become VIP Member</h3>
                <p className="text-white/90 mb-4">Unlock exclusive gifts and features</p>
                <Button className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-8 py-6 rounded-xl">
                  Upgrade to VIP
                </Button>
              </div>

              <div className="space-y-3">
                <h4 className="text-white font-bold text-lg">VIP Benefits:</h4>
                {[
                  'Exclusive luxury gifts',
                  'Priority customer support',
                  'Special VIP badge',
                  'Discounts on all gifts',
                  'Early access to new gifts',
                  'Custom gift effects',
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'lucky' && (
            <div className="px-4 py-6">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-center">
                <Sparkles className="w-16 h-16 text-white mx-auto mb-4 animate-pulse" />
                <h3 className="text-2xl font-bold text-white mb-2">Lucky Wheel</h3>
                <p className="text-white/90 mb-4">Spin to win amazing gifts!</p>
                <Button className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-8 py-6 rounded-xl">
                  Spin Now (50 coins)
                </Button>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <p className="text-white font-semibold">Grand Prize</p>
                  <p className="text-gray-400 text-sm">10,000 coins</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <Gift className="w-8 h-8 text-pink-400 mx-auto mb-2" />
                  <p className="text-white font-semibold">Mystery Gift</p>
                  <p className="text-gray-400 text-sm">Random reward</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Send Bar - Only show when gift selected */}
        {selectedGift && activeTab === 'gifts' && (
          <div className="bg-gradient-to-r from-purple-900 to-gray-900 border-t border-white/10 px-4 py-4 space-y-3">
            {/* Selected Gift Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-2xl">
                  {selectedGift.effect}
                </div>
                <div>
                  <p className="text-white font-semibold">{selectedGift.name}</p>
                  <div className="flex items-center gap-1">
                    {selectedGift.currency === 'coins' ? (
                      <Coins className="w-4 h-4 text-yellow-400" />
                    ) : (
                      <Diamond className="w-4 h-4 text-blue-400" />
                    )}
                    <span className="text-gray-300 text-sm">{selectedGift.price} each</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedGift(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Quantity & Send */}
            <div className="flex items-center gap-3">
              {/* Quantity Selector */}
              <div className="flex items-center gap-2 bg-white/10 rounded-full p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <Minus className="w-4 h-4 text-white" />
                </button>
                <span className="text-white font-bold px-4">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <Plus className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Send Button */}
              <Button
                onClick={handleSendGift}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-6 rounded-full shadow-lg text-base"
              >
                <Send className="w-5 h-5 mr-2" />
                Send ({selectedGift.price * quantity}{' '}
                {selectedGift.currency === 'coins' ? (
                  <Coins className="inline w-4 h-4 ml-1" />
                ) : (
                  <Diamond className="inline w-4 h-4 ml-1" />
                )})
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}