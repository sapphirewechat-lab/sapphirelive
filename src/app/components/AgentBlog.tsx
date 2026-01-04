import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  PenSquare,
  TrendingUp,
  Award,
  DollarSign,
  Heart,
  MessageCircle,
  Share2,
  Calendar,
  Trophy,
  Target,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react';
import { toast } from 'sonner';

interface BlogPost {
  id: string;
  agentId: string;
  agentName: string;
  agentAvatar: string;
  agentLevel: string;
  title: string;
  content: string;
  achievement?: {
    type: 'earnings' | 'milestone' | 'rating' | 'level_up';
    value: string;
    icon: string;
  };
  images?: string[];
  createdAt: Date;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
}

interface AgentBlogProps {
  agentId?: string;
  agentName?: string;
  isOwnBlog?: boolean;
  viewMode?: 'feed' | 'profile';
}

export function AgentBlog({ agentId, agentName, isOwnBlog = false, viewMode = 'feed' }: AgentBlogProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    achievementType: '' as 'earnings' | 'milestone' | 'rating' | 'level_up' | '',
    achievementValue: '',
  });

  useEffect(() => {
    loadPosts();
  }, [agentId]);

  const loadPosts = () => {
    // Demo data
    const demoPosts: BlogPost[] = [
      {
        id: '1',
        agentId: 'agent_1',
        agentName: 'Sarah Johnson',
        agentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        agentLevel: 'Elite',
        title: '🎉 Hit $10,000 in Monthly Earnings!',
        content: 'I\'m so excited to share that I\'ve reached a major milestone - $10,000 in monthly earnings! This journey has been incredible. Here\'s what helped me get here:\n\n1. Consistency - I made myself available at least 40 hours per week\n2. Building relationships - Regular clients are the key to success\n3. Quality over quantity - Focus on providing great experiences\n\nThank you to everyone who supported me! 💙',
        achievement: {
          type: 'earnings',
          value: '$10,000',
          icon: '💰',
        },
        images: [],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        likes: 234,
        comments: 45,
        shares: 12,
        isLiked: false,
      },
      {
        id: '2',
        agentId: 'agent_2',
        agentName: 'Mike Chen',
        agentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
        agentLevel: 'Professional',
        title: 'Leveled Up to Professional! 🚀',
        content: 'After 3 months of hard work, I\'ve finally reached Professional level! The journey from Newcomer to here taught me so much about connecting with people and providing value.\n\nMy tips for new agents:\n- Be genuine and authentic\n- Listen more than you talk\n- Treat every call as an opportunity to learn\n\nHere\'s to the next level!',
        achievement: {
          type: 'level_up',
          value: 'Professional',
          icon: '⭐',
        },
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        likes: 189,
        comments: 32,
        shares: 8,
        isLiked: true,
      },
      {
        id: '3',
        agentId: 'agent_3',
        agentName: 'Emma Wilson',
        agentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
        agentLevel: 'Legend',
        title: '1000 Five-Star Calls Achievement! ⭐⭐⭐⭐⭐',
        content: 'Incredibly grateful to announce that I\'ve completed 1,000 calls with perfect 5-star ratings! This platform has changed my life, and I love connecting with people from all over the world.\n\nEvery call is a new story, a new friendship, and a new opportunity to make someone\'s day better. Thank you to all my amazing clients! ❤️',
        achievement: {
          type: 'milestone',
          value: '1,000 5-Star Calls',
          icon: '🌟',
        },
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        likes: 456,
        comments: 78,
        shares: 23,
        isLiked: false,
      },
    ];

    setPosts(demoPosts);
  };

  const handleCreatePost = () => {
    if (!newPost.title || !newPost.content) {
      toast.error('Please fill in all fields');
      return;
    }

    const post: BlogPost = {
      id: `post_${Date.now()}`,
      agentId: agentId || 'current_agent',
      agentName: agentName || 'You',
      agentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUser',
      agentLevel: 'Professional',
      title: newPost.title,
      content: newPost.content,
      achievement: newPost.achievementType ? {
        type: newPost.achievementType,
        value: newPost.achievementValue,
        icon: getAchievementIcon(newPost.achievementType),
      } : undefined,
      createdAt: new Date(),
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
    };

    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '', achievementType: '', achievementValue: '' });
    setCreateDialogOpen(false);
    toast.success('Post published successfully!');
  };

  const getAchievementIcon = (type: string): string => {
    const icons = {
      earnings: '💰',
      milestone: '🌟',
      rating: '⭐',
      level_up: '🚀',
    };
    return icons[type as keyof typeof icons] || '🎉';
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
        };
      }
      return post;
    }));
  };

  const handleShare = (post: BlogPost) => {
    const text = `Check out this achievement by ${post.agentName} on Sapphire Chat: ${post.title}`;
    navigator.clipboard.writeText(text);
    toast.success('Post link copied to clipboard!');
  };

  const getAchievementBadge = (achievement?: BlogPost['achievement']) => {
    if (!achievement) return null;

    const colors = {
      earnings: 'bg-green-100 text-green-800 border-green-300',
      milestone: 'bg-blue-100 text-blue-800 border-blue-300',
      rating: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      level_up: 'bg-purple-100 text-purple-800 border-purple-300',
    };

    return (
      <Badge className={`${colors[achievement.type]} border mb-3`}>
        <span className="mr-1">{achievement.icon}</span>
        {achievement.value}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Agent Achievements</h2>
          <p className="text-gray-600">
            {viewMode === 'feed' 
              ? 'Celebrate success stories from our top agents'
              : isOwnBlog 
                ? 'Share your achievements with the community'
                : `${agentName}'s achievements`
            }
          </p>
        </div>
        {isOwnBlog && (
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600">
                <PenSquare className="w-4 h-4 mr-2" />
                Create Post
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Share Your Achievement</DialogTitle>
                <DialogDescription>
                  Celebrate your success and inspire other agents
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Title</label>
                  <Input
                    placeholder="e.g., Hit $5,000 in Monthly Earnings! 🎉"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Content</label>
                  <Textarea
                    placeholder="Share your story, tips, and what helped you achieve this milestone..."
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    rows={6}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Achievement Type</label>
                    <select
                      className="w-full px-3 py-2 border rounded-lg"
                      value={newPost.achievementType}
                      onChange={(e) => setNewPost({ ...newPost, achievementType: e.target.value as any })}
                    >
                      <option value="">None</option>
                      <option value="earnings">Earnings Milestone</option>
                      <option value="milestone">Call Milestone</option>
                      <option value="rating">Rating Achievement</option>
                      <option value="level_up">Level Up</option>
                    </select>
                  </div>

                  {newPost.achievementType && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Achievement Value</label>
                      <Input
                        placeholder={
                          newPost.achievementType === 'earnings' ? '$10,000' :
                          newPost.achievementType === 'milestone' ? '1,000 Calls' :
                          newPost.achievementType === 'rating' ? '4.9 Stars' :
                          'Professional Level'
                        }
                        value={newPost.achievementValue}
                        onChange={(e) => setNewPost({ ...newPost, achievementValue: e.target.value })}
                      />
                    </div>
                  )}
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={handleCreatePost} className="flex-1">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Publish Post
                  </Button>
                  <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                <PenSquare className="w-8 h-8 text-gray-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">No posts yet</h3>
                <p className="text-gray-600">
                  {isOwnBlog 
                    ? 'Share your first achievement with the community!'
                    : 'Check back later for new achievements'
                  }
                </p>
              </div>
              {isOwnBlog && (
                <Button onClick={() => setCreateDialogOpen(true)}>
                  Create Your First Post
                </Button>
              )}
            </div>
          </Card>
        ) : (
          posts.map(post => (
            <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={post.agentAvatar} />
                      <AvatarFallback>{post.agentName[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{post.agentName}</div>
                      <div className="text-sm text-gray-600 flex items-center gap-2">
                        <Badge variant="outline">{post.agentLevel}</Badge>
                        <span>•</span>
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {getAchievementBadge(post.achievement)}
                
                <div>
                  <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                  <p className="text-gray-700 whitespace-pre-line">{post.content}</p>
                </div>

                {post.images && post.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-2">
                    {post.images.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`Post image ${idx + 1}`}
                        className="rounded-lg w-full h-48 object-cover"
                      />
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-4 pt-4 border-t">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(post.id)}
                    className={post.isLiked ? 'text-red-600' : ''}
                  >
                    <Heart className={`w-4 h-4 mr-2 ${post.isLiked ? 'fill-current' : ''}`} />
                    {post.likes}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    {post.comments}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleShare(post)}>
                    <Share2 className="w-4 h-4 mr-2" />
                    {post.shares}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
