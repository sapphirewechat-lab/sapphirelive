# 🔴 Sapphire Live - WebRTC Streaming Server Setup Guide

## Overview
This guide explains how to set up open-source WebRTC streaming for Sapphire Live platform using **simple-peer** (WebRTC library) and **Socket.IO** (signaling server).

## Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│   Influencer    │         │  Signaling      │         │     Viewer      │
│   (Streamer)    │◄───────►│    Server       │◄───────►│   (Watcher)     │
│                 │  WebSocket  (Node.js + │   WebSocket │                 │
│  LiveStreamStudio│         │  Socket.IO)     │         │LiveStreamBrowser│
└─────────────────┘         └─────────────────┘         └─────────────────┘
        │                            │                            │
        └────────────────────────────┴────────────────────────────┘
                         WebRTC Peer Connection
                        (Direct P2P Video/Audio)
```

## Components

### 1. Frontend (Already Integrated)
- **simple-peer**: WebRTC wrapper for easy P2P connections
- **socket.io-client**: Real-time bidirectional communication

### 2. Backend Signaling Server (Node.js)

Create a `signaling-server` directory in your project root:

```bash
mkdir signaling-server
cd signaling-server
npm init -y
```

Install dependencies:

```bash
npm install express socket.io cors dotenv
npm install -D nodemon typescript @types/express @types/socket.io @types/cors
```

## Signaling Server Implementation

### `signaling-server/server.js`

```javascript
const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
  },
  transports: ['websocket', 'polling']
});

app.use(cors());
app.use(express.json());

// Store active streams and viewers
const activeStreams = new Map();
const streamViewers = new Map();

io.on('connection', (socket) => {
  console.log('New connection:', socket.id);

  // Influencer starts broadcasting
  socket.on('start-stream', ({ streamId, influencerId, streamTitle }) => {
    console.log(`Stream started: ${streamId} by ${influencerId}`);
    
    activeStreams.set(streamId, {
      influencerId,
      socketId: socket.id,
      streamTitle,
      startTime: Date.now(),
      viewers: 0
    });

    streamViewers.set(streamId, new Set());
    
    // Notify all clients about new stream
    io.emit('stream-started', {
      streamId,
      influencerId,
      streamTitle
    });

    socket.join(`stream-${streamId}`);
  });

  // Viewer joins stream
  socket.on('join-stream', ({ streamId, userId }) => {
    console.log(`User ${userId} joining stream ${streamId}`);
    
    const stream = activeStreams.get(streamId);
    if (!stream) {
      socket.emit('error', { message: 'Stream not found' });
      return;
    }

    // Add viewer to stream
    const viewers = streamViewers.get(streamId);
    viewers.add(socket.id);
    stream.viewers = viewers.size;

    socket.join(`stream-${streamId}`);
    
    // Notify streamer about new viewer
    io.to(stream.socketId).emit('viewer-joined', {
      streamId,
      userId,
      viewerSocketId: socket.id,
      totalViewers: stream.viewers
    });

    // Send current viewer count to all in stream
    io.to(`stream-${streamId}`).emit('viewer-count-updated', {
      streamId,
      viewers: stream.viewers
    });
  });

  // WebRTC signaling - Offer
  socket.on('offer', ({ streamId, offer, targetSocketId }) => {
    console.log(`Offer from ${socket.id} to ${targetSocketId}`);
    io.to(targetSocketId).emit('offer', {
      streamId,
      offer,
      from: socket.id
    });
  });

  // WebRTC signaling - Answer
  socket.on('answer', ({ streamId, answer, targetSocketId }) => {
    console.log(`Answer from ${socket.id} to ${targetSocketId}`);
    io.to(targetSocketId).emit('answer', {
      streamId,
      answer,
      from: socket.id
    });
  });

  // WebRTC signaling - ICE Candidate
  socket.on('ice-candidate', ({ streamId, candidate, targetSocketId }) => {
    io.to(targetSocketId).emit('ice-candidate', {
      streamId,
      candidate,
      from: socket.id
    });
  });

  // Send gift during stream
  socket.on('send-gift', ({ streamId, gift, fromUser }) => {
    const stream = activeStreams.get(streamId);
    if (stream) {
      io.to(`stream-${streamId}`).emit('gift-received', {
        streamId,
        gift,
        fromUser
      });
    }
  });

  // Send chat message
  socket.on('send-message', ({ streamId, message, user }) => {
    io.to(`stream-${streamId}`).emit('new-message', {
      streamId,
      message,
      user,
      timestamp: Date.now()
    });
  });

  // End stream
  socket.on('end-stream', ({ streamId }) => {
    console.log(`Stream ended: ${streamId}`);
    
    const stream = activeStreams.get(streamId);
    if (stream) {
      // Notify all viewers
      io.to(`stream-${streamId}`).emit('stream-ended', {
        streamId,
        duration: Date.now() - stream.startTime
      });

      // Clean up
      activeStreams.delete(streamId);
      streamViewers.delete(streamId);
      
      // Notify all clients
      io.emit('stream-list-updated', {
        activeStreams: Array.from(activeStreams.entries()).map(([id, data]) => ({
          streamId: id,
          ...data
        }))
      });
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    
    // Check if disconnected user was a streamer
    for (const [streamId, stream] of activeStreams.entries()) {
      if (stream.socketId === socket.id) {
        // Streamer disconnected - end stream
        io.to(`stream-${streamId}`).emit('stream-ended', {
          streamId,
          reason: 'Streamer disconnected'
        });
        activeStreams.delete(streamId);
        streamViewers.delete(streamId);
      } else {
        // Check if disconnected user was a viewer
        const viewers = streamViewers.get(streamId);
        if (viewers && viewers.has(socket.id)) {
          viewers.delete(socket.id);
          stream.viewers = viewers.size;
          
          // Notify remaining viewers about count update
          io.to(`stream-${streamId}`).emit('viewer-count-updated', {
            streamId,
            viewers: stream.viewers
          });
        }
      }
    }
  });

  // Get active streams list
  socket.on('get-active-streams', () => {
    const streams = Array.from(activeStreams.entries()).map(([id, data]) => ({
      streamId: id,
      influencerId: data.influencerId,
      streamTitle: data.streamTitle,
      viewers: data.viewers,
      startTime: data.startTime
    }));
    
    socket.emit('active-streams-list', streams);
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    activeStreams: activeStreams.size,
    totalViewers: Array.from(streamViewers.values())
      .reduce((total, viewers) => total + viewers.size, 0)
  });
});

// Get stream stats
app.get('/api/streams/:streamId/stats', (req, res) => {
  const { streamId } = req.params;
  const stream = activeStreams.get(streamId);
  
  if (!stream) {
    return res.status(404).json({ error: 'Stream not found' });
  }
  
  res.json({
    streamId,
    viewers: stream.viewers,
    duration: Date.now() - stream.startTime,
    influencerId: stream.influencerId,
    streamTitle: stream.streamTitle
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`\n🔴 Sapphire Live Signaling Server running on port ${PORT}\n`);
  console.log(`   Health check: http://localhost:${PORT}/health\n`);
});
```

### `signaling-server/package.json`

```json
{
  "name": "sapphire-live-signaling-server",
  "version": "1.0.0",
  "description": "WebRTC signaling server for Sapphire Live",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "socket.io": "^4.6.1",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

### `.env` file

```env
PORT=4000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

## Running the Signaling Server

```bash
cd signaling-server
npm install
npm run dev
```

The server will start on `http://localhost:4000`

## Alternative: STUN/TURN Server Setup

For production, you need STUN/TURN servers for NAT traversal:

### Option 1: Free Public STUN Servers
```javascript
{
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' }
  ]
}
```

### Option 2: Self-Hosted TURN Server (CoTURN)

Install CoTURN on Ubuntu:

```bash
sudo apt-get update
sudo apt-get install coturn
```

Configure `/etc/turnserver.conf`:

```conf
listening-port=3478
tls-listening-port=5349
external-ip=YOUR_SERVER_IP
realm=sapphire.live
server-name=sapphire.live
lt-cred-mech
user=sapphireuser:sapphirepass
fingerprint
no-multicast-peers
```

Start CoTURN:

```bash
sudo systemctl start coturn
sudo systemctl enable coturn
```

Use in your app:

```javascript
{
  iceServers: [
    { urls: 'stun:YOUR_SERVER_IP:3478' },
    {
      urls: 'turn:YOUR_SERVER_IP:3478',
      username: 'sapphireuser',
      credential: 'sapphirepass'
    }
  ]
}
```

### Option 3: Cloud TURN Services
- **Twilio Network Traversal Service**: https://www.twilio.com/stun-turn
- **Xirsys**: https://xirsys.com/
- **Metered.ca**: https://www.metered.ca/

## Production Deployment

### Using Docker

`Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 4000

CMD ["node", "server.js"]
```

`docker-compose.yml`:

```yaml
version: '3.8'

services:
  signaling-server:
    build: ./signaling-server
    ports:
      - "4000:4000"
    environment:
      - PORT=4000
      - CLIENT_URL=https://yourdomain.com
      - NODE_ENV=production
    restart: unless-stopped

  # Optional: Redis for scaling
  redis:
    image: redis:alpine
    restart: unless-stopped
```

### Scaling with Redis Adapter

For multiple server instances:

```bash
npm install @socket.io/redis-adapter redis
```

Update `server.js`:

```javascript
const { createAdapter } = require('@socket.io/redis-adapter');
const { createClient } = require('redis');

const pubClient = createClient({ url: 'redis://localhost:6379' });
const subClient = pubClient.duplicate();

Promise.all([pubClient.connect(), subClient.connect()]).then(() => {
  io.adapter(createAdapter(pubClient, subClient));
  console.log('Redis adapter connected');
});
```

## Security Best Practices

1. **Authentication**: Verify user tokens before allowing stream access
2. **Rate Limiting**: Prevent spam and DoS attacks
3. **HTTPS/WSS**: Use secure connections in production
4. **Stream Authorization**: Verify influencer permissions
5. **Content Moderation**: Implement AI-based content filtering

## Monitoring & Analytics

Track important metrics:

```javascript
// Add to server.js
const metrics = {
  totalStreams: 0,
  totalViewers: 0,
  totalDuration: 0,
  peakViewers: 0
};

// Update metrics on events
socket.on('end-stream', ({ streamId }) => {
  const stream = activeStreams.get(streamId);
  if (stream) {
    metrics.totalStreams++;
    metrics.totalDuration += Date.now() - stream.startTime;
    if (stream.viewers > metrics.peakViewers) {
      metrics.peakViewers = stream.viewers;
    }
  }
});
```

## Cost Estimation

### Self-Hosted (Monthly)
- VPS Server (4GB RAM, 2 CPU): $10-20
- CoTURN Server (for TURN): $10-15
- Bandwidth (1TB): $10-50
- **Total**: $30-85/month

### Cloud Services
- Twilio Network Traversal: $0.0005/participant-minute
- AWS/GCP instances: $20-100/month
- CDN for recordings: $10-50/month

## Troubleshooting

### Common Issues:

1. **Connection fails**: Check firewall rules for UDP ports
2. **No video/audio**: Verify TURN server credentials
3. **High latency**: Use closer TURN servers
4. **Disconnections**: Implement reconnection logic

## Next Steps

1. ✅ Install signaling server
2. ✅ Configure STUN/TURN servers
3. ✅ Test local streaming
4. Deploy to production
5. Add recording functionality (MediaRecorder API)
6. Implement CDN for playback
7. Add analytics and monitoring

## Support

For issues or questions, refer to:
- **simple-peer docs**: https://github.com/feross/simple-peer
- **Socket.IO docs**: https://socket.io/docs/
- **WebRTC docs**: https://webrtc.org/

---

**Note**: The frontend components (`LiveStreamStudio.tsx` and `LiveStreamBrowser.tsx`) are already integrated with WebRTC support using simple-peer and socket.io-client. Just start the signaling server to enable real-time streaming!

### **💰 Revenue Sharing**
- **40%** goes to influencer (automatically calculated)
- **20%** to agency (if influencer is linked)
- **40%** to platform
- **TDS** auto-deducted server-side