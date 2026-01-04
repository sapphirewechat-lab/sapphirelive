/**
 * 📜 COMMUNITY GUIDELINES
 * Platform rules and conduct expectations for Sapphire Live
 */

import { motion } from 'motion/react';
import { Users, Heart, Shield, Ban, AlertTriangle, CheckCircle, XCircle, Flag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function CommunityGuidelines() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Community Guidelines</h1>
              <p className="text-gray-400">Building a Safe and Respectful Community</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Welcome */}
          <Card className="bg-white/5 border-white/10">
            <CardContent className="pt-6 text-gray-300">
              <p className="text-lg">
                Welcome to Sapphire Live! Our community is built on respect, safety, and positive interactions. These guidelines help create an environment where everyone can connect, have fun, and feel safe.
              </p>
            </CardContent>
          </Card>

          {/* Core Values */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Our Core Values
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">🤝 Respect</h3>
                <p>Treat everyone with kindness and dignity, regardless of background, beliefs, or identity.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">🛡️ Safety</h3>
                <p>Help us maintain a safe environment by reporting inappropriate behavior and content.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">✨ Authenticity</h3>
                <p>Be yourself and use real information. Fake profiles and impersonation are not allowed.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">🎉 Fun</h3>
                <p>Enjoy the platform, make friends, and have positive interactions!</p>
              </div>
            </CardContent>
          </Card>

          {/* What's Allowed */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                What We Encourage
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span>Friendly and respectful conversations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span>Creative and entertaining content</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span>Sharing positive experiences</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span>Supporting and gifting your favorite creators</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span>Participating in games and activities</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span>Making international friends</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span>Reporting violations to keep the community safe</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Prohibited Content */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-400" />
                Strictly Prohibited
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <p className="text-red-400 font-semibold mb-2">ZERO TOLERANCE POLICY</p>
                <p>The following will result in immediate account termination:</p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <Ban className="w-4 h-4 text-red-400" />
                  Illegal Activities
                </h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Drug trafficking or promotion</li>
                  <li>Human trafficking</li>
                  <li>Sale of weapons or illegal items</li>
                  <li>Money laundering</li>
                  <li>Any criminal activity</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <Ban className="w-4 h-4 text-red-400" />
                  Harmful Content
                </h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Child exploitation (automatic law enforcement report)</li>
                  <li>Self-harm or suicide promotion</li>
                  <li>Violence or gore</li>
                  <li>Terrorism or extremism</li>
                  <li>Animal abuse</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <Ban className="w-4 h-4 text-red-400" />
                  Sexual Content
                </h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Nudity or explicit sexual content in public areas</li>
                  <li>Sexual content involving minors (any age under 18)</li>
                  <li>Non-consensual sexual content</li>
                  <li>Sexual solicitation or prostitution</li>
                  <li>Pornographic material</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <Ban className="w-4 h-4 text-red-400" />
                  Hate & Harassment
                </h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Hate speech based on race, religion, gender, etc.</li>
                  <li>Bullying or harassment</li>
                  <li>Threats or intimidation</li>
                  <li>Doxxing (sharing personal information)</li>
                  <li>Discrimination</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <Ban className="w-4 h-4 text-red-400" />
                  Fraud & Scams
                </h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Impersonation of others</li>
                  <li>Fake profiles or catfishing</li>
                  <li>Financial scams</li>
                  <li>Pyramid schemes or MLM</li>
                  <li>Phishing attempts</li>
                  <li>Account selling or trading</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <Ban className="w-4 h-4 text-red-400" />
                  Spam & Abuse
                </h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Spam messages or comments</li>
                  <li>Advertising external services</li>
                  <li>Bot usage or automation</li>
                  <li>Manipulation of features (like fake followers)</li>
                  <li>Multiple accounts to evade bans</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Content Standards */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Content Standards
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Profile Photos & Videos</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Use real photos of yourself (no celebrities or stock images)</li>
                  <li>Keep clothing appropriate (no nudity)</li>
                  <li>No offensive symbols or gestures</li>
                  <li>Clear, recognizable face in profile photo</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Live Streams</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Dress appropriately (no nudity or suggestive clothing)</li>
                  <li>Keep content family-friendly in public streams</li>
                  <li>No dangerous activities or stunts</li>
                  <li>Respect intellectual property (no copyrighted music/content)</li>
                  <li>Be present and engaged (no unattended streams)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Messages & Chat</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>No unsolicited sexual messages</li>
                  <li>Respect "no" and boundaries</li>
                  <li>No begging for gifts or money</li>
                  <li>Keep conversations respectful</li>
                  <li>Don't share external contact info publicly</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Age Restrictions */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                Age Restrictions
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-yellow-400 font-bold text-lg">18+ ONLY PLATFORM</p>
                <p className="mt-2">
                  Sapphire Live is exclusively for adults 18 years and older. We have zero tolerance for minors on the platform.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">If You See a Minor:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Report immediately using the in-app report feature</li>
                  <li>Do not engage with the user</li>
                  <li>Block the user</li>
                  <li>We will take swift action including law enforcement notification if necessary</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Reporting */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Flag className="w-5 h-5" />
                How to Report Violations
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Reporting Methods:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><span className="text-purple-400">In-App:</span> Use the report button on profiles, streams, or messages</li>
                  <li><span className="text-purple-400">Email:</span> report@sapphirelive.com</li>
                  <li><span className="text-purple-400">Emergency:</span> For serious threats, contact local law enforcement first</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">What Happens When You Report:</h3>
                <ol className="list-decimal list-inside space-y-1 ml-4">
                  <li>Report is immediately flagged in our system</li>
                  <li>AI moderation provides initial assessment</li>
                  <li>Human moderator reviews within 24 hours</li>
                  <li>Appropriate action taken (warning, suspension, or ban)</li>
                  <li>You receive a notification of the outcome</li>
                </ol>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-blue-400 font-semibold">Your Reports Matter</p>
                <p className="mt-2">
                  Every report helps keep our community safe. All reports are anonymous and we take them seriously.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Consequences */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Consequences for Violations</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">First Offense (Minor):</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Warning notification</li>
                  <li>Content removal</li>
                  <li>24-hour temporary restriction</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Second Offense:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>7-day account suspension</li>
                  <li>Loss of privileges (streaming, messaging, etc.)</li>
                  <li>Final warning</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Third Offense or Serious Violation:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Permanent account termination</li>
                  <li>Device/IP ban</li>
                  <li>No refund of purchases</li>
                  <li>Possible legal action</li>
                  <li>Law enforcement notification (if applicable)</li>
                </ul>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mt-4">
                <p className="text-red-400 font-semibold">Zero Tolerance Violations:</p>
                <p className="mt-2">
                  Certain violations (child exploitation, terrorism, extreme violence) result in immediate permanent ban and law enforcement reporting.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Your Rights & Appeals</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">If Your Account is Suspended:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>You will receive an email explaining the reason</li>
                  <li>You can appeal within 14 days</li>
                  <li>Send appeal to: appeals@sapphirelive.com</li>
                  <li>Include your username and case details</li>
                  <li>Response within 7 business days</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Fair Review Process:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>All appeals reviewed by senior moderators</li>
                  <li>Evidence thoroughly examined</li>
                  <li>Fair and unbiased decision</li>
                  <li>Transparency in communication</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Influencer Guidelines */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Special Guidelines for Influencers</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Higher Standards:</h3>
                <p className="mb-2">As an influencer, you represent Sapphire Live and are held to higher standards:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Be a positive role model</li>
                  <li>Engage respectfully with fans</li>
                  <li>Follow all content guidelines strictly</li>
                  <li>Maintain professional conduct</li>
                  <li>Report violations you witness</li>
                  <li>Respond to messages respectfully (no obligation to respond to all)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Prohibited for Influencers:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Soliciting gifts or sympathy</li>
                  <li>Fake sob stories for donations</li>
                  <li>Promoting external services or platforms</li>
                  <li>Sharing contact information publicly</li>
                  <li>Arranging offline meetings with users</li>
                  <li>Discriminating against users</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Updates */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Updates to Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <p>
                We may update these Community Guidelines from time to time. Significant changes will be communicated via email or in-app notification. Continued use of Sapphire Live after updates constitutes acceptance of the new guidelines.
              </p>
              <p className="mt-4 text-sm text-gray-400">
                Last Updated: January 2, 2026
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Questions or Concerns</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl p-6 border border-green-500/20">
                <p className="text-white font-semibold mb-2">Community Support Team</p>
                <p>Email: community@sapphirelive.com</p>
                <p>Report Violations: report@sapphirelive.com</p>
                <p>Appeals: appeals@sapphirelive.com</p>
                <p>General Support: support@sapphirelive.com</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Sapphire Live. All rights reserved.</p>
          <p className="mt-2">Together, we build a safe and respectful community 💙</p>
        </div>
      </div>
    </div>
  );
}
