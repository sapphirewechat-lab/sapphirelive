/**
 * 📱 MOBILE LOGIN PAGE
 * Chamet-style login optimized for mobile devices
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Eye, EyeOff, Mail, Lock, Phone,
  User, Sparkles, Facebook, Chrome, Apple
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useResponsive } from '../../hooks/useResponsive';
import { useColors } from '../../hooks/useColors';
import { 
  ResponsiveHeading, 
  ResponsiveBodyText,
  ResponsiveCaption 
} from '../typography/ResponsiveText';
import { ResponsiveCard, ResponsiveDivider } from '../responsive/ResponsiveAdminWrapper';
import { toast } from 'sonner';

export function MobileLogin() {
  const navigate = useNavigate();
  const { isMobile } = useResponsive();
  const colors = useColors();
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [credentials, setCredentials] = useState({
    email: '',
    phone: '',
    password: ''
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!credentials.password) {
      toast.error('Please enter your password');
      return;
    }

    if (loginMethod === 'email' && !credentials.email) {
      toast.error('Please enter your email');
      return;
    }

    if (loginMethod === 'phone' && !credentials.phone) {
      toast.error('Please enter your phone number');
      return;
    }

    setIsLoading(true);
    
    // Simulate login API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Login successful!');
      navigate('/dashboard');
    }, 1500);
  };

  const handleSocialLogin = (provider: string) => {
    toast.info(`Signing in with ${provider}...`);
    // Implement social login
  };

  return (
    <div 
      className="min-h-screen flex flex-col overflow-auto safe-area-inset"
      style={{
        background: colors.background.primary
      }}
    >
      {/* Header */}
      <div 
        className="flex-shrink-0 p-4 border-b"
        style={{
          background: colors.surface.base,
          borderColor: colors.border.medium
        }}
      >
        <div className="flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <ResponsiveHeading level={4} gradient>
              Welcome Back
            </ResponsiveHeading>
            <ResponsiveCaption muted>
              Sign in to continue
            </ResponsiveCaption>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-6">
        {/* Login Method Toggle */}
        <div 
          className="flex rounded-xl p-1"
          style={{
            background: colors.surface.elevated
          }}
        >
          <button
            onClick={() => setLoginMethod('email')}
            className={`
              flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all
              ${loginMethod === 'email' ? '' : 'text-gray-400'}
            `}
            style={{
              background: loginMethod === 'email' ? colors.gradients.primary : 'transparent',
              color: loginMethod === 'email' ? '#fff' : colors.text.tertiary
            }}
          >
            <Mail className="w-5 h-5" />
            Email
          </button>
          <button
            onClick={() => setLoginMethod('phone')}
            className={`
              flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all
              ${loginMethod === 'phone' ? '' : 'text-gray-400'}
            `}
            style={{
              background: loginMethod === 'phone' ? colors.gradients.primary : 'transparent',
              color: loginMethod === 'phone' ? '#fff' : colors.text.tertiary
            }}
          >
            <Phone className="w-5 h-5" />
            Phone
          </button>
        </div>

        {/* Login Form */}
        <motion.form
          key={loginMethod}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          onSubmit={handleLogin}
          className="space-y-4"
        >
          <ResponsiveCard>
            <div className="space-y-4">
              {/* Email/Phone Input */}
              {loginMethod === 'email' ? (
                <div>
                  <label className="text-sm mb-2 block" style={{ color: colors.text.secondary }}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail 
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                      style={{ color: colors.text.tertiary }}
                    />
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={credentials.email}
                      onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                      className="h-14 pl-12 text-base"
                      style={{
                        background: colors.surface.elevated,
                        borderColor: colors.border.medium,
                        color: colors.text.primary
                      }}
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-sm mb-2 block" style={{ color: colors.text.secondary }}>
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone 
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                      style={{ color: colors.text.tertiary }}
                    />
                    <Input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={credentials.phone}
                      onChange={(e) => setCredentials({ ...credentials, phone: e.target.value })}
                      className="h-14 pl-12 text-base"
                      style={{
                        background: colors.surface.elevated,
                        borderColor: colors.border.medium,
                        color: colors.text.primary
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Password Input */}
              <div>
                <label className="text-sm mb-2 block" style={{ color: colors.text.secondary }}>
                  Password
                </label>
                <div className="relative">
                  <Lock 
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                    style={{ color: colors.text.tertiary }}
                  />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="h-14 pl-12 pr-12 text-base"
                    style={{
                      background: colors.surface.elevated,
                      borderColor: colors.border.medium,
                      color: colors.text.primary
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                    style={{ color: colors.text.tertiary }}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <Link 
                  to="/forgot-password"
                  className="text-sm"
                  style={{ color: colors.primary[400] }}
                >
                  Forgot Password?
                </Link>
              </div>
            </div>
          </ResponsiveCard>

          {/* Login Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-14 text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
          >
            {isLoading ? (
              <>
                <span className="animate-spin mr-2">⚪</span>
                Signing in...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Sign In
              </>
            )}
          </Button>
        </motion.form>

        {/* Divider */}
        <ResponsiveDivider label="OR CONTINUE WITH" />

        {/* Social Login */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => handleSocialLogin('Google')}
            className="h-14 rounded-xl border-2 flex items-center justify-center transition-all hover:scale-105"
            style={{
              borderColor: colors.border.medium,
              background: colors.surface.elevated
            }}
          >
            <Chrome className="w-6 h-6" style={{ color: colors.text.secondary }} />
          </button>
          <button
            onClick={() => handleSocialLogin('Facebook')}
            className="h-14 rounded-xl border-2 flex items-center justify-center transition-all hover:scale-105"
            style={{
              borderColor: colors.border.medium,
              background: colors.surface.elevated
            }}
          >
            <Facebook className="w-6 h-6" style={{ color: colors.text.secondary }} />
          </button>
          <button
            onClick={() => handleSocialLogin('Apple')}
            className="h-14 rounded-xl border-2 flex items-center justify-center transition-all hover:scale-105"
            style={{
              borderColor: colors.border.medium,
              background: colors.surface.elevated
            }}
          >
            <Apple className="w-6 h-6" style={{ color: colors.text.secondary }} />
          </button>
        </div>

        {/* Sign Up Link */}
        <div className="text-center py-6">
          <ResponsiveBodyText muted>
            Don't have an account?{' '}
            <Link 
              to="/signup"
              className="font-semibold"
              style={{ color: colors.primary[400] }}
            >
              Create Account
            </Link>
          </ResponsiveBodyText>
        </div>
      </div>

      {/* Footer - Trust Indicators */}
      <div 
        className="p-6 border-t"
        style={{
          background: colors.surface.base,
          borderColor: colors.border.medium
        }}
      >
        <div className="flex items-center justify-center gap-4">
          <div className="text-center">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-1">
              <span className="text-lg">🔒</span>
            </div>
            <ResponsiveCaption muted>Secure</ResponsiveCaption>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-1">
              <span className="text-lg">⚡</span>
            </div>
            <ResponsiveCaption muted>Fast</ResponsiveCaption>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-1">
              <span className="text-lg">✨</span>
            </div>
            <ResponsiveCaption muted>Trusted</ResponsiveCaption>
          </div>
        </div>
      </div>
    </div>
  );
}
