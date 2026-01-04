import * as kv from "./kv_store.tsx";

// Social Features: Follow/Unfollow, Activity Feed, Likes

export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  userId: string;
  type: 'call' | 'stream' | 'gift_sent' | 'gift_received' | 'game_won' | 'joined_room' | 'level_up';
  content: string;
  metadata?: any;
  createdAt: string;
  likes: number;
  comments: number;
}

export interface Like {
  id: string;
  userId: string;
  activityId: string;
  createdAt: string;
}

// Follow user
export async function followUser(
  followerId: string,
  followingId: string
): Promise<{
  success: boolean;
  error?: string;
  follow?: Follow;
}> {
  try {
    if (followerId === followingId) {
      return { success: false, error: 'Cannot follow yourself' };
    }

    // Check if already following
    const existingFollow = await kv.get(`follow:${followerId}:${followingId}`);
    if (existingFollow) {
      return { success: false, error: 'Already following this user' };
    }

    const followId = `follow:${followerId}:${followingId}`;
    const follow: Follow = {
      id: followId,
      followerId,
      followingId,
      createdAt: new Date().toISOString()
    };

    await kv.set(followId, follow);

    // Update follower and following counts
    await incrementFollowerCount(followingId);
    await incrementFollowingCount(followerId);

    // Create activity
    await createActivity(
      followerId,
      'follow',
      `Started following user`,
      { followingId }
    );

    return { success: true, follow };
  } catch (error) {
    console.error('Error following user:', error);
    return { success: false, error: 'Failed to follow user' };
  }
}

// Unfollow user
export async function unfollowUser(
  followerId: string,
  followingId: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const followId = `follow:${followerId}:${followingId}`;
    const follow = await kv.get(followId);

    if (!follow) {
      return { success: false, error: 'Not following this user' };
    }

    await kv.del(followId);

    // Update follower and following counts
    await decrementFollowerCount(followingId);
    await decrementFollowingCount(followerId);

    return { success: true };
  } catch (error) {
    console.error('Error unfollowing user:', error);
    return { success: false, error: 'Failed to unfollow user' };
  }
}

// Check if user is following another user
export async function isFollowing(
  followerId: string,
  followingId: string
): Promise<boolean> {
  try {
    const follow = await kv.get(`follow:${followerId}:${followingId}`);
    return !!follow;
  } catch (error) {
    console.error('Error checking follow status:', error);
    return false;
  }
}

// Get followers
export async function getFollowers(
  userId: string,
  limit: number = 50
): Promise<Follow[]> {
  try {
    const allFollows = await kv.getByPrefix('follow:');
    return allFollows
      .filter((f: Follow) => f.followingId === userId)
      .sort((a: any, b: any) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, limit);
  } catch (error) {
    console.error('Error getting followers:', error);
    return [];
  }
}

// Get following
export async function getFollowing(
  userId: string,
  limit: number = 50
): Promise<Follow[]> {
  try {
    const allFollows = await kv.getByPrefix('follow:');
    return allFollows
      .filter((f: Follow) => f.followerId === userId)
      .sort((a: any, b: any) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, limit);
  } catch (error) {
    console.error('Error getting following:', error);
    return [];
  }
}

// Get follower/following counts
export async function getFollowCounts(userId: string): Promise<{
  followers: number;
  following: number;
}> {
  try {
    const stats = await kv.get(`follow_stats:${userId}`) || { followers: 0, following: 0 };
    return stats;
  } catch (error) {
    console.error('Error getting follow counts:', error);
    return { followers: 0, following: 0 };
  }
}

async function incrementFollowerCount(userId: string) {
  const stats = await kv.get(`follow_stats:${userId}`) || { followers: 0, following: 0 };
  stats.followers += 1;
  await kv.set(`follow_stats:${userId}`, stats);
}

async function decrementFollowerCount(userId: string) {
  const stats = await kv.get(`follow_stats:${userId}`) || { followers: 0, following: 0 };
  stats.followers = Math.max(0, stats.followers - 1);
  await kv.set(`follow_stats:${userId}`, stats);
}

async function incrementFollowingCount(userId: string) {
  const stats = await kv.get(`follow_stats:${userId}`) || { followers: 0, following: 0 };
  stats.following += 1;
  await kv.set(`follow_stats:${userId}`, stats);
}

async function decrementFollowingCount(userId: string) {
  const stats = await kv.get(`follow_stats:${userId}`) || { followers: 0, following: 0 };
  stats.following = Math.max(0, stats.following - 1);
  await kv.set(`follow_stats:${userId}`, stats);
}

// Create activity
export async function createActivity(
  userId: string,
  type: Activity['type'],
  content: string,
  metadata?: any
): Promise<{
  success: boolean;
  error?: string;
  activity?: Activity;
}> {
  try {
    const activityId = `activity:${Date.now()}-${userId}`;
    const activity: Activity = {
      id: activityId,
      userId,
      type,
      content,
      metadata,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0
    };

    await kv.set(activityId, activity);

    return { success: true, activity };
  } catch (error) {
    console.error('Error creating activity:', error);
    return { success: false, error: 'Failed to create activity' };
  }
}

// Get activity feed (for user's following)
export async function getActivityFeed(
  userId: string,
  limit: number = 50
): Promise<Activity[]> {
  try {
    // Get users that this user follows
    const following = await getFollowing(userId, 1000);
    const followingIds = following.map(f => f.followingId);
    
    // Also include user's own activities
    followingIds.push(userId);

    // Get all activities
    const allActivities = await kv.getByPrefix('activity:');
    
    // Filter to only activities from followed users
    const feedActivities = allActivities
      .filter((a: Activity) => followingIds.includes(a.userId))
      .sort((a: any, b: any) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, limit);

    return feedActivities;
  } catch (error) {
    console.error('Error getting activity feed:', error);
    return [];
  }
}

// Get user's activities
export async function getUserActivities(
  userId: string,
  limit: number = 50
): Promise<Activity[]> {
  try {
    const allActivities = await kv.getByPrefix('activity:');
    return allActivities
      .filter((a: Activity) => a.userId === userId)
      .sort((a: any, b: any) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, limit);
  } catch (error) {
    console.error('Error getting user activities:', error);
    return [];
  }
}

// Like activity
export async function likeActivity(
  userId: string,
  activityId: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    // Check if already liked
    const existingLike = await kv.get(`like:${userId}:${activityId}`);
    if (existingLike) {
      return { success: false, error: 'Already liked' };
    }

    const likeId = `like:${userId}:${activityId}`;
    const like: Like = {
      id: likeId,
      userId,
      activityId,
      createdAt: new Date().toISOString()
    };

    await kv.set(likeId, like);

    // Increment like count on activity
    const activity = await kv.get(activityId);
    if (activity) {
      activity.likes += 1;
      await kv.set(activityId, activity);
    }

    return { success: true };
  } catch (error) {
    console.error('Error liking activity:', error);
    return { success: false, error: 'Failed to like activity' };
  }
}

// Unlike activity
export async function unlikeActivity(
  userId: string,
  activityId: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const likeId = `like:${userId}:${activityId}`;
    const like = await kv.get(likeId);

    if (!like) {
      return { success: false, error: 'Not liked' };
    }

    await kv.del(likeId);

    // Decrement like count on activity
    const activity = await kv.get(activityId);
    if (activity) {
      activity.likes = Math.max(0, activity.likes - 1);
      await kv.set(activityId, activity);
    }

    return { success: true };
  } catch (error) {
    console.error('Error unliking activity:', error);
    return { success: false, error: 'Failed to unlike activity' };
  }
}

// Check if user liked activity
export async function hasLikedActivity(
  userId: string,
  activityId: string
): Promise<boolean> {
  try {
    const like = await kv.get(`like:${userId}:${activityId}`);
    return !!like;
  } catch (error) {
    console.error('Error checking like status:', error);
    return false;
  }
}

// Get suggested users to follow (based on mutual followers, popular users, etc.)
export async function getSuggestedUsers(
  userId: string,
  limit: number = 10
): Promise<any[]> {
  try {
    // Get users that current user is already following
    const following = await getFollowing(userId, 1000);
    const followingIds = new Set(following.map(f => f.followingId));
    followingIds.add(userId); // Don't suggest self

    // Get all users
    const allUsers = await kv.getByPrefix('user:');
    
    // Filter out users already followed and self
    let suggestedUsers = allUsers.filter((u: any) => !followingIds.has(u.id));

    // Get follow stats for each user and sort by popularity
    const usersWithStats = await Promise.all(
      suggestedUsers.map(async (u: any) => {
        const stats = await getFollowCounts(u.id);
        return { ...u, followerCount: stats.followers };
      })
    );

    // Sort by follower count (most popular first)
    usersWithStats.sort((a, b) => b.followerCount - a.followerCount);

    return usersWithStats.slice(0, limit);
  } catch (error) {
    console.error('Error getting suggested users:', error);
    return [];
  }
}

// Get trending activities (most liked in last 24h)
export async function getTrendingActivities(limit: number = 20): Promise<Activity[]> {
  try {
    const allActivities = await kv.getByPrefix('activity:');
    const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;

    const recentActivities = allActivities
      .filter((a: Activity) => new Date(a.createdAt).getTime() > oneDayAgo)
      .sort((a: Activity, b: Activity) => b.likes - a.likes)
      .slice(0, limit);

    return recentActivities;
  } catch (error) {
    console.error('Error getting trending activities:', error);
    return [];
  }
}
