import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useAuth } from '../../contexts/AuthContext';
import {
  Video,
  Mail,
  Lock,
  User,
  Sparkles,
  Chrome,
  Eye,
  EyeOff,
  Gem,
  Users,
  Heart,
  MessageCircle
} from 'lucide-react';
import { toast } from 'sonner';

export function AuthScreen() {
  const { signUp, signIn, signInWithGoogle } = useAuth();
  const [activeTab, setActiveTab] = useState('signin');
  
  // Sign In Form
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  // Sign Up Form
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpUsername, setSignUpUsername] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [signingUp, setSigningUp] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signInEmail || !signInPassword) {
      toast.error('Please fill in all fields');
      return;
    }

    setSigningIn(true);
    try {
      await signIn(signInEmail, signInPassword);
    } catch (error) {
      // Error already handled in AuthContext
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signUpEmail || !signUpPassword || !signUpUsername) {
      toast.error('Please fill in all fields');
      return;
    }

    if (signUpPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (signUpUsername.length < 3) {
      toast.error('Username must be at least 3 characters');
      return;
    }

    setSigningUp(true);
    try {
      await signUp(signUpEmail, signUpPassword, signUpUsername);
    } catch (error) {
      // Error already handled in AuthContext
    } finally {
      setSigningUp(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      // Error already handled in AuthContext
    }
  };

  const features = [
    { icon: Video, text: 'Live Video Streaming', color: 'text-purple-500' },
    { icon: MessageCircle, text: 'Real-time Messaging', color: 'text-pink-500' },
    { icon: Heart, text: 'Send Virtual Gifts', color: 'text-red-500' },
    { icon: Users, text: 'Connect with Influencers', color: 'text-blue-500' },
    { icon: Gem, text: 'Earn Sapphires', color: 'text-yellow-500' },
    { icon: Sparkles, text: 'Go Live Instantly', color: 'text-cyan-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-purple-900 flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          >
            <Gem className="w-8 h-8 text-purple-300 opacity-20" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side - Branding */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-white space-y-6 hidden md:block"
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Gem className="w-16 h-16 text-purple-300" />
            </motion.div>
            <div>
              <h1 className="text-5xl font-black bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                Sapphire Live
              </h1>
              <p className="text-purple-200 text-lg">Connect. Stream. Shine.</p>
            </div>
          </div>

          <p className="text-2xl font-semibold text-purple-100">
            The Ultimate Live Streaming Platform
          </p>

          <div className="space-y-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4"
                >
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                  <span className="text-white">{feature.text}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Active Now</p>
                <p className="text-3xl font-bold text-white">
                  {Math.floor(Math.random() * 5000 + 1000).toLocaleString()}+
                </p>
              </div>
              <div>
                <p className="text-white/80 text-sm">Live Streams</p>
                <p className="text-3xl font-bold text-white">
                  {Math.floor(Math.random() * 500 + 100)}
                </p>
              </div>
              <div>
                <p className="text-white/80 text-sm">Online Users</p>
                <p className="text-3xl font-bold text-white">
                  {Math.floor(Math.random() * 10000 + 5000).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Auth Forms */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-white/95 backdrop-blur-sm border-none shadow-2xl">
            <CardHeader className="text-center">
              <motion.div
                className="mx-auto mb-4"
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Gem className="w-16 h-16 text-purple-600 mx-auto md:hidden" />
              </motion.div>
              <CardTitle className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Welcome to Sapphire Live
              </CardTitle>
              <CardDescription>
                Join thousands streaming and connecting live
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="signin">Sign In</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>

                <TabsContent value="signin">
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signin-email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="signin-email"
                          type="email"
                          placeholder="your@email.com"
                          value={signInEmail}
                          onChange={(e) => setSignInEmail(e.target.value)}
                          className="pl-10"
                          disabled={signingIn}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signin-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="signin-password"
                          type={showSignInPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={signInPassword}
                          onChange={(e) => setSignInPassword(e.target.value)}
                          className="pl-10 pr-10"
                          disabled={signingIn}
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignInPassword(!showSignInPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showSignInPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                      size="lg"
                      disabled={signingIn}
                    >
                      {signingIn ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="mr-2"
                          >
                            <Sparkles className="w-5 h-5" />
                          </motion.div>
                          Signing in...
                        </>
                      ) : (
                        <>Sign In</>
                      )}
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="signup">
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-username">Username</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="signup-username"
                          type="text"
                          placeholder="johndoe"
                          value={signUpUsername}
                          onChange={(e) => setSignUpUsername(e.target.value)}
                          className="pl-10"
                          disabled={signingUp}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="your@email.com"
                          value={signUpEmail}
                          onChange={(e) => setSignUpEmail(e.target.value)}
                          className="pl-10"
                          disabled={signingUp}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="signup-password"
                          type={showSignUpPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={signUpPassword}
                          onChange={(e) => setSignUpPassword(e.target.value)}
                          className="pl-10 pr-10"
                          disabled={signingUp}
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showSignUpPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-gray-500">
                        Must be at least 6 characters
                      </p>
                    </div>

                    <div className="bg-purple-50 rounded-lg p-3 flex items-center gap-2">
                      <Gem className="w-5 h-5 text-purple-600" />
                      <p className="text-sm text-purple-900">
                        <span className="font-semibold">Welcome Bonus:</span> Get 100 Sapphires free!
                      </p>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                      size="lg"
                      disabled={signingUp}
                    >
                      {signingUp ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="mr-2"
                          >
                            <Sparkles className="w-5 h-5" />
                          </motion.div>
                          Creating account...
                        </>
                      ) : (
                        <>Create Account</>
                      )}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              {/* Social Sign In */}
              <Button
                type="button"
                variant="outline"
                className="w-full"
                size="lg"
                onClick={handleGoogleSignIn}
              >
                <Chrome className="w-5 h-5 mr-2" />
                Google
              </Button>

              {/* Terms */}
              <p className="text-xs text-center text-gray-500 mt-6">
                By continuing, you agree to our{' '}
                <a href="#" className="text-purple-600 hover:underline">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-purple-600 hover:underline">
                  Privacy Policy
                </a>
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
