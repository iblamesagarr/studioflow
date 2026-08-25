import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { generatePresignedDownloadUrl } from '@/lib/s3';
import { logger } from '@/lib/logger';

export async function GET(req: NextRequest, { params }: { params: { token: string } }) {
  try {
    const client = await prisma.client.findUnique({
      where: { portalToken: params.token },
      include: {
        business: true,
        bookings: {
          include: {
            deliverables: { orderBy: { createdAt: 'desc' } },
            invoices: {
              include: { payment: true },
              orderBy: { createdAt: 'desc' },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!client) {
      return NextResponse.json(
        { error: { code: 'NOT_FOUND', message: 'Invalid or expired client portal link' } },
        { status: 404 }
      );
    }

    // Attach signed download URLs for delivered assets
    const enrichedBookings = client.bookings.map((booking) => ({
      ...booking,
      deliverables: booking.deliverables.map((d) => ({
        ...d,
        downloadUrl: d.isDelivered ? generatePresignedDownloadUrl(d.s3Key).url : null,
      })),
    }));

    return NextResponse.json({
      success: true,
      data: {
        client: {
          id: client.id,
          name: client.name,
          email: client.email,
          phone: client.phone,
        },
        business: {
          name: client.business.name,
          slug: client.business.slug,
          tagline: client.business.tagline,
          primaryColor: client.business.primaryColor,
          currency: client.business.currency,
        },
        bookings: enrichedBookings,
      },
    });
  } catch (error: any) {
    logger.error('Error in client portal reader', error);
    return NextResponse.json(
      { error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to load client portal' } },
      { status: 500 }
    );
  }
}
