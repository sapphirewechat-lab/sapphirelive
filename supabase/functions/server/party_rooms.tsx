import * as kv from "./kv_store.tsx";
import * as sapphires from "./sapphires.tsx";

// Party Rooms - Multi-user video chat rooms

export interface PartyRoom {
  id: string;
  hostId: string;
  name: string;
  description: string;
  thumbnail?: string;
  status: 'active' | 'ended';
  maxParticipants: number;
  participants: string[];
  createdAt: string;
  endedAt?: string;
  isPrivate: boolean;
  password?: string;
  settings: {
    allowGifts: boolean;
    allowChat: boolean;
    entryCost: number; // Sapphires to join
    hostShare: number; // Percentage host gets from entry fees (rest goes to system)
  };
  stats: {
    totalJoins: number;
    totalGifts: number;
    totalRevenue: number;
  };
}

export interface RoomParticipant {
  userId: string;
  roomId: string;
  joinedAt: string;
  leftAt?: string;
  role: 'host' | 'participant';
  isMuted: boolean;
  isVideoOff: boolean;
}

// Create party room
export async function createPartyRoom(
  hostId: string,
  name: string,
  description: string,
  maxParticipants: number = 8,
  isPrivate: boolean = false,
  entryCost: number = 0,
  password?: string
): Promise<{
  success: boolean;
  error?: string;
  room?: PartyRoom;
}> {
  try {
    if (maxParticipants < 2 || maxParticipants > 50) {
      return { success: false, error: 'Max participants must be between 2 and 50' };
    }

    if (entryCost < 0 || entryCost > 10000) {
      return { success: false, error: 'Entry cost must be between 0 and 10,000 Sapphires' };
    }

    const roomId = `party_room:${Date.now()}-${hostId}`;
    const room: PartyRoom = {
      id: roomId,
      hostId,
      name,
      description,
      status: 'active',
      maxParticipants,
      participants: [hostId],
      createdAt: new Date().toISOString(),
      isPrivate,
      password,
      settings: {
        allowGifts: true,
        allowChat: true,
        entryCost,
        hostShare: 0.70 // Host gets 70%, system gets 30% of entry fees
      },
      stats: {
        totalJoins: 1,
        totalGifts: 0,
        totalRevenue: 0
      }
    };

    await kv.set(roomId, room);

    // Add host as participant
    const participantKey = `party_participant:${roomId}:${hostId}`;
    const participant: RoomParticipant = {
      userId: hostId,
      roomId,
      joinedAt: new Date().toISOString(),
      role: 'host',
      isMuted: false,
      isVideoOff: false
    };
    await kv.set(participantKey, participant);

    return { success: true, room };
  } catch (error) {
    console.error('Error creating party room:', error);
    return { success: false, error: 'Failed to create party room' };
  }
}

// Join party room
export async function joinPartyRoom(
  userId: string,
  roomId: string,
  password?: string
): Promise<{
  success: boolean;
  error?: string;
  room?: PartyRoom;
}> {
  try {
    const room = await kv.get(roomId);
    
    if (!room) {
      return { success: false, error: 'Room not found' };
    }

    if (room.status !== 'active') {
      return { success: false, error: 'Room is not active' };
    }

    if (room.participants.length >= room.maxParticipants) {
      return { success: false, error: 'Room is full' };
    }

    if (room.participants.includes(userId)) {
      return { success: false, error: 'Already in room' };
    }

    // Check password for private rooms
    if (room.isPrivate && room.password !== password) {
      return { success: false, error: 'Incorrect password' };
    }

    // Check and deduct entry cost
    if (room.settings.entryCost > 0) {
      const balance = await sapphires.getSapphiresBalance(userId);
      
      if (balance < room.settings.entryCost) {
        return { success: false, error: 'Insufficient Sapphires for entry' };
      }

      // Deduct entry fee
      await sapphires.deductSapphires(
        userId,
        room.settings.entryCost,
        `Party room entry: ${room.name}`,
        { roomId, type: 'room_entry' }
      );

      // Credit host (70%) and system (30%)
      const hostEarnings = Math.floor(room.settings.entryCost * room.settings.hostShare);
      const systemRevenue = room.settings.entryCost - hostEarnings;

      await sapphires.addSapphires(
        room.hostId,
        hostEarnings,
        `Room entry earnings: ${room.name}`,
        { roomId, userId, type: 'room_entry_earnings' }
      );

      // Update room revenue stats
      room.stats.totalRevenue += room.settings.entryCost;

      // Record system revenue
      await recordPartyRoomRevenue(roomId, systemRevenue, 'entry_fee');
    }

    // Add participant
    room.participants.push(userId);
    room.stats.totalJoins += 1;
    await kv.set(roomId, room);

    // Create participant record
    const participantKey = `party_participant:${roomId}:${userId}`;
    const participant: RoomParticipant = {
      userId,
      roomId,
      joinedAt: new Date().toISOString(),
      role: 'participant',
      isMuted: false,
      isVideoOff: false
    };
    await kv.set(participantKey, participant);

    return { success: true, room };
  } catch (error) {
    console.error('Error joining party room:', error);
    return { success: false, error: 'Failed to join party room' };
  }
}

// Leave party room
export async function leavePartyRoom(
  userId: string,
  roomId: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const room = await kv.get(roomId);
    
    if (!room) {
      return { success: false, error: 'Room not found' };
    }

    // Remove participant
    room.participants = room.participants.filter((p: string) => p !== userId);
    
    // If host leaves, end the room
    if (userId === room.hostId) {
      room.status = 'ended';
      room.endedAt = new Date().toISOString();
    }

    await kv.set(roomId, room);

    // Update participant record
    const participantKey = `party_participant:${roomId}:${userId}`;
    const participant = await kv.get(participantKey);
    if (participant) {
      participant.leftAt = new Date().toISOString();
      await kv.set(participantKey, participant);
    }

    return { success: true };
  } catch (error) {
    console.error('Error leaving party room:', error);
    return { success: false, error: 'Failed to leave party room' };
  }
}

// End party room
export async function endPartyRoom(
  hostId: string,
  roomId: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const room = await kv.get(roomId);
    
    if (!room) {
      return { success: false, error: 'Room not found' };
    }

    if (room.hostId !== hostId) {
      return { success: false, error: 'Only host can end the room' };
    }

    room.status = 'ended';
    room.endedAt = new Date().toISOString();
    await kv.set(roomId, room);

    // Update all participant records
    for (const participantId of room.participants) {
      const participantKey = `party_participant:${roomId}:${participantId}`;
      const participant = await kv.get(participantKey);
      if (participant && !participant.leftAt) {
        participant.leftAt = new Date().toISOString();
        await kv.set(participantKey, participant);
      }
    }

    return { success: true };
  } catch (error) {
    console.error('Error ending party room:', error);
    return { success: false, error: 'Failed to end party room' };
  }
}

// Get active party rooms
export async function getActivePartyRooms(
  includePrivate: boolean = false
): Promise<PartyRoom[]> {
  try {
    const allRooms = await kv.getByPrefix('party_room:');
    
    let activeRooms = allRooms.filter((room: PartyRoom) => room.status === 'active');
    
    if (!includePrivate) {
      activeRooms = activeRooms.filter((room: PartyRoom) => !room.isPrivate);
    }

    return activeRooms;
  } catch (error) {
    console.error('Error getting active party rooms:', error);
    return [];
  }
}

// Get room details
export async function getPartyRoom(roomId: string): Promise<PartyRoom | null> {
  try {
    return await kv.get(roomId);
  } catch (error) {
    console.error('Error getting party room:', error);
    return null;
  }
}

// Get room participants
export async function getRoomParticipants(roomId: string): Promise<RoomParticipant[]> {
  try {
    const participants = await kv.getByPrefix(`party_participant:${roomId}:`);
    return participants.filter((p: RoomParticipant) => !p.leftAt);
  } catch (error) {
    console.error('Error getting room participants:', error);
    return [];
  }
}

// Update participant status (mute/video)
export async function updateParticipantStatus(
  userId: string,
  roomId: string,
  isMuted?: boolean,
  isVideoOff?: boolean
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const participantKey = `party_participant:${roomId}:${userId}`;
    const participant = await kv.get(participantKey);
    
    if (!participant) {
      return { success: false, error: 'Participant not found' };
    }

    if (isMuted !== undefined) participant.isMuted = isMuted;
    if (isVideoOff !== undefined) participant.isVideoOff = isVideoOff;
    
    await kv.set(participantKey, participant);

    return { success: true };
  } catch (error) {
    console.error('Error updating participant status:', error);
    return { success: false, error: 'Failed to update status' };
  }
}

// Send gift in party room
export async function sendPartyRoomGift(
  senderId: string,
  roomId: string,
  giftId: string
): Promise<{
  success: boolean;
  error?: string;
  gift?: any;
}> {
  try {
    const room = await kv.get(roomId);
    
    if (!room) {
      return { success: false, error: 'Room not found' };
    }

    if (!room.settings.allowGifts) {
      return { success: false, error: 'Gifts are disabled in this room' };
    }

    // Use the existing gift system but send to host
    const gifts = await import('./gifts.tsx');
    const result = await gifts.sendGift(
      senderId,
      room.hostId,
      giftId,
      'party_room',
      roomId
    );

    if (result.success) {
      room.stats.totalGifts += 1;
      await kv.set(roomId, room);
    }

    return result;
  } catch (error) {
    console.error('Error sending party room gift:', error);
    return { success: false, error: 'Failed to send gift' };
  }
}

// Record party room revenue (for admin analytics)
async function recordPartyRoomRevenue(
  roomId: string,
  revenue: number,
  type: 'entry_fee' | 'gift'
) {
  const recordId = `party_revenue:${Date.now()}`;
  await kv.set(recordId, {
    id: recordId,
    roomId,
    revenue,
    type,
    timestamp: new Date().toISOString()
  });
}

// Get party room analytics (admin only)
export async function getPartyRoomAnalytics(
  startDate?: string,
  endDate?: string
): Promise<any> {
  try {
    const allRevenue = await kv.getByPrefix('party_revenue:');
    
    let filtered = allRevenue;
    if (startDate || endDate) {
      filtered = allRevenue.filter((r: any) => {
        const revenueDate = new Date(r.timestamp);
        if (startDate && revenueDate < new Date(startDate)) return false;
        if (endDate && revenueDate > new Date(endDate)) return false;
        return true;
      });
    }

    const totalRevenue = filtered.reduce((sum: number, r: any) => sum + (r.revenue || 0), 0);
    const entryFeeRevenue = filtered
      .filter((r: any) => r.type === 'entry_fee')
      .reduce((sum: number, r: any) => sum + (r.revenue || 0), 0);
    const giftRevenue = filtered
      .filter((r: any) => r.type === 'gift')
      .reduce((sum: number, r: any) => sum + (r.revenue || 0), 0);

    const allRooms = await kv.getByPrefix('party_room:');
    const activeRooms = allRooms.filter((r: PartyRoom) => r.status === 'active').length;
    const totalRooms = allRooms.length;

    return {
      totalRevenue,
      entryFeeRevenue,
      giftRevenue,
      activeRooms,
      totalRooms,
      averageRevenuePerRoom: totalRooms > 0 ? totalRevenue / totalRooms : 0
    };
  } catch (error) {
    console.error('Error getting party room analytics:', error);
    return null;
  }
}

// Get user's room history
export async function getUserRoomHistory(
  userId: string,
  limit: number = 20
): Promise<PartyRoom[]> {
  try {
    const allParticipants = await kv.getByPrefix('party_participant:');
    const userParticipations = allParticipants
      .filter((p: RoomParticipant) => p.userId === userId)
      .sort((a: any, b: any) => 
        new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()
      )
      .slice(0, limit);

    const rooms = await Promise.all(
      userParticipations.map((p: RoomParticipant) => kv.get(p.roomId))
    );

    return rooms.filter(Boolean);
  } catch (error) {
    console.error('Error getting user room history:', error);
    return [];
  }
}
