import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { assertTenantAccess } from '@/lib/rbac';
import { ConvertInquirySchema } from '@/types';
import { logger } from '@/lib/logger';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user as any;
    if (!user?.businessId) {
      return NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } }, { status: 401 });
    }

    const inquiry = await prisma.inquiry.findUnique({
      where: { id: params.id },
      include: { client: true },
    });

    if (!inquiry) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Inquiry not found' } }, { status: 404 });
    }

    assertTenantAccess(user.businessId, inquiry.businessId);

    const body = await req.json();
    const validated = ConvertInquirySchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        { error: { code: 'VALIDATION_ERROR', message: 'Invalid booking data', details: validated.error.flatten() } },
        { status: 400 }
      );
    }

    const { title, eventType, eventDate, totalAmount, notes } = validated.data;

    // Use Prisma transaction to atomically create Booking, update Inquiry, and write AuditLog
    const result = await prisma.$transaction(async (tx) => {
      const booking = await tx.booking.create({
        data: {
          businessId: user.businessId,
          clientId: inquiry.clientId,
          title,
          eventType,
          eventDate: eventDate ? new Date(eventDate) : null,
          totalAmount,
          notes,
          status: 'CONFIRMED',
        },
        include: {
          client: true,
        },
      });

      await tx.inquiry.update({
        where: { id: inquiry.id },
        data: { status: 'CONVERTED' },
      });

      await tx.auditLog.create({
        data: {
          bookingId: booking.id,
          actorEmail: user.email || 'system',
          action: 'converted_from_inquiry',
          metadata: JSON.stringify({
            inquiryId: inquiry.id,
            convertedAt: new Date().toISOString(),
            amount: totalAmount,
          }),
        },
      });

      return booking;
    });

    logger.info('Inquiry successfully converted to booking', {
      inquiryId: inquiry.id,
      bookingId: result.id,
      tenantId: user.businessId,
    });

    return NextResponse.json({ success: true, data: result }, { status: 201 });
  } catch (error: any) {
    if (error.name === 'AuthorizationError') {
      return NextResponse.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403 });
    }
    logger.error('Error converting inquiry to booking', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Conversion failed' } }, { status: 500 });
  }
}
