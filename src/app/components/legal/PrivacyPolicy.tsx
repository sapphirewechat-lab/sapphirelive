/**
 * 📜 PRIVACY POLICY
 * GDPR, CCPA, and India IT Act compliant privacy policy
 */

import { motion } from 'motion/react';
import { Shield, Lock, Eye, Database, UserCheck, Globe, Mail, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Privacy Policy</h1>
              <p className="text-gray-400">Last Updated: January 2, 2026</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Introduction */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Introduction
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                Welcome to Sapphire Live ("we," "our," or "us"). We are committed to protecting your privacy and personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our video calling platform and related services.
              </p>
              <p>
                This policy complies with:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>General Data Protection Regulation (GDPR) - EU</li>
                <li>California Consumer Privacy Act (CCPA) - USA</li>
                <li>Information Technology Act, 2000 - India</li>
                <li>Other applicable data protection laws</li>
              </ul>
              <p className="text-yellow-400 font-semibold">
                By using Sapphire Live, you agree to the collection and use of information in accordance with this policy.
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Database className="w-5 h-5" />
                Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">1. Personal Information</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Name, email address, phone number</li>
                  <li>Date of birth, gender, location</li>
                  <li>Profile photo and bio</li>
                  <li>Payment information (processed securely by third-party providers)</li>
                  <li>Government-issued ID (for age verification)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">2. Usage Information</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Video call logs and duration</li>
                  <li>Messages and chat history</li>
                  <li>Virtual gifts and purchases</li>
                  <li>Game activity and betting history</li>
                  <li>Device information (IP address, browser, OS)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">3. Automatically Collected Information</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Cookies and similar tracking technologies</li>
                  <li>Analytics data (page views, session duration)</li>
                  <li>Device identifiers and network information</li>
                  <li>Location data (with your permission)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">4. Audio and Video Content</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Live video calls (not recorded unless reported)</li>
                  <li>Live streams (stored temporarily for moderation)</li>
                  <li>Reels and uploaded content</li>
                  <li>AI moderation analysis (automated, no human review unless flagged)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Your Information */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Eye className="w-5 h-5" />
                How We Use Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-2">
              <p>We use your information to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Provide and maintain our services</li>
                <li>Process payments and transactions</li>
                <li>Facilitate video calls and live streaming</li>
                <li>Personalize your experience</li>
                <li>Send notifications about your account</li>
                <li>Prevent fraud and abuse</li>
                <li>Comply with legal obligations</li>
                <li>Improve our platform and develop new features</li>
                <li>Moderate content using AI to ensure community safety</li>
                <li>Send marketing communications (with your consent)</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Sharing */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Data Sharing and Disclosure
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>We may share your information with:</p>
              
              <div>
                <h3 className="text-white font-semibold mb-2">Service Providers</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Payment processors (Razorpay, Stripe, PayTM)</li>
                  <li>Cloud hosting services (Supabase, AWS)</li>
                  <li>Analytics providers (Google Analytics)</li>
                  <li>Customer support tools</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Legal Requirements</h3>
                <p>We may disclose your information if required by law or to:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Comply with legal processes</li>
                  <li>Protect our rights and property</li>
                  <li>Prevent fraud or illegal activities</li>
                  <li>Protect user safety</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Business Transfers</h3>
                <p>In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new entity.</p>
              </div>

              <p className="text-yellow-400 font-semibold">
                We do NOT sell your personal data to third parties for marketing purposes.
              </p>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Data Security
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-2">
              <p>We implement industry-standard security measures:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>End-to-end encryption for video calls</li>
                <li>SSL/TLS encryption for data transmission</li>
                <li>Secure data storage with encryption at rest</li>
                <li>Regular security audits and penetration testing</li>
                <li>Two-factor authentication (2FA)</li>
                <li>Access controls and monitoring</li>
                <li>DDoS protection</li>
              </ul>
              <p className="text-gray-400 italic mt-4">
                Note: No method of transmission over the internet is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.
              </p>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <UserCheck className="w-5 h-5" />
                Your Privacy Rights
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>Depending on your location, you have the following rights:</p>
              
              <div>
                <h3 className="text-white font-semibold mb-2">GDPR Rights (EU Users)</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Right to access your personal data</li>
                  <li>Right to rectification (correction)</li>
                  <li>Right to erasure ("right to be forgotten")</li>
                  <li>Right to restrict processing</li>
                  <li>Right to data portability</li>
                  <li>Right to object to processing</li>
                  <li>Right to withdraw consent</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">CCPA Rights (California Users)</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Right to know what data is collected</li>
                  <li>Right to delete personal information</li>
                  <li>Right to opt-out of data sale (we don't sell data)</li>
                  <li>Right to non-discrimination</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">How to Exercise Your Rights</h3>
                <p>To exercise any of these rights, contact us at:</p>
                <div className="bg-white/5 rounded-lg p-4 mt-2">
                  <p className="font-semibold text-white">Email: privacy@sapphirelive.com</p>
                  <p>Response time: Within 30 days</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Retention */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Data Retention</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-2">
              <p>We retain your data for as long as:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Your account is active</li>
                <li>Needed to provide services</li>
                <li>Required by law (financial records: 7 years)</li>
                <li>Necessary for legitimate business purposes</li>
              </ul>
              <p className="mt-4">
                After account deletion, we retain some information for up to 90 days for backup and legal compliance. Anonymized data may be retained indefinitely for analytics.
              </p>
            </CardContent>
          </Card>

          {/* Children's Privacy */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Children's Privacy</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <p className="text-red-400 font-semibold mb-2">
                Sapphire Live is strictly for users 18 years and older.
              </p>
              <p>
                We do not knowingly collect information from anyone under 18. If we discover that a user is under 18, we will immediately delete their account and all associated data.
              </p>
              <p className="mt-2">
                Parents/guardians: If you believe your child has created an account, please contact us immediately at privacy@sapphirelive.com.
              </p>
            </CardContent>
          </Card>

          {/* International Transfers */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">International Data Transfers</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <p>
                Your information may be transferred to and processed in countries outside your residence. We ensure adequate protection through:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                <li>Standard Contractual Clauses (SCCs)</li>
                <li>Privacy Shield frameworks (where applicable)</li>
                <li>Adequacy decisions by regulatory authorities</li>
              </ul>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Cookies and Tracking</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-2">
              <p>We use cookies and similar technologies for:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Essential functionality (login, preferences)</li>
                <li>Analytics and performance monitoring</li>
                <li>Personalization</li>
                <li>Advertising (with your consent)</li>
              </ul>
              <p className="mt-4">
                You can control cookies through your browser settings. See our Cookie Policy for more details.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Policy */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Changes to This Policy</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <p>
                We may update this Privacy Policy from time to time. We will notify you of significant changes via:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                <li>Email notification</li>
                <li>In-app notification</li>
                <li>Website banner</li>
              </ul>
              <p className="mt-4">
                Your continued use of Sapphire Live after changes constitutes acceptance of the updated policy.
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <p className="mb-4">For privacy-related questions or concerns:</p>
              <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-500/20">
                <p className="text-white font-semibold mb-2">Sapphire Live Privacy Team</p>
                <p>Email: privacy@sapphirelive.com</p>
                <p>Support: support@sapphirelive.com</p>
                <p>Address: [Your Business Address]</p>
                <p className="mt-4 text-sm text-gray-400">
                  EU Representative: [EU Contact if applicable]<br />
                  Data Protection Officer: dpo@sapphirelive.com
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Sapphire Live. All rights reserved.</p>
          <p className="mt-2">This policy is effective as of January 2, 2026</p>
        </div>
      </div>
    </div>
  );
}
