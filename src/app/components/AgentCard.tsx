import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  Heart,
  Share2,
  UserPlus,
  UserCheck,
  Video,
  Star,
  MessageCircle,
  Gift,
  Eye,
  Phone
} from 'lucide-react';
import { toast } from 'sonner';
import { useCall } from '../contexts/CallContext';

interface AgentCardProps {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  rating: number;
  totalCalls: number;
  likes: number;
  followers: number;
  isOnline: boolean;
  isVIP?: boolean;
  tags?: string[];
  onStartCall?: (agentId: string) => void;
}

export function AgentCard({
  id,
  name,
  avatar,
  bio,
  rating,
  totalCalls,
  likes: initialLikes,
  followers: initialFollowers,
  isOnline,
  isVIP = false,
  tags = [],
  onStartCall
}: AgentCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const [followers, setFollowers] = useState(initialFollowers);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const { initiateCall } = useCall();

  const handleVideoCall = () => {
    if (!isOnline) {
      toast.error(`${name} is currently offline`);
      return;
    }

    // Use the call system to show dialog
    initiateCall(
      {
        id,
        name,
        avatar
      },
      'video'
    );
  };

  const handleVoiceCall = () => {
    if (!isOnline) {
      toast.error(`${name} is currently offline`);
      return;
    }

    // Use the call system to show dialog for voice call
    initiateCall(
      {
        id,
        name,
        avatar
      },
      'audio'
    );
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLiked) {
      setIsLiked(false);
      setLikes(likes - 1);
      toast.success(`Unliked ${name}`);
    } else {
      setIsLiked(true);
      setLikes(likes + 1);
      toast.success(`Liked ${name}! ❤️`);
    }
  };

  const handleFollow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFollowing) {
      setIsFollowing(false);
      setFollowers(followers - 1);
      toast.success(`Unfollowed ${name}`);
    } else {
      setIsFollowing(true);
      setFollowers(followers + 1);
      toast.success(`Now following ${name}! 🎉`);
    }
  };

  const handleShare = (platform: string) => {
    const shareUrl = `https://sapphirechat.com/agent/${id}`;
    const shareText = `Check out ${name} on Sapphire Chat!`;
    
    switch (platform) {
      case 'copy':
        navigator.clipboard.writeText(shareUrl);
        toast.success('Link copied to clipboard!');
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
    }
    setShowShareMenu(false);
  };

  return (
    <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden relative">
      {/* VIP Badge */}
      {isVIP && (
        <div className="absolute top-2 right-2 z-10">
          <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
            <Star className="w-3 h-3 mr-1" />
            VIP
          </Badge>
        </div>
      )}

      {/* Agent Image/Avatar */}
      <div className="relative h-56 bg-gradient-to-br from-purple-400 to-blue-500 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <Avatar className="w-32 h-32 border-4 border-white shadow-xl">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback className="text-3xl">{name[0]}</AvatarFallback>
          </Avatar>
        </div>

        {/* Online Status */}
        <div className="absolute bottom-3 left-3">
          <Badge variant={isOnline ? 'default' : 'secondary'} className={isOnline ? 'bg-green-600' : 'bg-gray-600'}>
            <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-white animate-pulse' : 'bg-gray-400'} mr-2`}></div>
            {isOnline ? 'Online' : 'Offline'}
          </Badge>
        </div>

        {/* Quick Actions Overlay */}
        <div className="absolute top-3 left-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="sm"
            variant={isLiked ? 'default' : 'secondary'}
            className={`rounded-full w-10 h-10 p-0 ${isLiked ? 'bg-red-500 hover:bg-red-600' : 'bg-white/90 hover:bg-white'}`}
            onClick={handleLike}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-white' : ''}`} />
          </Button>
          
          <div className="relative">
            <Button
              size="sm"
              variant="secondary"
              className="rounded-full w-10 h-10 p-0 bg-white/90 hover:bg-white"
              onClick={(e) => {
                e.stopPropagation();
                setShowShareMenu(!showShareMenu);
              }}
            >
              <Share2 className="w-4 h-4" />
            </Button>
            
            {showShareMenu && (
              <div className="absolute top-12 left-0 bg-white rounded-lg shadow-xl border p-2 space-y-1 min-w-[140px] z-20">
                <button
                  onClick={() => handleShare('copy')}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded flex items-center gap-2"
                >
                  <Share2 className="w-3 h-3" />
                  Copy Link
                </button>
                <button
                  onClick={() => handleShare('whatsapp')}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded flex items-center gap-2"
                >
                  💬 WhatsApp
                </button>
                <button
                  onClick={() => handleShare('twitter')}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded flex items-center gap-2"
                >
                  🐦 Twitter
                </button>
                <button
                  onClick={() => handleShare('facebook')}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded flex items-center gap-2"
                >
                  📘 Facebook
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Agent Info */}
        <div>
          <h3 className="font-bold text-xl mb-1">{name}</h3>
          <p className="text-sm text-gray-600 line-clamp-2 min-h-[2.5rem]">{bio}</p>
        </div>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 py-2 border-y">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-sm">{rating}</span>
            </div>
            <p className="text-xs text-gray-500">Rating</p>
          </div>
          <div className="text-center border-x">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Heart className={`w-3 h-3 ${isLiked ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} />
              <span className="font-bold text-sm">{likes}</span>
            </div>
            <p className="text-xs text-gray-500">Likes</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <UserCheck className="w-3 h-3 text-blue-500" />
              <span className="font-bold text-sm">{followers}</span>
            </div>
            <p className="text-xs text-gray-500">Followers</p>
          </div>
        </div>

        {/* Action Buttons - Video and Voice Calls */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={handleVideoCall}
            disabled={!isOnline}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            size="sm"
          >
            <Video className="w-4 h-4 mr-1" />
            Video
          </Button>
          <Button
            onClick={handleVoiceCall}
            disabled={!isOnline}
            className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
            size="sm"
          >
            <Phone className="w-4 h-4 mr-1" />
            Voice
          </Button>
        </div>

        {/* Secondary Actions */}
        <div className="grid grid-cols-3 gap-2">
          <Button
            onClick={handleFollow}
            variant={isFollowing ? 'secondary' : 'outline'}
            size="sm"
          >
            {isFollowing ? (
              <UserCheck className="w-4 h-4" />
            ) : (
              <UserPlus className="w-4 h-4" />
            )}
          </Button>
          <Button variant="ghost" size="sm">
            <MessageCircle className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Gift className="w-4 h-4" />
          </Button>
        </div>

        {/* Total Calls */}
        <div className="text-center pt-2">
          <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
            <Eye className="w-3 h-3" />
            {totalCalls.toLocaleString()} total calls
          </p>
        </div>
      </CardContent>
    </Card>
  );
}