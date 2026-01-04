import * as kv from "./kv_store.tsx";

// WebRTC Signaling Server for peer-to-peer video calls

interface SignalingMessage {
  type: 'offer' | 'answer' | 'ice-candidate' | 'call-request' | 'call-accept' | 'call-reject' | 'call-end';
  from: string;
  to: string;
  data?: any;
  timestamp: string;
}

interface CallSession {
  id: string;
  callerId: string;
  recipientId: string;
  status: 'pending' | 'active' | 'ended' | 'rejected';
  startTime: string;
  endTime?: string;
  offer?: any;
  answer?: any;
  iceCandidates: {
    from: string;
    candidate: any;
  }[];
}

// Store active signaling connections (in production, use Redis or WebSocket server)
const activeConnections = new Map<string, any>();
const pendingMessages = new Map<string, SignalingMessage[]>();

export async function initiateCall(
  callerId: string,
  recipientId: string
): Promise<{
  success: boolean;
  error?: string;
  sessionId?: string;
}> {
  try {
    // Check if recipient is available
    const recipientStatus = await kv.get(`user_status:${recipientId}`);
    if (!recipientStatus || recipientStatus.status !== 'online') {
      return { success: false, error: 'User is not available' };
    }

    // Create call session
    const sessionId = `call_session:${Date.now()}-${callerId}-${recipientId}`;
    const session: CallSession = {
      id: sessionId,
      callerId,
      recipientId,
      status: 'pending',
      startTime: new Date().toISOString(),
      iceCandidates: []
    };

    await kv.set(sessionId, session);

    // Create call request message
    const message: SignalingMessage = {
      type: 'call-request',
      from: callerId,
      to: recipientId,
      data: { sessionId },
      timestamp: new Date().toISOString()
    };

    await storeMessage(recipientId, message);

    return { success: true, sessionId };
  } catch (error) {
    console.error('Error initiating call:', error);
    return { success: false, error: 'Failed to initiate call' };
  }
}

export async function acceptCall(
  sessionId: string,
  recipientId: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const session = await kv.get(sessionId);
    
    if (!session) {
      return { success: false, error: 'Call session not found' };
    }

    if (session.recipientId !== recipientId) {
      return { success: false, error: 'Unauthorized' };
    }

    session.status = 'active';
    await kv.set(sessionId, session);

    // Notify caller
    const message: SignalingMessage = {
      type: 'call-accept',
      from: recipientId,
      to: session.callerId,
      data: { sessionId },
      timestamp: new Date().toISOString()
    };

    await storeMessage(session.callerId, message);

    return { success: true };
  } catch (error) {
    console.error('Error accepting call:', error);
    return { success: false, error: 'Failed to accept call' };
  }
}

export async function rejectCall(
  sessionId: string,
  recipientId: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const session = await kv.get(sessionId);
    
    if (!session) {
      return { success: false, error: 'Call session not found' };
    }

    session.status = 'rejected';
    session.endTime = new Date().toISOString();
    await kv.set(sessionId, session);

    // Notify caller
    const message: SignalingMessage = {
      type: 'call-reject',
      from: recipientId,
      to: session.callerId,
      data: { sessionId },
      timestamp: new Date().toISOString()
    };

    await storeMessage(session.callerId, message);

    return { success: true };
  } catch (error) {
    console.error('Error rejecting call:', error);
    return { success: false, error: 'Failed to reject call' };
  }
}

export async function endCall(
  sessionId: string,
  userId: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const session = await kv.get(sessionId);
    
    if (!session) {
      return { success: false, error: 'Call session not found' };
    }

    session.status = 'ended';
    session.endTime = new Date().toISOString();
    await kv.set(sessionId, session);

    // Notify other party
    const otherUserId = session.callerId === userId ? session.recipientId : session.callerId;
    const message: SignalingMessage = {
      type: 'call-end',
      from: userId,
      to: otherUserId,
      data: { sessionId },
      timestamp: new Date().toISOString()
    };

    await storeMessage(otherUserId, message);

    return { success: true };
  } catch (error) {
    console.error('Error ending call:', error);
    return { success: false, error: 'Failed to end call' };
  }
}

export async function sendOffer(
  sessionId: string,
  userId: string,
  offer: any
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const session = await kv.get(sessionId);
    
    if (!session) {
      return { success: false, error: 'Call session not found' };
    }

    session.offer = offer;
    await kv.set(sessionId, session);

    // Send to other party
    const otherUserId = session.callerId === userId ? session.recipientId : session.callerId;
    const message: SignalingMessage = {
      type: 'offer',
      from: userId,
      to: otherUserId,
      data: { sessionId, offer },
      timestamp: new Date().toISOString()
    };

    await storeMessage(otherUserId, message);

    return { success: true };
  } catch (error) {
    console.error('Error sending offer:', error);
    return { success: false, error: 'Failed to send offer' };
  }
}

export async function sendAnswer(
  sessionId: string,
  userId: string,
  answer: any
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const session = await kv.get(sessionId);
    
    if (!session) {
      return { success: false, error: 'Call session not found' };
    }

    session.answer = answer;
    await kv.set(sessionId, session);

    // Send to other party
    const otherUserId = session.callerId === userId ? session.recipientId : session.callerId;
    const message: SignalingMessage = {
      type: 'answer',
      from: userId,
      to: otherUserId,
      data: { sessionId, answer },
      timestamp: new Date().toISOString()
    };

    await storeMessage(otherUserId, message);

    return { success: true };
  } catch (error) {
    console.error('Error sending answer:', error);
    return { success: false, error: 'Failed to send answer' };
  }
}

export async function sendIceCandidate(
  sessionId: string,
  userId: string,
  candidate: any
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const session = await kv.get(sessionId);
    
    if (!session) {
      return { success: false, error: 'Call session not found' };
    }

    // Store ICE candidate
    session.iceCandidates.push({
      from: userId,
      candidate
    });
    await kv.set(sessionId, session);

    // Send to other party
    const otherUserId = session.callerId === userId ? session.recipientId : session.callerId;
    const message: SignalingMessage = {
      type: 'ice-candidate',
      from: userId,
      to: otherUserId,
      data: { sessionId, candidate },
      timestamp: new Date().toISOString()
    };

    await storeMessage(otherUserId, message);

    return { success: true };
  } catch (error) {
    console.error('Error sending ICE candidate:', error);
    return { success: false, error: 'Failed to send ICE candidate' };
  }
}

async function storeMessage(userId: string, message: SignalingMessage) {
  const messageKey = `signaling_msg:${userId}:${Date.now()}`;
  await kv.set(messageKey, message);
}

export async function getMessages(userId: string): Promise<SignalingMessage[]> {
  try {
    const messages = await kv.getByPrefix(`signaling_msg:${userId}:`);
    
    // Delete retrieved messages
    for (const msg of messages) {
      const keys = Object.keys(msg);
      if (keys.length > 0) {
        await kv.del(keys[0]);
      }
    }
    
    return messages;
  } catch (error) {
    console.error('Error getting messages:', error);
    return [];
  }
}

export async function getCallSession(sessionId: string): Promise<CallSession | null> {
  try {
    return await kv.get(sessionId);
  } catch (error) {
    console.error('Error getting call session:', error);
    return null;
  }
}

// User status management
export async function updateUserStatus(
  userId: string,
  status: 'online' | 'offline' | 'busy' | 'in-call'
): Promise<{ success: boolean }> {
  try {
    await kv.set(`user_status:${userId}`, {
      userId,
      status,
      lastUpdated: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating user status:', error);
    return { success: false };
  }
}

export async function getUserStatus(userId: string): Promise<any> {
  try {
    return await kv.get(`user_status:${userId}`);
  } catch (error) {
    console.error('Error getting user status:', error);
    return null;
  }
}

export async function getAllOnlineUsers(): Promise<string[]> {
  try {
    const allStatuses = await kv.getByPrefix('user_status:');
    return allStatuses
      .filter((s: any) => s.status === 'online')
      .map((s: any) => s.userId);
  } catch (error) {
    console.error('Error getting online users:', error);
    return [];
  }
}
