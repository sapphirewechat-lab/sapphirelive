import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import {
  Video,
  Users,
  Globe,
  Shield,
  Sparkles,
  Trophy,
  Heart,
  MessageCircle,
  Play,
  Star,
  Zap,
  Gift,
  ChevronRight,
  Check,
  Download,
  Smartphone,
  Monitor,
  Apple,
  Gem,
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [activeFeature, setActiveFeature] = useState(0);
  const [stats, setStats] = useState({
    users: 0,
    calls: 0,
    countries: 0,
  });

  useEffect(() => {
    // Animate stats
    const targetStats = {
      users: 10000000,
      calls: 500000000,
      countries: 190,
    };

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setStats({
        users: Math.floor(targetStats.users * progress),
        calls: Math.floor(targetStats.calls * progress),
        countries: Math.floor(targetStats.countries * progress),
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setStats(targetStats);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: Video,
      title: 'HD Video Calls',
      description: 'Crystal clear video quality with up to 4K resolution',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      title: 'Connect with Influencers',
      description: 'Meet and chat with verified influencers worldwide',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Trophy,
      title: 'Interactive Games',
      description: 'Play exciting games and win rewards',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Gift,
      title: 'Send Virtual Gifts',
      description: 'Express yourself with beautiful virtual gifts',
      gradient: 'from-red-500 to-pink-500',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Content Creator',
      image: '👩‍💼',
      text: 'Sapphire Live changed my life! I connected with amazing people from around the world.',
      rating: 5,
    },
    {
      name: 'Mike T.',
      role: 'Gamer',
      image: '👨‍💻',
      text: 'The gaming features are incredible. I made so many friends and won great prizes!',
      rating: 5,
    },
    {
      name: 'Emma L.',
      role: 'Influencer',
      image: '👩‍🎤',
      text: 'This platform helped me grow my audience and connect with fans directly.',
      rating: 5,
    },
  ];

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M+';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K+';
    }
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -inset-[10%] opacity-50">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
            <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <motion.div 
              className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50 relative overflow-hidden"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
              style={{
                boxShadow: '0 0 30px rgba(168, 85, 247, 0.4), inset 0 0 10px rgba(255, 255, 255, 0.1)'
              }}
            >
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              />
              <Gem className="w-6 h-6 text-white relative z-10" />
            </motion.div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Sapphire Live
            </span>
          </motion.div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-white hover:text-purple-400">
              Features
            </Button>
            <Button variant="ghost" className="text-white hover:text-purple-400">
              Pricing
            </Button>
            <Button 
              onClick={onGetStarted}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6"
            >
              Get Started
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
              Connect, Chat,
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {' '}Experience More
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join millions worldwide for video calls, live streaming, interactive games, and authentic connections
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-6 text-lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Video Chat Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-purple-400 text-purple-400 hover:bg-purple-500/10 px-8 py-6 text-lg"
              >
                <Download className="w-5 h-5 mr-2" />
                Download App
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {formatNumber(stats.users)}
                </div>
                <div className="text-gray-400">Active Users</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  {formatNumber(stats.calls)}
                </div>
                <div className="text-gray-400">Video Calls Made</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="text-center"
              >
                <div className="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                  {stats.countries}+
                </div>
                <div className="text-gray-400">Countries</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Why Choose Sapphire Live?
          </h2>
          <p className="text-xl text-gray-400">
            Experience the future of video calling and social connection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card 
                className="bg-gradient-to-br from-gray-800 to-gray-900 border-purple-500/20 hover:border-purple-500/50 transition-all cursor-pointer h-full"
                onClick={() => setActiveFeature(index)}
              >
                <CardContent className="p-6">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Loved by Millions
          </h2>
          <p className="text-xl text-gray-400">
            See what our users are saying
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-purple-500/20 h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">{testimonial.image}</div>
                    <div>
                      <div className="font-bold text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-300">{testimonial.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* App Download Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl border-2 border-purple-500/30 bg-gradient-to-br from-gray-900 via-purple-900/30 to-gray-900 p-12">
          {/* Background Animation */}
          <div className="absolute inset-0 overflow-hidden opacity-10">
            <div className="absolute top-0 left-0 w-full h-full">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity }}
                className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl"
              />
              <motion.div
                animate={{
                  scale: [1.2, 1, 1.2],
                  rotate: [90, 0, 90],
                }}
                transition={{ duration: 20, repeat: Infinity }}
                className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-500 rounded-full filter blur-3xl"
              />
            </div>
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-5xl font-bold text-white mb-4">
                  Download Sapphire Live
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Get the best experience on mobile. Available for iOS and Android devices.
                </p>
                
                {/* App Store Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* iOS App Store */}
                  <Button
                    size="lg"
                    className="bg-black hover:bg-gray-900 text-white px-6 py-6 rounded-2xl border-2 border-gray-800 hover:border-purple-500/50 transition-all group"
                    onClick={() => window.open('https://apps.apple.com/app/sapphire-live', '_blank')}
                  >
                    <div className="flex items-center gap-3">
                      <Apple className="w-8 h-8 group-hover:text-purple-400 transition-colors" />
                      <div className="text-left">
                        <div className="text-xs text-gray-400">Download on the</div>
                        <div className="text-lg font-bold">App Store</div>
                      </div>
                    </div>
                  </Button>

                  {/* Google Play Store */}
                  <Button
                    size="lg"
                    className="bg-black hover:bg-gray-900 text-white px-6 py-6 rounded-2xl border-2 border-gray-800 hover:border-pink-500/50 transition-all group"
                    onClick={() => window.open('https://play.google.com/store/apps/details?id=com.sapphirelive', '_blank')}
                  >
                    <div className="flex items-center gap-3">
                      <svg className="w-8 h-8 group-hover:text-pink-400 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                      </svg>
                      <div className="text-left">
                        <div className="text-xs text-gray-400">GET IT ON</div>
                        <div className="text-lg font-bold">Google Play</div>
                      </div>
                    </div>
                  </Button>
                </div>

                {/* Features List */}
                <div className="mt-8 space-y-3">
                  {[
                    'HD video calls with zero lag',
                    'Live streaming & games on the go',
                    'Push notifications for matches',
                    'Optimized for mobile performance',
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      {feature}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Side - App Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative mx-auto w-64 h-96">
                {/* Phone Frame */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-[3rem] shadow-2xl shadow-purple-500/50 transform rotate-6"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] shadow-2xl transform -rotate-3">
                  <div className="absolute top-0 inset-x-0 h-8 bg-gray-900 rounded-t-[3rem] flex items-center justify-center">
                    <div className="w-20 h-1 bg-gray-700 rounded-full"></div>
                  </div>
                  
                  {/* App Screen */}
                  <div className="absolute inset-4 top-12 bg-gradient-to-br from-purple-900 to-pink-900 rounded-3xl overflow-hidden">
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-white font-bold">Sapphire Live</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                          <motion.div
                            key={i}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                            className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 flex items-center gap-3"
                          >
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl"></div>
                            <div className="flex-1 space-y-2">
                              <div className="h-2 bg-white/20 rounded w-3/4"></div>
                              <div className="h-2 bg-white/10 rounded w-1/2"></div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join millions of users connecting worldwide
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg"
              >
                Get Started Free
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg"
              >
                <Smartphone className="w-5 h-5 mr-2" />
                Download App
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                  <Gem className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Sapphire Live</span>
              </div>
              <p className="text-gray-400">
                The world's leading video calling and social platform
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400">Features</a></li>
                <li><a href="#" className="hover:text-purple-400">Pricing</a></li>
                <li><a href="#" className="hover:text-purple-400">Download</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400">About Us</a></li>
                <li><a href="#" className="hover:text-purple-400">Careers</a></li>
                <li><a href="#" className="hover:text-purple-400">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400">Privacy</a></li>
                <li><a href="#" className="hover:text-purple-400">Terms</a></li>
                <li><a href="#" className="hover:text-purple-400">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2024 Sapphire Live. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}