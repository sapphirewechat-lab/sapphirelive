import { motion } from 'motion/react';
import { 
  Gem, 
  Plus, 
  Gift, 
  UserCircle, 
  Store, 
  ArrowRight, 
  LogOut, 
  User, 
  Wallet,
  Paintbrush,
  UserPlus,
  Settings,
  Crown
} from 'lucide-react';
import { useCredits } from '../contexts/CreditsContext';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useState, useEffect, useRef } from 'react';

interface EnhancedTopRightHeaderProps {
  onSapphiresClick: () => void;
  onGiftStoreClick?: () => void;
  onProfileClick?: () => void;
  onSkinMarketplaceClick?: () => void;
  onFriendsClick?: () => void;
  onLogout?: () => void;
  showGiftStore?: boolean;
  showProfile?: boolean;
  showSkinMarketplace?: boolean;
  showFriends?: boolean;
  userRole?: 'user' | 'agent' | 'influencer' | 'admin';
  user?: {
    name: string;
    email?: string;
    avatar?: string;
  };
  wrapInContainer?: boolean;
}

export function EnhancedTopRightHeader({ 
  onSapphiresClick, 
  onGiftStoreClick,
  onProfileClick,
  onSkinMarketplaceClick,
  onFriendsClick,
  onLogout,
  showGiftStore = true,
  showProfile = true,
  showSkinMarketplace = true,
  showFriends = true,
  userRole = 'user',
  user,
  wrapInContainer = true
}: EnhancedTopRightHeaderProps) {
  const { credits } = useCredits();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Determine if user is influencer/agent
  const isInfluencer = userRole === 'agent' || userRole === 'influencer';

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    };

    if (showProfileDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileDropdown]);

  const handleProfileClick = () => {
    // Toggle dropdown on all screen sizes
    setShowProfileDropdown(!showProfileDropdown);
  };

  const handleLogoutClick = () => {
    setShowProfileDropdown(false);
    if (onLogout) {
      onLogout();
    }
  };

  const content = (
    <>
      {/* Sapphires Balance - Different behavior for users vs influencers */}
      {isInfluencer ? (
        // Influencers: Show earnings display (non-clickable)
        <motion.div
          className="flex items-center gap-1.5 md:gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full shadow-xl relative"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          title="Total Sapphires Earned"
        >
          {/* Animated Background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 rounded-full opacity-50"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />

          {/* Content */}
          <div className="relative flex items-center gap-1.5 md:gap-2">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              <Wallet className="w-4 h-4 md:w-5 md:h-5 text-yellow-300" />
            </motion.div>
            <div className="flex flex-col items-start">
              <span className="text-xs text-green-100 leading-tight">Total Earned</span>
              <span className="font-bold text-sm md:text-lg leading-tight">{credits.toLocaleString()}</span>
            </div>
            <Gem className="w-4 h-4 md:w-5 md:h-5 text-yellow-300" />
          </div>
        </motion.div>
      ) : (
        // Regular users: Show purchase button (clickable)
        <motion.button
          onClick={onSapphiresClick}
          className="flex items-center gap-1.5 md:gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full shadow-xl hover:shadow-2xl transition-all group relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Purchase Sapphires"
        >
          {/* Animated Background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />

          {/* Content */}
          <div className="relative flex items-center gap-1.5 md:gap-2">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              <Gem className="w-4 h-4 md:w-5 md:h-5 text-yellow-300" />
            </motion.div>
            <span className="font-bold text-sm md:text-lg">{credits.toLocaleString()}</span>
            <motion.div
              className="w-5 h-5 md:w-6 md:h-6 bg-white/20 rounded-full flex items-center justify-center"
              whileHover={{ x: 3 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
            </motion.div>
          </div>
        </motion.button>
      )}

      {/* Skin Marketplace Icon - Next to Sapphires */}
      {showSkinMarketplace && onSkinMarketplaceClick && (
        <motion.button
          onClick={onSkinMarketplaceClick}
          className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-xl hover:shadow-2xl transition-all group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title="Skin Marketplace"
        >
          <motion.div
            animate={{
              rotate: [0, -5, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            <Paintbrush className="w-5 h-5 md:w-6 md:h-6" />
          </motion.div>
        </motion.button>
      )}

      {/* Gift Store Icon */}
      {showGiftStore && onGiftStoreClick && (
        <motion.button
          onClick={onGiftStoreClick}
          className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full shadow-xl hover:shadow-2xl transition-all group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title="Gift Store"
        >
          <motion.div
            animate={{
              rotate: [0, -10, 10, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            <Gift className="w-5 h-5 md:w-6 md:h-6" />
          </motion.div>
        </motion.button>
      )}

      {/* Profile Icon with Dropdown */}
      {showProfile && user && (onProfileClick || onLogout) && (
        <div className="relative" ref={dropdownRef}>
          <motion.button
            onClick={handleProfileClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="group"
            title="Profile"
          >
            <Avatar className="w-10 h-10 md:w-12 md:h-12 border-2 border-purple-500 group-hover:border-pink-500 transition-colors shadow-xl">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </motion.button>

          {/* Dropdown Menu - Shows on all screen sizes */}
          {showProfileDropdown && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute top-12 right-0 bg-white shadow-2xl rounded-xl overflow-hidden z-50 w-56 border border-gray-200"
            >
              {/* User Info Header */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-white shadow-lg">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="bg-white text-purple-600 font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm truncate">{user.name}</p>
                    {user.email && (
                      <p className="text-purple-100 text-xs truncate">{user.email}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-1">
                {onProfileClick && (
                  <button
                    onClick={() => {
                      setShowProfileDropdown(false);
                      onProfileClick();
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 transition-colors"
                  >
                    <User className="w-4 h-4 text-purple-600" />
                    <span>View Profile</span>
                  </button>
                )}

                {userRole === 'admin' && (
                  <button
                    onClick={() => {
                      setShowProfileDropdown(false);
                      // Handle settings click
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-purple-600" />
                    <span>Settings</span>
                  </button>
                )}

                {isInfluencer && (
                  <button
                    onClick={() => {
                      setShowProfileDropdown(false);
                      onSapphiresClick(); // Opens earnings/withdrawal
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 transition-colors"
                  >
                    <Wallet className="w-4 h-4 text-green-600" />
                    <span>Withdraw Earnings</span>
                  </button>
                )}

                {/* Divider */}
                <div className="border-t border-gray-200 my-1"></div>

                {/* Logout */}
                {onLogout && (
                  <button
                    onClick={handleLogoutClick}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="font-medium">Logout</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </div>
      )}
    </>
  );

  if (wrapInContainer) {
    return (
      <div className="fixed top-2 right-2 md:top-4 md:right-4 z-30 flex items-center gap-2 md:gap-3 max-w-[calc(100vw-1rem)]">
        {content}
      </div>
    );
  }

  return content;
}