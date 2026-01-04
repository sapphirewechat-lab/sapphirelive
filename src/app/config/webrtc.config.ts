/**
 * 📹 WEBRTC CONFIGURATION
 * STUN/TURN server configuration for video calling
 * Ensures reliable peer-to-peer connections across different network conditions
 */

// WebRTC ICE Server Configuration
export const getWebRTCConfig = (): RTCConfiguration => {
  const iceServers: RTCIceServer[] = [];

  // ============================================
  // STUN SERVERS (Free - NAT Traversal)
  // ============================================
  // STUN servers help discover public IP addresses
  // and determine NAT type for peer connections

  const stunServers = [
    import.meta.env.VITE_WEBRTC_STUN_SERVER_1 || 'stun:stun.l.google.com:19302',
    import.meta.env.VITE_WEBRTC_STUN_SERVER_2 || 'stun:stun1.l.google.com:19302',
    import.meta.env.VITE_WEBRTC_STUN_SERVER_3 || 'stun:stun2.l.google.com:19302',
    import.meta.env.VITE_WEBRTC_STUN_SERVER_4 || 'stun:stun.services.mozilla.com:3478',
  ];

  // Add STUN servers
  stunServers.forEach(url => {
    if (url && url.startsWith('stun:')) {
      iceServers.push({ urls: url });
    }
  });

  // ============================================
  // TURN SERVERS (Paid - Relay for Strict Firewalls)
  // ============================================
  // TURN servers relay media when direct P2P fails
  // Required for ~10-15% of calls behind strict NATs/firewalls

  const turnUsername = import.meta.env.VITE_WEBRTC_TURN_USERNAME;
  const turnCredential = import.meta.env.VITE_WEBRTC_TURN_CREDENTIAL;

  if (turnUsername && turnCredential) {
    const turnServers = [
      import.meta.env.VITE_WEBRTC_TURN_SERVER_1,
      import.meta.env.VITE_WEBRTC_TURN_SERVER_2,
      import.meta.env.VITE_WEBRTC_TURN_SERVER_3,
    ];

    turnServers.forEach(url => {
      if (url && url.startsWith('turn:')) {
        iceServers.push({
          urls: url,
          username: turnUsername,
          credential: turnCredential,
        });
      }
    });
  } else {
    console.warn(
      '⚠️  TURN servers not configured. Video calls may fail for users behind strict firewalls. ' +
      'Configure VITE_WEBRTC_TURN_USERNAME and VITE_WEBRTC_TURN_CREDENTIAL in .env.production'
    );
  }

  // ============================================
  // RTCConfiguration
  // ============================================
  const config: RTCConfiguration = {
    iceServers,

    // ICE transport policy
    // 'all' - Use both STUN and TURN (recommended)
    // 'relay' - Force TURN relay (more private but higher cost)
    iceTransportPolicy: (import.meta.env.VITE_WEBRTC_ICE_TRANSPORT_POLICY as RTCIceTransportPolicy) || 'all',

    // Bundle policy - how to negotiate media
    // 'max-bundle' - Single connection for all media (recommended)
    bundlePolicy: (import.meta.env.VITE_WEBRTC_BUNDLE_POLICY as RTCBundlePolicy) || 'max-bundle',

    // RTCP mux policy
    // 'require' - Multiplex RTP and RTCP (recommended)
    rtcpMuxPolicy: (import.meta.env.VITE_WEBRTC_RTCP_MUX_POLICY as RTCRtcpMuxPolicy) || 'require',

    // ICE candidate pool size
    // Higher = faster connection, more bandwidth
    iceCandidatePoolSize: 10,
  };

  return config;
};

// ============================================
// MEDIA CONSTRAINTS
// ============================================

export interface MediaConstraintsConfig {
  video?: boolean | MediaTrackConstraints;
  audio?: boolean | MediaTrackConstraints;
}

/**
 * Get media constraints for getUserMedia
 */
export const getMediaConstraints = (quality: 'low' | 'medium' | 'high' = 'medium'): MediaConstraintsConfig => {
  const constraints: MediaConstraintsConfig = {
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
      sampleRate: 48000,
    },
  };

  switch (quality) {
    case 'low':
      constraints.video = {
        width: { ideal: 320 },
        height: { ideal: 240 },
        frameRate: { ideal: 15, max: 24 },
      };
      break;

    case 'medium':
      constraints.video = {
        width: { ideal: 640 },
        height: { ideal: 480 },
        frameRate: { ideal: 24, max: 30 },
      };
      break;

    case 'high':
      constraints.video = {
        width: { ideal: 1280 },
        height: { ideal: 720 },
        frameRate: { ideal: 30, max: 60 },
      };
      break;
  }

  return constraints;
};

/**
 * Get screen sharing constraints
 */
export const getScreenShareConstraints = (): MediaStreamConstraints => {
  return {
    video: {
      cursor: 'always',
      displaySurface: 'monitor',
    } as MediaTrackConstraints,
    audio: false,
  };
};

// ============================================
// CONNECTION QUALITY MONITORING
// ============================================

export interface ConnectionStats {
  bitrate: number;
  packetsLost: number;
  jitter: number;
  rtt: number;
  quality: 'excellent' | 'good' | 'fair' | 'poor';
}

/**
 * Monitor connection quality
 */
export const monitorConnectionQuality = async (
  peerConnection: RTCPeerConnection
): Promise<ConnectionStats> => {
  const stats = await peerConnection.getStats();
  
  let bitrate = 0;
  let packetsLost = 0;
  let jitter = 0;
  let rtt = 0;

  stats.forEach(report => {
    if (report.type === 'inbound-rtp' && report.kind === 'video') {
      bitrate = report.bytesReceived * 8 / report.timestamp;
      packetsLost = report.packetsLost || 0;
      jitter = report.jitter || 0;
    }

    if (report.type === 'candidate-pair' && report.state === 'succeeded') {
      rtt = report.currentRoundTripTime || 0;
    }
  });

  // Determine quality
  let quality: ConnectionStats['quality'] = 'excellent';
  
  if (rtt > 300 || packetsLost > 50 || bitrate < 100000) {
    quality = 'poor';
  } else if (rtt > 200 || packetsLost > 20 || bitrate < 500000) {
    quality = 'fair';
  } else if (rtt > 100 || packetsLost > 5 || bitrate < 1000000) {
    quality = 'good';
  }

  return {
    bitrate,
    packetsLost,
    jitter,
    rtt,
    quality,
  };
};

// ============================================
// CODEC PREFERENCES
// ============================================

/**
 * Set preferred codecs for better quality/performance
 */
export const setCodecPreferences = (
  transceiver: RTCRtpTransceiver,
  preferredCodecs: string[]
) => {
  if ('setCodecPreferences' in transceiver) {
    const capabilities = RTCRtpReceiver.getCapabilities(transceiver.receiver.track?.kind || 'video');
    
    if (capabilities && capabilities.codecs) {
      const codecs = capabilities.codecs.filter(codec =>
        preferredCodecs.some(preferred => 
          codec.mimeType.toLowerCase().includes(preferred.toLowerCase())
        )
      );
      
      transceiver.setCodecPreferences(codecs);
    }
  }
};

/**
 * Preferred video codecs (in order of preference)
 */
export const PREFERRED_VIDEO_CODECS = [
  'VP9',    // Best quality
  'VP8',    // Good quality, widely supported
  'H264',   // Universal support
  'AV1',    // Newest, best compression
];

/**
 * Preferred audio codecs (in order of preference)
 */
export const PREFERRED_AUDIO_CODECS = [
  'opus',   // Best for voice
  'PCMU',   // Universal fallback
  'PCMA',   // Alternative fallback
];

// ============================================
// ADAPTIVE BITRATE CONFIGURATION
// ============================================

export interface BitrateConfig {
  min: number;
  max: number;
  start: number;
}

/**
 * Get adaptive bitrate configuration based on connection type
 */
export const getAdaptiveBitrateConfig = (
  connectionType: 'wifi' | '4g' | '3g' | 'slow'
): BitrateConfig => {
  switch (connectionType) {
    case 'wifi':
      return {
        min: 500000,   // 500 kbps
        max: 2500000,  // 2.5 Mbps
        start: 1500000, // 1.5 Mbps
      };

    case '4g':
      return {
        min: 300000,   // 300 kbps
        max: 1500000,  // 1.5 Mbps
        start: 800000,  // 800 kbps
      };

    case '3g':
      return {
        min: 150000,   // 150 kbps
        max: 500000,   // 500 kbps
        start: 300000,  // 300 kbps
      };

    case 'slow':
      return {
        min: 100000,   // 100 kbps
        max: 300000,   // 300 kbps
        start: 200000,  // 200 kbps
      };

    default:
      return {
        min: 300000,
        max: 1500000,
        start: 800000,
      };
  }
};

// ============================================
// DIAGNOSTICS
// ============================================

/**
 * Test STUN/TURN server connectivity
 */
export const testICEServers = async (): Promise<{
  success: boolean;
  stunWorks: boolean;
  turnWorks: boolean;
  errors: string[];
}> => {
  const errors: string[] = [];
  let stunWorks = false;
  let turnWorks = false;

  try {
    const config = getWebRTCConfig();
    const pc = new RTCPeerConnection(config);

    // Create a data channel to trigger ICE gathering
    pc.createDataChannel('test');

    // Create an offer to start ICE gathering
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    // Wait for ICE gathering to complete
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('ICE gathering timeout'));
      }, 10000);

      pc.onicegatheringstatechange = () => {
        if (pc.iceGatheringState === 'complete') {
          clearTimeout(timeout);
          resolve(true);
        }
      };
    });

    // Check gathered candidates
    const candidates = pc.localDescription?.sdp.match(/a=candidate:.*/g) || [];
    
    stunWorks = candidates.some(c => c.includes('srflx'));
    turnWorks = candidates.some(c => c.includes('relay'));

    pc.close();

    return {
      success: stunWorks || turnWorks,
      stunWorks,
      turnWorks,
      errors,
    };
  } catch (error) {
    errors.push(error instanceof Error ? error.message : 'Unknown error');
    return {
      success: false,
      stunWorks,
      turnWorks,
      errors,
    };
  }
};

/**
 * Log WebRTC configuration for debugging
 */
export const logWebRTCConfig = () => {
  const config = getWebRTCConfig();
  
  console.group('🎥 WebRTC Configuration');
  console.log('ICE Servers:', config.iceServers);
  console.log('ICE Transport Policy:', config.iceTransportPolicy);
  console.log('Bundle Policy:', config.bundlePolicy);
  console.log('RTCP Mux Policy:', config.rtcpMuxPolicy);
  console.log('ICE Candidate Pool Size:', config.iceCandidatePoolSize);
  
  const hasTurn = config.iceServers?.some(server => 
    (typeof server.urls === 'string' ? server.urls : server.urls[0] || '').startsWith('turn:')
  );
  
  if (!hasTurn) {
    console.warn('⚠️  No TURN servers configured! Calls may fail for ~15% of users.');
  }
  
  console.groupEnd();
};

// Auto-log configuration in development
if (import.meta.env.DEV) {
  logWebRTCConfig();
}
