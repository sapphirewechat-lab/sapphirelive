/**
 * 💰 REFUND POLICY
 * Clear refund terms for virtual currency and subscriptions
 */

import { motion } from 'motion/react';
import { DollarSign, CreditCard, RotateCcw, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function RefundPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-600 rounded-2xl flex items-center justify-center">
              <RotateCcw className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Refund Policy</h1>
              <p className="text-gray-400">Last Updated: January 2, 2026</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Overview */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                This Refund Policy explains our policies regarding refunds for purchases made on Sapphire Live, including virtual currency (Diamonds) and VIP subscriptions.
              </p>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-yellow-400 font-semibold flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  IMPORTANT NOTICE
                </p>
                <p className="mt-2">
                  Virtual currency and digital goods are generally non-refundable. Please read this policy carefully before making a purchase.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Diamond Purchases */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Diamond Purchases (Virtual Currency)
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <p className="text-red-400 font-bold">NON-REFUNDABLE</p>
                <p className="mt-2">
                  Diamond purchases are generally non-refundable. Once diamonds are credited to your account, they cannot be returned or exchanged for cash.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Exceptions (Eligible for Refund):</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <span><span className="text-white font-semibold">Technical Error:</span> Diamonds were not credited to your account after successful payment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <span><span className="text-white font-semibold">Duplicate Charge:</span> You were charged twice for the same purchase</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <span><span className="text-white font-semibold">Unauthorized Purchase:</span> Your account or payment method was used without permission (requires proof)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <span><span className="text-white font-semibold">Price Error:</span> Significant pricing error on our end (verified by us)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">NOT Eligible for Refund:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
                    <span>Diamonds already spent or used</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
                    <span>Change of mind or accidental purchase (unless unused)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
                    <span>Account suspension or termination due to policy violations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
                    <span>Dissatisfaction with platform features</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
                    <span>Gifted diamonds to other users</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Refund Window:</h3>
                <p>
                  Eligible refund requests must be submitted within <span className="text-purple-400 font-semibold">48 hours</span> of the purchase. After 48 hours, refunds will not be considered.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* VIP Subscriptions */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">VIP Subscription Refunds</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Monthly Subscriptions:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <span><span className="text-white font-semibold">7-Day Money-Back Guarantee:</span> First-time VIP subscribers can request a full refund within 7 days of purchase if no benefits were used</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <span><span className="text-white font-semibold">Pro-Rated Refunds:</span> Partial refunds for unused days if technical issues prevented access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
                    <span><span className="text-white font-semibold">No Refund:</span> After 7 days or if benefits were used</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Cancellation vs Refund:</h3>
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="text-blue-400 font-semibold">Important Distinction:</p>
                  <ul className="mt-2 space-y-1">
                    <li>• <span className="text-white">Cancel:</span> Stop future billing, keep current benefits until period ends</li>
                    <li>• <span className="text-white">Refund:</span> Request money back for current billing period</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Auto-Renewal:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Cancel anytime before renewal date to avoid next charge</li>
                  <li>No refund for auto-renewals unless technical error</li>
                  <li>Grace period: 24 hours after renewal for refund request</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Refund Process */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">How to Request a Refund</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Step-by-Step Process:</h3>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>
                    <span className="font-semibold text-white">Contact Support</span>
                    <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                      <li>Email: refunds@sapphirelive.com</li>
                      <li>In-App: Settings → Help → Request Refund</li>
                      <li>Subject: "Refund Request - [Order ID]"</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-semibold text-white">Provide Information</span>
                    <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                      <li>Your account username</li>
                      <li>Order ID or transaction ID</li>
                      <li>Purchase date and amount</li>
                      <li>Reason for refund request</li>
                      <li>Screenshots if applicable (payment confirmation, error messages)</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-semibold text-white">Wait for Review</span>
                    <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                      <li>Initial response: Within 24 hours</li>
                      <li>Investigation: 3-5 business days</li>
                      <li>Decision notification: Via email</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-semibold text-white">Refund Processing</span>
                    <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                      <li>Approved refunds: 5-10 business days to original payment method</li>
                      <li>Notification when refund is issued</li>
                    </ul>
                  </li>
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* Payment Method Specific */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Payment Method Specific Policies</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Credit/Debit Card (Stripe, Razorpay):</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Refund to original card: 5-10 business days</li>
                  <li>May appear as pending before final credit</li>
                  <li>Exact timing depends on your bank</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">UPI (India):</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Instant to same UPI ID used for payment</li>
                  <li>Usually within 1-2 hours</li>
                  <li>Maximum 24 hours</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">PayTM Wallet:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Refund to PayTM wallet instantly</li>
                  <li>Available for use immediately</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Apple App Store:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Managed by Apple's refund policy</li>
                  <li>Request through: reportaproblem.apple.com</li>
                  <li>We cannot process refunds for App Store purchases</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Google Play Store:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Managed by Google's refund policy</li>
                  <li>Request through: play.google.com/store/account</li>
                  <li>48-hour window for automatic approval</li>
                  <li>We cannot process refunds for Play Store purchases</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Chargebacks */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-400" />
                Important: Chargebacks
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                <p className="text-orange-400 font-bold">ALWAYS CONTACT US FIRST</p>
                <p className="mt-2">
                  Please contact our support team before initiating a chargeback with your bank. Chargebacks can result in account suspension.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Why Avoid Chargebacks:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Automatic account suspension during investigation</li>
                  <li>Loss of all purchased items and benefits</li>
                  <li>May result in permanent ban if fraudulent</li>
                  <li>Chargeback fees may apply</li>
                  <li>Damages trust relationship</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Legitimate Chargeback Reasons:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Unauthorized transaction (account hacked)</li>
                  <li>No response from support after 14 days</li>
                  <li>Fraud detected on payment method</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">What We Do:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Investigate all chargeback claims</li>
                  <li>Provide transaction evidence to payment processor</li>
                  <li>Work with you to resolve legitimate disputes</li>
                  <li>Take action against fraudulent chargebacks</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Special Circumstances */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Special Circumstances</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Account Ban/Suspension:</h3>
                <p className="mb-2">
                  If your account is banned or suspended for violating our Terms of Service:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>No refunds for diamonds or subscriptions</li>
                  <li>All purchases are final</li>
                  <li>Violation of terms forfeits refund rights</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Platform Shutdown:</h3>
                <p className="mb-2">
                  In the unlikely event Sapphire Live discontinues service:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>60-day advance notice</li>
                  <li>Pro-rated refunds for active VIP subscriptions</li>
                  <li>No refund for unused diamonds (virtual currency)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Technical Issues:</h3>
                <p className="mb-2">
                  Extended platform downtime or technical issues:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Service credits or bonus diamonds</li>
                  <li>Extension of VIP subscription</li>
                  <li>Partial refunds for severe disruptions (case-by-case)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Consumer Rights */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Your Consumer Rights</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Regional Laws:</h3>
                <p className="mb-2">
                  This policy complies with applicable consumer protection laws. In some regions, you may have additional rights:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><span className="text-purple-400">EU:</span> 14-day cooling-off period (unless service started)</li>
                  <li><span className="text-purple-400">Australia:</span> Consumer guarantees under ACL</li>
                  <li><span className="text-purple-400">UK:</span> Consumer Rights Act 2015 protections</li>
                  <li><span className="text-purple-400">India:</span> Consumer Protection Act 2019</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Nothing in this policy removes your statutory rights.</h3>
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Contact for Refunds</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <div className="bg-gradient-to-br from-blue-500/10 to-green-500/10 rounded-xl p-6 border border-blue-500/20">
                <p className="text-white font-semibold mb-2">Refund Support Team</p>
                <p>Email: refunds@sapphirelive.com</p>
                <p>Response Time: Within 24 hours</p>
                <p>Processing Time: 3-5 business days</p>
                <p className="mt-4 text-sm text-gray-400">
                  Please include your Order ID and detailed explanation for fastest processing.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Sapphire Live. All rights reserved.</p>
          <p className="mt-2">This Refund Policy is effective as of January 2, 2026</p>
        </div>
      </div>
    </div>
  );
}
