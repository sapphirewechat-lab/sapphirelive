// Live Streaming Service - Complete Broadcasting Platform

export interface LiveStream {
  id: string;
  hostId: string;
  hostName: string;
  hostAvatar?: string;
  hostLevel: number;
  title: string;
  description?: string;
  category: StreamCategory;
  thumbnail?: string;
  status: 'scheduled' | 'live' | 'ended' | 'paused';
  viewers: number;
  peakViewers: number;
  totalViews: number;
  likes: number;
  totalGifts: number;
  totalEarnings: number;
  diamonds: number; // Earnings in diamonds
  startTime: Date;
  endTime?: Date;
  duration: number; // seconds
  isPrivate: boolean;
  password?: string;
  allowedCountries?: string[];
  ageRestriction?: number;
  tags: string[];
  multiGuest: boolean;
  maxGuests: number;
  currentGuests: StreamGuest[];
  settings: StreamSettings;
}

export interface StreamGuest {
  userId: string;
  userName: string;
  avatar?: string;
  role: 'host' | 'co-host' | 'guest';
  joinedAt: Date;
  micEnabled: boolean;
  cameraEnabled: boolean;
  position: number; // 0-11 for up to 12 people
}

export interface StreamSettings {
  enableChat: boolean;
  enableGifts: boolean;
  enableVoiceCall: boolean;
  enableVideoCall: boolean;
  chatMode: 'all' | 'followers' | 'vip' | 'disabled';
  giftAnimation: boolean;
  beautyFilter: boolean;
  filterLevel: number; // 0-100
  resolution: '480p' | '720p' | '1080p';
  bitrate: number;
  enablePK: boolean; // Player vs Player battles
  enableGaming: boolean;
}

export type StreamCategory = 
  | 'just_chatting'
  | 'gaming'
  | 'music'
  | 'dancing'
  | 'cooking'
  | 'fitness'
  | 'education'
  | 'talent_show'
  | 'outdoor'
  | 'beauty'
  | 'art'
  | 'other';

export interface StreamViewer {
  userId: string;
  userName: string;
  avatar?: string;
  isVIP: boolean;
  level: number;
  joinedAt: Date;
  totalGiftsSent: number;
  isFollower: boolean;
  isModerator: boolean;
}

export interface StreamComment {
  id: string;
  streamId: string;
  userId: string;
  userName: string;
  avatar?: string;
  level: number;
  isVIP: boolean;
  message: string;
  timestamp: Date;
  type: 'text' | 'gift' | 'system' | 'sticker';
  giftId?: string;
  giftAmount?: number;
  isPinned: boolean;
  likes: number;
}

export interface PKBattle {
  id: string;
  stream1Id: string;
  stream2Id: string;
  host1: {
    id: string;
    name: string;
    avatar?: string;
    score: number;
    supporters: number;
  };
  host2: {
    id: string;
    name: string;
    avatar?: string;
    score: number;
    supporters: number;
  };
  status: 'pending' | 'active' | 'finished';
  duration: number; // seconds
  startTime: Date;
  endTime?: Date;
  winner?: string;
  prize: number; // diamonds
  votes: { [userId: string]: string }; // userId -> hostId
}

export interface StreamEvent {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  category: string;
  minLevel?: number;
  entryFee?: number;
  prizePool: number;
  maxParticipants?: number;
  participants: string[]; // hostIds
  winners?: {
    first: string;
    second: string;
    third: string;
  };
  prizes: {
    first: number;
    second: number;
    third: number;
  };
  status: 'upcoming' | 'active' | 'ended';
}

export interface AudioRoom {
  id: string;
  hostId: string;
  name: string;
  description?: string;
  category: string;
  maxParticipants: number;
  currentParticipants: number;
  participants: AudioRoomParticipant[];
  status: 'active' | 'ended';
  isPrivate: boolean;
  totalGifts: number;
  createdAt: Date;
}

export interface AudioRoomParticipant {
  userId: string;
  userName: string;
  avatar?: string;
  role: 'host' | 'speaker' | 'listener';
  isMuted: boolean;
  seatNumber?: number; // 0-11
  joinedAt: Date;
}

export const STREAM_CATEGORIES = [
  { id: 'just_chatting', name: 'Just Chatting', icon: '💬', color: 'bg-blue-500' },
  { id: 'gaming', name: 'Gaming', icon: '🎮', color: 'bg-purple-500' },
  { id: 'music', name: 'Music', icon: '🎵', color: 'bg-pink-500' },
  { id: 'dancing', name: 'Dancing', icon: '💃', color: 'bg-red-500' },
  { id: 'cooking', name: 'Cooking', icon: '🍳', color: 'bg-orange-500' },
  { id: 'fitness', name: 'Fitness', icon: '💪', color: 'bg-green-500' },
  { id: 'education', name: 'Education', icon: '📚', color: 'bg-indigo-500' },
  { id: 'talent_show', name: 'Talent Show', icon: '⭐', color: 'bg-yellow-500' },
  { id: 'outdoor', name: 'Outdoor', icon: '🏞️', color: 'bg-teal-500' },
  { id: 'beauty', name: 'Beauty', icon: '💄', color: 'bg-pink-400' },
  { id: 'art', name: 'Art', icon: '🎨', color: 'bg-purple-400' },
  { id: 'other', name: 'Other', icon: '✨', color: 'bg-gray-500' },
];

class LiveStreamingService {
  private activeStreams: Map<string, LiveStream> = new Map();
  private activeAudioRooms: Map<string, AudioRoom> = new Map();
  private activePKBattles: Map<string, PKBattle> = new Map();

  // Create Live Stream
  async createStream(hostId: string, config: {
    title: string;
    description?: string;
    category: StreamCategory;
    isPrivate?: boolean;
    password?: string;
    multiGuest?: boolean;
    maxGuests?: number;
    settings?: Partial<StreamSettings>;
  }): Promise<LiveStream> {
    const stream: LiveStream = {
      id: `stream_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      hostId,
      hostName: '', // Fetch from DB
      hostLevel: 15,
      title: config.title,
      description: config.description,
      category: config.category,
      status: 'scheduled',
      viewers: 0,
      peakViewers: 0,
      totalViews: 0,
      likes: 0,
      totalGifts: 0,
      totalEarnings: 0,
      diamonds: 0,
      startTime: new Date(),
      duration: 0,
      isPrivate: config.isPrivate || false,
      password: config.password,
      tags: [],
      multiGuest: config.multiGuest || false,
      maxGuests: config.maxGuests || 11,
      currentGuests: [{
        userId: hostId,
        userName: '',
        role: 'host',
        joinedAt: new Date(),
        micEnabled: true,
        cameraEnabled: true,
        position: 0,
      }],
      settings: {
        enableChat: true,
        enableGifts: true,
        enableVoiceCall: true,
        enableVideoCall: true,
        chatMode: 'all',
        giftAnimation: true,
        beautyFilter: true,
        filterLevel: 50,
        resolution: '720p',
        bitrate: 2500,
        enablePK: true,
        enableGaming: false,
        ...config.settings,
      },
    };

    this.activeStreams.set(stream.id, stream);
    await this.saveStreamToDB(stream);

    return stream;
  }

  // Go Live
  async goLive(streamId: string): Promise<{ success: boolean; error?: string }> {
    const stream = this.activeStreams.get(streamId);
    if (!stream) {
      return { success: false, error: 'Stream not found' };
    }

    stream.status = 'live';
    stream.startTime = new Date();
    await this.updateStreamInDB(stream);

    return { success: true };
  }

  // End Stream
  async endStream(streamId: string): Promise<StreamAnalytics> {
    const stream = this.activeStreams.get(streamId);
    if (!stream) {
      throw new Error('Stream not found');
    }

    stream.status = 'ended';
    stream.endTime = new Date();
    stream.duration = Math.floor((stream.endTime.getTime() - stream.startTime.getTime()) / 1000);

    const analytics = this.calculateStreamAnalytics(stream);

    await this.updateStreamInDB(stream);
    this.activeStreams.delete(streamId);

    return analytics;
  }

  // Join Stream as Viewer
  async joinStream(streamId: string, userId: string, password?: string): Promise<{
    success: boolean;
    stream?: LiveStream;
    error?: string;
  }> {
    const stream = this.activeStreams.get(streamId);
    if (!stream) {
      return { success: false, error: 'Stream not found' };
    }

    if (stream.isPrivate && stream.password !== password) {
      return { success: false, error: 'Invalid password' };
    }

    stream.viewers++;
    stream.totalViews++;
    if (stream.viewers > stream.peakViewers) {
      stream.peakViewers = stream.viewers;
    }

    await this.updateStreamInDB(stream);

    return { success: true, stream };
  }

  // Join as Guest (Multi-Guest Feature)
  async joinAsGuest(streamId: string, userId: string): Promise<{
    success: boolean;
    error?: string;
  }> {
    const stream = this.activeStreams.get(streamId);
    if (!stream) {
      return { success: false, error: 'Stream not found' };
    }

    if (!stream.multiGuest) {
      return { success: false, error: 'Multi-guest not enabled' };
    }

    if (stream.currentGuests.length >= stream.maxGuests) {
      return { success: false, error: 'Stream is full' };
    }

    // Find available position
    const occupiedPositions = stream.currentGuests.map(g => g.position);
    const availablePosition = Array.from({ length: 12 }, (_, i) => i)
      .find(pos => !occupiedPositions.includes(pos));

    const guest: StreamGuest = {
      userId,
      userName: '', // Fetch from DB
      role: 'guest',
      joinedAt: new Date(),
      micEnabled: true,
      cameraEnabled: true,
      position: availablePosition || stream.currentGuests.length,
    };

    stream.currentGuests.push(guest);
    await this.updateStreamInDB(stream);

    return { success: true };
  }

  // Send Gift in Stream
  async sendGift(
    streamId: string,
    senderId: string,
    giftId: string,
    amount: number,
    quantity: number = 1
  ): Promise<void> {
    const stream = this.activeStreams.get(streamId);
    if (!stream) return;

    const totalCost = amount * quantity;
    stream.totalGifts += totalCost;
    stream.totalEarnings += totalCost;
    
    // Convert coins to diamonds (70% to streamer, 30% platform fee)
    const diamondsEarned = totalCost * 0.7;
    stream.diamonds += diamondsEarned;

    await this.updateStreamInDB(stream);

    // Broadcast gift animation to all viewers
    this.broadcastGift(streamId, {
      senderId,
      giftId,
      amount,
      quantity,
    });
  }

  // Like Stream
  async likeStream(streamId: string, userId: string): Promise<void> {
    const stream = this.activeStreams.get(streamId);
    if (!stream) return;

    stream.likes++;
    await this.updateStreamInDB(stream);
  }

  // Post Comment
  async postComment(
    streamId: string,
    userId: string,
    message: string
  ): Promise<StreamComment> {
    const comment: StreamComment = {
      id: `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      streamId,
      userId,
      userName: '', // Fetch from DB
      level: 10,
      isVIP: false,
      message,
      timestamp: new Date(),
      type: 'text',
      isPinned: false,
      likes: 0,
    };

    // Save to DB and broadcast to viewers
    await this.saveCommentToDB(comment);
    this.broadcastComment(streamId, comment);

    return comment;
  }

  // Start PK Battle
  async startPKBattle(
    stream1Id: string,
    stream2Id: string,
    duration: number = 300
  ): Promise<PKBattle> {
    const stream1 = this.activeStreams.get(stream1Id);
    const stream2 = this.activeStreams.get(stream2Id);

    if (!stream1 || !stream2) {
      throw new Error('One or both streams not found');
    }

    const battle: PKBattle = {
      id: `pk_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      stream1Id,
      stream2Id,
      host1: {
        id: stream1.hostId,
        name: stream1.hostName,
        avatar: stream1.hostAvatar,
        score: 0,
        supporters: 0,
      },
      host2: {
        id: stream2.hostId,
        name: stream2.hostName,
        avatar: stream2.hostAvatar,
        score: 0,
        supporters: 0,
      },
      status: 'active',
      duration,
      startTime: new Date(),
      prize: 0,
      votes: {},
    };

    this.activePKBattles.set(battle.id, battle);

    // Auto-end after duration
    setTimeout(() => {
      this.endPKBattle(battle.id);
    }, duration * 1000);

    return battle;
  }

  // Vote in PK Battle
  async voteInPK(battleId: string, userId: string, hostId: string, giftAmount: number): Promise<void> {
    const battle = this.activePKBattles.get(battleId);
    if (!battle) return;

    battle.votes[userId] = hostId;
    battle.prize += giftAmount;

    if (hostId === battle.host1.id) {
      battle.host1.score += giftAmount;
      battle.host1.supporters++;
    } else if (hostId === battle.host2.id) {
      battle.host2.score += giftAmount;
      battle.host2.supporters++;
    }
  }

  // End PK Battle
  async endPKBattle(battleId: string): Promise<void> {
    const battle = this.activePKBattles.get(battleId);
    if (!battle) return;

    battle.status = 'finished';
    battle.endTime = new Date();

    // Determine winner
    if (battle.host1.score > battle.host2.score) {
      battle.winner = battle.host1.id;
    } else if (battle.host2.score > battle.host1.score) {
      battle.winner = battle.host2.id;
    }

    // Distribute prize (90% to winner, 10% platform fee)
    if (battle.winner) {
      const winnerPrize = battle.prize * 0.9;
      // Credit to winner's account
    }

    this.activePKBattles.delete(battleId);
  }

  // Create Audio Room
  async createAudioRoom(hostId: string, config: {
    name: string;
    description?: string;
    category: string;
    maxParticipants?: number;
    isPrivate?: boolean;
  }): Promise<AudioRoom> {
    const room: AudioRoom = {
      id: `audio_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      hostId,
      name: config.name,
      description: config.description,
      category: config.category,
      maxParticipants: config.maxParticipants || 12,
      currentParticipants: 1,
      participants: [{
        userId: hostId,
        userName: '',
        role: 'host',
        isMuted: false,
        seatNumber: 0,
        joinedAt: new Date(),
      }],
      status: 'active',
      isPrivate: config.isPrivate || false,
      totalGifts: 0,
      createdAt: new Date(),
    };

    this.activeAudioRooms.set(room.id, room);
    return room;
  }

  // Browse Streams
  async browseStreams(filters: {
    category?: StreamCategory;
    minViewers?: number;
    language?: string;
    country?: string;
  }): Promise<LiveStream[]> {
    let streams = Array.from(this.activeStreams.values())
      .filter(s => s.status === 'live');

    if (filters.category) {
      streams = streams.filter(s => s.category === filters.category);
    }

    if (filters.minViewers) {
      streams = streams.filter(s => s.viewers >= filters.minViewers);
    }

    // Sort by viewers (most popular first)
    streams.sort((a, b) => b.viewers - a.viewers);

    return streams;
  }

  // Get Trending Streams
  getTrendingStreams(limit: number = 10): LiveStream[] {
    return Array.from(this.activeStreams.values())
      .filter(s => s.status === 'live')
      .sort((a, b) => {
        // Sort by combination of viewers and engagement
        const scoreA = a.viewers + (a.likes * 0.5) + (a.totalGifts * 0.001);
        const scoreB = b.viewers + (b.likes * 0.5) + (b.totalGifts * 0.001);
        return scoreB - scoreA;
      })
      .slice(0, limit);
  }

  // Calculate Stream Analytics
  private calculateStreamAnalytics(stream: LiveStream): StreamAnalytics {
    const avgViewers = stream.totalViews / (stream.duration / 60); // per minute
    const engagementRate = (stream.likes + stream.totalGifts) / Math.max(stream.totalViews, 1);

    return {
      streamId: stream.id,
      duration: stream.duration,
      totalViews: stream.totalViews,
      peakViewers: stream.peakViewers,
      avgViewers,
      likes: stream.likes,
      totalGifts: stream.totalGifts,
      totalEarnings: stream.totalEarnings,
      diamonds: stream.diamonds,
      engagementRate,
      topGifters: [], // Fetch from DB
    };
  }

  // Private helper methods
  private async saveStreamToDB(stream: LiveStream): Promise<void> {
    console.log('Saving stream to DB:', stream.id);
  }

  private async updateStreamInDB(stream: LiveStream): Promise<void> {
    console.log('Updating stream in DB:', stream.id);
  }

  private async saveCommentToDB(comment: StreamComment): Promise<void> {
    console.log('Saving comment to DB:', comment.id);
  }

  private broadcastGift(streamId: string, gift: any): void {
    console.log('Broadcasting gift:', streamId, gift);
  }

  private broadcastComment(streamId: string, comment: StreamComment): void {
    console.log('Broadcasting comment:', streamId, comment);
  }
}

export interface StreamAnalytics {
  streamId: string;
  duration: number;
  totalViews: number;
  peakViewers: number;
  avgViewers: number;
  likes: number;
  totalGifts: number;
  totalEarnings: number;
  diamonds: number;
  engagementRate: number;
  topGifters: { userId: string; amount: number }[];
}

export const liveStreamingService = new LiveStreamingService();
