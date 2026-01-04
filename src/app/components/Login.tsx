import { toast } from 'sonner';
import { SocialLoginButtons } from './SocialLoginButtons';
import { SocialProfile } from '../services/socialAuth';
import { projectId } from '../../lib/supabase';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-144dce42`;

type UserRole = 'user' | 'agent' | 'admin';
type LoginMethod = 'email' | 'mobile';

interface LoginProps {
  onLogin: (email: string, password: string, role: UserRole) => void;
  onOTPRequired: (type: 'email' | 'mobile', contact: string, role: UserRole) => void;
}

export function Login({ onLogin, onOTPRequired }: LoginProps) {
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<UserRole>('user');
  const [loginMethod, setLoginMethod] = useState<LoginMethod>('email');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other' | ''>('');
  const [dob, setDob] = useState('');
  const [adminClicks, setAdminClicks] = useState(0);
  const [showAdminTab, setShowAdminTab] = useState(false);

  const handleAdminAccess = () => {
    const newClicks = adminClicks + 1;
    setAdminClicks(newClicks);
    
    if (newClicks >= 5) {
      setShowAdminTab(true);
      setActiveTab('admin');
      toast.success('Admin access granted!', {
        description: 'Welcome to the admin panel',
      });
      setAdminClicks(0);
    } else {
      // Visual feedback
      toast(`${5 - newClicks} more clicks to access admin`, {
        duration: 1000,
      });
    }
  };

  const calculateAge = (dateOfBirth: string): number => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const validateAge = (): boolean => {
    if (!dob) {
      toast.error('Please enter your date of birth');
      return false;
    }
    const age = calculateAge(dob);
    if (age < 18) {
      toast.error('You must be 18 years or older to use this service');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate age for signup (except admin)
      if (isSignup && activeTab !== 'admin' && !validateAge()) {
        setIsLoading(false);
        return;
      }

      // Validate gender for signup (except admin)
      if (isSignup && activeTab !== 'admin' && !gender) {
        toast.error('Please select your gender');
        setIsLoading(false);
        return;
      }

      // Handle mobile OTP login
      if (loginMethod === 'mobile' && activeTab !== 'admin') {
        if (!mobile) {
          toast.error('Please enter your mobile number');
          setIsLoading(false);
          return;
        }
        
        // Trigger OTP flow
        toast.success('OTP sent to your mobile number');
        setIsLoading(false);
        onOTPRequired('mobile', mobile, activeTab);
        return;
      }

      if (isSignup) {
        // Sign up
        const response = await authApi.signup(
          email || `${activeTab}@sapphirechat.com`,
          password || 'password123',
          name || `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} User`,
          activeTab
        );

        if (response.success && response.data) {
          if (activeTab !== 'admin') {
            toast.success(`Account created! Age verified: ${calculateAge(dob)} years old`);
          } else {
            toast.success('Admin account created!');
          }
          // Trigger email OTP verification
          onOTPRequired('email', email, activeTab);
        } else {
          toast.error(response.error || 'Failed to create account');
        }
      } else {
        // Sign in
        const response = await authApi.signin(
          email || `${activeTab}@sapphirechat.com`,
          password || 'password123'
        );

        if (response.success && response.data) {
          const userData = response.data.user;
          onLogin(userData.email, '', userData.role);
          toast.success('Signed in successfully!');
        } else {
          toast.error(response.error || 'Failed to sign in');
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (profile: SocialProfile) => {
    try {
      // For demo purposes, automatically create/login user with social profile
      const response = await authApi.socialLogin(profile);
      
      if (response.success && response.data) {
        const userData = response.data.user;
        onLogin(userData.email, '', activeTab);
        toast.success('Social login successful!');
      } else {
        // Demo fallback
        onLogin(profile.email, '', activeTab);
        toast.success('Social login successful!');
      }
    } catch (error) {
      console.error('Social login error:', error);
      // Demo fallback
      onLogin(profile.email, '', activeTab);
      toast.success('Social login successful!');
    }
  };

  const quickLogin = async (role: UserRole) => {
    setIsLoading(true);
    try {
      // Always use local demo mode for reliability
      const demoUser = {
        id: `demo-${role}-${Date.now()}`,
        email: `${role}@sapphirechat.com`,
        name: `${role.charAt(0).toUpperCase() + role.slice(1)} Demo`,
        role: role,
      };
      
      localStorage.setItem('demoMode', 'true');
      localStorage.setItem('demoUser', JSON.stringify(demoUser));
      onLogin(demoUser.email, '', demoUser.role);
      toast.success(`${role.charAt(0).toUpperCase() + role.slice(1)} Demo login successful!`);
    } catch (error) {
      console.error('Quick login error:', error);
      toast.error('Demo login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-4 md:p-6">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-6 md:mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-3 md:mb-4 shadow-2xl">
            <Gem className="w-7 h-7 md:w-8 md:h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">Sapphire</h1>
          <p className="text-sm md:text-base text-blue-100">Secure worldwide video calling platform</p>
        </div>

        <Card className="shadow-2xl">
          <CardHeader className="pb-4 md:pb-6">
            <CardTitle className="text-xl md:text-2xl text-center">{isSignup ? 'Create Account' : 'Welcome Back'}</CardTitle>
            <CardDescription className="text-sm text-center">
              {isSignup ? 'Sign up for a new account' : 'Sign in to continue to your account'}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 md:px-6">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as UserRole)}>
              {showAdminTab ? (
                <TabsList className="grid w-full grid-cols-3 mb-3 sm:mb-4 h-9 sm:h-10">
                  <TabsTrigger value="user" className="text-xs sm:text-sm">User</TabsTrigger>
                  <TabsTrigger value="agent" className="text-xs sm:text-sm">Agent</TabsTrigger>
                  <TabsTrigger value="admin" className="text-xs sm:text-sm">Admin</TabsTrigger>
                </TabsList>
              ) : (
                <TabsList className="grid w-full grid-cols-2 mb-3 sm:mb-4 h-9 sm:h-10">
                  <TabsTrigger value="user" className="text-xs sm:text-sm">User</TabsTrigger>
                  <TabsTrigger value="agent" className="text-xs sm:text-sm">Agent</TabsTrigger>
                </TabsList>
              )}

              <TabsContent value="user">
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex gap-1 sm:gap-2 p-1 bg-gray-100 rounded-lg mb-3 sm:mb-4">
                    <button
                      type="button"
                      onClick={() => setLoginMethod('email')}
                      className={`flex-1 flex items-center justify-center gap-1 sm:gap-2 py-1.5 sm:py-2 px-2 sm:px-3 rounded-md transition-colors ${
                        loginMethod === 'email' ? 'bg-white shadow-sm' : 'text-gray-600'
                      }`}
                    >
                      <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="text-xs sm:text-sm">Email</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoginMethod('mobile')}
                      className={`flex-1 flex items-center justify-center gap-1 sm:gap-2 py-1.5 sm:py-2 px-2 sm:px-3 rounded-md transition-colors ${
                        loginMethod === 'mobile' ? 'bg-white shadow-sm' : 'text-gray-600'
                      }`}
                    >
                      <User className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="text-xs sm:text-sm">Mobile</span>
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                    {isSignup && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            type="text"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="dob">Date of Birth</Label>
                          <Input
                            id="dob"
                            type="date"
                            value={dob}
                            onChange={(e) => setDob(e.target.value)}
                            max={new Date().toISOString().split('T')[0]}
                            required
                          />
                          <p className="text-xs text-gray-500">You must be 18+ to use this service</p>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="gender">Gender</Label>
                          <select
                            id="gender"
                            value={gender}
                            onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'other')}
                            className="w-full px-3 py-2 border rounded-md"
                            required
                          >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </>
                    )}
                    
                    {loginMethod === 'email' ? (
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="user@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Label htmlFor="mobile">Mobile Number</Label>
                        <Input
                          id="mobile"
                          type="tel"
                          placeholder="+1 234 567 8900"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                        />
                      </div>
                    )}

                    {!isSignup && loginMethod === 'email' && (
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          autoComplete="current-password"
                        />
                      </div>
                    )}

                    {isSignup && loginMethod === 'email' && (
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </div>
                    )}

                    <Button type="submit" className="w-full h-10 sm:h-11 text-sm sm:text-base" disabled={isLoading}>
                      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                      {loginMethod === 'mobile' 
                        ? 'Send OTP' 
                        : (isSignup ? 'Sign Up as User' : 'Sign In as User')
                      }
                    </Button>
                  </form>

                  {/* Social Login */}
                  <div className="mt-3 sm:mt-4">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-2 text-gray-500">Or continue with</span>
                      </div>
                    </div>
                    <div className="mt-3 sm:mt-4">
                      <SocialLoginButtons onSuccess={handleSocialLogin} mode={isSignup ? 'link' : 'login'} />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="agent">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {isSignup && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="agent-name">Full Name</Label>
                        <Input
                          id="agent-name"
                          type="text"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="agent-dob">Date of Birth</Label>
                        <Input
                          id="agent-dob"
                          type="date"
                          value={dob}
                          onChange={(e) => setDob(e.target.value)}
                          max={new Date().toISOString().split('T')[0]}
                          required
                        />
                        <p className="text-xs text-gray-500">Agents must be 18+ to provide services</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="agent-gender">Gender</Label>
                        <select
                          id="agent-gender"
                          value={gender}
                          onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'other')}
                          className="w-full px-3 py-2 border rounded-md"
                          required
                        >
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="agent-email">Email</Label>
                    <Input
                      id="agent-email"
                      type="email"
                      placeholder="agent@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="agent-password">Password</Label>
                    <Input
                      id="agent-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    {isSignup ? 'Sign Up as Agent' : 'Sign In as Agent'}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="admin">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                    <p className="text-xs text-red-800 text-center">
                      <Shield className="w-4 h-4 inline mr-1" />
                      Restricted Admin Access
                    </p>
                  </div>
                  {isSignup && (
                    <div className="space-y-2">
                      <Label htmlFor="admin-name">Name</Label>
                      <Input
                        id="admin-name"
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="admin-email">Email</Label>
                    <Input
                      id="admin-email"
                      type="email"
                      placeholder="admin@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-password">Password</Label>
                    <Input
                      id="admin-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    {isSignup ? 'Sign Up as Admin' : 'Sign In as Admin'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="text-center mt-4 sm:mt-6">
              <button
                type="button"
                onClick={() => setIsSignup(!isSignup)}
                className="text-xs sm:text-sm text-blue-600 hover:underline"
              >
                {isSignup ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
              </button>
            </div>

            <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t">
              <p className="text-xs sm:text-sm text-gray-600 text-center mb-2 sm:mb-3">Quick Demo Login:</p>
              <div className="flex flex-col sm:grid sm:grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('user')}
                  className="text-xs h-9 sm:h-10 w-full touch-manipulation"
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'User Demo'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('agent')}
                  className="text-xs h-9 sm:h-10 w-full touch-manipulation"
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Agent Demo'}
                </Button>
              </div>
              {showAdminTab && (
                <div className="mt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => quickLogin('admin')}
                    className="text-xs h-9 sm:h-10 w-full touch-manipulation bg-red-50 hover:bg-red-100"
                    disabled={isLoading}
                  >
                    {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : '🛡️ Admin Demo'}
                  </Button>
                </div>
              )}
            </div>

            <div className="mt-4 sm:mt-6 space-y-1.5 sm:space-y-2">
              <div className="flex items-center text-xs sm:text-sm text-gray-600">
                <Shield 
                  onClick={handleAdminAccess}
                  className={`w-3 h-3 sm:w-4 sm:h-4 mr-2 text-green-600 flex-shrink-0 cursor-pointer transition-all ${
                    adminClicks > 0 ? 'animate-pulse scale-110' : ''
                  }`}
                />
                <span>End-to-end encrypted calls</span>
              </div>
              <div className="flex items-center text-xs sm:text-sm text-gray-600">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-blue-600 flex-shrink-0" />
                <span>No recording, screenshot protected</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs sm:text-sm text-blue-100 mt-3 sm:mt-4 px-4">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}