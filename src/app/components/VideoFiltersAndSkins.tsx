import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Slider } from './ui/slider';
import {
  Wand2,
  Sparkles,
  Camera,
  Video,
  Sun,
  Star,
  Crown,
  Smile,
  Palette,
  Zap,
  X,
  Check,
  Image as ImageIcon,
  Settings,
  Sliders,
  EyeOff,
  Cloudy
} from 'lucide-react';
import { toast } from 'sonner';

interface VideoFiltersAndSkinsProps {
  onClose?: () => void;
  userType?: 'user' | 'influencer';
}

// Snapchat-style Filters
const SNAPCHAT_FILTERS = [
  { id: 'none', name: 'None', icon: '✨', effect: 'none', preview: 'Original' },
  { id: 'dog', name: 'Dog Face', icon: '🐶', effect: 'face-filter', preview: 'Puppy ears & nose' },
  { id: 'cat', name: 'Cat Face', icon: '🐱', effect: 'face-filter', preview: 'Kitty ears & whiskers' },
  { id: 'bunny', name: 'Bunny', icon: '🐰', effect: 'face-filter', preview: 'Bunny ears & nose' },
  { id: 'flower-crown', name: 'Flower Crown', icon: '🌸', effect: 'face-filter', preview: 'Beautiful flowers' },
  { id: 'heart-eyes', name: 'Heart Eyes', icon: '😍', effect: 'face-filter', preview: 'Heart-shaped eyes' },
  { id: 'rainbow', name: 'Rainbow Puke', icon: '🌈', effect: 'face-filter', preview: 'Rainbow from mouth' },
  { id: 'crown', name: 'Royal Crown', icon: '👑', effect: 'face-filter', preview: 'Golden crown' },
  { id: 'glasses', name: 'Glasses', icon: '🕶️', effect: 'face-filter', preview: 'Cool sunglasses' },
  { id: 'baby', name: 'Baby Face', icon: '👶', effect: 'face-filter', preview: 'Cute baby look' },
  { id: 'old', name: 'Old Age', icon: '👴', effect: 'face-filter', preview: 'Aged appearance' },
  { id: 'gender-swap', name: 'Gender Swap', icon: '🔄', effect: 'face-filter', preview: 'Gender change' }
];

// Beauty Filters
const BEAUTY_FILTERS = [
  { id: 'beauty-none', name: 'Off', level: 0, icon: EyeOff },
  { id: 'beauty-light', name: 'Light', level: 30, icon: Sun },
  { id: 'beauty-medium', name: 'Medium', level: 60, icon: Sparkles },
  { id: 'beauty-strong', name: 'Strong', level: 90, icon: Star }
];

// Color Filters (Instagram-style)
const COLOR_FILTERS = [
  { id: 'original', name: 'Original', gradient: 'from-gray-500 to-gray-600' },
  { id: 'vivid', name: 'Vivid', gradient: 'from-pink-500 to-purple-600' },
  { id: 'bright', name: 'Bright', gradient: 'from-yellow-400 to-orange-500' },
  { id: 'warm', name: 'Warm', gradient: 'from-orange-400 to-red-500' },
  { id: 'cool', name: 'Cool', gradient: 'from-blue-400 to-cyan-500' },
  { id: 'black-white', name: 'B&W', gradient: 'from-gray-800 to-gray-400' },
  { id: 'vintage', name: 'Vintage', gradient: 'from-amber-600 to-yellow-700' },
  { id: 'pink', name: 'Pink', gradient: 'from-pink-400 to-rose-500' },
  { id: 'blue', name: 'Blue', gradient: 'from-blue-500 to-indigo-600' },
  { id: 'green', name: 'Green', gradient: 'from-emerald-400 to-teal-500' },
  { id: 'sunset', name: 'Sunset', gradient: 'from-orange-500 to-pink-600' },
  { id: 'ocean', name: 'Ocean', gradient: 'from-cyan-500 to-blue-600' }
];

// Chamet-style Skins/Virtual Backgrounds
const VIRTUAL_SKINS = [
  { id: 'none', name: 'None', icon: '✨', preview: 'No Background' },
  { id: 'beach', name: 'Beach', icon: '🏖️', preview: 'Tropical beach' },
  { id: 'city', name: 'City Lights', icon: '🌃', preview: 'Night city skyline' },
  { id: 'nature', name: 'Nature', icon: '🌲', preview: 'Forest & trees' },
  { id: 'mountains', name: 'Mountains', icon: '⛰️', preview: 'Mountain peaks' },
  { id: 'space', name: 'Space', icon: '🌌', preview: 'Cosmic galaxy' },
  { id: 'abstract', name: 'Abstract', icon: '🎨', preview: 'Colorful patterns' },
  { id: 'luxury', name: 'Luxury', icon: '💎', preview: 'Elegant room' },
  { id: 'office', name: 'Office', icon: '🏢', preview: 'Professional office' },
  { id: 'party', name: 'Party', icon: '🎉', preview: 'Party vibes' },
  { id: 'hearts', name: 'Hearts', icon: '💕', preview: 'Floating hearts' },
  { id: 'stars', name: 'Stars', icon: '⭐', preview: 'Starry night' }
];

// Video Quality Settings (Instagram-like)
const VIDEO_QUALITY = [
  { id: 'auto', name: 'Auto', resolution: 'Adaptive', bitrate: 'Variable', icon: Zap },
  { id: 'low', name: 'Low', resolution: '360p', bitrate: '500 Kbps', icon: Cloudy },
  { id: 'medium', name: 'Medium', resolution: '480p', bitrate: '1 Mbps', icon: Settings },
  { id: 'high', name: 'High', resolution: '720p HD', bitrate: '2 Mbps', icon: Star },
  { id: 'ultra', name: 'Ultra', resolution: '1080p FHD', bitrate: '4 Mbps', icon: Crown }
];

export function VideoFiltersAndSkins({ onClose, userType = 'user' }: VideoFiltersAndSkinsProps) {
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [selectedBeauty, setSelectedBeauty] = useState('beauty-none');
  const [selectedColorFilter, setSelectedColorFilter] = useState('original');
  const [selectedSkin, setSelectedSkin] = useState('none');
  const [selectedQuality, setSelectedQuality] = useState('auto');
  
  // Advanced Beauty Settings
  const [beautyIntensity, setBeautyIntensity] = useState(50);
  const [skinSmooth, setSkinSmooth] = useState(50);
  const [faceSlim, setFaceSlim] = useState(0);
  const [eyeEnlarge, setEyeEnlarge] = useState(0);
  const [brightness, setBrightness] = useState(50);
  const [contrast, setContrast] = useState(50);
  const [saturation, setSaturation] = useState(50);

  const handleApplyFilter = (filterId: string) => {
    setSelectedFilter(filterId);
    const filter = SNAPCHAT_FILTERS.find(f => f.id === filterId);
    if (filter) {
      toast.success(`✨ ${filter.name} filter applied!`);
    }
  };

  const handleApplyBeauty = (beautyId: string) => {
    setSelectedBeauty(beautyId);
    const beauty = BEAUTY_FILTERS.find(b => b.id === beautyId);
    if (beauty) {
      toast.success(`💄 ${beauty.name} beauty mode activated!`);
    }
  };

  const handleApplyColorFilter = (filterId: string) => {
    setSelectedColorFilter(filterId);
    const filter = COLOR_FILTERS.find(f => f.id === filterId);
    if (filter) {
      toast.success(`🎨 ${filter.name} color filter applied!`);
    }
  };

  const handleApplySkin = (skinId: string) => {
    setSelectedSkin(skinId);
    const skin = VIRTUAL_SKINS.find(s => s.id === skinId);
    if (skin) {
      toast.success(`🖼️ ${skin.name} background applied!`);
    }
  };

  const handleSetQuality = (qualityId: string) => {
    setSelectedQuality(qualityId);
    const quality = VIDEO_QUALITY.find(q => q.id === qualityId);
    if (quality) {
      toast.success(`📹 Video quality set to ${quality.name} (${quality.resolution})`);
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 md:p-6 border-b border-purple-500/30 flex items-center justify-between bg-gray-900/95 backdrop-blur sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <Wand2 className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold text-white">Filters & Effects</h3>
            <p className="text-gray-400 text-xs md:text-sm">Enhance your video experience</p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="w-8 h-8 md:w-10 md:h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
          >
            <X className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        )}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="face-filters" className="flex-1 overflow-hidden flex flex-col">
        <TabsList className="grid w-full grid-cols-5 bg-gray-800/50 mx-4 md:mx-6 mt-4 h-auto">
          <TabsTrigger value="face-filters" className="flex flex-col md:flex-row items-center gap-1 py-2 text-xs md:text-sm">
            <Smile className="w-4 h-4" />
            <span className="hidden md:inline">Face</span>
          </TabsTrigger>
          <TabsTrigger value="beauty" className="flex flex-col md:flex-row items-center gap-1 py-2 text-xs md:text-sm">
            <Sparkles className="w-4 h-4" />
            <span className="hidden md:inline">Beauty</span>
          </TabsTrigger>
          <TabsTrigger value="color" className="flex flex-col md:flex-row items-center gap-1 py-2 text-xs md:text-sm">
            <Palette className="w-4 h-4" />
            <span className="hidden md:inline">Color</span>
          </TabsTrigger>
          <TabsTrigger value="backgrounds" className="flex flex-col md:flex-row items-center gap-1 py-2 text-xs md:text-sm">
            <ImageIcon className="w-4 h-4" />
            <span className="hidden md:inline">Skins</span>
          </TabsTrigger>
          <TabsTrigger value="quality" className="flex flex-col md:flex-row items-center gap-1 py-2 text-xs md:text-sm">
            <Video className="w-4 h-4" />
            <span className="hidden md:inline">Quality</span>
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {/* Face Filters (Snapchat-style) */}
          <TabsContent value="face-filters" className="mt-0">
            <div className="space-y-4">
              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Smile className="w-5 h-5 text-purple-400" />
                  Face Filters
                </h4>
                <p className="text-gray-400 text-sm mb-4">Transform your face with fun AR filters</p>
              </div>

              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {SNAPCHAT_FILTERS.map((filter) => (
                  <motion.button
                    key={filter.id}
                    onClick={() => handleApplyFilter(filter.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative p-3 rounded-xl border-2 transition-all ${
                      selectedFilter === filter.id
                        ? 'border-purple-500 bg-purple-500/20'
                        : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                    }`}
                  >
                    <div className="text-4xl mb-2">{filter.icon}</div>
                    <p className="text-white text-xs font-medium mb-1">{filter.name}</p>
                    <p className="text-gray-400 text-[10px]">{filter.preview}</p>
                    {selectedFilter === filter.id && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Beauty Filters */}
          <TabsContent value="beauty" className="mt-0">
            <div className="space-y-6">
              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  Beauty Enhancement
                </h4>
                <p className="text-gray-400 text-sm mb-4">Look your best with AI-powered beauty filters</p>
              </div>

              {/* Quick Beauty Presets */}
              <div>
                <label className="text-white text-sm font-medium mb-2 block">Quick Presets</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {BEAUTY_FILTERS.map((beauty) => {
                    const Icon = beauty.icon;
                    return (
                      <motion.button
                        key={beauty.id}
                        onClick={() => handleApplyBeauty(beauty.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          selectedBeauty === beauty.id
                            ? 'border-purple-500 bg-purple-500/20'
                            : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                        }`}
                      >
                        <Icon className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                        <p className="text-white text-sm font-medium">{beauty.name}</p>
                        {selectedBeauty === beauty.id && (
                          <Check className="w-4 h-4 text-green-500 mx-auto mt-2" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Advanced Beauty Controls */}
              <div className="space-y-4 bg-gray-800/30 p-4 rounded-xl border border-purple-500/20">
                <h5 className="text-white font-medium mb-3 flex items-center gap-2">
                  <Sliders className="w-4 h-4" />
                  Advanced Controls
                </h5>

                {/* Beauty Intensity */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-300 text-sm">Beauty Intensity</label>
                    <span className="text-purple-400 text-sm font-medium">{beautyIntensity}%</span>
                  </div>
                  <Slider
                    value={[beautyIntensity]}
                    onValueChange={(value) => setBeautyIntensity(value[0])}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Skin Smooth */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-300 text-sm">Skin Smoothing</label>
                    <span className="text-purple-400 text-sm font-medium">{skinSmooth}%</span>
                  </div>
                  <Slider
                    value={[skinSmooth]}
                    onValueChange={(value) => setSkinSmooth(value[0])}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Face Slim */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-300 text-sm">Face Slimming</label>
                    <span className="text-purple-400 text-sm font-medium">{faceSlim}%</span>
                  </div>
                  <Slider
                    value={[faceSlim]}
                    onValueChange={(value) => setFaceSlim(value[0])}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Eye Enlarge */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-300 text-sm">Eye Enlargement</label>
                    <span className="text-purple-400 text-sm font-medium">{eyeEnlarge}%</span>
                  </div>
                  <Slider
                    value={[eyeEnlarge]}
                    onValueChange={(value) => setEyeEnlarge(value[0])}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Color Filters */}
          <TabsContent value="color" className="mt-0">
            <div className="space-y-6">
              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-purple-400" />
                  Color Filters
                </h4>
                <p className="text-gray-400 text-sm mb-4">Instagram-style color grading</p>
              </div>

              {/* Color Filter Grid */}
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {COLOR_FILTERS.map((filter) => (
                  <motion.button
                    key={filter.id}
                    onClick={() => handleApplyColorFilter(filter.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative rounded-xl overflow-hidden border-2 transition-all ${
                      selectedColorFilter === filter.id
                        ? 'border-purple-500'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <div className={`h-20 bg-gradient-to-br ${filter.gradient}`} />
                    <div className="p-2 bg-gray-900">
                      <p className="text-white text-xs font-medium">{filter.name}</p>
                    </div>
                    {selectedColorFilter === filter.id && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Advanced Color Controls */}
              <div className="space-y-4 bg-gray-800/30 p-4 rounded-xl border border-purple-500/20">
                <h5 className="text-white font-medium mb-3">Fine-tune Colors</h5>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-300 text-sm flex items-center gap-2">
                      <Sun className="w-4 h-4" />
                      Brightness
                    </label>
                    <span className="text-purple-400 text-sm font-medium">{brightness}%</span>
                  </div>
                  <Slider
                    value={[brightness]}
                    onValueChange={(value) => setBrightness(value[0])}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-300 text-sm flex items-center gap-2">
                      <Sliders className="w-4 h-4" />
                      Contrast
                    </label>
                    <span className="text-purple-400 text-sm font-medium">{contrast}%</span>
                  </div>
                  <Slider
                    value={[contrast]}
                    onValueChange={(value) => setContrast(value[0])}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-300 text-sm flex items-center gap-2">
                      <Palette className="w-4 h-4" />
                      Saturation
                    </label>
                    <span className="text-purple-400 text-sm font-medium">{saturation}%</span>
                  </div>
                  <Slider
                    value={[saturation]}
                    onValueChange={(value) => setSaturation(value[0])}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Virtual Backgrounds/Skins */}
          <TabsContent value="backgrounds" className="mt-0">
            <div className="space-y-4">
              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-purple-400" />
                  Virtual Backgrounds
                </h4>
                <p className="text-gray-400 text-sm mb-4">Chamet-style immersive backgrounds</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {VIRTUAL_SKINS.map((skin) => (
                  <motion.button
                    key={skin.id}
                    onClick={() => handleApplySkin(skin.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative p-4 rounded-xl border-2 transition-all ${
                      selectedSkin === skin.id
                        ? 'border-purple-500 bg-purple-500/20'
                        : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                    }`}
                  >
                    <div className="text-5xl mb-3">{skin.icon}</div>
                    <p className="text-white text-sm font-medium mb-1">{skin.name}</p>
                    <p className="text-gray-400 text-xs">{skin.preview}</p>
                    {selectedSkin === skin.id && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Video Quality */}
          <TabsContent value="quality" className="mt-0">
            <div className="space-y-4">
              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Video className="w-5 h-5 text-purple-400" />
                  Video Quality
                </h4>
                <p className="text-gray-400 text-sm mb-4">Instagram-level streaming quality</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {VIDEO_QUALITY.map((quality) => {
                  const Icon = quality.icon;
                  return (
                    <motion.button
                      key={quality.id}
                      onClick={() => handleSetQuality(quality.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-5 rounded-xl border-2 transition-all text-left ${
                        selectedQuality === quality.id
                          ? 'border-purple-500 bg-purple-500/20'
                          : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <Icon className={`w-8 h-8 ${
                          selectedQuality === quality.id ? 'text-purple-400' : 'text-gray-400'
                        }`} />
                        {selectedQuality === quality.id && (
                          <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <h5 className="text-white font-bold text-lg mb-1">{quality.name}</h5>
                      <p className="text-purple-400 text-sm font-medium mb-1">{quality.resolution}</p>
                      <p className="text-gray-400 text-xs">{quality.bitrate}</p>
                    </motion.button>
                  );
                })}
              </div>

              {/* Quality Info */}
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-white font-medium mb-1">Auto Quality</h5>
                    <p className="text-gray-300 text-sm">
                      Automatically adjusts video quality based on your internet connection for the best experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>

      {/* Footer Actions */}
      <div className="p-4 md:p-6 border-t border-purple-500/30 bg-gray-900/95 backdrop-blur flex gap-3">
        <Button
          onClick={() => {
            setSelectedFilter('none');
            setSelectedBeauty('beauty-none');
            setSelectedColorFilter('original');
            setSelectedSkin('none');
            setSelectedQuality('auto');
            setBeautyIntensity(50);
            setSkinSmooth(50);
            setFaceSlim(0);
            setEyeEnlarge(0);
            setBrightness(50);
            setContrast(50);
            setSaturation(50);
            toast.success('All filters reset!');
          }}
          variant="outline"
          className="flex-1 border-gray-700 text-white hover:bg-white/10"
        >
          Reset All
        </Button>
        <Button
          onClick={() => {
            toast.success('✨ Filters applied successfully!');
            if (onClose) onClose();
          }}
          className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
        >
          <Check className="w-4 h-4 mr-2" />
          Apply
        </Button>
      </div>
    </div>
  );
}