/**
 * 📜 TERMS OF SERVICE
 * Comprehensive legal terms for Sapphire Live platform
 */

import { motion } from 'motion/react';
import { FileText, AlertTriangle, Shield, CreditCard, Ban, Scale } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
              <Scale className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Terms of Service</h1>
              <p className="text-gray-400">Last Updated: January 2, 2026</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Agreement */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Agreement to Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                These Terms of Service ("Terms") constitute a legally binding agreement between you and Sapphire Live ("Company," "we," "us," or "our") governing your access to and use of the Sapphire Live platform, including our website, mobile applications, and services (collectively, the "Services").
              </p>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-yellow-400 font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  IMPORTANT NOTICE
                </p>
                <p className="mt-2">
                  BY ACCESSING OR USING OUR SERVICES, YOU AGREE TO BE BOUND BY THESE TERMS. IF YOU DO NOT AGREE, DO NOT USE OUR SERVICES.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Eligibility */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Eligibility
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <p className="text-red-400 font-bold text-lg">18+ ONLY</p>
                <p className="mt-2">
                  You must be at least 18 years old to use Sapphire Live. By creating an account, you represent and warrant that you are 18 years of age or older.
                </p>
              </div>
              <p>Additional eligibility requirements:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>You must provide accurate and truthful information</li>
                <li>You must have legal capacity to enter into binding contracts</li>
                <li>You must not be prohibited from using our Services under applicable law</li>
                <li>You must comply with all local laws and regulations</li>
                <li>You must verify your identity when requested</li>
              </ul>
            </CardContent>
          </Card>

          {/* Account Registration */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Account Registration and Security</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Creating an Account</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Provide accurate, complete information</li>
                  <li>Maintain and update your information</li>
                  <li>Keep your password secure and confidential</li>
                  <li>Notify us immediately of unauthorized access</li>
                  <li>You are responsible for all activities under your account</li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Account Types</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><span className="text-purple-400">User Account:</span> For general platform access</li>
                  <li><span className="text-pink-400">Influencer Account:</span> For content creators (requires approval)</li>
                  <li><span className="text-red-400">Admin Account:</span> For platform administration (invitation only)</li>
                </ul>
              </div>
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                <p className="text-orange-400 font-semibold">Account Suspension</p>
                <p className="mt-2">
                  We reserve the right to suspend or terminate your account at any time for violations of these Terms, fraudulent activity, or any other reason at our sole discretion.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* User Conduct */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Ban className="w-5 h-5" />
                Prohibited Conduct
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p className="text-white font-semibold">You agree NOT to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Impersonate any person or entity</li>
                <li>Use the Services for illegal purposes</li>
                <li>Harass, abuse, or harm others</li>
                <li>Share explicit or inappropriate content</li>
                <li>Engage in hate speech or discrimination</li>
                <li>Spam or send unsolicited messages</li>
                <li>Attempt to hack or breach security</li>
                <li>Scrape or data mine our platform</li>
                <li>Use bots or automated systems</li>
                <li>Share or distribute malware</li>
                <li>Violate intellectual property rights</li>
                <li>Engage in fraud or deceptive practices</li>
                <li>Promote or facilitate illegal gambling</li>
                <li>Share personal information of others without consent</li>
                <li>Circumvent payment systems</li>
              </ul>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mt-4">
                <p className="text-red-400 font-bold">Violation Consequences:</p>
                <p className="mt-2">
                  Violations may result in immediate account termination, content removal, legal action, and reporting to law enforcement authorities.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Content */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">User Content and Intellectual Property</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Your Content</h3>
                <p>You retain ownership of content you create and share ("User Content"). However, you grant us:</p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>A worldwide, non-exclusive, royalty-free license to use, store, display, and distribute your content</li>
                  <li>The right to moderate, remove, or restrict access to content that violates these Terms</li>
                  <li>Permission to use your content for platform improvement and AI training</li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Content Standards</h3>
                <p>All User Content must:</p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>Comply with applicable laws</li>
                  <li>Not infringe third-party rights</li>
                  <li>Not contain explicit sexual content (except for approved influencers in private sessions)</li>
                  <li>Not promote violence, terrorism, or illegal activities</li>
                  <li>Be appropriate for our community</li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">AI Content Moderation</h3>
                <p>
                  We use AI-powered moderation to scan live streams and content for violations. Flagged content may be reviewed by our moderation team.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Payments */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payments and Virtual Currency
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Diamonds (Virtual Currency)</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Diamonds are virtual currency with no real-world value</li>
                  <li>Diamonds are non-refundable except as required by law</li>
                  <li>Pricing varies by country and is subject to change</li>
                  <li>Unused diamonds have no expiration date</li>
                  <li>Diamonds cannot be transferred between accounts</li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">VIP Subscriptions</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Subscriptions auto-renew unless cancelled</li>
                  <li>Cancel anytime through account settings</li>
                  <li>Refunds processed according to our Refund Policy</li>
                  <li>Benefits active until subscription expires</li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Payment Processing</h3>
                <p>We use third-party payment processors:</p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>Razorpay (India)</li>
                  <li>Stripe (International)</li>
                  <li>PayTM (India)</li>
                  <li>UPI (India)</li>
                </ul>
                <p className="mt-2">
                  Payment information is processed securely. We do not store full credit card details.
                </p>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-blue-400 font-semibold">Influencer Earnings</p>
                <p className="mt-2">
                  Influencers earn revenue from gifts, subscriptions, and video calls. Earnings are subject to our Revenue Sharing Agreement and applicable taxes.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Gaming */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Gaming and Betting</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                <p className="text-orange-400 font-bold">Entertainment Only</p>
                <p className="mt-2">
                  All games use virtual currency (Diamonds) only. No real money gambling. Games are for entertainment purposes and outcomes may be influenced by algorithms.
                </p>
              </div>
              <p>Game Rules:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Must be 18+ to play betting games</li>
                <li>Bet amounts limited per game</li>
                <li>Winnings paid in Diamonds only</li>
                <li>Games may be disabled in certain jurisdictions</li>
                <li>We reserve the right to void suspicious bets</li>
                <li>Game algorithms are proprietary and confidential</li>
              </ul>
            </CardContent>
          </Card>

          {/* Disclaimers */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Disclaimers and Limitations</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div className="bg-gray-500/10 border border-gray-500/30 rounded-lg p-4">
                <p className="text-white font-bold uppercase">Services Provided "As Is"</p>
                <p className="mt-2">
                  WE PROVIDE THE SERVICES "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DO NOT GUARANTEE UNINTERRUPTED, ERROR-FREE, OR SECURE OPERATION.
                </p>
              </div>
              <p><span className="text-white font-semibold">Limitation of Liability:</span></p>
              <p>
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, SAPPHIRE LIVE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFITS, DATA LOSS, OR BUSINESS INTERRUPTION.
              </p>
              <p>
                OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID TO US IN THE PAST 12 MONTHS, OR $100 (WHICHEVER IS GREATER).
              </p>
            </CardContent>
          </Card>

          {/* Indemnification */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Indemnification</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <p>
                You agree to indemnify, defend, and hold harmless Sapphire Live, its officers, directors, employees, and agents from any claims, liabilities, damages, losses, and expenses (including legal fees) arising from:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                <li>Your use of the Services</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any third-party rights</li>
                <li>Your User Content</li>
              </ul>
            </CardContent>
          </Card>

          {/* Dispute Resolution */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Dispute Resolution</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Governing Law</h3>
                <p>These Terms are governed by the laws of [Your Jurisdiction], without regard to conflict of law provisions.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Arbitration</h3>
                <p>
                  Any disputes shall be resolved through binding arbitration in accordance with [Arbitration Rules]. You waive your right to a jury trial.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Class Action Waiver</h3>
                <p>
                  You agree to resolve disputes on an individual basis only. No class actions, class arbitrations, or representative actions.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Termination</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p><span className="text-white font-semibold">By You:</span> You may delete your account at any time through account settings.</p>
              <p><span className="text-white font-semibold">By Us:</span> We may suspend or terminate your account for:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Violations of these Terms</li>
                <li>Fraudulent or illegal activity</li>
                <li>Extended account inactivity</li>
                <li>Chargebacks or payment disputes</li>
                <li>Any other reason at our discretion</li>
              </ul>
              <p className="mt-4">
                Upon termination, your right to use the Services ceases immediately. Purchased Diamonds and subscriptions are non-refundable except as required by law.
              </p>
            </CardContent>
          </Card>

          {/* Changes */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Changes to Terms</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <p>
                We may update these Terms at any time. Material changes will be notified via email or in-app notification. Your continued use after changes constitutes acceptance.
              </p>
              <p className="mt-4">
                It is your responsibility to review these Terms periodically.
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <p className="mb-4">For questions about these Terms:</p>
              <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20">
                <p className="text-white font-semibold mb-2">Sapphire Live Legal Team</p>
                <p>Email: legal@sapphirelive.com</p>
                <p>Support: support@sapphirelive.com</p>
                <p>Address: [Your Business Address]</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Sapphire Live. All rights reserved.</p>
          <p className="mt-2">These Terms are effective as of January 2, 2026</p>
        </div>
      </div>
    </div>
  );
}
