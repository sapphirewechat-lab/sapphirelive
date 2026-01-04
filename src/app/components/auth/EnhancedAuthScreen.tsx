import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Video, 
  MessageCircle, 
  Users, 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff,
  Smartphone,
  Download,
  X,
  Send,
  Shield,
  Crown
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../../../lib/supabase';
import { detectRoleFromEmail, TEST_ACCOUNTS, UserRole } from '../../utils/roleDetection';

interface EnhancedAuthScreenProps {
  onAuthSuccess: (user: any, session: any) => void;
}

const EnhancedAuthScreen: React.FC<EnhancedAuthScreenProps> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<'ios' | 'android'>('ios');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [sendingLink, setSendingLink] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    role: 'user'
  });

  // Popular country codes
  const countryCodes = [
    { code: '+1', country: 'US/CA', flag: '🇺🇸' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
    { code: '+91', country: 'India', flag: '🇮🇳' },
    { code: '+86', country: 'China', flag: '🇨🇳' },
    { code: '+81', country: 'Japan', flag: '🇯🇵' },
    { code: '+82', country: 'Korea', flag: '🇰🇷' },
    { code: '+65', country: 'Singapore', flag: '🇸🇬' },
    { code: '+61', country: 'Australia', flag: '🇦🇺' },
    { code: '+49', country: 'Germany', flag: '🇩🇪' },
    { code: '+33', country: 'France', flag: '🇫🇷' },
    { code: '+7', country: 'Russia', flag: '🇷🇺' },
    { code: '+55', country: 'Brazil', flag: '🇧🇷' },
    { code: '+52', country: 'Mexico', flag: '🇲🇽' },
    { code: '+34', country: 'Spain', flag: '🇪🇸' },
    { code: '+39', country: 'Italy', flag: '🇮🇹' },
    { code: '+971', country: 'UAE', flag: '🇦🇪' },
    { code: '+966', country: 'Saudi', flag: '🇸🇦' },
    { code: '+27', country: 'S. Africa', flag: '🇿🇦' },
    { code: '+234', country: 'Nigeria', flag: '🇳🇬' },
    { code: '+20', country: 'Egypt', flag: '🇪🇬' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Mock authentication for frontend-only demo
      const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // 🔐 AUTO-DETECT ROLE FROM EMAIL
      const detectedRole = detectRoleFromEmail(formData.email);
      
      // Show role detection notification
      const roleLabels = {
        admin: '👑 Mega Admin',
        agent: '⭐ Influencer',
        user: '👤 User'
      };
      
      toast.info(`Detected role: ${roleLabels[detectedRole as keyof typeof roleLabels]}`, {
        description: `Based on email: ${formData.email}`,
        duration: 3000
      });
      
      const mockUser = {
        id: userId,
        email: formData.email || 'demo@sapphirechat.com',
        name: formData.name || 'Demo User',
        role: detectedRole, // Use detected role instead of form role
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email || userId}`
      };

      const mockSession = {
        access_token: `mock_token_${userId}`,
        refresh_token: `mock_refresh_${userId}`,
        expires_in: 3600,
        user: mockUser
      };

      // Show success with role-specific message
      const appNames = {
        admin: 'Mega Admin Panel',
        agent: 'Influencer App',
        user: 'User App'
      };
      
      toast.success(
        isLogin ? `🎉 Welcome back to ${appNames[detectedRole]}!` : `🎊 Account created! Redirecting to ${appNames[detectedRole]}...`,
        { duration: 2000 }
      );
      
      // Store session in localStorage
      localStorage.setItem('sapphire_session', JSON.stringify(mockSession));
      localStorage.setItem('sapphire_user', JSON.stringify(mockUser));
      
      // Initialize sapphires balance for new users
      if (!localStorage.getItem(`sapphires_${userId}`)) {
        localStorage.setItem(`sapphires_${userId}`, '1000');
      }
      
      onAuthSuccess(mockUser, mockSession);

      /* Production code (currently disabled for frontend-only demo):
      const endpoint = isLogin ? 'signin' : 'signup';
      const url = `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/auth/${endpoint}`;
      
      const body = isLogin 
        ? { email: formData.email, password: formData.password }
        : { email: formData.email, password: formData.password, name: formData.name, role: formData.role };

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      toast.success(isLogin ? '🎉 Welcome back!' : '🎊 Account created successfully!');
      
      // Store session
      if (data.session) {
        localStorage.setItem('sapphire_session', JSON.stringify(data.session));
        localStorage.setItem('sapphire_user', JSON.stringify(data.user));
      }
      
      onAuthSuccess(data.user, data.session);
      */
    } catch (error: any) {
      console.error('Auth error:', error);
      toast.error(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Video, text: 'HD Video Calls', color: 'from-purple-500 to-pink-500' },
    { icon: MessageCircle, text: 'Real-time Chat', color: 'from-pink-500 to-red-500' },
    { icon: Users, text: 'Live Streaming', color: 'from-blue-500 to-purple-500' }
  ];

  const handleAppDownload = (platform: 'ios' | 'android') => {
    setSelectedPlatform(platform);
    setShowDownloadModal(true);
  };

  const handleSendDownloadLink = async () => {
    if (!phoneNumber || phoneNumber.length < 6) {
      toast.error('Please enter a valid phone number');
      return;
    }

    setSendingLink(true);

    try {
      // Send WhatsApp message with app download link
      const fullPhoneNumber = `${countryCode}${phoneNumber}`;
      
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-144dce42/whatsapp/send-app-link`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          phoneNumber: fullPhoneNumber,
          platform: selectedPlatform
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send WhatsApp message');
      }

      // If WhatsApp API is not configured, open WhatsApp Web
      if (data.method === 'web_url' && data.whatsappUrl) {
        window.open(data.whatsappUrl, '_blank');
        toast.success(`📱 Opening WhatsApp to send download link to ${fullPhoneNumber}!`);
      } else {
        toast.success(`✅ Download link sent via WhatsApp to ${fullPhoneNumber}!`);
      }
      
      setShowDownloadModal(false);
      setPhoneNumber('');
    } catch (error: any) {
      console.error('Error sending download link:', error);
      toast.error(error.message || 'Failed to send download link. Please try again.');
    } finally {
      setSendingLink(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 p-12 flex-col justify-between relative overflow-hidden"
      >
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 100 + 50,
                height: Math.random() * 100 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">Sapphire Live</h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-2xl text-white/90 mb-8"
          >
            Connect, Stream, and Earn
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex items-center gap-4 bg-white/10 backdrop-blur rounded-xl p-4"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg text-white/90">{feature.text}</span>
              </motion.div>
            ))}

            {/* Mobile App Download Section */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="pt-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <Smartphone className="w-5 h-5 text-white/90" />
                <h3 className="text-lg font-semibold text-white/90">Download Mobile App</h3>
              </div>
              <div className="space-y-3">
                {/* iOS Download Button */}
                <motion.button
                  onClick={() => handleAppDownload('ios')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-between bg-white/10 backdrop-blur hover:bg-white/20 transition-all rounded-xl p-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="text-xs text-white/70">Download on the</div>
                      <div className="text-sm font-semibold text-white">App Store</div>
                    </div>
                  </div>
                  <Download className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                </motion.button>

                {/* Android Download Button */}
                <motion.button
                  onClick={() => handleAppDownload('android')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-between bg-white/10 backdrop-blur hover:bg-white/20 transition-all rounded-xl p-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="text-xs text-white/70">Get it on</div>
                      <div className="text-sm font-semibold text-white">Google Play</div>
                    </div>
                  </div>
                  <Download className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                </motion.button>
              </div>
              
              <p className="text-xs text-white/60 mt-3 text-center">
                Available for Users, Influencers & Admins
              </p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="relative z-10 text-white/70"
        >
          © 2024 Sapphire Live. All rights reserved.
        </motion.div>
      </motion.div>

      {/* Right Side - Auth Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-screen overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md my-auto"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8">
            {/* Mobile Logo - Compact Single Line */}
            <div className="lg:hidden flex items-center justify-center gap-2.5 mb-6">
              <div className="w-10 h-10 flex-shrink-0 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent whitespace-nowrap">
                Sapphire Live
              </h1>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {isLogin ? 'Sign in to continue your journey' : 'Join the Sapphire community today'}
              </p>
            </div>

            {/* Tab Selector */}
            <div className="flex gap-2 mb-8 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                  isLogin 
                    ? 'bg-white dark:bg-gray-800 text-purple-600 shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                  !isLogin 
                    ? 'bg-white dark:bg-gray-800 text-purple-600 shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative mt-2">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="pl-10"
                        required={!isLogin}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="role">Sign up as</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, role: 'user' })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.role === 'user'
                            ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                            : 'border-gray-300 dark:border-gray-600 hover:border-purple-400'
                        }`}
                      >
                        <Users className={`w-6 h-6 mx-auto mb-2 ${formData.role === 'user' ? 'text-purple-600' : 'text-gray-400'}`} />
                        <div className={`text-sm font-semibold ${formData.role === 'user' ? 'text-purple-600' : 'text-gray-600 dark:text-gray-400'}`}>
                          User
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Connect & enjoy
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, role: 'agent' })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.role === 'agent'
                            ? 'border-pink-600 bg-pink-50 dark:bg-pink-900/20'
                            : 'border-gray-300 dark:border-gray-600 hover:border-pink-400'
                        }`}
                      >
                        <Video className={`w-6 h-6 mx-auto mb-2 ${formData.role === 'agent' ? 'text-pink-600' : 'text-gray-400'}`} />
                        <div className={`text-sm font-semibold ${formData.role === 'agent' ? 'text-pink-600' : 'text-gray-600 dark:text-gray-400'}`}>
                          Influencer
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Stream & earn
                        </div>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <div className="relative mt-2">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative mt-2">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10 pr-10"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-gray-600 dark:text-gray-400">Remember me</span>
                  </label>
                  <a href="#" className="text-purple-600 hover:text-purple-700">
                    Forgot password?
                  </a>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 rounded-xl font-semibold shadow-lg"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    Processing...
                  </div>
                ) : (
                  isLogin ? 'Sign In' : 'Create Account'
                )}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-purple-600 hover:text-purple-700 font-semibold"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </div>

            {/* Social Login - Placeholder */}
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white dark:bg-gray-800 text-gray-500">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <Button variant="outline" className="py-6">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </Button>
                <Button variant="outline" className="py-6">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </Button>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            By continuing, you agree to our{' '}
            <a href="#" className="text-purple-600 hover:underline">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-purple-600 hover:underline">Privacy Policy</a>
          </p>
        </motion.div>
      </div>

      {/* Download App Modal */}
      <AnimatePresence>
        {showDownloadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setShowDownloadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowDownloadModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mx-auto mb-4">
                  {selectedPlatform === 'ios' ? (
                    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                    </svg>
                  ) : (
                    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                    </svg>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-2">Download Sapphire Live</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Enter your mobile number to receive the download link via WhatsApp
                </p>
              </div>

              {/* Phone Number Input */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="country-code">Country Code</Label>
                  <select
                    id="country-code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full mt-2 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {countryCodes.map((country) => (
                      <option key={country.code} value={country.code} className="text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700">
                        {country.flag} {country.code} ({country.country})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="phone">Mobile Number</Label>
                  <div className="relative mt-2">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your mobile number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      className="pl-10"
                      maxLength={15}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    We'll send you a download link via WhatsApp
                  </p>
                </div>

                {/* Platform Badge */}
                <div className="flex items-center justify-center gap-2 py-2 px-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <Download className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                    {selectedPlatform === 'ios' ? 'iOS App Store' : 'Google Play Store'}
                  </span>
                </div>

                {/* Submit Button */}
                <Button
                  onClick={handleSendDownloadLink}
                  disabled={sendingLink || !phoneNumber}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 rounded-xl font-semibold shadow-lg"
                >
                  {sendingLink ? (
                    <div className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Sending Link...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" />
                      Send Download Link
                    </div>
                  )}
                </Button>

                {/* Alternative Option */}
                <div className="text-center pt-2">
                  <p className="text-sm text-gray-500">
                    Or download directly from{' '}
                    <a 
                      href={selectedPlatform === 'ios' 
                        ? 'https://apps.apple.com/app/sapphire-live' 
                        : 'https://play.google.com/store/apps/details?id=com.sapphirelive'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 hover:underline font-semibold"
                    >
                      {selectedPlatform === 'ios' ? 'App Store' : 'Google Play'}
                    </a>
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EnhancedAuthScreen;