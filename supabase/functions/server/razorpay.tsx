import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import * as sapphires from './sapphires.tsx';

const app = new Hono();

// Enable CORS
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Razorpay Configuration
const RAZORPAY_KEY_ID = Deno.env.get('RAZORPAY_KEY_ID') || 'rzp_test_your_key_here';
const RAZORPAY_KEY_SECRET = Deno.env.get('RAZORPAY_KEY_SECRET') || 'your_secret_here';

// Sapphire Packages (India specific pricing in INR)
const INDIA_PACKAGES = {
  starter: {
    id: 'starter',
    sapphires: 100,
    bonus: 0,
    price: 99, // in INR
    currency: 'INR'
  },
  basic: {
    id: 'basic',
    sapphires: 500,
    bonus: 50,
    price: 499,
    currency: 'INR'
  },
  popular: {
    id: 'popular',
    sapphires: 1000,
    bonus: 150,
    price: 999,
    currency: 'INR'
  },
  premium: {
    id: 'premium',
    sapphires: 2500,
    bonus: 500,
    price: 1999,
    currency: 'INR'
  },
  ultimate: {
    id: 'ultimate',
    sapphires: 5000,
    bonus: 1500,
    price: 3999,
    currency: 'INR'
  },
  mega: {
    id: 'mega',
    sapphires: 10000,
    bonus: 3500,
    price: 6999,
    currency: 'INR'
  }
};

/**
 * Create Razorpay Order
 */
app.post('/create-order', async (c) => {
  try {
    const { userId, packageId, userEmail, userName, userPhone } = await c.req.json();

    if (!userId || !packageId) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    const packageData = INDIA_PACKAGES[packageId as keyof typeof INDIA_PACKAGES];
    
    if (!packageData) {
      return c.json({ error: 'Invalid package' }, 400);
    }

    // Create Razorpay order
    const auth = btoa(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`);
    
    const orderData = {
      amount: packageData.price * 100, // Amount in paise
      currency: packageData.currency,
      receipt: `receipt_${Date.now()}`,
      notes: {
        userId,
        packageId,
        sapphires: (packageData.sapphires + packageData.bonus).toString(),
        userEmail: userEmail || '',
        userName: userName || ''
      }
    };

    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Razorpay order creation error:', error);
      throw new Error(error.error?.description || 'Failed to create order');
    }

    const order = await response.json();

    return c.json({
      success: true,
      orderId: order.id,
      amount: packageData.price,
      currency: packageData.currency,
      keyId: RAZORPAY_KEY_ID,
      packageData: {
        ...packageData,
        totalSapphires: packageData.sapphires + packageData.bonus
      }
    });

  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);
    return c.json({ error: error.message || 'Failed to create order' }, 500);
  }
});

/**
 * Verify Razorpay Payment
 */
app.post('/verify-payment', async (c) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      userId,
      packageId
    } = await c.req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return c.json({ error: 'Missing payment verification fields' }, 400);
    }

    // Verify signature
    const crypto = await import('node:crypto');
    const generatedSignature = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generatedSignature !== razorpay_signature) {
      console.error('Signature verification failed');
      return c.json({ error: 'Invalid payment signature' }, 400);
    }

    // Fetch payment details from Razorpay
    const auth = btoa(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`);
    
    const paymentResponse = await fetch(
      `https://api.razorpay.com/v1/payments/${razorpay_payment_id}`,
      {
        headers: {
          'Authorization': `Basic ${auth}`
        }
      }
    );

    if (!paymentResponse.ok) {
      throw new Error('Failed to fetch payment details');
    }

    const paymentData = await paymentResponse.json();

    // Check if payment is captured
    if (paymentData.status !== 'captured') {
      return c.json({ error: 'Payment not captured' }, 400);
    }

    // Get package data
    const packageData = INDIA_PACKAGES[packageId as keyof typeof INDIA_PACKAGES];
    if (!packageData) {
      return c.json({ error: 'Invalid package' }, 400);
    }

    const sapphiresToAdd = packageData.sapphires + packageData.bonus;

    // Credit sapphires to user
    const result = await sapphires.addSapphires(
      userId,
      sapphiresToAdd,
      'Purchase',
      {
        paymentMethod: 'razorpay',
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        packageId,
        amount: packageData.price,
        currency: packageData.currency,
        timestamp: new Date().toISOString()
      }
    );

    if (!result.success) {
      return c.json({ error: 'Failed to credit sapphires' }, 500);
    }

    return c.json({
      success: true,
      sapphiresAdded: sapphiresToAdd,
      newBalance: result.balance,
      transaction: {
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        amount: packageData.price,
        currency: packageData.currency
      }
    });

  } catch (error: any) {
    console.error('Error verifying payment:', error);
    return c.json({ error: error.message || 'Failed to verify payment' }, 500);
  }
});

/**
 * Handle Razorpay Webhooks
 */
app.post('/webhook', async (c) => {
  try {
    const webhookSecret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET');
    const signature = c.req.header('x-razorpay-signature');
    const body = await c.req.text();

    if (!webhookSecret || !signature) {
      return c.json({ error: 'Webhook validation failed' }, 400);
    }

    // Verify webhook signature
    const crypto = await import('node:crypto');
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(body)
      .digest('hex');

    if (expectedSignature !== signature) {
      console.error('Webhook signature verification failed');
      return c.json({ error: 'Invalid signature' }, 400);
    }

    const event = JSON.parse(body);

    // Handle different webhook events
    switch (event.event) {
      case 'payment.captured':
        console.log('Payment captured:', event.payload.payment.entity);
        // Additional processing if needed
        break;

      case 'payment.failed':
        console.log('Payment failed:', event.payload.payment.entity);
        // Handle failed payment
        break;

      case 'order.paid':
        console.log('Order paid:', event.payload.order.entity);
        break;

      default:
        console.log('Unhandled webhook event:', event.event);
    }

    return c.json({ success: true });

  } catch (error: any) {
    console.error('Error handling webhook:', error);
    return c.json({ error: error.message }, 500);
  }
});

/**
 * Get Razorpay Packages
 */
app.get('/packages', (c) => {
  return c.json({
    success: true,
    packages: Object.values(INDIA_PACKAGES),
    currency: 'INR'
  });
});

/**
 * Refund Payment (Admin only)
 */
app.post('/refund', async (c) => {
  try {
    const { paymentId, amount, reason } = await c.req.json();

    if (!paymentId) {
      return c.json({ error: 'Payment ID required' }, 400);
    }

    const auth = btoa(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`);
    
    const refundData: any = {
      speed: 'normal'
    };

    if (amount) {
      refundData.amount = amount * 100; // Convert to paise
    }

    if (reason) {
      refundData.notes = { reason };
    }

    const response = await fetch(
      `https://api.razorpay.com/v1/payments/${paymentId}/refund`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(refundData)
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.description || 'Failed to process refund');
    }

    const refund = await response.json();

    return c.json({
      success: true,
      refund: {
        id: refund.id,
        amount: refund.amount / 100,
        status: refund.status,
        createdAt: new Date(refund.created_at * 1000).toISOString()
      }
    });

  } catch (error: any) {
    console.error('Error processing refund:', error);
    return c.json({ error: error.message || 'Failed to process refund' }, 500);
  }
});

/**
 * Get Payment Details
 */
app.get('/payment/:paymentId', async (c) => {
  try {
    const paymentId = c.req.param('paymentId');
    const auth = btoa(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`);

    const response = await fetch(
      `https://api.razorpay.com/v1/payments/${paymentId}`,
      {
        headers: {
          'Authorization': `Basic ${auth}`
        }
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch payment details');
    }

    const payment = await response.json();

    return c.json({
      success: true,
      payment: {
        id: payment.id,
        orderId: payment.order_id,
        amount: payment.amount / 100,
        currency: payment.currency,
        status: payment.status,
        method: payment.method,
        email: payment.email,
        contact: payment.contact,
        createdAt: new Date(payment.created_at * 1000).toISOString()
      }
    });

  } catch (error: any) {
    console.error('Error fetching payment:', error);
    return c.json({ error: error.message || 'Failed to fetch payment' }, 500);
  }
});

/**
 * Health check
 */
app.get('/health', (c) => {
  return c.json({ 
    status: 'ok', 
    service: 'razorpay',
    configured: !!(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET)
  });
});

export default app;
