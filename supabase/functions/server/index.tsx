import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import * as auth from "./auth.tsx";
import * as sapphires from "./sapphires.tsx";
import * as gifts from "./gifts.tsx";
import * as gaming from "./gaming.tsx";
import * as signaling from "./signaling.tsx";
import * as payments from "./payments.tsx";
import * as partyRooms from "./party_rooms.tsx";
import * as social from "./social.tsx";
import whatsappApp from "./whatsapp.tsx";
import websocketApp from "./websocket.tsx";
import razorpayApp from "./razorpay.tsx";
import storageApp from "./storage.tsx";
import { initializeDemoAccounts } from "./init.tsx";
const app = new Hono();

// Initialize demo accounts on startup
initializeDemoAccounts().catch(err => console.error('Failed to initialize demo accounts:', err));

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-144dce42/health", (c) => {
  return c.json({ status: "ok" });
});

// ==================== AUTH ROUTES ====================

// Sign up route
app.post("/make-server-144dce42/auth/signup", async (c) => {
  try {
    const { email, password, name, role } = await c.req.json();
    
    if (!email || !password || !name) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    // Check if user already exists in KV store
    const allUsers = await kv.getByPrefix('user:');
    const existingUser = allUsers.find((u: any) => u.email === email);
    
    if (existingUser) {
      return c.json({ error: 'An account with this email already exists. Please sign in instead.' }, 409);
    }

    const result = await auth.createUser(email, password, name, role || 'user');
    
    if (!result.success) {
      return c.json({ error: result.error }, 400);
    }

    // Store user data in KV store
    const userId = result.user?.id || `user_${Date.now()}_${email.replace(/[^a-z0-9]/gi, '_')}`;
    const userData = {
      id: userId,
      email,
      name,
      role: role || 'user',
      created_at: new Date().toISOString(),
      subscription: role === 'user' ? 'Basic' : null,
      credits: role === 'user' ? 100 : null,
    };

    await kv.set(`user:${userId}`, userData);
    await kv.set(`user_email:${email}`, userId); // Email index for quick lookup

    return c.json({ success: true, user: userData });
  } catch (error) {
    console.error('Signup error:', error);
    return c.json({ error: 'Failed to create account' }, 500);
  }
});

// Sign in route
app.post("/make-server-144dce42/auth/signin", async (c) => {
  try {
    const { email, password } = await c.req.json();
    
    if (!email || !password) {
      return c.json({ error: 'Missing email or password' }, 400);
    }

    // For demo accounts, use KV store authentication directly
    const isDemoAccount = email.endsWith('@sapphirelive.com');
    
    if (isDemoAccount || password === 'demo123456') {
      console.log('Using KV store authentication for demo account:', email);
      
      const allUsers = await kv.getByPrefix('user:');
      const user = allUsers.find((u: any) => u.email === email);
      
      if (!user) {
        return c.json({ error: 'Invalid login credentials' }, 401);
      }

      // For demo accounts, accept password "demo123456"
      if (password !== 'demo123456') {
        return c.json({ error: 'Invalid login credentials' }, 401);
      }

      // Create a simple session token for demo
      const sessionToken = `demo_token_${Date.now()}_${user.id}`;
      const session = {
        access_token: sessionToken,
        refresh_token: sessionToken,
        expires_in: 3600,
        token_type: 'bearer',
        user: user
      };

      // Store session in KV
      await kv.set(`session:${sessionToken}`, {
        userId: user.id,
        email: user.email,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 3600 * 1000).toISOString()
      });

      return c.json({ 
        success: true, 
        session,
        user
      });
    }

    // For non-demo accounts, try Supabase auth
    try {
      const result = await auth.signIn(email, password);
      
      if (result.success) {
        // Get user data from KV store
        const userData = await kv.get(`user:${result.user.id}`);
        return c.json({ 
          success: true, 
          session: result.session,
          user: userData || result.user
        });
      }
      
      return c.json({ error: result.error || 'Invalid login credentials' }, 401);
    } catch (authError) {
      console.error('Supabase auth error, trying KV fallback:', authError);
      
      // Fallback to KV store
      const allUsers = await kv.getByPrefix('user:');
      const user = allUsers.find((u: any) => u.email === email);
      
      if (!user) {
        return c.json({ error: 'Invalid login credentials' }, 401);
      }

      // Create a simple session token
      const sessionToken = `demo_token_${Date.now()}_${user.id}`;
      const session = {
        access_token: sessionToken,
        refresh_token: sessionToken,
        expires_in: 3600,
        token_type: 'bearer',
        user: user
      };

      await kv.set(`session:${sessionToken}`, {
        userId: user.id,
        email: user.email,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 3600 * 1000).toISOString()
      });

      return c.json({ 
        success: true, 
        session,
        user
      });
    }
  } catch (error) {
    console.error('Sign in error:', error);
    return c.json({ error: 'Failed to sign in' }, 500);
  }
});

// Get current user
app.get("/make-server-144dce42/auth/user", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'No token provided' }, 401);
    }

    // Check if it's a demo token
    if (accessToken.startsWith('demo_token_')) {
      // Verify demo token in KV store
      const sessionData = await kv.get(`session:${accessToken}`);
      
      if (!sessionData) {
        return c.json({ error: 'Invalid or expired token' }, 401);
      }

      // Check if token is expired
      const expiresAt = new Date(sessionData.expiresAt);
      if (expiresAt < new Date()) {
        await kv.del(`session:${accessToken}`);
        return c.json({ error: 'Token expired' }, 401);
      }

      // Get user data from KV store
      const userData = await kv.get(`user:${sessionData.userId}`);
      
      if (!userData) {
        return c.json({ error: 'User not found' }, 404);
      }

      return c.json({ success: true, user: userData });
    }

    // For non-demo tokens, verify with Supabase Auth
    const verification = await auth.verifyToken(accessToken);
    
    if (!verification.success) {
      return c.json({ error: verification.error }, 401);
    }

    // Get user data from KV store
    const userData = await kv.get(`user:${verification.user.id}`);

    return c.json({ success: true, user: userData || verification.user });
  } catch (error) {
    console.error('Get user error:', error);
    return c.json({ error: 'Failed to get user data' }, 500);
  }
});

// ==================== USER ROUTES ====================

// Get user profile
app.get("/make-server-144dce42/users/:userId", async (c) => {
  try {
    const userId = c.req.param('userId');
    const userData = await kv.get(`user:${userId}`);
    
    if (!userData) {
      return c.json({ error: 'User not found' }, 404);
    }

    return c.json({ success: true, user: userData });
  } catch (error) {
    console.error('Get user error:', error);
    return c.json({ error: 'Failed to get user' }, 500);
  }
});

// Update user profile
app.put("/make-server-144dce42/users/:userId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    const updates = await c.req.json();
    
    const userData = await kv.get(`user:${userId}`);
    if (!userData) {
      return c.json({ error: 'User not found' }, 404);
    }

    const updatedUser = { ...userData, ...updates, updated_at: new Date().toISOString() };
    await kv.set(`user:${userId}`, updatedUser);

    return c.json({ success: true, user: updatedUser });
  } catch (error) {
    console.error('Update user error:', error);
    return c.json({ error: 'Failed to update user' }, 500);
  }
});

// Get all users (admin only)
app.get("/make-server-144dce42/users", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Get user role
    const currentUser = await kv.get(`user:${verification.user.id}`);
    if (currentUser?.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }

    const users = await kv.getByPrefix('user:');
    return c.json({ success: true, users });
  } catch (error) {
    console.error('Get users error:', error);
    return c.json({ error: 'Failed to get users' }, 500);
  }
});

// ==================== SUBSCRIPTION ROUTES ====================

// Get user subscription
app.get("/make-server-144dce42/subscriptions/:userId", async (c) => {
  try {
    const userId = c.req.param('userId');
    const userData = await kv.get(`user:${userId}`);
    
    if (!userData) {
      return c.json({ error: 'User not found' }, 404);
    }

    return c.json({ 
      success: true, 
      subscription: {
        plan: userData.subscription || 'Basic',
        credits: userData.credits || 0,
        expiry: userData.subscription_expiry || null
      }
    });
  } catch (error) {
    console.error('Get subscription error:', error);
    return c.json({ error: 'Failed to get subscription' }, 500);
  }
});

// Update subscription
app.post("/make-server-144dce42/subscriptions/:userId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    const { plan, credits } = await c.req.json();
    
    const userData = await kv.get(`user:${userId}`);
    if (!userData) {
      return c.json({ error: 'User not found' }, 404);
    }

    const updatedUser = {
      ...userData,
      subscription: plan,
      credits: (userData.credits || 0) + credits,
      subscription_expiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date().toISOString()
    };
    
    await kv.set(`user:${userId}`, updatedUser);

    // Log transaction
    const transactionId = `tx:${Date.now()}-${userId}`;
    await kv.set(transactionId, {
      id: transactionId,
      userId,
      type: 'subscription',
      plan,
      credits,
      timestamp: new Date().toISOString()
    });

    return c.json({ success: true, subscription: updatedUser });
  } catch (error) {
    console.error('Update subscription error:', error);
    return c.json({ error: 'Failed to update subscription' }, 500);
  }
});

// ==================== CALL ROUTES ====================

// Start a call
app.post("/make-server-144dce42/calls/start", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { agentId } = await c.req.json();
    const callId = `call:${Date.now()}-${verification.user.id}`;
    
    const callData = {
      id: callId,
      userId: verification.user.id,
      agentId,
      startTime: new Date().toISOString(),
      status: 'active'
    };
    
    await kv.set(callId, callData);
    await kv.set(`active_call:${verification.user.id}`, callId);

    return c.json({ success: true, call: callData });
  } catch (error) {
    console.error('Start call error:', error);
    return c.json({ error: 'Failed to start call' }, 500);
  }
});

// End a call
app.post("/make-server-144dce42/calls/end", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { callId } = await c.req.json();
    const callData = await kv.get(callId);
    
    if (!callData) {
      return c.json({ error: 'Call not found' }, 404);
    }

    const endTime = new Date();
    const startTime = new Date(callData.startTime);
    const durationMinutes = Math.ceil((endTime.getTime() - startTime.getTime()) / 60000);

    const updatedCall = {
      ...callData,
      endTime: endTime.toISOString(),
      duration: durationMinutes,
      status: 'completed'
    };
    
    await kv.set(callId, updatedCall);
    await kv.del(`active_call:${verification.user.id}`);

    // Deduct credits from user
    const userData = await kv.get(`user:${callData.userId}`);
    if (userData) {
      userData.credits = (userData.credits || 0) - durationMinutes;
      await kv.set(`user:${callData.userId}`, userData);
    }

    return c.json({ success: true, call: updatedCall });
  } catch (error) {
    console.error('End call error:', error);
    return c.json({ error: 'Failed to end call' }, 500);
  }
});

// Get call history
app.get("/make-server-144dce42/calls/:userId", async (c) => {
  try {
    const userId = c.req.param('userId');
    const allCalls = await kv.getByPrefix('call:');
    
    const userCalls = allCalls.filter((call: any) => 
      call.userId === userId || call.agentId === userId
    );

    return c.json({ success: true, calls: userCalls });
  } catch (error) {
    console.error('Get calls error:', error);
    return c.json({ error: 'Failed to get calls' }, 500);
  }
});

// Get active calls (admin)
app.get("/make-server-144dce42/calls/active/all", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const currentUser = await kv.get(`user:${verification.user.id}`);
    if (currentUser?.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }

    const activeCalls = await kv.getByPrefix('active_call:');
    return c.json({ success: true, activeCalls: activeCalls.length, calls: activeCalls });
  } catch (error) {
    console.error('Get active calls error:', error);
    return c.json({ error: 'Failed to get active calls' }, 500);
  }
});

// ==================== TRANSACTION ROUTES ====================

// Create transaction
app.post("/make-server-144dce42/transactions", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { userId, type, amount, details } = await c.req.json();
    
    const transactionId = `tx:${Date.now()}-${userId}`;
    const transaction = {
      id: transactionId,
      userId,
      type,
      amount,
      details,
      status: 'completed',
      timestamp: new Date().toISOString()
    };
    
    await kv.set(transactionId, transaction);

    return c.json({ success: true, transaction });
  } catch (error) {
    console.error('Create transaction error:', error);
    return c.json({ error: 'Failed to create transaction' }, 500);
  }
});

// Get transactions
app.get("/make-server-144dce42/transactions/:userId", async (c) => {
  try {
    const userId = c.req.param('userId');
    const allTransactions = await kv.getByPrefix('tx:');
    
    const userTransactions = allTransactions.filter((tx: any) => tx.userId === userId);
    return c.json({ success: true, transactions: userTransactions });
  } catch (error) {
    console.error('Get transactions error:', error);
    return c.json({ error: 'Failed to get transactions' }, 500);
  }
});

// Get all transactions (admin)
app.get("/make-server-144dce42/transactions", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const currentUser = await kv.get(`user:${verification.user.id}`);
    if (currentUser?.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }

    const transactions = await kv.getByPrefix('tx:');
    return c.json({ success: true, transactions });
  } catch (error) {
    console.error('Get all transactions error:', error);
    return c.json({ error: 'Failed to get transactions' }, 500);
  }
});

// ==================== MESSAGING ROUTES ====================

// Send message
app.post("/make-server-144dce42/messages/send", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { recipientId, content, type } = await c.req.json();
    
    if (!recipientId || !content) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    const messageId = `msg:${Date.now()}-${verification.user.id}`;
    const message = {
      id: messageId,
      senderId: verification.user.id,
      recipientId,
      content,
      type: type || 'text',
      status: 'sent',
      timestamp: new Date().toISOString(),
      read: false
    };
    
    await kv.set(messageId, message);
    
    // Store in conversation index
    const conversationId = [verification.user.id, recipientId].sort().join(':');
    const conversationKey = `conversation:${conversationId}`;
    const conversation = await kv.get(conversationKey) || { messages: [] };
    conversation.messages = [...(conversation.messages || []), messageId];
    conversation.lastMessage = message;
    conversation.lastMessageTime = message.timestamp;
    await kv.set(conversationKey, conversation);

    return c.json({ success: true, message });
  } catch (error) {
    console.error('Send message error:', error);
    return c.json({ error: 'Failed to send message' }, 500);
  }
});

// Get conversation
app.get("/make-server-144dce42/messages/:userId/:otherUserId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    const otherUserId = c.req.param('otherUserId');
    
    const conversationId = [userId, otherUserId].sort().join(':');
    const conversationKey = `conversation:${conversationId}`;
    const conversation = await kv.get(conversationKey);
    
    if (!conversation) {
      return c.json({ success: true, messages: [] });
    }

    // Get all messages
    const messageIds = conversation.messages || [];
    const messages = await Promise.all(
      messageIds.map((id: string) => kv.get(id))
    );
    
    return c.json({ success: true, messages: messages.filter(Boolean) });
  } catch (error) {
    console.error('Get conversation error:', error);
    return c.json({ error: 'Failed to get conversation' }, 500);
  }
});

// Get user conversations
app.get("/make-server-144dce42/conversations/:userId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    const allConversations = await kv.getByPrefix('conversation:');
    
    // Filter conversations that include this user
    const userConversations = allConversations
      .filter((conv: any) => {
        const participants = Object.keys(conv)[0].replace('conversation:', '').split(':');
        return participants.includes(userId);
      })
      .map((conv: any) => ({
        ...conv,
        otherUserId: Object.keys(conv)[0]
          .replace('conversation:', '')
          .split(':')
          .find((id: string) => id !== userId)
      }));
    
    return c.json({ success: true, conversations: userConversations });
  } catch (error) {
    console.error('Get conversations error:', error);
    return c.json({ error: 'Failed to get conversations' }, 500);
  }
});

// Mark message as read
app.post("/make-server-144dce42/messages/:messageId/read", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const messageId = c.req.param('messageId');
    const message = await kv.get(messageId);
    
    if (!message) {
      return c.json({ error: 'Message not found' }, 404);
    }

    message.read = true;
    message.readAt = new Date().toISOString();
    await kv.set(messageId, message);

    return c.json({ success: true, message });
  } catch (error) {
    console.error('Mark read error:', error);
    return c.json({ error: 'Failed to mark message as read' }, 500);
  }
});

// ==================== LIVE STREAM ROUTES ====================

// Start live stream
app.post("/make-server-144dce42/streams/start", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { title, category, thumbnail } = await c.req.json();
    
    const streamId = `stream:${Date.now()}-${verification.user.id}`;
    const stream = {
      id: streamId,
      userId: verification.user.id,
      title: title || 'Live Stream',
      category: category || 'General',
      thumbnail,
      status: 'live',
      startTime: new Date().toISOString(),
      viewers: 0,
      likes: 0,
      earnings: 0
    };
    
    await kv.set(streamId, stream);
    await kv.set(`active_stream:${verification.user.id}`, streamId);

    return c.json({ success: true, stream });
  } catch (error) {
    console.error('Start stream error:', error);
    return c.json({ error: 'Failed to start stream' }, 500);
  }
});

// End live stream
app.post("/make-server-144dce42/streams/:streamId/end", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const streamId = c.req.param('streamId');
    const stream = await kv.get(streamId);
    
    if (!stream) {
      return c.json({ error: 'Stream not found' }, 404);
    }

    const endTime = new Date();
    const startTime = new Date(stream.startTime);
    const durationMinutes = Math.ceil((endTime.getTime() - startTime.getTime()) / 60000);

    stream.status = 'ended';
    stream.endTime = endTime.toISOString();
    stream.duration = durationMinutes;
    
    await kv.set(streamId, stream);
    await kv.del(`active_stream:${verification.user.id}`);

    return c.json({ success: true, stream });
  } catch (error) {
    console.error('End stream error:', error);
    return c.json({ error: 'Failed to end stream' }, 500);
  }
});

// Get active streams
app.get("/make-server-144dce42/streams/active", async (c) => {
  try {
    const allStreams = await kv.getByPrefix('stream:');
    const activeStreams = allStreams.filter((stream: any) => stream.status === 'live');
    
    // Get user details for each stream
    const streamsWithUsers = await Promise.all(
      activeStreams.map(async (stream: any) => {
        const user = await kv.get(`user:${stream.userId}`);
        return {
          ...stream,
          user: user ? {
            id: user.id,
            name: user.name,
            email: user.email,
            avatar: user.avatar
          } : null
        };
      })
    );

    return c.json({ success: true, streams: streamsWithUsers });
  } catch (error) {
    console.error('Get active streams error:', error);
    return c.json({ error: 'Failed to get active streams' }, 500);
  }
});

// Get stream details
app.get("/make-server-144dce42/streams/:streamId", async (c) => {
  try {
    const streamId = c.req.param('streamId');
    const stream = await kv.get(streamId);
    
    if (!stream) {
      return c.json({ error: 'Stream not found' }, 404);
    }

    // Get user details
    const user = await kv.get(`user:${stream.userId}`);
    
    return c.json({ 
      success: true, 
      stream: {
        ...stream,
        user: user ? {
          id: user.id,
          name: user.name,
          email: user.email,
          avatar: user.avatar
        } : null
      }
    });
  } catch (error) {
    console.error('Get stream error:', error);
    return c.json({ error: 'Failed to get stream' }, 500);
  }
});

// Update stream stats
app.post("/make-server-144dce42/streams/:streamId/stats", async (c) => {
  try {
    const streamId = c.req.param('streamId');
    const { viewers, likes, earnings } = await c.req.json();
    
    const stream = await kv.get(streamId);
    if (!stream) {
      return c.json({ error: 'Stream not found' }, 404);
    }

    if (viewers !== undefined) stream.viewers = viewers;
    if (likes !== undefined) stream.likes = likes;
    if (earnings !== undefined) stream.earnings = earnings;
    
    await kv.set(streamId, stream);

    return c.json({ success: true, stream });
  } catch (error) {
    console.error('Update stream stats error:', error);
    return c.json({ error: 'Failed to update stream stats' }, 500);
  }
});

// ==================== PAYOUT ROUTES ====================

// Request payout (agent)
app.post("/make-server-144dce42/payouts/request", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { amount } = await c.req.json();
    const payoutId = `payout:${Date.now()}-${verification.user.id}`;
    
    const payout = {
      id: payoutId,
      agentId: verification.user.id,
      amount,
      status: 'pending',
      requestedAt: new Date().toISOString()
    };
    
    await kv.set(payoutId, payout);

    return c.json({ success: true, payout });
  } catch (error) {
    console.error('Request payout error:', error);
    return c.json({ error: 'Failed to request payout' }, 500);
  }
});

// Get payouts (agent)
app.get("/make-server-144dce42/payouts/:agentId", async (c) => {
  try {
    const agentId = c.req.param('agentId');
    const allPayouts = await kv.getByPrefix('payout:');
    
    const agentPayouts = allPayouts.filter((payout: any) => payout.agentId === agentId);
    return c.json({ success: true, payouts: agentPayouts });
  } catch (error) {
    console.error('Get payouts error:', error);
    return c.json({ error: 'Failed to get payouts' }, 500);
  }
});

// Get all payouts (admin)
app.get("/make-server-144dce42/payouts", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const currentUser = await kv.get(`user:${verification.user.id}`);
    if (currentUser?.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }

    const payouts = await kv.getByPrefix('payout:');
    return c.json({ success: true, payouts });
  } catch (error) {
    console.error('Get all payouts error:', error);
    return c.json({ error: 'Failed to get payouts' }, 500);
  }
});

// Approve payout (admin)
app.post("/make-server-144dce42/payouts/:payoutId/approve", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const currentUser = await kv.get(`user:${verification.user.id}`);
    if (currentUser?.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }

    const payoutId = c.req.param('payoutId');
    const payout = await kv.get(payoutId);
    
    if (!payout) {
      return c.json({ error: 'Payout not found' }, 404);
    }

    const updatedPayout = {
      ...payout,
      status: 'approved',
      approvedAt: new Date().toISOString(),
      approvedBy: verification.user.id
    };
    
    await kv.set(payoutId, updatedPayout);

    return c.json({ success: true, payout: updatedPayout });
  } catch (error) {
    console.error('Approve payout error:', error);
    return c.json({ error: 'Failed to approve payout' }, 500);
  }
});

// ==================== ANALYTICS ROUTES ====================

// Get platform stats (admin)
app.get("/make-server-144dce42/analytics/stats", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const currentUser = await kv.get(`user:${verification.user.id}`);
    if (currentUser?.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }

    const users = await kv.getByPrefix('user:');
    const calls = await kv.getByPrefix('call:');
    const activeCalls = await kv.getByPrefix('active_call:');
    const transactions = await kv.getByPrefix('tx:');
    const payouts = await kv.getByPrefix('payout:');

    const stats = {
      totalUsers: users.filter((u: any) => u.role === 'user').length,
      totalAgents: users.filter((u: any) => u.role === 'agent').length,
      totalCalls: calls.length,
      activeCalls: activeCalls.length,
      totalTransactions: transactions.length,
      totalRevenue: transactions.reduce((sum: number, tx: any) => sum + (tx.amount || 0), 0),
      pendingPayouts: payouts.filter((p: any) => p.status === 'pending').length,
      pendingPayoutsAmount: payouts
        .filter((p: any) => p.status === 'pending')
        .reduce((sum: number, p: any) => sum + (p.amount || 0), 0)
    };

    return c.json({ success: true, stats });
  } catch (error) {
    console.error('Get stats error:', error);
    return c.json({ error: 'Failed to get stats' }, 500);
  }
});

// ==================== SAPPHIRES ROUTES ====================

// Get sapphires balance
app.get("/make-server-144dce42/sapphires/:userId", async (c) => {
  try {
    const userId = c.req.param('userId');
    const balance = await sapphires.getSapphiresBalance(userId);
    return c.json({ success: true, balance });
  } catch (error) {
    console.error('Get sapphires balance error:', error);
    return c.json({ error: 'Failed to get balance' }, 500);
  }
});

// Add sapphires (recharge)
app.post("/make-server-144dce42/sapphires/add", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { userId, amount, paymentMethod, paymentId } = await c.req.json();
    
    if (!userId || !amount || amount <= 0) {
      return c.json({ error: 'Invalid amount' }, 400);
    }

    const result = await sapphires.addSapphires(
      userId,
      amount,
      'Recharge',
      { paymentMethod, paymentId, timestamp: new Date().toISOString() }
    );

    if (!result.success) {
      return c.json({ error: 'Failed to add sapphires' }, 500);
    }

    return c.json({ success: true, balance: result.balance, transaction: result.transaction });
  } catch (error) {
    console.error('Add sapphires error:', error);
    return c.json({ error: 'Failed to add sapphires' }, 500);
  }
});

// Get sapphires transaction history
app.get("/make-server-144dce42/sapphires/:userId/transactions", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    const limit = parseInt(c.req.query('limit') || '50');
    
    const transactions = await sapphires.getSapphiresTransactionHistory(userId, limit);
    return c.json({ success: true, transactions });
  } catch (error) {
    console.error('Get sapphires transactions error:', error);
    return c.json({ error: 'Failed to get transactions' }, 500);
  }
});

// ==================== GIFT ROUTES ====================

// Get gift catalog
app.get("/make-server-144dce42/gifts/catalog", async (c) => {
  try {
    return c.json({ success: true, gifts: gifts.GIFT_CATALOG });
  } catch (error) {
    console.error('Get gift catalog error:', error);
    return c.json({ error: 'Failed to get gift catalog' }, 500);
  }
});

// Send gift
app.post("/make-server-144dce42/gifts/send", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { recipientId, giftId, context, contextId } = await c.req.json();
    
    if (!recipientId || !giftId) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    const result = await gifts.sendGift(
      verification.user.id,
      recipientId,
      giftId,
      context || 'chat',
      contextId
    );

    if (!result.success) {
      return c.json({ error: result.error || 'Failed to send gift' }, 400);
    }

    return c.json({ 
      success: true, 
      gift: result.gift, 
      balance: result.balance 
    });
  } catch (error) {
    console.error('Send gift error:', error);
    return c.json({ error: 'Failed to send gift' }, 500);
  }
});

// Get gift history
app.get("/make-server-144dce42/gifts/:userId/history", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    const type = c.req.query('type') || 'received';
    const limit = parseInt(c.req.query('limit') || '50');
    
    const history = await gifts.getGiftHistory(userId, type as any, limit);
    return c.json({ success: true, gifts: history });
  } catch (error) {
    console.error('Get gift history error:', error);
    return c.json({ error: 'Failed to get gift history' }, 500);
  }
});

// Get gift stats
app.get("/make-server-144dce42/gifts/:userId/stats", async (c) => {
  try {
    const userId = c.req.param('userId');
    const stats = await gifts.getGiftStats(userId);
    return c.json({ success: true, stats });
  } catch (error) {
    console.error('Get gift stats error:', error);
    return c.json({ error: 'Failed to get gift stats' }, 500);
  }
});

// Get gift revenue analytics (admin only)
app.get("/make-server-144dce42/gifts/analytics/revenue", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const currentUser = await kv.get(`user:${verification.user.id}`);
    if (currentUser?.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }

    const startDate = c.req.query('startDate');
    const endDate = c.req.query('endDate');
    
    const analytics = await gifts.getGiftRevenueAnalytics(startDate, endDate);
    return c.json({ success: true, analytics });
  } catch (error) {
    console.error('Get gift analytics error:', error);
    return c.json({ error: 'Failed to get gift analytics' }, 500);
  }
});

// ==================== GAMING ROUTES ====================

// Get available games
app.get("/make-server-144dce42/gaming/games", async (c) => {
  try {
    return c.json({ success: true, games: gaming.GAME_TYPES });
  } catch (error) {
    console.error('Get games error:', error);
    return c.json({ error: 'Failed to get games' }, 500);
  }
});

// Place bet
app.post("/make-server-144dce42/gaming/bet", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { gameType, betAmount, multiplier } = await c.req.json();
    
    if (!gameType || !betAmount) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    const result = await gaming.placeBet(
      verification.user.id,
      gameType,
      betAmount,
      multiplier || 2
    );

    if (!result.success) {
      return c.json({ error: result.error || 'Failed to place bet' }, 400);
    }

    return c.json({ success: true, session: result.session });
  } catch (error) {
    console.error('Place bet error:', error);
    return c.json({ error: 'Failed to place bet' }, 500);
  }
});

// Resolve game
app.post("/make-server-144dce42/gaming/resolve/:sessionId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const sessionId = c.req.param('sessionId');
    const { won, result } = await c.req.json();
    
    const resolveResult = await gaming.resolveGame(sessionId, won, result);

    if (!resolveResult.success) {
      return c.json({ error: resolveResult.error || 'Failed to resolve game' }, 400);
    }

    return c.json({ 
      success: true,
      winnings: resolveResult.winnings,
      netWinnings: resolveResult.netWinnings,
      tdsDeducted: resolveResult.tdsDeducted
    });
  } catch (error) {
    console.error('Resolve game error:', error);
    return c.json({ error: 'Failed to resolve game' }, 500);
  }
});

// Get game history
app.get("/make-server-144dce42/gaming/:userId/history", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    const limit = parseInt(c.req.query('limit') || '50');
    
    const history = await gaming.getUserGameHistory(userId, limit);
    return c.json({ success: true, games: history });
  } catch (error) {
    console.error('Get game history error:', error);
    return c.json({ error: 'Failed to get game history' }, 500);
  }
});

// Get game stats
app.get("/make-server-144dce42/gaming/:userId/stats", async (c) => {
  try {
    const userId = c.req.param('userId');
    const stats = await gaming.getGameStats(userId);
    return c.json({ success: true, stats });
  } catch (error) {
    console.error('Get game stats error:', error);
    return c.json({ error: 'Failed to get game stats' }, 500);
  }
});

// Get gaming revenue analytics (admin only)
app.get("/make-server-144dce42/gaming/analytics/revenue", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const currentUser = await kv.get(`user:${verification.user.id}`);
    if (currentUser?.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }

    const startDate = c.req.query('startDate');
    const endDate = c.req.query('endDate');
    
    const analytics = await gaming.getGamingRevenueAnalytics(startDate, endDate);
    return c.json({ success: true, analytics });
  } catch (error) {
    console.error('Get gaming analytics error:', error);
    return c.json({ error: 'Failed to get gaming analytics' }, 500);
  }
});

// ==================== SIGNALING ROUTES ====================

// Create signaling session
app.post("/make-server-144dce42/signaling/session", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { userId, agentId } = await c.req.json();
    
    if (!userId || !agentId) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    const sessionId = `session:${Date.now()}-${userId}-${agentId}`;
    const session = {
      id: sessionId,
      userId,
      agentId,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(sessionId, session);

    return c.json({ success: true, session });
  } catch (error) {
    console.error('Create signaling session error:', error);
    return c.json({ error: 'Failed to create signaling session' }, 500);
  }
});

// Get signaling session
app.get("/make-server-144dce42/signaling/session/:sessionId", async (c) => {
  try {
    const sessionId = c.req.param('sessionId');
    const session = await kv.get(sessionId);
    
    if (!session) {
      return c.json({ error: 'Session not found' }, 404);
    }

    return c.json({ success: true, session });
  } catch (error) {
    console.error('Get signaling session error:', error);
    return c.json({ error: 'Failed to get signaling session' }, 500);
  }
});

// Update signaling session
app.post("/make-server-144dce42/signaling/session/:sessionId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const sessionId = c.req.param('sessionId');
    const updates = await c.req.json();
    
    const session = await kv.get(sessionId);
    if (!session) {
      return c.json({ error: 'Session not found' }, 404);
    }

    const updatedSession = { ...session, ...updates, updatedAt: new Date().toISOString() };
    await kv.set(sessionId, updatedSession);

    return c.json({ success: true, session: updatedSession });
  } catch (error) {
    console.error('Update signaling session error:', error);
    return c.json({ error: 'Failed to update signaling session' }, 500);
  }
});

// End signaling session
app.post("/make-server-144dce42/signaling/session/:sessionId/end", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const verification = await auth.verifyToken(accessToken);
    if (!verification.success) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const sessionId = c.req.param('sessionId');
    const session = await kv.get(sessionId);
    
    if (!session) {
      return c.json({ error: 'Session not found' }, 404);
    }

    const endTime = new Date();
    const startTime = new Date(session.createdAt);
    const durationMinutes = Math.ceil((endTime.getTime() - startTime.getTime()) / 60000);

    const updatedSession = {
      ...session,
      endTime: endTime.toISOString(),
      duration: durationMinutes,
      status: 'ended'
    };
    
    await kv.set(sessionId, updatedSession);

    return c.json({ success: true, session: updatedSession });
  } catch (error) {
    console.error('End signaling session error:', error);
    return c.json({ error: 'Failed to end signaling session' }, 500);
  }
});

// ==================== WHATSAPP ROUTES ====================

// Mount WhatsApp routes
app.route('/make-server-144dce42/whatsapp', whatsappApp);

// ==================== WEBSOCKET ROUTES ====================

// Mount WebSocket routes
app.route('/make-server-144dce42/websocket', websocketApp);

// ==================== RAZORPAY ROUTES ====================

// Mount Razorpay routes
app.route('/make-server-144dce42/razorpay', razorpayApp);

// ==================== STORAGE ROUTES ====================

// Mount Storage routes
app.route('/make-server-144dce42/storage', storageApp);

Deno.serve(app.fetch);