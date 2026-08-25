import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { assertTenantAccess } from '@/lib/rbac';
import { UpdateInquirySchema } from '@/types';
import { logger } from '@/lib/logger';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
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

    return NextResponse.json({ success: true, data: inquiry });
  } catch (error: any) {
    if (error.name === 'AuthorizationError') {
      return NextResponse.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403 });
    }
    logger.error('Error fetching single inquiry', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to fetch inquiry' } }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user as any;
    if (!user?.businessId) {
      return NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } }, { status: 401 });
    }

    const inquiry = await prisma.inquiry.findUnique({
      where: { id: params.id },
    });

    if (!inquiry) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Inquiry not found' } }, { status: 404 });
    }

    assertTenantAccess(user.businessId, inquiry.businessId);

    const body = await req.json();
    const validated = UpdateInquirySchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'Invalid update payload' } }, { status: 400 });
    }

    const updated = await prisma.inquiry.update({
      where: { id: params.id },
      data: validated.data,
      include: { client: true },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    if (error.name === 'AuthorizationError') {
      return NextResponse.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403 });
    }
    logger.error('Error updating single inquiry', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to update inquiry' } }, { status: 500 });
  }
}
