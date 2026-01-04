import { motion } from 'motion/react';
import { Gem, Plus, Gift, UserCircle, Store, ArrowRight, LogOut, User, Wallet } from 'lucide-react';
import { useCredits } from '../contexts/CreditsContext';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface TopRightHeaderProps {
  onSapphiresClick: () => void;
  onGiftStoreClick?: () => void;
  onProfileClick?: () => void;
  onLogout?: () => void;
  showGiftStore?: boolean;
  showProfile?: boolean;
  userRole?: 'user' | 'agent' | 'influencer' | 'admin';
  user?: {
    name: string;
    email?: string;
    avatar?: string;
  };
  wrapInContainer?: boolean;
}

export function TopRightHeader({ 
  onSapphiresClick, 
  onGiftStoreClick,
  onProfileClick,
  onLogout,
  showGiftStore = true,
  showProfile = true,
  userRole = 'user',
  user,
  wrapInContainer = true
}: TopRightHeaderProps) {
  const { credits } = useCredits();

  // Determine if user is influencer/agent
  const isInfluencer = userRole === 'agent' || userRole === 'influencer';

  const content = (
    <>
      {/* Sapphires Balance - Different display for influencers */}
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

      {/* Gift Store Icon - Between Sapphires and Profile */}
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
              scale: [1, 1.1, 1.1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            <Store className="w-5 h-5 md:w-6 md:h-6" />
          </motion.div>
        </motion.button>
      )}

      {/* Profile Dropdown */}
      {showProfile && user && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <motion.button
              className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full shadow-xl hover:shadow-2xl transition-all bg-gradient-to-r from-purple-600 to-pink-600 p-0.5"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Avatar className="w-full h-full border-2 border-white/20">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="bg-gray-800 text-white text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </motion.button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-gray-800 border-purple-500/30 text-white">
            <DropdownMenuLabel className="text-gray-300">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none text-white">{user.name}</p>
                {user.email && <p className="text-xs leading-none text-gray-400">{user.email}</p>}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-purple-500/30" />
            {onProfileClick && (
              <DropdownMenuItem 
                onClick={onProfileClick}
                className="cursor-pointer hover:bg-purple-600/20 focus:bg-purple-600/20 text-white"
              >
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
            )}
            {onLogout && (
              <DropdownMenuItem 
                onClick={onLogout}
                className="cursor-pointer hover:bg-red-600/20 focus:bg-red-600/20 text-red-400"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </>
  );

  if (wrapInContainer) {
    return (
      <div className="fixed top-2 right-2 md:top-4 md:right-4 z-30 flex items-center gap-2 max-w-[calc(100vw-1rem)]">
        {content}
      </div>
    );
  }

  return content;
}