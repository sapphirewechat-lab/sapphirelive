import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Crown, Gift, Palette, Package } from 'lucide-react';
import { TariffPlansMarketplace } from './marketplace/TariffPlansMarketplace';
import { GiftStoreMarketplace } from './marketplace/GiftStoreMarketplace';
import { SkinStoreMarketplace } from './marketplace/SkinStoreMarketplace';

export function MarketplaceManagement() {
  const [activeTab, setActiveTab] = useState('tariff-plans');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2 text-white">Marketplace Management</h2>
        <p className="text-gray-400">Manage tariff plans, virtual gifts, and cosmetic items</p>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full max-w-2xl">
          <TabsTrigger value="tariff-plans">
            <Crown className="w-4 h-4 mr-2" />
            Tariff Plans
          </TabsTrigger>
          <TabsTrigger value="gift-store">
            <Gift className="w-4 h-4 mr-2" />
            Gift Store
          </TabsTrigger>
          <TabsTrigger value="skin-store">
            <Palette className="w-4 h-4 mr-2" />
            Skin Store
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tariff-plans">
          <TariffPlansMarketplace />
        </TabsContent>

        <TabsContent value="gift-store">
          <GiftStoreMarketplace />
        </TabsContent>

        <TabsContent value="skin-store">
          <SkinStoreMarketplace />
        </TabsContent>
      </Tabs>
    </div>
  );
}