import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Video, Shield, Sparkles, Loader2, Mail, Smartphone, Building2, Users, CheckCircle, XCircle, Clock, Eye, EyeOff, UserCircle, Gem } from 'lucide-react';
import { toast } from 'sonner';
import { approvalService, PendingAccount } from '../services/approvalService';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ForgotPassword } from './ForgotPassword';

type UserRole = 'user' | 'agent' | 'agency' | 'admin';
type LoginMethod = 'email' | 'mobile';
type IdentifierType = 'email' | 'mobile' | 'userId' | 'unknown';

interface UnifiedAuthProps {
  onLogin: (email: string, password: string, role: UserRole) => void;
  onOTPRequired: (type: 'email' | 'mobile', contact: string, role: UserRole) => void;
  onInfluencerSignup?: () => void;
}

export function UnifiedAuth({ onLogin, onOTPRequired, onInfluencerSignup }: UnifiedAuthProps) {
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [identifierType, setIdentifierType] = useState<IdentifierType>('unknown');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<UserRole>('user');
  const [loginMethod, setLoginMethod] = useState<LoginMethod>('email');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other' | ''>('');
  const [dob, setDob] = useState('');
  const [adminClicks, setAdminClicks] = useState(0);
  const [showAdminTab, setShowAdminTab] = useState(false);

  // Agency-specific fields
  const [businessName, setBusinessName] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [taxId, setTaxId] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [description, setDescription] = useState('');

  // Agent-specific fields
  const [selectedAgencyId, setSelectedAgencyId] = useState('');
  const [phone, setPhone] = useState('');

  // Pending status
  const [pendingAccount, setPendingAccount] = useState<PendingAccount | null>(null);

  // Auto-detect identifier type (email, mobile, or user ID)
  const detectIdentifierType = (value: string): IdentifierType => {
    if (!value.trim()) return 'unknown';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[+]?[\d\s\-()]+$/;
    const userIdRegex = /^[a-zA-Z0-9_-]+$/;
    
    if (emailRegex.test(value)) {
      return 'email';
    } else if (mobileRegex.test(value.replace(/\s/g, ''))) {
      return 'mobile';
    } else if (userIdRegex.test(value)) {
      return 'userId';
    }
    
    return 'unknown';
  };

  const handleLoginIdentifierChange = (value: string) => {
    setLoginIdentifier(value);
    const type = detectIdentifierType(value);
    setIdentifierType(type);
  };

  const getIdentifierIcon = () => {
    switch (identifierType) {
      case 'email':
        return <Mail className="w-4 h-4 text-gray-400" />;
      case 'mobile':
        return <Smartphone className="w-4 h-4 text-gray-400" />;
      case 'userId':
        return <UserCircle className="w-4 h-4 text-gray-400" />;
      default:
        return <Mail className="w-4 h-4 text-gray-400" />;
    }
  };

  const getIdentifierPlaceholder = () => {
    if (!isSignup) {
      return 'Email, Mobile, or User ID';
    }
    return loginMethod === 'email' ? 'user@example.com' : '+1 234 567 8900';
  };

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
      // Handle mobile OTP login for users
      if (loginMethod === 'mobile' && activeTab === 'user' && !isSignup) {
        if (!mobile) {
          toast.error('Please enter your mobile number');
          setIsLoading(false);
          return;
        }
        toast.success('OTP sent to your mobile number');
        setIsLoading(false);
        onOTPRequired('mobile', mobile, activeTab);
        return;
      }

      if (isSignup) {
        // Handle Signup
        if (activeTab === 'user') {
          // User signup - immediate access
          if (!validateAge()) {
            setIsLoading(false);
            return;
          }
          if (!gender) {
            toast.error('Please select your gender');
            setIsLoading(false);
            return;
          }
          
          toast.success('User account created successfully!');
          onLogin(email, password, 'user');
        } else if (activeTab === 'agent') {
          // Agent signup - Independent by default, no agency required
          if (!validateAge()) {
            setIsLoading(false);
            return;
          }
          if (!gender) {
            toast.error('Please select your gender');
            setIsLoading(false);
            return;
          }

          // Create independent influencer account (no agency approval needed)
          toast.success('Influencer account created successfully!', {
            description: 'You can join an agency later through contract signing',
          });
          onLogin(email, password, 'agent');
        } else if (activeTab === 'agency') {
          // Agency signup - requires admin approval
          if (!businessName || !registrationNumber || !taxId || !address || !country || !city) {
            toast.error('Please fill in all required fields');
            setIsLoading(false);
            return;
          }

          // Submit agency application
          const application = approvalService.submitApplication({
            type: 'agency',
            email,
            name,
            businessName,
            registrationNumber,
            taxId,
            address,
            country,
            city,
            description,
            password,
          });

          setPendingAccount(application);
          toast.success('Agency application submitted!', {
            description: 'Your application is pending admin approval',
          });
        } else if (activeTab === 'admin') {
          // Admin signup - immediate access (demo)
          toast.success('Admin account created!');
          onLogin(email, password, 'admin');
        }
      } else {
        // Handle Login
        if (activeTab === 'user') {
          // User login - always allowed
          onLogin(email || loginIdentifier || 'user@sapphirechat.com', password || 'password123', 'user');
          toast.success('Signed in successfully!');
        } else if (activeTab === 'agent') {
          // Agent login - check if approved OR allow demo login
          const loginEmail = email || loginIdentifier;
          
          // Allow demo agent login
          if (!loginEmail || loginEmail === 'agent@sapphirechat.com' || !password) {
            onLogin('agent@sapphirechat.com', password || 'password123', 'agent');
            toast.success('Influencer signed in successfully!');
          } else {
            // Check approval for regular logins
            const isApproved = approvalService.isAccountApproved(loginEmail, 'agent');
            const pending = approvalService.checkPendingStatus(loginEmail, 'agent');
            
            if (pending) {
              setPendingAccount(pending);
              toast.info('Application Pending', {
                description: approvalService.getStatusMessage(loginEmail, 'agent'),
              });
            } else if (isApproved) {
              const account = approvalService.getApprovedAccount(loginEmail, 'agent');
              onLogin(loginEmail, password, 'agent');
              toast.success('Influencer signed in successfully!');
            } else {
              toast.error('Influencer account not found. Please sign up first or use demo login.');
            }
          }
        } else if (activeTab === 'agency') {
          // Agency login - check if approved
          const isApproved = approvalService.isAccountApproved(email, 'agency');
          const pending = approvalService.checkPendingStatus(email, 'agency');
          
          if (pending) {
            setPendingAccount(pending);
            toast.info('Application Pending', {
              description: approvalService.getStatusMessage(email, 'agency'),
            });
          } else if (isApproved) {
            const account = approvalService.getApprovedAccount(email, 'agency');
            onLogin(email, password, 'agent'); // Agency users get agent role for now
            toast.success('Agency signed in successfully!');
          } else {
            toast.error('Agency account not found. Please sign up first.');
          }
        } else if (activeTab === 'admin') {
          // Admin login
          onLogin(email || 'admin@sapphirechat.com', password || 'password123', 'admin');
          toast.success('Admin signed in successfully!');
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const quickLogin = async (role: UserRole) => {
    setIsLoading(true);
    try {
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

  // If account is pending, show pending status screen
  if (pendingAccount) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Clock className="w-16 h-16 text-yellow-500" />
            </div>
            <CardTitle className="text-2xl">Application Pending</CardTitle>
            <CardDescription>
              Your {pendingAccount.type} application is under review
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                {approvalService.getStatusMessage(pendingAccount.email, pendingAccount.type)}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Email:</span>
                <span className="font-medium">{pendingAccount.email}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Name:</span>
                <span className="font-medium">{pendingAccount.name}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Applied:</span>
                <span className="font-medium">
                  {new Date(pendingAccount.appliedAt).toLocaleDateString()}
                </span>
              </div>
              {pendingAccount.type === 'agent' && pendingAccount.agencyName && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Agency:</span>
                  <span className="font-medium">{pendingAccount.agencyName}</span>
                </div>
              )}
            </div>

            <Button
              onClick={() => setPendingAccount(null)}
              variant="outline"
              className="w-full"
            >
              Back to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // If forgot password is active, show forgot password screen
  if (showForgotPassword) {
    return (
      <ForgotPassword 
        onBack={() => setShowForgotPassword(false)}
        role={activeTab}
      />
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-2 sm:p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-4 sm:mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-2xl mb-2 sm:mb-4 shadow-xl">
            <Gem className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white mb-1 sm:mb-2">Sapphire Live</h1>
          <p className="text-sm sm:text-base text-blue-100">Unified Authentication Portal</p>
        </div>

        <Card className="shadow-2xl">
          <CardHeader className="pb-3 sm:pb-6">
            <CardTitle className="text-lg sm:text-2xl">{isSignup ? 'Create Account' : 'Welcome Back'}</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              {isSignup ? 'Sign up for a new account' : 'Sign in to continue to your account'}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as UserRole)}>
              <TabsList className={`grid w-full mb-3 sm:mb-4 h-9 sm:h-10 ${showAdminTab ? 'grid-cols-3' : 'grid-cols-2'}`}>
                <TabsTrigger value="user" className="text-xs sm:text-sm">
                  <Users className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                  User
                </TabsTrigger>
                <TabsTrigger value="agent" className="text-xs sm:text-sm">
                  <Video className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                  Influencer
                </TabsTrigger>
                {showAdminTab && (
                  <TabsTrigger value="admin" className="text-xs sm:text-sm">
                    <Shield className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                    Admin
                  </TabsTrigger>
                )}
              </TabsList>

              {/* USER TAB */}
              <TabsContent value="user">
                <div className="space-y-3 sm:space-y-4">
                  {!isSignup && (
                    <div className="flex gap-1 sm:gap-2 p-1 bg-gray-100 rounded-lg mb-3 sm:mb-4">
                      <button
                        type="button"
                        onClick={() => setLoginMethod('email')}
                        className={`flex-1 flex items-center justify-center gap-1 sm:gap-2 py-1.5 sm:py-2 px-2 sm:px-3 rounded-md transition-colors ${
                          loginMethod === 'email' ? 'bg-white shadow-sm' : 'text-gray-600'
                        }`}
                      >
                        <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm">Email/ID</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLoginMethod('mobile')}
                        className={`flex-1 flex items-center justify-center gap-1 sm:gap-2 py-1.5 sm:py-2 px-2 sm:px-3 rounded-md transition-colors ${
                          loginMethod === 'mobile' ? 'bg-white shadow-sm' : 'text-gray-600'
                        }`}
                      >
                        <Smartphone className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm">Mobile OTP</span>
                      </button>
                    </div>
                  )}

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
                          <Select value={gender} onValueChange={(v) => setGender(v as 'male' | 'female' | 'other')}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </>
                    )}
                    
                    {/* Auto-detect login field for non-signup */}
                    {!isSignup && loginMethod === 'email' && (
                      <div className="space-y-2">
                        <Label htmlFor="login-identifier">Email, Mobile, or User ID</Label>
                        <div className="relative">
                          <Input
                            id="login-identifier"
                            type="text"
                            placeholder={getIdentifierPlaceholder()}
                            value={loginIdentifier}
                            onChange={(e) => handleLoginIdentifierChange(e.target.value)}
                            className="pr-10"
                            required
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            {getIdentifierIcon()}
                          </div>
                        </div>
                        {identifierType !== 'unknown' && (
                          <p className="text-xs text-gray-500">
                            Detected: {identifierType === 'email' ? 'Email' : identifierType === 'mobile' ? 'Mobile' : 'User ID'}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Signup email field */}
                    {isSignup && (
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="user@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    )}

                    {/* Mobile OTP option for login */}
                    {!isSignup && loginMethod === 'mobile' && (
                      <div className="space-y-2">
                        <Label htmlFor="mobile">Mobile Number</Label>
                        <Input
                          id="mobile"
                          type="tel"
                          placeholder="+1 234 567 8900"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          required
                        />
                      </div>
                    )}

                    {/* Password field with visibility toggle */}
                    {loginMethod === 'email' && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="password">Password</Label>
                          {!isSignup && (
                            <button
                              type="button"
                              onClick={() => setShowForgotPassword(true)}
                              className="text-xs text-blue-600 hover:underline"
                            >
                              Forgot Password?
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <Input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pr-11"
                            required={isSignup}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    )}

                    <Button type="submit" className="w-full h-10 sm:h-11 text-sm sm:text-base" disabled={isLoading}>
                      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                      {loginMethod === 'mobile' && !isSignup
                        ? 'Send OTP' 
                        : (isSignup ? 'Sign Up as User' : 'Sign In as User')
                      }
                    </Button>
                  </form>
                </div>
              </TabsContent>

              {/* AGENT TAB */}
              <TabsContent value="agent">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                  <p className="text-xs text-green-800 flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    {isSignup ? 'Start as independent influencer. Join agencies later via contracts!' : 'Login with your influencer account'}
                  </p>
                </div>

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
                        <p className="text-xs text-gray-500">Influencers must be 18+ to provide services</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="agent-gender">Gender</Label>
                        <Select value={gender} onValueChange={(v) => setGender(v as 'male' | 'female' | 'other')}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select Gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="agent-phone">Phone Number</Label>
                        <Input
                          id="agent-phone"
                          type="tel"
                          placeholder="+1 234 567 8900"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                    </>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="agent-email">Email</Label>
                    <Input
                      id="agent-email"
                      type="email"
                      placeholder="influencer@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="agent-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="agent-password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pr-11"
                        required={isSignup}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    {isSignup ? 'Sign Up as Independent Influencer' : 'Sign In as Influencer'}
                  </Button>
                </form>
              </TabsContent>

              {/* ADMIN TAB */}
              {showAdminTab && (
                <TabsContent value="admin">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                    <p className="text-xs text-red-800 text-center flex items-center justify-center">
                      <Shield className="w-4 h-4 mr-1" />
                      Restricted Admin Access
                    </p>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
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
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-3 text-sm text-gray-500"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                      {isSignup ? 'Sign Up as Admin' : 'Sign In as Admin'}
                    </Button>
                  </form>
                </TabsContent>
              )}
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
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('user')}
                  className="text-xs h-9 sm:h-10 w-full"
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'User Demo'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('agent')}
                  className="text-xs h-9 sm:h-10 w-full"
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
                    className="text-xs h-9 sm:h-10 w-full bg-red-50 hover:bg-red-100"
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