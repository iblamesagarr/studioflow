import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const user = session.user as any;
    const businessId = user.businessId;

    // Get audit logs for bookings belonging to this business
    const logs = await prisma.auditLog.findMany({
      where: {
        booking: {
          businessId: businessId,
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: {
        booking: {
          select: {
            title: true,
            client: {
              select: { name: true },
            },
          },
        },
      },
    });

    // Transform for frontend
    const data = logs.map((log) => ({
      id: log.id,
      action: log.action,
      performedBy: log.actorEmail,
      bookingTitle: log.booking?.title,
      clientName: log.booking?.client?.name,
      metadata: log.metadata ? JSON.parse(log.metadata) : null,
      createdAt: log.createdAt.toISOString(),
    }));

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Audit log fetch error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch audit logs' }, { status: 500 });
  }
}
