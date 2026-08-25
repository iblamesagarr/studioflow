import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { verifyRazorpayWebhookSignature } from '@/lib/razorpay';
import { logger } from '@/lib/logger';

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get('x-razorpay-signature');

    // 1. HMAC Signature Verification (Security gate)
    const isValid = verifyRazorpayWebhookSignature(rawBody, signature);

    if (!isValid) {
      logger.warn('Invalid Razorpay webhook signature rejected', { signature });
      return NextResponse.json(
        { error: { code: 'INVALID_SIGNATURE', message: 'Webhook signature verification failed' } },
        { status: 400 }
      );
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event;

    // Handle payment.captured or payment.authorized
    if (event === 'payment.captured' || event === 'order.paid') {
      const paymentEntity = payload.payload.payment.entity;
      const orderId = paymentEntity.order_id;
      const paymentId = paymentEntity.id;
      const amountInINR = paymentEntity.amount / 100;
      const notes = paymentEntity.notes || {};
      const invoiceNumber = notes.invoiceNumber;

      let invoice = null;
      if (invoiceNumber) {
        invoice = await prisma.invoice.findUnique({
          where: { invoiceNumber },
          include: { booking: { include: { client: true } } },
        });
      }

      if (invoice && invoice.status !== 'PAID') {
        await prisma.$transaction(async (tx) => {
          await tx.payment.upsert({
            where: { invoiceId: invoice.id },
            create: {
              invoiceId: invoice.id,
              razorpayOrderId: orderId,
              razorpayPaymentId: paymentId,
              razorpaySignature: signature || 'verified_webhook_hmac',
              amount: amountInINR,
              paymentMethod: paymentEntity.method?.toUpperCase() || 'UPI',
            },
            update: {
              razorpayPaymentId: paymentId,
              amount: amountInINR,
            },
          });

          await tx.invoice.update({
            where: { id: invoice.id },
            data: { status: 'PAID' },
          });

          await tx.auditLog.create({
            data: {
              bookingId: invoice.bookingId,
              actorEmail: 'razorpay-webhook@system',
              action: 'webhook_payment_verified',
              metadata: JSON.stringify({
                orderId,
                paymentId,
                amount: amountInINR,
                method: paymentEntity.method,
              }),
            },
          });
        });

        logger.info('Invoice marked paid via Razorpay webhook', {
          invoiceNumber: invoice.invoiceNumber,
          paymentId,
        });
      }
    }

    return NextResponse.json({ status: 'ok', received: true });
  } catch (error: any) {
    logger.error('Error processing Razorpay webhook', error);
    return NextResponse.json(
      { error: { code: 'INTERNAL_SERVER_ERROR', message: 'Webhook processing error' } },
      { status: 500 }
    );
  }
}
