import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Globe, Search, Check, MapPin, TrendingUp, Shield } from 'lucide-react';
import { countryPricingService, Country } from '../services/countryPricing';
import { toast } from 'sonner';

interface CountrySelectorProps {
  onCountryChange?: (country: Country) => void;
}

export function CountrySelector({ onCountryChange }: CountrySelectorProps) {
  const [open, setOpen] = useState(false);
  const [currentCountry, setCurrentCountry] = useState<Country>(countryPricingService.getCurrentCountry());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<Country['region'] | 'all'>('all');

  useEffect(() => {
    // Auto-detect country on first load
    const detectCountry = async () => {
      const detected = await countryPricingService.detectCountry();
      setCurrentCountry(detected);
    };
    detectCountry();
  }, []);

  const regions: { id: Country['region'] | 'all'; name: string; icon: string }[] = [
    { id: 'all', name: 'All Regions', icon: '🌍' },
    { id: 'asia', name: 'Asia', icon: '🌏' },
    { id: 'europe', name: 'Europe', icon: '🇪🇺' },
    { id: 'north_america', name: 'North America', icon: '🌎' },
    { id: 'south_america', name: 'South America', icon: '🌎' },
    { id: 'middle_east', name: 'Middle East', icon: '🏜️' },
    { id: 'africa', name: 'Africa', icon: '🌍' },
    { id: 'oceania', name: 'Oceania', icon: '🏝️' },
  ];

  const getAllCountries = () => {
    let countries = countryPricingService.getAllCountries();
    
    // Filter by region
    if (selectedRegion !== 'all') {
      countries = countries.filter(c => c.region === selectedRegion);
    }
    
    // Filter by search query
    if (searchQuery) {
      countries = countries.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return countries;
  };

  const handleSelectCountry = (country: Country) => {
    countryPricingService.setCountry(country.code);
    setCurrentCountry(country);
    setOpen(false);
    onCountryChange?.(country);
    toast.success(`Region changed to ${country.flag} ${country.name}`);
  };

  const countries = getAllCountries();

  return (
    <>
      {/* Country Selector Button */}
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="gap-2 border-purple-500/30 hover:border-purple-500 hover:bg-purple-500/10"
      >
        <Globe className="w-4 h-4" />
        <span className="text-2xl">{currentCountry.flag}</span>
        <span className="hidden md:inline">{currentCountry.name}</span>
        <span className="md:hidden">{currentCountry.code}</span>
      </Button>

      {/* Country Selection Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 border-2 border-purple-500/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black flex items-center gap-2">
              <Globe className="w-6 h-6 text-purple-400" />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Select Your Region
              </span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Choose your country to see localized pricing and payment options
            </DialogDescription>
          </DialogHeader>

          {/* Current Country */}
          <Card className="border-2 border-green-500/50 bg-gradient-to-r from-green-900/20 to-emerald-900/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{currentCountry.flag}</div>
                  <div>
                    <p className="text-white font-bold">{currentCountry.name}</p>
                    <p className="text-sm text-gray-400 flex items-center gap-2">
                      <span>{currentCountry.currencySymbol} {currentCountry.currency}</span>
                      <span>•</span>
                      <span>Tax: {currentCountry.taxRate}%</span>
                    </p>
                  </div>
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                  <Check className="w-3 h-3 mr-1" />
                  Current
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Search and Filter */}
          <div className="space-y-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search countries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800/50 border-gray-700"
              />
            </div>

            {/* Region Filter */}
            <div className="flex flex-wrap gap-2">
              {regions.map(region => (
                <Button
                  key={region.id}
                  size="sm"
                  variant={selectedRegion === region.id ? 'default' : 'outline'}
                  onClick={() => setSelectedRegion(region.id)}
                  className={`
                    gap-1.5 text-xs h-8
                    ${selectedRegion === region.id 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600' 
                      : 'border-gray-700 hover:border-purple-500'}
                  `}
                >
                  <span className="text-sm">{region.icon}</span>
                  {region.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Countries Grid */}
          <div className="overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              <AnimatePresence mode="popLayout">
                {countries.map((country) => (
                  <motion.div
                    key={country.code}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card
                      className={`
                        cursor-pointer transition-all
                        ${country.code === currentCountry.code
                          ? 'border-2 border-green-500 bg-green-900/20'
                          : 'border border-gray-700 hover:border-purple-500 bg-gray-800/50 hover:bg-gray-800'}
                      `}
                      onClick={() => handleSelectCountry(country)}
                    >
                      <CardContent className="p-3 text-center">
                        <div className="text-3xl mb-2">{country.flag}</div>
                        <p className="text-white text-xs font-bold mb-1">{country.name}</p>
                        <div className="flex items-center justify-center gap-1 text-[10px] text-gray-400">
                          <span>{country.currencySymbol}</span>
                          <span>{country.currency}</span>
                        </div>
                        {country.code === currentCountry.code && (
                          <Badge className="mt-2 bg-green-500/20 text-green-400 border-green-500/50 text-[10px] h-4">
                            <Check className="w-2 h-2 mr-0.5" />
                            Active
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {countries.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <Globe className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No countries found</p>
                <p className="text-sm mt-1">Try a different search or region</p>
              </div>
            )}
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-700">
            <div className="text-center">
              <TrendingUp className="w-5 h-5 mx-auto mb-1 text-purple-400" />
              <p className="text-xs text-gray-400">Local Pricing</p>
            </div>
            <div className="text-center">
              <MapPin className="w-5 h-5 mx-auto mb-1 text-pink-400" />
              <p className="text-xs text-gray-400">Regional Methods</p>
            </div>
            <div className="text-center">
              <Shield className="w-5 h-5 mx-auto mb-1 text-cyan-400" />
              <p className="text-xs text-gray-400">Secure Payment</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
