import { describe, it, expect } from 'vitest';
import crypto from 'crypto';
import { verifyRazorpayWebhookSignature } from '@/lib/razorpay';

describe('Razorpay Webhook HMAC Security Verification', () => {
  const secret = 'rzp_test_secret_key_12345';
  const validPayload = JSON.stringify({
    event: 'payment.captured',
    payload: {
      payment: {
        entity: {
          id: 'pay_98234789',
          amount: 50600000,
          currency: 'INR',
          status: 'captured',
        },
      },
    },
  });

  it('should return true for authentic HMAC SHA-256 webhook signature', () => {
    const validSignature = crypto
      .createHmac('sha256', secret)
      .update(validPayload)
      .digest('hex');

    const isValid = verifyRazorpayWebhookSignature(validPayload, validSignature, secret);
    expect(isValid).toBe(true);
  });

  it('CRITICAL SECURITY: should reject tampered or forged payload signatures', () => {
    const tamperedPayload = JSON.stringify({
      event: 'payment.captured',
      payload: { payment: { entity: { id: 'pay_tampered_attacker' } } },
    });

    const signatureOfOriginal = crypto
      .createHmac('sha256', secret)
      .update(validPayload)
      .digest('hex');

    const isValid = verifyRazorpayWebhookSignature(tamperedPayload, signatureOfOriginal, secret);
    expect(isValid).toBe(false);
  });

  it('should reject missing or empty signatures', () => {
    expect(verifyRazorpayWebhookSignature(validPayload, null, secret)).toBe(false);
    expect(verifyRazorpayWebhookSignature(validPayload, '', secret)).toBe(false);
  });
});
