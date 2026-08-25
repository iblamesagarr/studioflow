import crypto from 'crypto';

export interface RazorpayOrder {
  id: string;
  amount: number; // in paise (INR)
  currency: string;
  receipt: string;
  status: string;
}

/**
 * Verifies the authenticity of a Razorpay webhook event using HMAC SHA-256 signature verification.
 */
export function verifyRazorpayWebhookSignature(
  rawBody: string,
  signature: string | null | undefined,
  secret: string = process.env.RAZORPAY_WEBHOOK_SECRET || 'rzp_webhook_mock_secret_studioflow'
): boolean {
  if (!signature || !rawBody) {
    return false;
  }

  try {
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('hex');

    return crypto.timingSafeEqual(
      Buffer.from(signature, 'utf8'),
      Buffer.from(expectedSignature, 'utf8')
    );
  } catch (error) {
    return false;
  }
}

/**
 * Creates a payment order payload for client-side checkout or simulator.
 */
export function createRazorpayOrder(
  invoiceNumber: string,
  amountInINR: number,
  currency: string = 'INR'
): RazorpayOrder {
  // Razorpay takes amount in smallest sub-unit (paise for INR)
  const amountInPaise = Math.round(amountInINR * 100);
  const randomSuffix = Math.random().toString(36).substring(2, 8);

  return {
    id: `order_${invoiceNumber.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${randomSuffix}`,
    amount: amountInPaise,
    currency,
    receipt: `rcpt_${invoiceNumber}`,
    status: 'created',
  };
}
