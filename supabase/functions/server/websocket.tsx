import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';

const app = new Hono();

// Enable CORS
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Store active WebSocket connections
const connections = new Map<string, Set<any>>();
const userSockets = new Map<string, any>();

/**
 * WebSocket endpoint for real-time communication
 * Handles: Video signaling, chat, notifications, live updates
 */
app.get('/connect', async (c) => {
  // Upgrade HTTP to WebSocket
  const upgrade = c.req.header('upgrade');
  
  if (upgrade !== 'websocket') {
    return c.json({ error: 'Expected WebSocket connection' }, 400);
  }

  const { socket, response } = Deno.upgradeWebSocket(c.req.raw);

  let userId: string;
  let roomId: string;

  socket.onopen = () => {
    console.log('WebSocket connection opened');
  };

  socket.onmessage = (event) => {
    try {
      const message = JSON.parse(event.data);
      handleMessage(socket, message);
    } catch (error) {
      console.error('Error parsing WebSocket message:', error);
      socket.send(JSON.stringify({ type: 'error', message: 'Invalid message format' }));
    }
  };

  socket.onclose = () => {
    console.log('WebSocket connection closed');
    cleanup(userId, roomId, socket);
  };

  socket.onerror = (error) => {
    console.error('WebSocket error:', error);
  };

  function handleMessage(socket: WebSocket, message: any) {
    const { type, data } = message;

    switch (type) {
      case 'join':
        handleJoin(socket, data);
        break;
      
      case 'leave':
        handleLeave(socket, data);
        break;

      case 'offer':
      case 'answer':
      case 'ice-candidate':
        handleWebRTCSignaling(socket, message);
        break;

      case 'chat':
        handleChatMessage(socket, data);
        break;

      case 'notification':
        handleNotification(socket, data);
        break;

      case 'presence':
        handlePresenceUpdate(socket, data);
        break;

      case 'typing':
        handleTypingIndicator(socket, data);
        break;

      case 'gift':
        handleGiftSent(socket, data);
        break;

      default:
        socket.send(JSON.stringify({ type: 'error', message: 'Unknown message type' }));
    }
  }

  function handleJoin(socket: WebSocket, data: any) {
    userId = data.userId;
    roomId = data.roomId;

    // Store user socket
    userSockets.set(userId, socket);

    // Add to room
    if (!connections.has(roomId)) {
      connections.set(roomId, new Set());
    }
    connections.get(roomId)?.add(socket);

    // Notify others in room
    broadcastToRoom(roomId, {
      type: 'user-joined',
      userId,
      userName: data.userName,
      timestamp: new Date().toISOString()
    }, socket);

    // Send current room participants
    const participants = Array.from(connections.get(roomId) || []).map(() => ({
      userId: 'participant-id', // Should track user IDs properly
      userName: 'Participant'
    }));

    socket.send(JSON.stringify({
      type: 'room-joined',
      roomId,
      participants,
      timestamp: new Date().toISOString()
    }));

    console.log(`User ${userId} joined room ${roomId}`);
  }

  function handleLeave(socket: WebSocket, data: any) {
    cleanup(data.userId, data.roomId, socket);
  }

  function handleWebRTCSignaling(socket: WebSocket, message: any) {
    const { targetUserId, roomId: msgRoomId } = message;

    // Forward to specific user or broadcast to room
    if (targetUserId) {
      const targetSocket = userSockets.get(targetUserId);
      if (targetSocket && targetSocket.readyState === WebSocket.OPEN) {
        targetSocket.send(JSON.stringify(message));
      }
    } else if (msgRoomId) {
      broadcastToRoom(msgRoomId, message, socket);
    }
  }

  function handleChatMessage(socket: WebSocket, data: any) {
    const { roomId: chatRoomId, message: chatMsg, senderId, senderName } = data;

    const chatMessage = {
      type: 'chat',
      data: {
        id: `msg-${Date.now()}`,
        senderId,
        senderName,
        message: chatMsg,
        timestamp: new Date().toISOString()
      }
    };

    broadcastToRoom(chatRoomId, chatMessage, socket);

    // Save to database
    saveChatMessage(chatMessage.data);
  }

  function handleNotification(socket: WebSocket, data: any) {
    const { userId: targetUserId, notification } = data;

    const targetSocket = userSockets.get(targetUserId);
    if (targetSocket && targetSocket.readyState === WebSocket.OPEN) {
      targetSocket.send(JSON.stringify({
        type: 'notification',
        data: notification
      }));
    }
  }

  function handlePresenceUpdate(socket: WebSocket, data: any) {
    const { userId: presenceUserId, status } = data;

    // Broadcast presence to all user's contacts/rooms
    broadcast({
      type: 'presence',
      userId: presenceUserId,
      status,
      timestamp: new Date().toISOString()
    });
  }

  function handleTypingIndicator(socket: WebSocket, data: any) {
    const { roomId: typingRoomId, userId: typingUserId, isTyping } = data;

    broadcastToRoom(typingRoomId, {
      type: 'typing',
      userId: typingUserId,
      isTyping,
      timestamp: new Date().toISOString()
    }, socket);
  }

  function handleGiftSent(socket: WebSocket, data: any) {
    const { roomId: giftRoomId, gift, senderId, recipientId } = data;

    const giftMessage = {
      type: 'gift',
      data: {
        id: `gift-${Date.now()}`,
        gift,
        senderId,
        recipientId,
        timestamp: new Date().toISOString()
      }
    };

    broadcastToRoom(giftRoomId, giftMessage);
  }

  function broadcastToRoom(roomId: string, message: any, excludeSocket?: WebSocket) {
    const roomSockets = connections.get(roomId);
    if (!roomSockets) return;

    const messageStr = JSON.stringify(message);

    roomSockets.forEach((sock) => {
      if (sock !== excludeSocket && sock.readyState === WebSocket.OPEN) {
        sock.send(messageStr);
      }
    });
  }

  function broadcast(message: any) {
    const messageStr = JSON.stringify(message);

    userSockets.forEach((socket) => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(messageStr);
      }
    });
  }

  function cleanup(userId: string, roomId: string, socket: WebSocket) {
    // Remove from user sockets
    if (userId) {
      userSockets.delete(userId);
    }

    // Remove from room
    if (roomId) {
      const roomSockets = connections.get(roomId);
      if (roomSockets) {
        roomSockets.delete(socket);
        
        // Notify others
        broadcastToRoom(roomId, {
          type: 'user-left',
          userId,
          timestamp: new Date().toISOString()
        });

        // Clean up empty rooms
        if (roomSockets.size === 0) {
          connections.delete(roomId);
        }
      }
    }

    console.log(`User ${userId} left room ${roomId}`);
  }

  async function saveChatMessage(message: any) {
    // Save to KV store or database
    try {
      // Implementation depends on your storage
      console.log('Saving chat message:', message);
    } catch (error) {
      console.error('Error saving chat message:', error);
    }
  }

  return response;
});

/**
 * HTTP endpoint to send notifications to connected users
 */
app.post('/notify', async (c) => {
  try {
    const { userId, notification } = await c.req.json();

    const socket = userSockets.get(userId);
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({
        type: 'notification',
        data: notification
      }));

      return c.json({ success: true, delivered: true });
    }

    return c.json({ success: true, delivered: false, message: 'User not connected' });
  } catch (error: any) {
    console.error('Notify error:', error);
    return c.json({ error: error.message }, 500);
  }
});

/**
 * Get active connections stats
 */
app.get('/stats', (c) => {
  return c.json({
    totalConnections: userSockets.size,
    totalRooms: connections.size,
    rooms: Array.from(connections.entries()).map(([roomId, sockets]) => ({
      roomId,
      participants: sockets.size
    }))
  });
});

/**
 * Health check
 */
app.get('/health', (c) => {
  return c.json({ status: 'ok', service: 'websocket' });
});

export default app;
