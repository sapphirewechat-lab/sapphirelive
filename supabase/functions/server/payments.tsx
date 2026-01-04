// Stripe Payment Integration for Sapphire Live
// Note: In production, you'll need to add your Stripe secret key as an environment variable

import * as sapphires from "./sapphires.tsx";

// Stripe configuration (use environment variable in production)
const STRIPE_SECRET_KEY = Deno.env.get('STRIPE_SECRET_KEY') || 'sk_test_your_key_here';
const STRIPE_PUBLISHABLE_KEY = Deno.env.get('STRIPE_PUBLISHABLE_KEY') || 'pk_test_your_key_here';

// Sapphire packages with pricing
export const PACKAGES = {
  starter: {
    id: 'starter',
    sapphires: 100,
    bonus: 0,
    price: 99, // in cents
    currency: 'usd'
  },
  basic: {
    id: 'basic',
    sapphires: 500,
    bonus: 50,
    price: 499,
    currency: 'usd'
  },
  popular: {
    id: 'popular',
    sapphires: 1000,
    bonus: 150,
    price: 999,
    currency: 'usd'
  },
  premium: {
    id: 'premium',
    sapphires: 2500,
    bonus: 500,
    price: 1999,
    currency: 'usd'
  },
  ultimate: {
    id: 'ultimate',
    sapphires: 5000,
    bonus: 1500,
    price: 3999,
    currency: 'usd'
  },
  mega: {
    id: 'mega',
    sapphires: 10000,
    bonus: 3500,
    price: 6999,
    currency: 'usd'
  }
};

export interface PaymentIntent {
  id: string;
  userId: string;
  packageId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed';
  stripePaymentIntentId?: string;
  createdAt: string;
  completedAt?: string;
}

// Create payment intent with Stripe (for demo, this simulates the process)
export async function createPaymentIntent(
  userId: string,
  packageId: string
): Promise<{
  success: boolean;
  error?: string;
  paymentIntent?: PaymentIntent;
  clientSecret?: string;
}> {
  try {
    const packageData = PACKAGES[packageId as keyof typeof PACKAGES];
    
    if (!packageData) {
      return { success: false, error: 'Invalid package' };
    }

    // In production, create actual Stripe payment intent:
    /*
    const response = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        amount: packageData.price.toString(),
        currency: packageData.currency,
        'metadata[userId]': userId,
        'metadata[packageId]': packageId,
        'metadata[sapphires]': (packageData.sapphires + packageData.bonus).toString()
      })
    });

    const stripeIntent = await response.json();
    */

    // For demo, create a mock payment intent
    const paymentIntentId = `pi_demo_${Date.now()}_${userId}`;
    const paymentIntent: PaymentIntent = {
      id: paymentIntentId,
      userId,
      packageId,
      amount: packageData.price,
      currency: packageData.currency,
      status: 'pending',
      stripePaymentIntentId: `stripe_${paymentIntentId}`,
      createdAt: new Date().toISOString()
    };

    // In production, return the actual clientSecret from Stripe
    const clientSecret = `${paymentIntentId}_secret_demo`;

    return {
      success: true,
      paymentIntent,
      clientSecret
    };
  } catch (error) {
    console.error('Error creating payment intent:', error);
    return { success: false, error: 'Failed to create payment intent' };
  }
}

// Confirm payment and credit sapphires
export async function confirmPayment(
  paymentIntentId: string,
  stripePaymentIntentId: string
): Promise<{
  success: boolean;
  error?: string;
  sapphiresAdded?: number;
}> {
  try {
    // In production, verify payment with Stripe:
    /*
    const response = await fetch(`https://api.stripe.com/v1/payment_intents/${stripePaymentIntentId}`, {
      headers: {
        'Authorization': `Bearer ${STRIPE_SECRET_KEY}`
      }
    });

    const stripeIntent = await response.json();
    
    if (stripeIntent.status !== 'succeeded') {
      return { success: false, error: 'Payment not successful' };
    }

    const userId = stripeIntent.metadata.userId;
    const packageId = stripeIntent.metadata.packageId;
    const sapphiresToAdd = parseInt(stripeIntent.metadata.sapphires);
    */

    // For demo, simulate successful payment
    // In production, extract from Stripe response
    const userId = 'demo_user';
    const packageId = 'basic';
    const packageData = PACKAGES[packageId as keyof typeof PACKAGES];
    const sapphiresToAdd = packageData.sapphires + packageData.bonus;

    // Credit sapphires to user
    const result = await sapphires.addSapphires(
      userId,
      sapphiresToAdd,
      'Purchase',
      {
        paymentMethod: 'stripe',
        paymentIntentId,
        stripePaymentIntentId,
        packageId,
        timestamp: new Date().toISOString()
      }
    );

    if (!result.success) {
      return { success: false, error: 'Failed to credit sapphires' };
    }

    return {
      success: true,
      sapphiresAdded: sapphiresToAdd
    };
  } catch (error) {
    console.error('Error confirming payment:', error);
    return { success: false, error: 'Failed to confirm payment' };
  }
}

// Handle Stripe webhook (for production)
export async function handleStripeWebhook(
  payload: string,
  signature: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    // In production, verify webhook signature:
    /*
    const event = await stripe.webhooks.constructEvent(
      payload,
      signature,
      STRIPE_WEBHOOK_SECRET
    );

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        await confirmPayment(paymentIntent.id, paymentIntent.id);
        break;

      case 'payment_intent.payment_failed':
        // Handle failed payment
        console.error('Payment failed:', event.data.object);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
    */

    return { success: true };
  } catch (error) {
    console.error('Error handling webhook:', error);
    return { success: false, error: 'Webhook processing failed' };
  }
}

// PayPal integration (similar structure)
export async function createPayPalOrder(
  userId: string,
  packageId: string
): Promise<{
  success: boolean;
  error?: string;
  orderId?: string;
  approvalUrl?: string;
}> {
  try {
    const packageData = PACKAGES[packageId as keyof typeof PACKAGES];
    
    if (!packageData) {
      return { success: false, error: 'Invalid package' };
    }

    // In production, create PayPal order via PayPal API
    /*
    const response = await fetch('https://api-m.paypal.com/v2/checkout/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${PAYPAL_ACCESS_TOKEN}`
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          amount: {
            currency_code: 'USD',
            value: (packageData.price / 100).toFixed(2)
          },
          description: `${packageData.sapphires + packageData.bonus} Sapphires`
        }]
      })
    });

    const order = await response.json();
    */

    // For demo
    const orderId = `paypal_demo_${Date.now()}`;
    const approvalUrl = `https://www.paypal.com/checkoutnow?token=${orderId}`;

    return {
      success: true,
      orderId,
      approvalUrl
    };
  } catch (error) {
    console.error('Error creating PayPal order:', error);
    return { success: false, error: 'Failed to create PayPal order' };
  }
}

export async function capturePayPalOrder(
  orderId: string,
  userId: string,
  packageId: string
): Promise<{
  success: boolean;
  error?: string;
  sapphiresAdded?: number;
}> {
  try {
    // In production, capture PayPal order
    /*
    const response = await fetch(`https://api-m.paypal.com/v2/checkout/orders/${orderId}/capture`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${PAYPAL_ACCESS_TOKEN}`
      }
    });

    const capture = await response.json();
    
    if (capture.status !== 'COMPLETED') {
      return { success: false, error: 'Payment not completed' };
    }
    */

    const packageData = PACKAGES[packageId as keyof typeof PACKAGES];
    const sapphiresToAdd = packageData.sapphires + packageData.bonus;

    // Credit sapphires
    const result = await sapphires.addSapphires(
      userId,
      sapphiresToAdd,
      'Purchase',
      {
        paymentMethod: 'paypal',
        orderId,
        packageId,
        timestamp: new Date().toISOString()
      }
    );

    if (!result.success) {
      return { success: false, error: 'Failed to credit sapphires' };
    }

    return {
      success: true,
      sapphiresAdded: sapphiresToAdd
    };
  } catch (error) {
    console.error('Error capturing PayPal order:', error);
    return { success: false, error: 'Failed to capture order' };
  }
}

// Get package details
export function getPackage(packageId: string) {
  return PACKAGES[packageId as keyof typeof PACKAGES] || null;
}

// Get all packages
export function getAllPackages() {
  return Object.values(PACKAGES);
}
