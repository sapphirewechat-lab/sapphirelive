import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Users,
  Copy,
  Share2,
  Trophy,
  Gift,
  TrendingUp,
  Check,
  Facebook,
  Twitter,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  referralSystemService,
  REFERRAL_TIERS,
  USER_REFERRAL_REWARDS,
  AGENT_REFERRAL_REWARDS,
  USER_INVITES_AGENT_REWARDS,
} from '../services/referralSystem';

interface ReferralPanelProps {
  userId: string;
  userType: 'user' | 'agent';
  userName: string;
}

export function ReferralPanel({ userId, userType, userName }: ReferralPanelProps) {
  const [referralCode, setReferralCode] = useState('');
  const [stats, setStats] = useState({
    totalReferrals: 12,
    activeReferrals: 8,
    totalRewards: 6800,
    pendingRewards: 1200,
    tier: 'Silver' as const,
  });
  const [copied, setCopied] = useState(false);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  useEffect(() => {
    loadReferralData();
  }, []);

  const loadReferralData = async () => {
    const code = await referralSystemService.createReferralCode(userId, userType);
    setReferralCode(code.code);

    const referralStats = await referralSystemService.getReferralStats(userId);
    setStats(referralStats);

    const leaders = await referralSystemService.getReferralLeaderboard();
    setLeaderboard(leaders);
  };

  const tierInfo = referralSystemService.getNextTierInfo(stats.totalReferrals);
  const referralLink = referralSystemService.generateReferralLink(referralCode);
  const shareTexts = referralSystemService.generateShareText(referralCode, userType);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success(`${label} copied to clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareVia = (platform: 'whatsapp' | 'twitter' | 'facebook' | 'email') => {
    const urls = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareTexts.whatsapp)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTexts.twitter)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`,
      email: `mailto:?subject=Join Sapphire Chat&body=${encodeURIComponent(shareTexts.default)}`,
    };

    window.open(urls[platform], '_blank');
  };

  const rewards = userType === 'user' ? USER_REFERRAL_REWARDS : AGENT_REFERRAL_REWARDS;

  return (
    <div className="space-y-6">
      {/* Header with Tier Badge */}
      <Card className="bg-gradient-to-br from-purple-600 to-blue-600 text-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Referral Program</CardTitle>
              <CardDescription className="text-purple-100">
                Invite friends and earn rewards together
              </CardDescription>
            </div>
            <Badge 
              className="text-lg px-4 py-2" 
              style={{ backgroundColor: tierInfo.currentTier.color, color: '#000' }}
            >
              <Trophy className="w-4 h-4 mr-2" />
              {tierInfo.currentTier.tier}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold">{stats.totalReferrals}</div>
              <div className="text-sm text-purple-100">Total Referrals</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{stats.activeReferrals}</div>
              <div className="text-sm text-purple-100">Active</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{stats.totalRewards}</div>
              <div className="text-sm text-purple-100">Total Rewards</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{stats.pendingRewards}</div>
              <div className="text-sm text-purple-100">Pending</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="invite" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="invite">Invite Friends</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>

        {/* Invite Tab */}
        <TabsContent value="invite" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Referral Code</CardTitle>
              <CardDescription>Share this code with friends to earn rewards</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={referralCode}
                  readOnly
                  className="font-mono text-lg font-bold text-center"
                />
                <Button
                  onClick={() => copyToClipboard(referralCode, 'Referral code')}
                  variant="outline"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>

              <div className="flex gap-2">
                <Input
                  value={referralLink}
                  readOnly
                  className="text-sm"
                />
                <Button
                  onClick={() => copyToClipboard(referralLink, 'Referral link')}
                  variant="outline"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">Share via</h4>
                <div className="grid grid-cols-4 gap-3">
                  <Button
                    onClick={() => shareVia('whatsapp')}
                    variant="outline"
                    className="flex flex-col items-center gap-2 h-auto py-4"
                  >
                    <MessageCircle className="w-6 h-6 text-green-600" />
                    <span className="text-xs">WhatsApp</span>
                  </Button>
                  <Button
                    onClick={() => shareVia('facebook')}
                    variant="outline"
                    className="flex flex-col items-center gap-2 h-auto py-4"
                  >
                    <Facebook className="w-6 h-6 text-blue-600" />
                    <span className="text-xs">Facebook</span>
                  </Button>
                  <Button
                    onClick={() => shareVia('twitter')}
                    variant="outline"
                    className="flex flex-col items-center gap-2 h-auto py-4"
                  >
                    <Twitter className="w-6 h-6 text-sky-500" />
                    <span className="text-xs">Twitter</span>
                  </Button>
                  <Button
                    onClick={() => shareVia('email')}
                    variant="outline"
                    className="flex flex-col items-center gap-2 h-auto py-4"
                  >
                    <Mail className="w-6 h-6 text-gray-600" />
                    <span className="text-xs">Email</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tier Progress */}
          {tierInfo.nextTier && (
            <Card>
              <CardHeader>
                <CardTitle>Tier Progress</CardTitle>
                <CardDescription>
                  {tierInfo.referralsNeeded} more referrals to reach {tierInfo.nextTier.tier}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress 
                  value={(stats.totalReferrals / tierInfo.nextTier.minReferrals) * 100} 
                />
                <div className="flex justify-between text-sm">
                  <span style={{ color: tierInfo.currentTier.color }}>
                    {tierInfo.currentTier.tier} ({tierInfo.currentTier.bonusMultiplier}x)
                  </span>
                  <span style={{ color: tierInfo.nextTier.color }}>
                    {tierInfo.nextTier.tier} ({tierInfo.nextTier.bonusMultiplier}x)
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Rewards Tab */}
        <TabsContent value="rewards" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Referral Rewards</CardTitle>
              <CardDescription>Earn coins for every successful referral</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div>
                    <div className="font-semibold">You Get</div>
                    <div className="text-sm text-gray-600">{rewards.referrer.description}</div>
                  </div>
                  <div className="text-2xl font-bold text-green-600">
                    {rewards.referrer.coins} <span className="text-sm">coins</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div>
                    <div className="font-semibold">They Get</div>
                    <div className="text-sm text-gray-600">{rewards.referee.description}</div>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    {rewards.referee.coins} <span className="text-sm">coins</span>
                  </div>
                </div>

                {userType === 'user' && (
                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div>
                      <div className="font-semibold">Invite Agents</div>
                      <div className="text-sm text-gray-600">
                        {USER_INVITES_AGENT_REWARDS.user.description}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                      {USER_INVITES_AGENT_REWARDS.user.coins} <span className="text-sm">coins</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t pt-4 mt-4">
                <h4 className="font-semibold mb-3">Tier Bonuses</h4>
                <div className="space-y-2">
                  {REFERRAL_TIERS.map(tier => (
                    <div
                      key={tier.tier}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        tier.tier === tierInfo.currentTier.tier
                          ? 'bg-gradient-to-r from-purple-50 to-blue-50 border-purple-300'
                          : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Badge style={{ backgroundColor: tier.color, color: '#000' }}>
                          {tier.tier}
                        </Badge>
                        <span className="text-sm">{tier.description}</span>
                      </div>
                      <div className="text-sm font-semibold">
                        {tier.minReferrals}+ referrals
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Leaderboard Tab */}
        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Referrers</CardTitle>
              <CardDescription>See who's earning the most rewards</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((leader, index) => (
                  <div
                    key={leader.userId}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      index < 3 ? 'bg-gradient-to-r from-yellow-50 to-orange-50' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-semibold">{leader.userName}</div>
                        <div className="text-sm text-gray-600">
                          {leader.totalReferrals} referrals • {leader.totalRewards} coins
                        </div>
                      </div>
                    </div>
                    <Badge style={{ backgroundColor: REFERRAL_TIERS.find(t => t.tier === leader.tier)?.color, color: '#000' }}>
                      {leader.tier}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
