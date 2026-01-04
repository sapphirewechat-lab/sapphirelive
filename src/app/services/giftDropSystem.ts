// Gift Drop System for Live Streamers

export interface GiftDrop {
  id: string;
  streamId: string;
  streamerId: string;
  streamerName: string;
  totalCoins: number;
  dropsCount: number;
  coinsPerDrop: number;
  startTime: Date;
  endTime: Date;
  status: 'active' | 'completed' | 'cancelled';
  claimedCount: number;
  participants: GiftDropParticipant[];
}

export interface GiftDropParticipant {
  userId: string;
  userName: string;
  claimedCoins: number;
  claimCount: number;
  claimSpeed: number; // milliseconds average
  rank: number;
  joinedAt: Date;
}

export interface DropEvent {
  id: string;
  giftDropId: string;
  dropNumber: number;
  coins: number;
  droppedAt: Date;
  claimedBy?: string;
  claimedAt?: Date;
  claimSpeed?: number; // milliseconds
}

export interface StreamerBenefit {
  rankingPoints: number;
  popularityBoost: number;
  levelProgress: number;
  description: string;
}

export interface ClaimReward {
  coins: number;
  bonusCoins: number;
  rankBonus: number;
  speedBonus: number;
  consistencyBonus: number;
  totalReward: number;
}

class GiftDropSystemService {
  private activeDrops: Map<string, GiftDrop> = new Map();
  private dropEvents: Map<string, DropEvent[]> = new Map();

  // Create a gift drop event
  createGiftDrop(
    streamId: string,
    streamerId: string,
    streamerName: string,
    totalCoins: number,
    dropsCount: number,
    durationMinutes: number
  ): GiftDrop {
    const now = new Date();
    const endTime = new Date(now.getTime() + durationMinutes * 60 * 1000);

    const giftDrop: GiftDrop = {
      id: `drop_${Date.now()}`,
      streamId,
      streamerId,
      streamerName,
      totalCoins,
      dropsCount,
      coinsPerDrop: Math.floor(totalCoins / dropsCount),
      startTime: now,
      endTime,
      status: 'active',
      claimedCount: 0,
      participants: [],
    };

    this.activeDrops.set(giftDrop.id, giftDrop);
    this.dropEvents.set(giftDrop.id, []);

    return giftDrop;
  }

  // Start dropping coins at intervals
  async startGiftDrop(giftDropId: string): Promise<void> {
    const giftDrop = this.activeDrops.get(giftDropId);
    if (!giftDrop) return;

    const dropInterval = 
      (giftDrop.endTime.getTime() - giftDrop.startTime.getTime()) / giftDrop.dropsCount;

    for (let i = 0; i < giftDrop.dropsCount; i++) {
      await new Promise(resolve => setTimeout(resolve, dropInterval));

      if (giftDrop.status !== 'active') break;

      const dropEvent: DropEvent = {
        id: `event_${Date.now()}_${i}`,
        giftDropId,
        dropNumber: i + 1,
        coins: giftDrop.coinsPerDrop,
        droppedAt: new Date(),
      };

      const events = this.dropEvents.get(giftDropId) || [];
      events.push(dropEvent);
      this.dropEvents.set(giftDropId, events);

      console.log(`Drop ${i + 1}/${giftDrop.dropsCount} released: ${giftDrop.coinsPerDrop} coins`);
    }

    giftDrop.status = 'completed';
  }

  // User claims a drop
  claimDrop(
    giftDropId: string,
    eventId: string,
    userId: string,
    userName: string
  ): ClaimReward | null {
    const giftDrop = this.activeDrops.get(giftDropId);
    const events = this.dropEvents.get(giftDropId);
    
    if (!giftDrop || !events) return null;

    const dropEvent = events.find(e => e.id === eventId);
    if (!dropEvent || dropEvent.claimedBy) return null;

    const claimTime = new Date();
    const claimSpeed = claimTime.getTime() - dropEvent.droppedAt.getTime();

    // Mark as claimed
    dropEvent.claimedBy = userId;
    dropEvent.claimedAt = claimTime;
    dropEvent.claimSpeed = claimSpeed;

    // Update participant
    let participant = giftDrop.participants.find(p => p.userId === userId);
    if (!participant) {
      participant = {
        userId,
        userName,
        claimedCoins: 0,
        claimCount: 0,
        claimSpeed: 0,
        rank: 0,
        joinedAt: claimTime,
      };
      giftDrop.participants.push(participant);
    }

    participant.claimCount++;
    participant.claimedCoins += dropEvent.coins;
    participant.claimSpeed = 
      (participant.claimSpeed * (participant.claimCount - 1) + claimSpeed) / participant.claimCount;

    giftDrop.claimedCount++;

    // Calculate rewards with bonuses
    const reward = this.calculateClaimReward(
      dropEvent.coins,
      claimSpeed,
      participant.claimCount,
      giftDrop.dropsCount
    );

    // Update rankings
    this.updateParticipantRankings(giftDrop);

    return reward;
  }

  // Calculate claim rewards with bonuses
  private calculateClaimReward(
    baseCoins: number,
    claimSpeed: number,
    claimCount: number,
    totalDrops: number
  ): ClaimReward {
    let bonusCoins = 0;
    let speedBonus = 0;
    let rankBonus = 0;
    let consistencyBonus = 0;

    // Speed bonus (claimed within 1 second = 50% bonus, 2 seconds = 25%, etc.)
    if (claimSpeed < 1000) {
      speedBonus = Math.floor(baseCoins * 0.5);
    } else if (claimSpeed < 2000) {
      speedBonus = Math.floor(baseCoins * 0.25);
    } else if (claimSpeed < 3000) {
      speedBonus = Math.floor(baseCoins * 0.1);
    }

    // Consistency bonus (claimed multiple drops)
    if (claimCount >= 5) {
      consistencyBonus = Math.floor(baseCoins * 0.2 * Math.min(claimCount / 5, 2));
    }

    bonusCoins = speedBonus + rankBonus + consistencyBonus;
    const totalReward = baseCoins + bonusCoins;

    return {
      coins: baseCoins,
      bonusCoins,
      rankBonus,
      speedBonus,
      consistencyBonus,
      totalReward,
    };
  }

  // Update participant rankings
  private updateParticipantRankings(giftDrop: GiftDrop): void {
    // Sort by claimed coins (primary) and claim speed (secondary)
    const sorted = [...giftDrop.participants].sort((a, b) => {
      if (b.claimedCoins !== a.claimedCoins) {
        return b.claimedCoins - a.claimedCoins;
      }
      return a.claimSpeed - b.claimSpeed;
    });

    sorted.forEach((participant, index) => {
      participant.rank = index + 1;
    });
  }

  // Calculate streamer benefits from gift drop
  calculateStreamerBenefits(totalCoins: number, participants: number): StreamerBenefit {
    // Streamer gets ranking points based on coins dropped and participation
    const rankingPoints = Math.floor(totalCoins / 10) + (participants * 5);
    
    // Popularity boost based on engagement
    const popularityBoost = Math.min(participants * 2, 100);
    
    // Level progress (drops contribute to agent level)
    const levelProgress = Math.floor(totalCoins / 100);

    return {
      rankingPoints,
      popularityBoost,
      levelProgress,
      description: `Dropped ${totalCoins} coins to ${participants} participants`,
    };
  }

  // Get gift drop leaderboard
  getDropLeaderboard(giftDropId: string, limit: number = 10): GiftDropParticipant[] {
    const giftDrop = this.activeDrops.get(giftDropId);
    if (!giftDrop) return [];

    return giftDrop.participants
      .sort((a, b) => a.rank - b.rank)
      .slice(0, limit);
  }

  // Get user's drop statistics
  getUserDropStats(giftDropId: string, userId: string): {
    participant: GiftDropParticipant | null;
    totalClaimed: number;
    averageSpeed: number;
    rank: number;
    percentile: number;
  } {
    const giftDrop = this.activeDrops.get(giftDropId);
    if (!giftDrop) {
      return {
        participant: null,
        totalClaimed: 0,
        averageSpeed: 0,
        rank: 0,
        percentile: 0,
      };
    }

    const participant = giftDrop.participants.find(p => p.userId === userId);
    if (!participant) {
      return {
        participant: null,
        totalClaimed: 0,
        averageSpeed: 0,
        rank: 0,
        percentile: 0,
      };
    }

    const percentile = ((giftDrop.participants.length - participant.rank + 1) / 
      giftDrop.participants.length) * 100;

    return {
      participant,
      totalClaimed: participant.claimedCoins,
      averageSpeed: participant.claimSpeed,
      rank: participant.rank,
      percentile: Math.floor(percentile),
    };
  }

  // Get active gift drops for a stream
  getActiveDropsForStream(streamId: string): GiftDrop[] {
    return Array.from(this.activeDrops.values())
      .filter(drop => drop.streamId === streamId && drop.status === 'active');
  }

  // Get upcoming drops (not yet claimed)
  getUpcomingDrops(giftDropId: string): DropEvent[] {
    const events = this.dropEvents.get(giftDropId) || [];
    return events.filter(event => !event.claimedBy);
  }

  // Cancel gift drop
  cancelGiftDrop(giftDropId: string): boolean {
    const giftDrop = this.activeDrops.get(giftDropId);
    if (!giftDrop) return false;

    giftDrop.status = 'cancelled';
    return true;
  }

  // Get gift drop summary
  getDropSummary(giftDropId: string): {
    totalCoins: number;
    claimedCoins: number;
    claimedPercentage: number;
    totalParticipants: number;
    averageClaimSpeed: number;
    fastestClaim: number;
  } | null {
    const giftDrop = this.activeDrops.get(giftDropId);
    const events = this.dropEvents.get(giftDropId);
    
    if (!giftDrop || !events) return null;

    const claimedEvents = events.filter(e => e.claimedBy);
    const claimedCoins = claimedEvents.reduce((sum, e) => sum + e.coins, 0);
    const claimedPercentage = (claimedEvents.length / events.length) * 100;
    
    const claimSpeeds = claimedEvents
      .filter(e => e.claimSpeed !== undefined)
      .map(e => e.claimSpeed!);
    
    const averageClaimSpeed = claimSpeeds.length > 0
      ? claimSpeeds.reduce((a, b) => a + b, 0) / claimSpeeds.length
      : 0;
    
    const fastestClaim = claimSpeeds.length > 0
      ? Math.min(...claimSpeeds)
      : 0;

    return {
      totalCoins: giftDrop.totalCoins,
      claimedCoins,
      claimedPercentage: Math.floor(claimedPercentage),
      totalParticipants: giftDrop.participants.length,
      averageClaimSpeed: Math.floor(averageClaimSpeed),
      fastestClaim,
    };
  }
}

export const giftDropSystemService = new GiftDropSystemService();
