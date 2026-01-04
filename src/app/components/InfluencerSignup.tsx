import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Users,
  UserCircle,
  Crown,
  Building2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Star,
  TrendingUp,
  DollarSign
} from 'lucide-react';
import { toast } from 'sonner';

type AssociationType = 'independent' | 'agency';
type SignupStep = 'select' | 'details' | 'confirmation';

interface InfluencerSignupProps {
  onComplete: (influencerData: InfluencerData) => void;
  onCancel: () => void;
}

interface InfluencerData {
  associationType: AssociationType;
  fullName: string;
  email: string;
  phoneNumber: string;
  bio: string;
  agencyCode?: string;
  agencyName?: string;
}

export function InfluencerSignup({ onComplete, onCancel }: InfluencerSignupProps) {
  const [currentStep, setCurrentStep] = useState<SignupStep>('select');
  const [associationType, setAssociationType] = useState<AssociationType | null>(null);
  const [formData, setFormData] = useState<Partial<InfluencerData>>({
    fullName: '',
    email: '',
    phoneNumber: '',
    bio: '',
    agencyCode: '',
    agencyName: ''
  });

  const handleTypeSelection = (type: AssociationType) => {
    setAssociationType(type);
    setCurrentStep('details');
  };

  const handleInputChange = (field: keyof InfluencerData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // Validate form
    if (!formData.fullName || !formData.email || !formData.phoneNumber || !formData.bio) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (associationType === 'agency' && !formData.agencyCode) {
      toast.error('Please enter your agency code');
      return;
    }

    const influencerData: InfluencerData = {
      associationType: associationType!,
      fullName: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      bio: formData.bio,
      ...(associationType === 'agency' && {
        agencyCode: formData.agencyCode,
        agencyName: formData.agencyName || 'Premium Agency'
      })
    };

    setCurrentStep('confirmation');
    setTimeout(() => {
      onComplete(influencerData);
      toast.success('🎉 Welcome to Sapphire Live as an Influencer!');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 overflow-y-auto">
      <div className="min-h-screen p-4 md:p-8 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {currentStep === 'select' && (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-6xl"
            >
              {/* Header */}
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-6"
                >
                  <Crown className="w-10 h-10 text-white" />
                </motion.div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Become an Influencer
                </h1>
                <p className="text-xl text-purple-200 max-w-2xl mx-auto">
                  Choose your path and start earning Sapphires by connecting with fans worldwide
                </p>
              </div>

              {/* Options */}
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {/* Independent Influencer */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTypeSelection('independent')}
                  className="relative bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-3xl p-8 cursor-pointer hover:border-purple-300 transition-all group overflow-hidden"
                >
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center mb-6">
                      <UserCircle className="w-8 h-8 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-3">
                      Independent Influencer
                    </h3>

                    {/* Description */}
                    <p className="text-purple-200 mb-6">
                      Start your journey independently with full freedom and control over your content
                    </p>

                    {/* Features */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-purple-100 text-sm">Complete creative freedom</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-purple-100 text-sm">Set your own schedule</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-purple-100 text-sm">Build your personal brand</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                        <span className="text-purple-100 text-sm">Lower earnings (40% less than agency)</span>
                      </div>
                    </div>

                    {/* Earnings Badge */}
                    <div className="inline-flex items-center gap-2 bg-purple-500/20 px-4 py-2 rounded-full">
                      <DollarSign className="w-4 h-4 text-purple-300" />
                      <span className="text-sm font-medium text-purple-200">60% Revenue Share</span>
                    </div>

                    {/* CTA */}
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-white font-semibold">Start Independent</span>
                      <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </motion.div>

                {/* Agency Influencer */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTypeSelection('agency')}
                  className="relative bg-white/10 backdrop-blur-lg border-2 border-yellow-400/50 rounded-3xl p-8 cursor-pointer hover:border-yellow-300 transition-all group overflow-hidden"
                >
                  {/* Premium Badge */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      RECOMMENDED
                    </div>
                  </div>

                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-3">
                      Agency Influencer
                    </h3>

                    {/* Description */}
                    <p className="text-purple-200 mb-6">
                      Join a professional agency and maximize your earnings with expert support
                    </p>

                    {/* Features */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-purple-100 text-sm">Professional guidance & support</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-purple-100 text-sm">Marketing & promotion assistance</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-purple-100 text-sm">Higher earnings potential</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <TrendingUp className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-purple-100 text-sm font-semibold">Full 100% base revenue share</span>
                      </div>
                    </div>

                    {/* Earnings Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500/30 to-orange-500/30 px-4 py-2 rounded-full border border-yellow-400/50">
                      <Sparkles className="w-4 h-4 text-yellow-300" />
                      <span className="text-sm font-bold text-yellow-200">100% Revenue Share</span>
                    </div>

                    {/* CTA */}
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-white font-semibold">Join Agency</span>
                      <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Additional Info */}
              <div className="mt-12 text-center">
                <p className="text-purple-200 text-sm mb-4">
                  💡 High-level independent influencers can qualify for agency-level earnings
                </p>
                <Button
                  onClick={onCancel}
                  variant="ghost"
                  className="text-white hover:text-purple-200"
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          )}

          {currentStep === 'details' && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-2xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8"
            >
              {/* Back Button */}
              <button
                onClick={() => setCurrentStep('select')}
                className="flex items-center gap-2 text-purple-200 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>

              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  {associationType === 'independent' ? (
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center">
                      <UserCircle className="w-6 h-6 text-white" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {associationType === 'independent' ? 'Independent' : 'Agency'} Influencer Registration
                    </h2>
                    <p className="text-purple-200 text-sm">
                      {associationType === 'independent' 
                        ? '60% Revenue Share'
                        : '100% Revenue Share'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="space-y-6">
                {/* Full Name */}
                <div>
                  <Label htmlFor="fullName" className="text-white mb-2">
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-purple-300"
                  />
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="text-white mb-2">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    className="bg-white/10 border-white/20 text-white placeholder:text-purple-300"
                  />
                </div>

                {/* Phone */}
                <div>
                  <Label htmlFor="phone" className="text-white mb-2">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="bg-white/10 border-white/20 text-white placeholder:text-purple-300"
                  />
                </div>

                {/* Bio */}
                <div>
                  <Label htmlFor="bio" className="text-white mb-2">
                    Bio / Introduction *
                  </Label>
                  <Textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    placeholder="Tell us about yourself and what makes you unique..."
                    rows={4}
                    className="bg-white/10 border-white/20 text-white placeholder:text-purple-300"
                  />
                </div>

                {/* Agency Code (if agency) */}
                {associationType === 'agency' && (
                  <>
                    <div>
                      <Label htmlFor="agencyCode" className="text-white mb-2">
                        Agency Code *
                      </Label>
                      <Input
                        id="agencyCode"
                        value={formData.agencyCode}
                        onChange={(e) => handleInputChange('agencyCode', e.target.value)}
                        placeholder="Enter your agency code"
                        className="bg-white/10 border-white/20 text-white placeholder:text-purple-300"
                      />
                      <p className="text-purple-300 text-xs mt-1">
                        Contact your agency manager for your unique code
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="agencyName" className="text-white mb-2">
                        Agency Name (Optional)
                      </Label>
                      <Input
                        id="agencyName"
                        value={formData.agencyName}
                        onChange={(e) => handleInputChange('agencyName', e.target.value)}
                        placeholder="Your agency name"
                        className="bg-white/10 border-white/20 text-white placeholder:text-purple-300"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-4 mt-8">
                <Button
                  onClick={() => setCurrentStep('select')}
                  variant="outline"
                  className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                >
                  Complete Registration
                </Button>
              </div>
            </motion.div>
          )}

          {currentStep === 'confirmation' && (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-white" />
              </motion.div>

              <h2 className="text-3xl font-bold text-white mb-4">
                Registration Complete!
              </h2>

              <p className="text-purple-200 mb-2">
                Welcome to Sapphire Live, {formData.fullName}!
              </p>

              <p className="text-purple-300 text-sm mb-6">
                Your {associationType === 'independent' ? 'independent' : 'agency'} influencer account is being set up...
              </p>

              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2 }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}