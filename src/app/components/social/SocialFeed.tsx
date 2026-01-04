import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  MessageCircle,
  Share2,
  Gift,
  Video,
  Trophy,
  Sparkles,
  TrendingUp,
  Users,
  UserPlus,
  UserCheck
} from 'lucide-react';
import { Button } from '../ui/button';
import { projectId, publicAnonKey } from '../../lib/supabase';
import { toast } from 'sonner';

interface Activity {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  type: 'call' | 'stream' | 'gift_sent' | 'gift_received' | 'game_won' | 'joined_room' | 'level_up';
  content: string;
  metadata?: any;
  createdAt: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
}

interface SuggestedUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  followerCount: number;
  isFollowing?: boolean;
}

export const SocialFeed: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'following' | 'trending'>('following');
  const [activities, setActivities] = useState<Activity[]>([]);
  const [suggestedUsers, setSuggestedUsers] = useState<SuggestedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchFeed();
    fetchSuggestedUsers();
  }, [activeTab]);

  const fetchFeed = async () => {
    try {
      setLoading(true);
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');
      
      const endpoint = activeTab === 'following'
        ? `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/social/feed/${user.id}`
        : `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/social/trending`;

      const response = await fetch(endpoint, {
        headers: {
          'Authorization': `Bearer ${session.access_token || publicAnonKey}`
        }
      });

      const data = await response.json();
      if (data.success) {
        // Enrich activities with user data
        const enrichedActivities = await Promise.all(
          data.activities.map(async (activity: Activity) => {
            const userResponse = await fetch(
              `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/users/${activity.userId}`,
              { headers: { 'Authorization': `Bearer ${session.access_token || publicAnonKey}` }}
            );
            const userData = await userResponse.json();
            return {
              ...activity,
              userName: userData.user?.name || 'User',
              userAvatar: userData.user?.avatar
            };
          })
        );
        setActivities(enrichedActivities);
      }
    } catch (error) {
      console.error('Error fetching feed:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const fetchSuggestedUsers = async () => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/social/suggested/${user.id}`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        setSuggestedUsers(data.users);
      }
    } catch (error) {
      console.error('Error fetching suggested users:', error);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchFeed();
  };

  const handleLike = async (activityId: string) => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const user = JSON.parse(localStorage.getItem('sapphire_user') || '{}');
      
      const activity = activities.find(a => a.id === activityId);
      const isLiked = activity?.isLiked;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/social/activity/${activityId}/${isLiked ? 'unlike' : 'like'}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        setActivities(prev =>
          prev.map(a =>
            a.id === activityId
              ? { ...a, likes: a.likes + (isLiked ? -1 : 1), isLiked: !isLiked }
              : a
          )
        );
      }
    } catch (error) {
      console.error('Error liking activity:', error);
    }
  };

  const handleFollow = async (userId: string) => {
    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const currentUser = JSON.parse(localStorage.getItem('sapphire_user') || '{}');
      
      const suggestedUser = suggestedUsers.find(u => u.id === userId);
      const isFollowing = suggestedUser?.isFollowing;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/social/${isFollowing ? 'unfollow' : 'follow'}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({
            followerId: currentUser.id,
            followingId: userId
          })
        }
      );

      const data = await response.json();
      if (data.success) {
        setSuggestedUsers(prev =>
          prev.map(u =>
            u.id === userId ? { ...u, isFollowing: !isFollowing } : u
          )
        );
        toast.success(isFollowing ? 'Unfollowed' : 'Following!');
      }
    } catch (error) {
      console.error('Error following user:', error);
      toast.error('Failed to follow user');
    }
  };

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'call': return <Video className="w-5 h-5 text-blue-500" />;
      case 'stream': return <Video className="w-5 h-5 text-purple-500" />;
      case 'gift_sent':
      case 'gift_received': return <Gift className="w-5 h-5 text-pink-500" />;
      case 'game_won': return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 'joined_room': return <Users className="w-5 h-5 text-green-500" />;
      case 'level_up': return <Sparkles className="w-5 h-5 text-orange-500" />;
      default: return <Sparkles className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Social Feed
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Stay connected with the community
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab('following')}
                className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === 'following'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                Following
              </button>
              <button
                onClick={() => setActiveTab('trending')}
                className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'trending'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <TrendingUp className="w-5 h-5" />
                Trending
              </button>
            </div>

            {/* Refresh Button */}
            <div className="mb-4">
              <Button
                onClick={handleRefresh}
                disabled={refreshing}
                variant="outline"
                className="w-full"
              >
                {refreshing ? 'Refreshing...' : 'Refresh Feed'}
              </Button>
            </div>

            {/* Activities */}
            <div className="space-y-4">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full"
                  />
                </div>
              ) : activities.length === 0 ? (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl">
                  <Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    No activities yet
                  </h3>
                  <p className="text-gray-500">
                    {activeTab === 'following'
                      ? 'Follow some users to see their activities'
                      : 'No trending activities at the moment'}
                  </p>
                </div>
              ) : (
                <AnimatePresence>
                  {activities.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
                    >
                      {/* User Info */}
                      <div className="flex items-center gap-3 mb-4">
                        {activity.userAvatar ? (
                          <img
                            src={activity.userAvatar}
                            alt={activity.userName}
                            className="w-12 h-12 rounded-full"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                            <span className="text-white font-bold text-lg">
                              {activity.userName.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        )}
                        <div className="flex-1">
                          <h4 className="font-semibold">{activity.userName}</h4>
                          <p className="text-sm text-gray-500">{getTimeAgo(activity.createdAt)}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                          {getActivityIcon(activity.type)}
                        </div>
                      </div>

                      {/* Content */}
                      <p className="text-gray-700 dark:text-gray-300 mb-4">{activity.content}</p>

                      {/* Actions */}
                      <div className="flex items-center gap-6">
                        <button
                          onClick={() => handleLike(activity.id)}
                          className={`flex items-center gap-2 transition-colors ${
                            activity.isLiked
                              ? 'text-red-500'
                              : 'text-gray-500 hover:text-red-500'
                          }`}
                        >
                          <Heart className={`w-5 h-5 ${activity.isLiked ? 'fill-current' : ''}`} />
                          <span className="font-semibold">{activity.likes}</span>
                        </button>

                        <button className="flex items-center gap-2 text-gray-500 hover:text-purple-600 transition-colors">
                          <MessageCircle className="w-5 h-5" />
                          <span className="font-semibold">{activity.comments}</span>
                        </button>

                        <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors">
                          <Share2 className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Suggested Users */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-purple-600" />
                Suggested Users
              </h3>
              
              <div className="space-y-4">
                {suggestedUsers.slice(0, 5).map((user, index) => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-12 h-12 rounded-full"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                        <span className="text-white font-bold">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold truncate">{user.name}</h4>
                      <p className="text-sm text-gray-500">{user.followerCount} followers</p>
                    </div>

                    <Button
                      onClick={() => handleFollow(user.id)}
                      size="sm"
                      variant={user.isFollowing ? 'outline' : 'default'}
                      className={user.isFollowing ? '' : 'bg-gradient-to-r from-purple-600 to-pink-600'}
                    >
                      {user.isFollowing ? (
                        <UserCheck className="w-4 h-4" />
                      ) : (
                        <UserPlus className="w-4 h-4" />
                      )}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Trending Topics (Mock) */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                Trending
              </h3>
              
              <div className="space-y-3">
                {['#LiveStreaming', '#Gaming', '#Gifts', '#PartyRooms', '#VideoCall'].map((tag, index) => (
                  <motion.div
                    key={tag}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                  >
                    <span className="font-semibold text-purple-600">{tag}</span>
                    <span className="text-sm text-gray-500">
                      {Math.floor(Math.random() * 1000) + 100}K
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
