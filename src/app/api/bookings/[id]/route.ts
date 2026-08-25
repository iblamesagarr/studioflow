import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { assertTenantAccess } from '@/lib/rbac';
import { UpdateBookingSchema } from '@/types';
import { logger } from '@/lib/logger';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user as any;
    if (!user?.businessId) {
      return NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } }, { status: 401 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: params.id },
      include: {
        client: true,
        business: true,
        deliverables: { orderBy: { createdAt: 'desc' } },
        invoices: {
          include: { payment: true },
          orderBy: { createdAt: 'desc' },
        },
        auditLogs: { orderBy: { createdAt: 'desc' } },
      },
    });

    if (!booking) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Booking not found' } }, { status: 404 });
    }

    assertTenantAccess(user.businessId, booking.businessId);

    return NextResponse.json({ success: true, data: booking });
  } catch (error: any) {
    if (error.name === 'AuthorizationError') {
      return NextResponse.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403 });
    }
    logger.error('Error fetching single booking', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to fetch booking' } }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user as any;
    if (!user?.businessId) {
      return NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } }, { status: 401 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: params.id },
    });

    if (!booking) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Booking not found' } }, { status: 404 });
    }

    assertTenantAccess(user.businessId, booking.businessId);

    const body = await req.json();
    const validated = UpdateBookingSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'Invalid booking update payload' } }, { status: 400 });
    }

    const updates = validated.data;
    const oldStatus = booking.status;

    const updated = await prisma.booking.update({
      where: { id: params.id },
      data: {
        ...(updates.status && { status: updates.status }),
        ...(updates.title && { title: updates.title }),
        ...(updates.notes !== undefined && { notes: updates.notes }),
        ...(updates.totalAmount !== undefined && { totalAmount: updates.totalAmount }),
        ...(updates.eventDate && { eventDate: new Date(updates.eventDate) }),
      },
      include: { client: true, deliverables: true, invoices: true, auditLogs: true },
    });

    // If status changed, create an audit log
    if (updates.status && updates.status !== oldStatus) {
      await prisma.auditLog.create({
        data: {
          bookingId: booking.id,
          actorEmail: user.email || 'staff',
          action: 'status_changed',
          metadata: JSON.stringify({
            previousStatus: oldStatus,
            newStatus: updates.status,
            changedAt: new Date().toISOString(),
          }),
        },
      });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    if (error.name === 'AuthorizationError') {
      return NextResponse.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403 });
    }
    logger.error('Error updating booking', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to update booking' } }, { status: 500 });
  }
}
