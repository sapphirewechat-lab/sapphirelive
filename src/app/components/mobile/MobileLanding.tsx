/**
 * 📱 MOBILE LANDING PAGE
 * Chamet-style landing page optimized for mobile devices
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Video, Sparkles, Gift, Users, Zap, Crown, 
  Heart, Star, TrendingUp, MessageCircle 
} from 'lucide-react';
import { Button } from '../ui/button';
import { useResponsive } from '../../hooks/useResponsive';
import { useColors } from '../../hooks/useColors';
import { 
  ResponsiveDisplayText, 
  ResponsiveHeading, 
  ResponsiveBodyText 
} from '../typography/ResponsiveText';

export function MobileLanding() {
  const { isMobile } = useResponsive();
  const colors = useColors();

  return (
    <div 
      className="min-h-screen flex flex-col overflow-auto"
      style={{
        background: `linear-gradient(180deg, ${colors.primary[950]} 0%, ${colors.secondary[950]} 50%, ${colors.primary[950]} 100%)`
      }}
    >
      {/* Hero Section */}
      <div className="flex-shrink-0 p-6 pt-12 text-center relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{ background: colors.primary[500] }}
            animate={{
              x: ['-50%', '50%', '-50%'],
              y: ['-50%', '50%', '-50%'],
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          <motion.div
            className="absolute right-0 bottom-0 w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{ background: colors.secondary[500] }}
            animate={{
              x: ['50%', '-50%', '50%'],
              y: ['50%', '-50%', '50%'],
            }}
            transition={{ duration: 25, repeat: Infinity }}
          />
        </div>

        {/* Logo */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 relative z-10"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 mb-4 shadow-2xl">
            <Video className="w-10 h-10 text-white" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative z-10"
        >
          <ResponsiveDisplayText size="lg" gradient glow animate>
            SAPPHIRE LIVE
          </ResponsiveDisplayText>
          <ResponsiveBodyText 
            variant="large" 
            muted 
            align="center"
            className="mt-4 max-w-md mx-auto"
          >
            Connect with influencers worldwide through live video calls, streams, and interactive games
          </ResponsiveBodyText>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex justify-center gap-6 mt-8 relative z-10"
        >
          {[
            { value: '10M+', label: 'Users' },
            { value: '50K+', label: 'Influencers' },
            { value: '24/7', label: 'Live' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <ResponsiveHeading level={4} gradient>
                {stat.value}
              </ResponsiveHeading>
              <ResponsiveBodyText variant="small" muted>
                {stat.label}
              </ResponsiveBodyText>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Features */}
      <div className="flex-1 p-6 space-y-4 relative z-10">
        <ResponsiveHeading level={4} gradient={false} color="text-white" className="mb-4">
          ✨ What You Get
        </ResponsiveHeading>

        {[
          {
            icon: Video,
            title: 'Live Video Calls',
            description: 'Connect face-to-face with your favorite influencers',
            gradient: 'from-purple-600 to-purple-700'
          },
          {
            icon: Users,
            title: 'Live Streaming',
            description: 'Watch or host live streams with thousands of viewers',
            gradient: 'from-pink-600 to-pink-700'
          },
          {
            icon: Zap,
            title: 'Interactive Games',
            description: 'Play games, win prizes, and earn Sapphires',
            gradient: 'from-purple-600 to-pink-600'
          },
          {
            icon: Gift,
            title: 'Send Gifts',
            description: 'Show appreciation with beautiful virtual gifts',
            gradient: 'from-orange-600 to-yellow-600'
          },
          {
            icon: Crown,
            title: 'VIP Benefits',
            description: 'Unlock exclusive features and priority access',
            gradient: 'from-yellow-600 to-orange-600'
          },
          {
            icon: MessageCircle,
            title: 'Real-time Chat',
            description: 'Chat instantly with anyone, anywhere',
            gradient: 'from-blue-600 to-purple-600'
          }
        ].map((feature, index) => (
          <motion.div
            key={index}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 * index, duration: 0.3 }}
            className="flex items-start gap-4 p-4 rounded-2xl border"
            style={{
              background: colors.rgba(colors.surface.card, 0.5),
              borderColor: colors.border.medium
            }}
          >
            <div 
              className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${feature.gradient}`}
            >
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <ResponsiveHeading level={5} gradient={false} color="text-white">
                {feature.title}
              </ResponsiveHeading>
              <ResponsiveBodyText variant="small" muted className="mt-1">
                {feature.description}
              </ResponsiveBodyText>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA Buttons - Fixed at Bottom */}
      <div 
        className="sticky bottom-0 left-0 right-0 p-6 border-t backdrop-blur-xl z-20"
        style={{
          background: colors.rgba(colors.background.primary, 0.95),
          borderColor: colors.border.medium
        }}
      >
        <div className="space-y-3">
          <Link to="/login">
            <Button 
              className="w-full h-14 text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Get Started
            </Button>
          </Link>
          <Link to="/signup">
            <Button 
              variant="outline" 
              className="w-full h-14 text-lg border-2"
              style={{
                borderColor: colors.border.strong,
                background: colors.rgba(colors.surface.elevated, 0.3)
              }}
            >
              Create Account
            </Button>
          </Link>
        </div>

        {/* Social Proof */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 border-2"
                style={{ borderColor: colors.background.primary }}
              />
            ))}
          </div>
          <ResponsiveBodyText variant="small" muted>
            Join 10M+ users worldwide
          </ResponsiveBodyText>
        </div>
      </div>
    </div>
  );
}
