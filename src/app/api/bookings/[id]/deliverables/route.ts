import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { assertTenantAccess } from '@/lib/rbac';
import { CreateDeliverableSchema } from '@/types';
import { generatePresignedDownloadUrl } from '@/lib/s3';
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
    });

    if (!booking) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Booking not found' } }, { status: 404 });
    }

    assertTenantAccess(user.businessId, booking.businessId);

    const body = await req.json();
    const validated = CreateDeliverableSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'Invalid deliverable payload' } }, { status: 400 });
    }

    const { title, fileType, s3Key, fileSizeBytes } = validated.data;

    const deliverable = await prisma.deliverable.create({
      data: {
        bookingId: booking.id,
        title,
        fileType,
        s3Key,
        fileSizeBytes: fileSizeBytes || 5000000, // 5MB default mock
        isDelivered: true,
        deliveredAt: new Date(),
      },
    });

    // Create Audit Log
    await prisma.auditLog.create({
      data: {
        bookingId: booking.id,
        actorEmail: user.email || 'staff',
        action: 'deliverable_uploaded',
        metadata: JSON.stringify({
          deliverableId: deliverable.id,
          title,
          fileType,
        }),
      },
    });

    const downloadLink = generatePresignedDownloadUrl(s3Key);

    return NextResponse.json(
      {
        success: true,
        data: {
          ...deliverable,
          downloadUrl: downloadLink.url,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.name === 'AuthorizationError') {
      return NextResponse.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403 });
    }
    logger.error('Error creating deliverable', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to add deliverable' } }, { status: 500 });
  }
}
