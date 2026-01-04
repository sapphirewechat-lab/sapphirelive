import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Gift, 
  Heart, 
  Star, 
  Crown, 
  Sparkles, 
  Flower2,
  Coffee,
  Cake,
  Diamond,
  Search
} from 'lucide-react';

const gifts = [
  { id: 1, name: 'Heart', icon: Heart, price: 2.99, color: 'text-red-500', popular: true },
  { id: 2, name: 'Star', icon: Star, price: 1.99, color: 'text-yellow-500' },
  { id: 3, name: 'Crown', icon: Crown, price: 9.99, color: 'text-purple-500', premium: true },
  { id: 4, name: 'Sparkle', icon: Sparkles, price: 3.99, color: 'text-blue-500' },
  { id: 5, name: 'Rose', icon: Flower2, price: 4.99, color: 'text-pink-500', popular: true },
  { id: 6, name: 'Coffee', icon: Coffee, price: 2.99, color: 'text-orange-500' },
  { id: 7, name: 'Cake', icon: Cake, price: 5.99, color: 'text-pink-500' },
  { id: 8, name: 'Diamond', icon: Diamond, price: 19.99, color: 'text-cyan-500', premium: true },
  { id: 9, name: 'Super Heart', icon: Heart, price: 14.99, color: 'text-red-600', premium: true },
  { id: 10, name: 'Golden Star', icon: Star, price: 12.99, color: 'text-yellow-600', premium: true },
  { id: 11, name: 'Royal Crown', icon: Crown, price: 29.99, color: 'text-purple-600', premium: true },
  { id: 12, name: 'Magic Sparkle', icon: Sparkles, price: 8.99, color: 'text-indigo-500' }
];

export function GiftStore() {
  const [selectedGift, setSelectedGift] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'popular' | 'premium'>('all');

  const filteredGifts = gifts.filter((gift) => {
    const matchesSearch = gift.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'popular' ? gift.popular :
      filter === 'premium' ? gift.premium : false;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">Gift Store</h2>
        <p className="text-gray-600">Send virtual gifts to your favorite agents</p>
      </div>

      {/* Filter Bar */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search gifts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex space-x-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
              >
                All Gifts
              </Button>
              <Button
                variant={filter === 'popular' ? 'default' : 'outline'}
                onClick={() => setFilter('popular')}
              >
                Popular
              </Button>
              <Button
                variant={filter === 'premium' ? 'default' : 'outline'}
                onClick={() => setFilter('premium')}
              >
                Premium
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gift Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
        {filteredGifts.map((gift) => {
          const Icon = gift.icon;
          return (
            <Card
              key={gift.id}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selectedGift === gift.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedGift(gift.id)}
            >
              <CardContent className="p-6 text-center">
                <div className="relative mb-4">
                  <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center ${
                    gift.premium ? 'ring-4 ring-yellow-400' : ''
                  }`}>
                    <Icon className={`w-10 h-10 ${gift.color}`} />
                  </div>
                  {gift.popular && (
                    <Badge className="absolute -top-2 -right-2 bg-orange-500">
                      Popular
                    </Badge>
                  )}
                  {gift.premium && (
                    <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500">
                      Premium
                    </Badge>
                  )}
                </div>
                <h3 className="font-semibold mb-2">{gift.name}</h3>
                <p className="text-2xl font-bold text-blue-600">${gift.price}</p>
                <Button className="w-full mt-3" size="sm">
                  <Gift className="w-4 h-4 mr-2" />
                  Send Gift
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Gift Packages */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">Special Gift Packages</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Gift className="w-5 h-5 mr-2 text-purple-600" />
                Starter Pack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <p className="text-3xl font-bold text-purple-600">$9.99</p>
                <p className="text-sm text-gray-600">5 Random Gifts</p>
              </div>
              <ul className="space-y-2 mb-4">
                <li className="text-sm flex items-center">
                  <Star className="w-4 h-4 mr-2 text-yellow-500" />
                  Save 20%
                </li>
                <li className="text-sm flex items-center">
                  <Heart className="w-4 h-4 mr-2 text-red-500" />
                  Popular choices
                </li>
              </ul>
              <Button className="w-full">Buy Package</Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-200 relative overflow-hidden">
            <div className="absolute top-2 right-2">
              <Badge className="bg-blue-600">Best Value</Badge>
            </div>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Crown className="w-5 h-5 mr-2 text-blue-600" />
                Premium Pack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <p className="text-3xl font-bold text-blue-600">$24.99</p>
                <p className="text-sm text-gray-600">15 Random Gifts</p>
              </div>
              <ul className="space-y-2 mb-4">
                <li className="text-sm flex items-center">
                  <Star className="w-4 h-4 mr-2 text-yellow-500" />
                  Save 35%
                </li>
                <li className="text-sm flex items-center">
                  <Diamond className="w-4 h-4 mr-2 text-cyan-500" />
                  Includes premium gifts
                </li>
                <li className="text-sm flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                  Bonus surprises
                </li>
              </ul>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">Buy Package</Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Diamond className="w-5 h-5 mr-2 text-yellow-600" />
                VIP Pack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <p className="text-3xl font-bold text-yellow-600">$49.99</p>
                <p className="text-sm text-gray-600">40 Random Gifts</p>
              </div>
              <ul className="space-y-2 mb-4">
                <li className="text-sm flex items-center">
                  <Star className="w-4 h-4 mr-2 text-yellow-500" />
                  Save 50%
                </li>
                <li className="text-sm flex items-center">
                  <Crown className="w-4 h-4 mr-2 text-purple-500" />
                  Exclusive VIP gifts
                </li>
                <li className="text-sm flex items-center">
                  <Heart className="w-4 h-4 mr-2 text-red-500" />
                  Priority delivery
                </li>
                <li className="text-sm flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-blue-500" />
                  Special animations
                </li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700">
                Buy Package
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Gifts Sent */}
      <Card>
        <CardHeader>
          <CardTitle>Recently Sent Gifts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { agent: 'Sarah Johnson', gift: 'Crown', amount: 9.99, time: '2 hours ago' },
              { agent: 'Mike Chen', gift: 'Rose', amount: 4.99, time: '1 day ago' },
              { agent: 'Emma Wilson', gift: 'Heart', amount: 2.99, time: '2 days ago' }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                    <Gift className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">{item.gift} to {item.agent}</p>
                    <p className="text-sm text-gray-600">{item.time}</p>
                  </div>
                </div>
                <p className="font-bold text-purple-600">${item.amount}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}