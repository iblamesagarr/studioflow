import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { assertTenantAccess } from '@/lib/rbac';
import { CreateInvoiceSchema } from '@/types';
import { logger } from '@/lib/logger';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user as any;
    if (!user?.businessId) {
      return NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } }, { status: 401 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: params.id },
      include: { business: true },
    });

    if (!booking) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Booking not found' } }, { status: 404 });
    }

    assertTenantAccess(user.businessId, booking.businessId);

    const body = await req.json();
    const validated = CreateInvoiceSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'Invalid invoice payload' } }, { status: 400 });
    }

    const { subtotal, taxPercent, discount, dueDateDays } = validated.data;

    // Pricing calculation logic
    const taxableAmount = Math.max(0, subtotal - discount);
    const taxAmount = (taxableAmount * taxPercent) / 100;
    const totalAmount = taxableAmount + taxAmount;

    // Generate unique invoice number
    const prefix = booking.business.slug === 'vows-and-frames' ? 'VF' : 'PX';
    const year = new Date().getFullYear();
    const count = await prisma.invoice.count();
    const invoiceNumber = `${prefix}-${year}-${String(count + 1).padStart(3, '0')}`;

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + dueDateDays);

    const invoice = await prisma.invoice.create({
      data: {
        bookingId: booking.id,
        invoiceNumber,
        subtotal,
        taxAmount,
        discount,
        totalAmount,
        status: 'PENDING',
        dueDate,
        pdfS3Key: `invoices/${invoiceNumber}.pdf`,
      },
    });

    await prisma.auditLog.create({
      data: {
        bookingId: booking.id,
        actorEmail: user.email || 'staff',
        action: 'invoice_generated',
        metadata: JSON.stringify({
          invoiceNumber,
          totalAmount,
          dueDate: dueDate.toISOString(),
        }),
      },
    });

    return NextResponse.json({ success: true, data: invoice }, { status: 201 });
  } catch (error: any) {
    if (error.name === 'AuthorizationError') {
      return NextResponse.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403 });
    }
    logger.error('Error generating invoice', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to generate invoice' } }, { status: 500 });
  }
}
