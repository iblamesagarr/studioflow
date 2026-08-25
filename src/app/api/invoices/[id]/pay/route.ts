import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { createRazorpayOrder } from '@/lib/razorpay';
import { logger } from '@/lib/logger';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const invoice = await prisma.invoice.findUnique({
      where: { id: params.id },
      include: {
        booking: {
          include: { business: true, client: true },
        },
      },
    });

    if (!invoice) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Invoice not found' } }, { status: 404 });
    }

    if (invoice.status === 'PAID') {
      return NextResponse.json({ error: { code: 'ALREADY_PAID', message: 'Invoice is already marked as paid' } }, { status: 400 });
    }

    const body = await req.json().catch(() => ({}));
    const isSimulated = body.simulate === true;

    // If simulated payment requested for demo walkthrough:
    if (isSimulated) {
      const paymentId = `pay_sim_${Math.random().toString(36).substring(2, 10)}`;
      
      const payment = await prisma.$transaction(async (tx) => {
        const p = await tx.payment.create({
          data: {
            invoiceId: invoice.id,
            razorpayOrderId: `order_${invoice.invoiceNumber.toLowerCase()}`,
            razorpayPaymentId: paymentId,
            razorpaySignature: 'simulated_signature_verified',
            amount: invoice.totalAmount,
            paymentMethod: body.paymentMethod || 'UPI',
          },
        });

        await tx.invoice.update({
          where: { id: invoice.id },
          data: { status: 'PAID' },
        });

        await tx.auditLog.create({
          data: {
            bookingId: invoice.bookingId,
            actorEmail: invoice.booking.client.email,
            action: 'payment_completed',
            metadata: JSON.stringify({
              invoiceNumber: invoice.invoiceNumber,
              amount: invoice.totalAmount,
              paymentId,
              method: body.paymentMethod || 'UPI',
            }),
          },
        });

        return p;
      });

      logger.info('Simulated payment processed successfully', {
        invoiceId: invoice.id,
        paymentId: payment.id,
        amount: invoice.totalAmount,
      });

      return NextResponse.json({
        success: true,
        data: {
          status: 'PAID',
          paymentId: payment.razorpayPaymentId,
          amount: invoice.totalAmount,
          message: 'Payment completed successfully!',
        },
      });
    }

    // Standard Razorpay Order Creation
    const order = createRazorpayOrder(invoice.invoiceNumber, invoice.totalAmount, invoice.booking.business.currency);

    return NextResponse.json({
      success: true,
      data: {
        order,
        key: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock_studioflow',
        businessName: invoice.booking.business.name,
        clientName: invoice.booking.client.name,
        clientEmail: invoice.booking.client.email,
        amount: invoice.totalAmount,
        invoiceNumber: invoice.invoiceNumber,
      },
    });
  } catch (error: any) {
    logger.error('Error processing payment initiation', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to process payment' } }, { status: 500 });
  }
}
