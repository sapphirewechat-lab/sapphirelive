import { motion } from 'motion/react';
import { Users, Shuffle, Radio, Film, Gamepad2, MessageSquare, LucideIcon, Plus, LayoutDashboard, Power } from 'lucide-react';
import { useState } from 'react';
import { CreateContentModal } from './CreateContentModal';
import { toast } from 'sonner';

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface MobileBottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  userType: 'user' | 'influencer';
  onHostLiveClick?: () => void;
}

export function MobileBottomNav({ activeTab, onTabChange, userType, onHostLiveClick }: MobileBottomNavProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Different navigation items for users vs influencers
  const navItemsBeforePlus: NavItem[] = userType === 'user' 
    ? [
        { id: 'agents', label: 'Influencers', icon: Users },
        { id: 'random', label: 'Random', icon: Shuffle },
        { id: 'livestreams', label: 'Live', icon: Radio },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'clients', label: 'Clients', icon: Users },
        { id: 'availability', label: 'Activity', icon: Power },
      ];

  const navItemsAfterPlus: NavItem[] = userType === 'user'
    ? [
        { id: 'reels', label: 'Reels', icon: Film },
        { id: 'games', label: 'Games', icon: Gamepad2 },
        { id: 'messages', label: 'Messages', icon: MessageSquare },
      ]
    : [
        { id: 'reels', label: 'Reels', icon: Film },
        { id: 'games', label: 'Games', icon: Gamepad2 },
        { id: 'messages', label: 'Messages', icon: MessageSquare },
      ];

  const renderNavButton = (item: NavItem) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;

    return (
      <motion.button
        key={item.id}
        onClick={() => onTabChange(item.id)}
        className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-xl flex-1 transition-all ${
          isActive ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-transparent'
        }`}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={isActive ? {
            scale: [1, 1.2, 1],
          } : {}}
          transition={{
            duration: 0.3,
          }}
        >
          <Icon 
            className={`w-5 h-5 ${
              isActive ? 'text-white' : 'text-gray-400'
            }`}
          />
        </motion.div>
        <span
          className={`text-[10px] font-medium ${
            isActive ? 'text-white' : 'text-gray-400'
          }`}
        >
          {item.label}
        </span>
      </motion.button>
    );
  };

  const handleCamera = () => {
    setShowCreateModal(false);
    toast.success('Opening Camera...', {
      description: 'Capture your daily streak moment!',
      icon: '📸'
    });
    // In a real app, this would open the camera
  };

  const handleGoLive = () => {
    setShowCreateModal(false);
    if (onHostLiveClick) {
      onHostLiveClick();
    }
  };

  return (
    <>
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-40 bg-gray-900/95 backdrop-blur-lg border-t border-purple-500/30 md:hidden"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="flex items-center justify-between px-2 py-3 safe-area-bottom">
          {/* Nav items before + button - Takes left side */}
          <div className="flex items-center flex-1 justify-evenly">
            {navItemsBeforePlus.map(renderNavButton)}
          </div>

          {/* Create Content + Button - Centered */}
          <motion.button
            onClick={() => setShowCreateModal(true)}
            className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 shadow-lg mx-2"
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
          >
            <Plus className="w-7 h-7 text-white" />
          </motion.button>

          {/* Nav items after + button - Takes right side */}
          <div className="flex items-center flex-1 justify-evenly">
            {navItemsAfterPlus.map(renderNavButton)}
          </div>
        </div>
      </motion.div>

      {/* Create Content Modal */}
      <CreateContentModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCamera={handleCamera}
        onGoLive={handleGoLive}
      />
    </>
  );
}