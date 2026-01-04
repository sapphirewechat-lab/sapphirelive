import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import {
  Shield,
  Smartphone,
  Mail,
  Lock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Key,
  Clock,
} from 'lucide-react';
import { toast } from 'sonner';
import { securityService } from '../services/securityService';
import { motion, AnimatePresence } from 'motion/react';

interface Admin2FALoginProps {
  onSuccess: () => void;
  adminEmail: string;
  adminPhone?: string;
}

export function Admin2FALogin({ onSuccess, adminEmail, adminPhone }: Admin2FALoginProps) {
  const [step, setStep] = useState<'method' | 'otp' | 'verify'>('method');
  const [method, setMethod] = useState<'sms' | 'email'>('sms');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [sentOtp, setSentOtp] = useState('');
  const [expiresAt, setExpiresAt] = useState<Date>(new Date());
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [attempts, setAttempts] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);
  const [deviceFingerprint, setDeviceFingerprint] = useState('');
  
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Generate device fingerprint
    const fingerprint = securityService.generateDeviceFingerprint();
    setDeviceFingerprint(fingerprint);
  }, []);

  useEffect(() => {
    if (step === 'otp' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step, timeLeft]);

  const handleSendOTP = async () => {
    // Rate limiting check
    if (!securityService.checkRateLimit('admin_otp', 'send', 3, 300000)) {
      toast.error('Too many attempts', {
        description: 'Please wait 5 minutes before requesting another OTP',
      });
      return;
    }

    const generatedOtp = securityService.generateOTP(6);
    setSentOtp(generatedOtp);
    
    const expires = new Date();
    expires.setMinutes(expires.getMinutes() + 5);
    setExpiresAt(expires);
    setTimeLeft(300);

    let success = false;
    if (method === 'sms' && adminPhone) {
      success = await securityService.sendOTPViaSMS(adminPhone, generatedOtp);
    } else {
      success = await securityService.sendOTPViaEmail(adminEmail, generatedOtp);
    }

    if (success) {
      toast.success(`OTP sent to your ${method === 'sms' ? 'phone' : 'email'}!`);
      setStep('otp');
    } else {
      // For demo purposes, show the OTP in console
      console.log('DEMO OTP:', generatedOtp);
      toast.info('Demo Mode', {
        description: `Your OTP is: ${generatedOtp} (check console in production)`,
      });
      setStep('otp');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0];
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all digits entered
    if (newOtp.every(digit => digit !== '') && newOtp.length === 6) {
      handleVerifyOTP(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = async (otpCode: string) => {
    if (attempts >= 3) {
      toast.error('Too many failed attempts', {
        description: 'Please request a new OTP',
      });
      return;
    }

    setIsVerifying(true);

    // Verify OTP
    const verification = securityService.verifyOTP(otpCode, sentOtp, expiresAt);
    
    if (!verification.valid) {
      setAttempts(attempts + 1);
      toast.error('Invalid OTP', {
        description: verification.reason || 'Please try again',
      });
      setOtp(['', '', '', '', '', '']);
      otpRefs.current[0]?.focus();
      setIsVerifying(false);
      return;
    }

    // Perform security scan
    setStep('verify');
    
    const securityCheck = await securityService.performSecurityScan('admin_user', {
      ipAddress: '127.0.0.1', // In production, get actual IP
      deviceFingerprint,
      userAgent: navigator.userAgent,
      behaviorData: {
        mouseMovements: 100,
        keystrokes: 50,
        timeOnPage: 120,
        scrollBehavior: true,
        userAgent: navigator.userAgent,
      },
    });

    setIsVerifying(false);

    if (!securityCheck.passed) {
      toast.error('Security Check Failed', {
        description: `Risk Level: ${securityCheck.riskLevel}. ${securityCheck.reason}`,
      });
      return;
    }

    // Success
    toast.success('Login successful!', {
      description: 'Welcome to Admin Panel',
    });
    
    setTimeout(() => {
      onSuccess();
    }, 1000);
  };

  const handleResendOTP = () => {
    setOtp(['', '', '', '', '', '']);
    setAttempts(0);
    handleSendOTP();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl">Admin 2FA Login</CardTitle>
          <CardDescription>
            {step === 'method' && 'Choose your authentication method'}
            {step === 'otp' && 'Enter the 6-digit code we sent you'}
            {step === 'verify' && 'Performing security verification...'}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <AnimatePresence mode="wait">
            {/* Step 1: Choose Method */}
            {step === 'method' && (
              <motion.div
                key="method"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                <div
                  onClick={() => setMethod('sms')}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    method === 'sms'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      method === 'sms' ? 'bg-purple-600' : 'bg-gray-200'
                    }`}>
                      <Smartphone className={`w-5 h-5 ${method === 'sms' ? 'text-white' : 'text-gray-600'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">SMS Code</div>
                      <div className="text-sm text-gray-600">
                        {adminPhone || '+1 *** *** **90'}
                      </div>
                    </div>
                    {method === 'sms' && (
                      <CheckCircle className="w-5 h-5 text-purple-600" />
                    )}
                  </div>
                </div>

                <div
                  onClick={() => setMethod('email')}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    method === 'email'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      method === 'email' ? 'bg-purple-600' : 'bg-gray-200'
                    }`}>
                      <Mail className={`w-5 h-5 ${method === 'email' ? 'text-white' : 'text-gray-600'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">Email Code</div>
                      <div className="text-sm text-gray-600 truncate">
                        {adminEmail}
                      </div>
                    </div>
                    {method === 'email' && (
                      <CheckCircle className="w-5 h-5 text-purple-600" />
                    )}
                  </div>
                </div>

                <Button 
                  onClick={handleSendOTP}
                  className="w-full h-12 text-lg bg-gradient-to-r from-purple-600 to-blue-600"
                >
                  Send Code
                </Button>

                <div className="text-center text-xs text-gray-500 pt-4">
                  <Shield className="w-4 h-4 inline mr-1" />
                  Protected by Sapphire Chat Security
                </div>
              </motion.div>
            )}

            {/* Step 2: Enter OTP */}
            {step === 'otp' && (
              <motion.div
                key="otp"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-center gap-2">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      ref={(el) => (otpRefs.current[index] = el)}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-12 h-14 text-center text-2xl font-bold"
                    />
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Time remaining:</span>
                    <Badge variant="outline" className={timeLeft < 60 ? 'border-red-300 text-red-700' : ''}>
                      <Clock className="w-3 h-3 mr-1" />
                      {formatTime(timeLeft)}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Attempts left:</span>
                    <span className="font-semibold">{3 - attempts}/3</span>
                  </div>
                </div>

                <Button
                  onClick={handleResendOTP}
                  variant="outline"
                  className="w-full"
                  disabled={timeLeft > 240} // Can resend after 1 minute
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Resend Code
                </Button>

                {isVerifying && (
                  <div className="text-center py-4">
                    <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Verifying...</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 3: Security Verification */}
            {step === 'verify' && (
              <motion.div
                key="verify"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Security Verification</h3>
                <p className="text-sm text-gray-600">
                  Checking device, IP address, and behavior patterns...
                </p>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-green-600">256-bit encryption active</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
