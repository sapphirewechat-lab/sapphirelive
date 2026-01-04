import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';

const app = new Hono();

// Enable CORS
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Store for WhatsApp session (in production, use database)
const whatsappSessions = new Map();

/**
 * Send download link via WhatsApp
 * Using WhatsApp Cloud API (Meta's official API)
 */
app.post('/send-app-link', async (c) => {
  try {
    const { phoneNumber, platform } = await c.req.json();

    if (!phoneNumber) {
      return c.json({ error: 'Phone number is required' }, 400);
    }

    // Format phone number (remove +, spaces, etc.)
    const formattedNumber = phoneNumber.replace(/\D/g, '');

    // App download links
    const appLinks = {
      ios: 'https://apps.apple.com/app/sapphire-live',
      android: 'https://play.google.com/store/apps/details?id=com.sapphirelive'
    };

    const downloadLink = appLinks[platform as 'ios' | 'android'] || appLinks.ios;
    const platformName = platform === 'ios' ? 'iOS (App Store)' : 'Android (Google Play)';

    // Message template
    const message = `🎉 *Welcome to Sapphire Live!*\n\n` +
      `Thank you for choosing Sapphire Live - the ultimate video calling and streaming platform.\n\n` +
      `📱 Download the ${platformName} app now:\n${downloadLink}\n\n` +
      `✨ Features:\n` +
      `• HD Video Calls\n` +
      `• Real-time Chat\n` +
      `• Live Streaming\n` +
      `• Interactive Games\n` +
      `• Earn Sapphires\n\n` +
      `Available for Users, Influencers & Admins!\n\n` +
      `Need help? Contact our support team.\n\n` +
      `© 2024 Sapphire Live`;

    // OPTION 1: Using WhatsApp Cloud API (Recommended for production)
    // You'll need to set up a WhatsApp Business Account and get access token
    const accessToken = Deno.env.get('WHATSAPP_ACCESS_TOKEN');
    const phoneNumberId = Deno.env.get('WHATSAPP_PHONE_NUMBER_ID');

    if (accessToken && phoneNumberId) {
      // Send via WhatsApp Cloud API
      const response = await fetch(
        `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: formattedNumber,
            type: 'text',
            text: { body: message }
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error('WhatsApp API error:', data);
        throw new Error(data.error?.message || 'Failed to send WhatsApp message');
      }

      return c.json({ 
        success: true, 
        messageId: data.messages?.[0]?.id,
        phoneNumber: formattedNumber 
      });
    } else {
      // OPTION 2: Fallback - Generate WhatsApp Web URL
      // This opens WhatsApp with pre-filled message
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodedMessage}`;

      console.log('WhatsApp API credentials not configured, using web URL method');
      
      return c.json({ 
        success: true,
        method: 'web_url',
        whatsappUrl,
        phoneNumber: formattedNumber,
        message: 'WhatsApp link generated. API credentials not configured for direct sending.'
      });
    }

  } catch (error: any) {
    console.error('Error sending WhatsApp message:', error);
    return c.json({ 
      error: error.message || 'Failed to send WhatsApp message' 
    }, 500);
  }
});

/**
 * Send OTP via WhatsApp
 */
app.post('/send-otp', async (c) => {
  try {
    const { phoneNumber } = await c.req.json();

    if (!phoneNumber) {
      return c.json({ error: 'Phone number is required' }, 400);
    }

    // Format phone number
    const formattedNumber = phoneNumber.replace(/\D/g, '');

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store OTP with expiration (5 minutes)
    const otpData = {
      otp,
      phoneNumber: formattedNumber,
      expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
      verified: false
    };

    // In production, store in database
    whatsappSessions.set(formattedNumber, otpData);

    // OTP message
    const message = `🔐 *Sapphire Live - Verification Code*\n\n` +
      `Your OTP code is: *${otp}*\n\n` +
      `This code will expire in 5 minutes.\n\n` +
      `⚠️ Do not share this code with anyone.\n\n` +
      `© 2024 Sapphire Live`;

    // Send via WhatsApp
    const accessToken = Deno.env.get('WHATSAPP_ACCESS_TOKEN');
    const phoneNumberId = Deno.env.get('WHATSAPP_PHONE_NUMBER_ID');

    if (accessToken && phoneNumberId) {
      const response = await fetch(
        `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: formattedNumber,
            type: 'text',
            text: { body: message }
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error('WhatsApp API error:', data);
        throw new Error(data.error?.message || 'Failed to send OTP');
      }

      return c.json({ 
        success: true, 
        messageId: data.messages?.[0]?.id,
        phoneNumber: formattedNumber,
        expiresIn: 300 // seconds
      });
    } else {
      // Fallback method
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodedMessage}`;

      return c.json({ 
        success: true,
        method: 'web_url',
        whatsappUrl,
        phoneNumber: formattedNumber,
        expiresIn: 300
      });
    }

  } catch (error: any) {
    console.error('Error sending OTP:', error);
    return c.json({ 
      error: error.message || 'Failed to send OTP' 
    }, 500);
  }
});

/**
 * Verify OTP
 */
app.post('/verify-otp', async (c) => {
  try {
    const { phoneNumber, otp } = await c.req.json();

    if (!phoneNumber || !otp) {
      return c.json({ error: 'Phone number and OTP are required' }, 400);
    }

    const formattedNumber = phoneNumber.replace(/\D/g, '');
    const storedData = whatsappSessions.get(formattedNumber);

    if (!storedData) {
      return c.json({ error: 'No OTP found for this number' }, 404);
    }

    // Check expiration
    if (Date.now() > storedData.expiresAt) {
      whatsappSessions.delete(formattedNumber);
      return c.json({ error: 'OTP has expired' }, 400);
    }

    // Verify OTP
    if (storedData.otp !== otp) {
      return c.json({ error: 'Invalid OTP' }, 400);
    }

    // Mark as verified
    storedData.verified = true;
    whatsappSessions.set(formattedNumber, storedData);

    return c.json({ 
      success: true,
      verified: true,
      phoneNumber: formattedNumber 
    });

  } catch (error: any) {
    console.error('Error verifying OTP:', error);
    return c.json({ 
      error: error.message || 'Failed to verify OTP' 
    }, 500);
  }
});

/**
 * Health check
 */
app.get('/health', (c) => {
  return c.json({ 
    status: 'ok',
    service: 'whatsapp',
    hasApiCredentials: !!(Deno.env.get('WHATSAPP_ACCESS_TOKEN') && Deno.env.get('WHATSAPP_PHONE_NUMBER_ID'))
  });
});

export default app;
