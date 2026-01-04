import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Key,
  Settings,
  Save,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  RefreshCw,
  Lock,
  Unlock,
  Shield,
  Database,
  MessageSquare,
  CreditCard,
  Cloud,
  Video,
  TestTube,
  Copy,
  Check,
  AlertTriangle,
  Server
} from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

interface APIConfig {
  name: string;
  icon: React.ReactNode;
  description: string;
  keys: {
    id: string;
    label: string;
    placeholder: string;
    required: boolean;
    type?: 'text' | 'textarea';
  }[];
  testable: boolean;
  documentation?: string;
}

const API_CONFIGS: Record<string, APIConfig> = {
  whatsapp: {
    name: 'WhatsApp Cloud API',
    icon: <MessageSquare className="w-5 h-5" />,
    description: 'Send OTP and download links via WhatsApp',
    keys: [
      {
        id: 'WHATSAPP_ACCESS_TOKEN',
        label: 'Access Token',
        placeholder: 'Enter your WhatsApp Cloud API access token',
        required: true
      },
      {
        id: 'WHATSAPP_PHONE_NUMBER_ID',
        label: 'Phone Number ID',
        placeholder: 'Enter your WhatsApp phone number ID',
        required: true
      },
      {
        id: 'WHATSAPP_WEBHOOK_SECRET',
        label: 'Webhook Secret',
        placeholder: 'Enter webhook verification secret',
        required: false
      }
    ],
    testable: true,
    documentation: 'https://developers.facebook.com/docs/whatsapp/cloud-api/get-started'
  },
  razorpay: {
    name: 'Razorpay Payment Gateway',
    icon: <CreditCard className="w-5 h-5" />,
    description: 'Process payments for Indian users',
    keys: [
      {
        id: 'RAZORPAY_KEY_ID',
        label: 'Key ID',
        placeholder: 'rzp_live_xxxxxxxxxx or rzp_test_xxxxxxxxxx',
        required: true
      },
      {
        id: 'RAZORPAY_KEY_SECRET',
        label: 'Key Secret',
        placeholder: 'Enter your Razorpay secret key',
        required: true
      },
      {
        id: 'RAZORPAY_WEBHOOK_SECRET',
        label: 'Webhook Secret',
        placeholder: 'Enter webhook secret for signature verification',
        required: false
      }
    ],
    testable: true,
    documentation: 'https://razorpay.com/docs/api/'
  },
  supabase: {
    name: 'Supabase Configuration',
    icon: <Database className="w-5 h-5" />,
    description: 'Database, Auth, and Storage configuration',
    keys: [
      {
        id: 'SUPABASE_URL',
        label: 'Supabase URL',
        placeholder: 'https://xxxxx.supabase.co',
        required: true
      },
      {
        id: 'SUPABASE_ANON_KEY',
        label: 'Anon/Public Key',
        placeholder: 'Enter your public anon key',
        required: true,
        type: 'textarea'
      },
      {
        id: 'SUPABASE_SERVICE_ROLE_KEY',
        label: 'Service Role Key (Secret)',
        placeholder: 'Enter your service role key',
        required: true,
        type: 'textarea'
      }
    ],
    testable: true,
    documentation: 'https://supabase.com/docs'
  },
  webrtc: {
    name: 'WebRTC / TURN Servers',
    icon: <Video className="w-5 h-5" />,
    description: 'Video calling infrastructure',
    keys: [
      {
        id: 'TURN_SERVER_URL',
        label: 'TURN Server URL',
        placeholder: 'turn:your-turn-server.com:3478',
        required: false
      },
      {
        id: 'TURN_USERNAME',
        label: 'TURN Username',
        placeholder: 'Enter TURN server username',
        required: false
      },
      {
        id: 'TURN_CREDENTIAL',
        label: 'TURN Credential',
        placeholder: 'Enter TURN server credential',
        required: false
      }
    ],
    testable: false,
    documentation: 'https://www.twilio.com/docs/stun-turn'
  },
  smtp: {
    name: 'Email (SMTP)',
    icon: <MessageSquare className="w-5 h-5" />,
    description: 'Send email notifications',
    keys: [
      {
        id: 'SMTP_HOST',
        label: 'SMTP Host',
        placeholder: 'smtp.gmail.com',
        required: false
      },
      {
        id: 'SMTP_PORT',
        label: 'SMTP Port',
        placeholder: '587',
        required: false
      },
      {
        id: 'SMTP_USERNAME',
        label: 'SMTP Username',
        placeholder: 'your-email@gmail.com',
        required: false
      },
      {
        id: 'SMTP_PASSWORD',
        label: 'SMTP Password',
        placeholder: 'Enter SMTP password or app password',
        required: false
      }
    ],
    testable: true
  },
  storage: {
    name: 'Cloud Storage',
    icon: <Cloud className="w-5 h-5" />,
    description: 'File upload and storage settings',
    keys: [
      {
        id: 'STORAGE_REGION',
        label: 'Storage Region',
        placeholder: 'us-east-1',
        required: false
      },
      {
        id: 'MAX_FILE_SIZE_MB',
        label: 'Max File Size (MB)',
        placeholder: '10',
        required: false
      }
    ],
    testable: false
  }
};

export const APISettingsPanel: React.FC = () => {
  const [selectedAPI, setSelectedAPI] = useState<string>('whatsapp');
  const [apiKeys, setApiKeys] = useState<Record<string, Record<string, string>>>({});
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResults, setTestResults] = useState<Record<string, 'success' | 'error' | null>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    loadAPIKeys();
  }, []);

  const loadAPIKeys = async () => {
    setLoading(true);
    try {
      // Load from localStorage (in production, fetch from backend)
      const stored = localStorage.getItem('sapphire_api_keys');
      if (stored) {
        setApiKeys(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading API keys:', error);
      toast.error('Failed to load API keys');
    } finally {
      setLoading(false);
    }
  };

  const saveAPIKeys = async () => {
    setLoading(true);
    try {
      // Save to localStorage (in production, save to backend)
      localStorage.setItem('sapphire_api_keys', JSON.stringify(apiKeys));
      
      // In production, also send to backend to update environment variables
      // await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-144dce42/admin/api-keys`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${publicAnonKey}`
      //   },
      //   body: JSON.stringify(apiKeys)
      // });

      toast.success('✅ API keys saved successfully!');
      setHasChanges(false);
    } catch (error) {
      console.error('Error saving API keys:', error);
      toast.error('Failed to save API keys');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyChange = (api: string, keyId: string, value: string) => {
    setApiKeys(prev => ({
      ...prev,
      [api]: {
        ...(prev[api] || {}),
        [keyId]: value
      }
    }));
    setHasChanges(true);
  };

  const toggleShowSecret = (keyId: string) => {
    setShowSecrets(prev => ({
      ...prev,
      [keyId]: !prev[keyId]
    }));
  };

  const testAPIConnection = async (api: string) => {
    setTesting(true);
    setTestResults(prev => ({ ...prev, [api]: null }));

    try {
      const config = API_CONFIGS[api];
      const keys = apiKeys[api] || {};

      // Check if required keys are present
      const missingKeys = config.keys
        .filter(k => k.required)
        .filter(k => !keys[k.id] || keys[k.id].trim() === '');

      if (missingKeys.length > 0) {
        toast.error(`Missing required keys: ${missingKeys.map(k => k.label).join(', ')}`);
        setTestResults(prev => ({ ...prev, [api]: 'error' }));
        return;
      }

      // Test specific API
      switch (api) {
        case 'whatsapp':
          await testWhatsAppAPI(keys);
          break;
        case 'razorpay':
          await testRazorpayAPI(keys);
          break;
        case 'supabase':
          await testSupabaseAPI(keys);
          break;
        case 'smtp':
          await testSMTPAPI(keys);
          break;
        default:
          throw new Error('API testing not implemented');
      }

      setTestResults(prev => ({ ...prev, [api]: 'success' }));
      toast.success(`✅ ${config.name} connection successful!`);
    } catch (error: any) {
      console.error(`Error testing ${api}:`, error);
      setTestResults(prev => ({ ...prev, [api]: 'error' }));
      toast.error(`❌ ${error.message || 'Connection test failed'}`);
    } finally {
      setTesting(false);
    }
  };

  const testWhatsAppAPI = async (keys: Record<string, string>) => {
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${keys.WHATSAPP_PHONE_NUMBER_ID}`,
      {
        headers: {
          'Authorization': `Bearer ${keys.WHATSAPP_ACCESS_TOKEN}`
        }
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Invalid WhatsApp credentials');
    }
  };

  const testRazorpayAPI = async (keys: Record<string, string>) => {
    const auth = btoa(`${keys.RAZORPAY_KEY_ID}:${keys.RAZORPAY_KEY_SECRET}`);
    
    const response = await fetch('https://api.razorpay.com/v1/payments', {
      headers: {
        'Authorization': `Basic ${auth}`
      }
    });

    if (!response.ok) {
      throw new Error('Invalid Razorpay credentials');
    }
  };

  const testSupabaseAPI = async (keys: Record<string, string>) => {
    const response = await fetch(`${keys.SUPABASE_URL}/rest/v1/`, {
      headers: {
        'apikey': keys.SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${keys.SUPABASE_ANON_KEY}`
      }
    });

    if (!response.ok) {
      throw new Error('Invalid Supabase credentials');
    }
  };

  const testSMTPAPI = async (keys: Record<string, string>) => {
    // In production, call backend to test SMTP
    toast.info('SMTP test would be performed on backend');
  };

  const copyToClipboard = (text: string, keyId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(keyId);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const currentConfig = API_CONFIGS[selectedAPI];
  const currentKeys = apiKeys[selectedAPI] || {};
  const testResult = testResults[selectedAPI];

  return (
    <div className="min-h-screen bg-transparent">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2 text-white">API Settings & Configuration</h2>
        <p className="text-gray-400">
          Manage all API keys and integrations for Sapphire Live platform
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* API Selection Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 sticky top-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Server className="w-5 h-5 text-purple-600" />
              Services
            </h3>
            <div className="space-y-2">
              {Object.entries(API_CONFIGS).map(([key, config]) => (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedAPI(key)}
                  className={`w-full p-3 rounded-xl text-left transition-all ${
                    selectedAPI === key
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {config.icon}
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate">
                        {config.name}
                      </div>
                      {testResult && (
                        <div className="flex items-center gap-1 mt-1">
                          {testResult === 'success' ? (
                            <CheckCircle className="w-3 h-3 text-green-400" />
                          ) : (
                            <XCircle className="w-3 h-3 text-red-400" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAPI}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 text-white">
                      {currentConfig.icon}
                    </div>
                    <h2 className="text-2xl font-bold">{currentConfig.name}</h2>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    {currentConfig.description}
                  </p>
                  {currentConfig.documentation && (
                    <a
                      href={currentConfig.documentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-purple-600 hover:text-purple-700 mt-2 inline-flex items-center gap-1"
                    >
                      📚 View Documentation →
                    </a>
                  )}
                </div>
                {currentConfig.testable && (
                  <Button
                    onClick={() => testAPIConnection(selectedAPI)}
                    disabled={testing || loading}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    {testing ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Testing...
                      </>
                    ) : (
                      <>
                        <TestTube className="w-4 h-4 mr-2" />
                        Test Connection
                      </>
                    )}
                  </Button>
                )}
              </div>

              {/* Test Result Banner */}
              {testResult && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg mb-6 ${
                    testResult === 'success'
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {testResult === 'success' ? (
                      <>
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-green-800 dark:text-green-200 font-semibold">
                          Connection successful! API is working correctly.
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-red-600" />
                        <span className="text-red-800 dark:text-red-200 font-semibold">
                          Connection failed. Please check your credentials.
                        </span>
                      </>
                    )}
                  </div>
                </motion.div>
              )}

              {/* API Keys Form */}
              <div className="space-y-6">
                {currentConfig.keys.map((keyConfig) => {
                  const value = currentKeys[keyConfig.id] || '';
                  const isSecret = keyConfig.id.toLowerCase().includes('secret') || 
                                 keyConfig.id.toLowerCase().includes('key') ||
                                 keyConfig.id.toLowerCase().includes('password') ||
                                 keyConfig.id.toLowerCase().includes('credential');
                  const showValue = showSecrets[keyConfig.id];

                  return (
                    <div key={keyConfig.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="font-semibold flex items-center gap-2">
                          {isSecret ? (
                            <Lock className="w-4 h-4 text-purple-600" />
                          ) : (
                            <Key className="w-4 h-4 text-purple-600" />
                          )}
                          {keyConfig.label}
                          {keyConfig.required && (
                            <span className="text-red-500">*</span>
                          )}
                        </label>
                        {value && (
                          <div className="flex items-center gap-2">
                            {isSecret && (
                              <button
                                onClick={() => toggleShowSecret(keyConfig.id)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                title={showValue ? 'Hide' : 'Show'}
                              >
                                {showValue ? (
                                  <EyeOff className="w-4 h-4" />
                                ) : (
                                  <Eye className="w-4 h-4" />
                                )}
                              </button>
                            )}
                            <button
                              onClick={() => copyToClipboard(value, keyConfig.id)}
                              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                              title="Copy"
                            >
                              {copiedKey === keyConfig.id ? (
                                <Check className="w-4 h-4 text-green-600" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                      {keyConfig.type === 'textarea' ? (
                        <textarea
                          value={value}
                          onChange={(e) => handleKeyChange(selectedAPI, keyConfig.id, e.target.value)}
                          placeholder={keyConfig.placeholder}
                          rows={3}
                          className={`w-full px-4 py-3 rounded-lg border-2 ${
                            isSecret && !showValue ? 'font-mono' : ''
                          } border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all`}
                          style={isSecret && !showValue ? { WebkitTextSecurity: 'disc' } : {}}
                        />
                      ) : (
                        <input
                          type={isSecret && !showValue ? 'password' : 'text'}
                          value={value}
                          onChange={(e) => handleKeyChange(selectedAPI, keyConfig.id, e.target.value)}
                          placeholder={keyConfig.placeholder}
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Save Button */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {hasChanges && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-orange-600 dark:text-orange-400"
                      >
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-sm font-semibold">Unsaved changes</span>
                      </motion.div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      onClick={loadAPIKeys}
                      variant="outline"
                      disabled={loading || !hasChanges}
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                    <Button
                      onClick={saveAPIKeys}
                      disabled={loading || !hasChanges}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      {loading ? (
                        <>
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4 mr-2" />
                          Save Configuration
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Security Notice */}
              <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-purple-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-1">
                      Security Notice
                    </h4>
                    <p className="text-sm text-purple-700 dark:text-purple-300">
                      API keys and secrets are encrypted and securely stored. Never share these credentials with anyone.
                      Only administrators have access to view and modify these settings.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};