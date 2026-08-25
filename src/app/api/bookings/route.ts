import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { logger } from '@/lib/logger';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user as any;
    if (!user?.businessId) {
      return NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    const bookings = await prisma.booking.findMany({
      where: {
        businessId: user.businessId,
        ...(status && status !== 'ALL' ? { status } : {}),
      },
      include: {
        client: true,
        deliverables: {
          orderBy: { createdAt: 'desc' },
        },
        invoices: {
          include: { payment: true },
          orderBy: { createdAt: 'desc' },
        },
        auditLogs: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: bookings });
  } catch (error: any) {
    logger.error('Error fetching bookings', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to fetch bookings' } }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user as any;
    if (!user?.businessId) {
      return NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } }, { status: 401 });
    }

    const body = await req.json();
    const { clientId, title, eventType, eventDate, totalAmount, notes } = body;

    if (!clientId || !title || !eventType) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'Missing required booking fields' } }, { status: 400 });
    }

    const booking = await prisma.booking.create({
      data: {
        businessId: user.businessId,
        clientId,
        title,
        eventType,
        eventDate: eventDate ? new Date(eventDate) : null,
        totalAmount: Number(totalAmount) || 0,
        notes,
        status: 'CONFIRMED',
      },
      include: { client: true },
    });

    await prisma.auditLog.create({
      data: {
        bookingId: booking.id,
        actorEmail: user.email || 'staff',
        action: 'booking_created',
        metadata: JSON.stringify({ title, amount: totalAmount }),
      },
    });

    return NextResponse.json({ success: true, data: booking }, { status: 201 });
  } catch (error: any) {
    logger.error('Error creating booking', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to create booking' } }, { status: 500 });
  }
}
