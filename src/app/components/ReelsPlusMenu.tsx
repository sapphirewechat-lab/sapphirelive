import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  X, 
  Video, 
  Image, 
  Camera, 
  Music, 
  Sparkles,
  Upload,
  Film,
  Mic,
  FileVideo,
  Palette
} from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { toast } from 'sonner';

interface MenuOption {
  id: string;
  label: string;
  icon: any;
  color: string;
  description: string;
}

const MENU_OPTIONS: MenuOption[] = [
  {
    id: 'create-reel',
    label: 'Create Reel',
    icon: FileVideo,
    color: 'from-purple-500 to-pink-500',
    description: 'Record or upload a short video'
  },
  {
    id: 'go-live',
    label: 'Go Live',
    icon: Video,
    color: 'from-red-500 to-pink-500',
    description: 'Start a live stream'
  },
  {
    id: 'upload-photo',
    label: 'Upload Photo',
    icon: Image,
    color: 'from-blue-500 to-cyan-500',
    description: 'Share a photo moment'
  },
  {
    id: 'story',
    label: 'Create Story',
    icon: Sparkles,
    color: 'from-yellow-500 to-orange-500',
    description: 'Share a 24h story'
  },
  {
    id: 'voice-note',
    label: 'Voice Message',
    icon: Mic,
    color: 'from-green-500 to-emerald-500',
    description: 'Record a voice note'
  },
  {
    id: 'design',
    label: 'Design Post',
    icon: Palette,
    color: 'from-indigo-500 to-purple-500',
    description: 'Create with templates'
  }
];

export function ReelsPlusMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOptionClick = (option: MenuOption) => {
    toast.info(`${option.label} feature coming soon!`);
    setIsOpen(false);
  };

  return (
    <>
      {/* Plus Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-xl flex items-center justify-center"
          animate={{
            rotate: isOpen ? 45 : 0,
          }}
          transition={{ duration: 0.2 }}
        >
          <Plus className="w-6 h-6 md:w-7 md:h-7 text-white" />
        </motion.div>
      </motion.button>

      {/* Mega Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />

            {/* Menu Card */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-16 md:top-20 right-4 md:right-8 z-[101] max-h-[80vh] overflow-y-auto"
            >
              <Card className="w-80 md:w-[28rem] border-2 border-purple-500/30 bg-gray-900/95 backdrop-blur-xl shadow-2xl">
                <CardContent className="p-4 md:p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-500/20">
                    <h3 className="text-lg md:text-xl font-bold text-white">Create</h3>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>

                  {/* Options Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {MENU_OPTIONS.map((option) => {
                      const Icon = option.icon;
                      return (
                        <motion.button
                          key={option.id}
                          onClick={() => handleOptionClick(option)}
                          className="relative group rounded-xl overflow-hidden"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="bg-gray-800 hover:bg-gray-750 transition-colors p-4 flex flex-col items-center gap-2 rounded-xl border border-gray-700 hover:border-purple-500/50">
                            {/* Icon with gradient background */}
                            <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-r ${option.color} flex items-center justify-center shadow-lg`}>
                              <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                            </div>
                            
                            {/* Label */}
                            <div className="text-center">
                              <p className="text-sm font-semibold text-white mb-0.5">
                                {option.label}
                              </p>
                              <p className="text-xs text-gray-400 line-clamp-2">
                                {option.description}
                              </p>
                            </div>
                          </div>

                          {/* Hover gradient overlay */}
                          <div className={`absolute inset-0 bg-gradient-to-r ${option.color} opacity-0 group-hover:opacity-10 transition-opacity rounded-xl pointer-events-none`} />
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Quick Tips */}
                  <div className="mt-4 pt-3 border-t border-purple-500/20">
                    <p className="text-xs text-gray-400 text-center">
                      <Sparkles className="w-3 h-3 inline mr-1" />
                      Share your talent with millions of users
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}