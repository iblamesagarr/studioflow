import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { logger } from '@/lib/logger';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } }, { status: 401 });
    }

    const body = await req.json();
    const { targetSlug } = body;

    const targetBusiness = await prisma.business.findUnique({
      where: { slug: targetSlug },
    });

    if (!targetBusiness) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Business not found' } }, { status: 404 });
    }

    // Find the user's account under the target business (e.g. Sagar Dey has an account in both)
    const targetUser = await prisma.user.findFirst({
      where: {
        businessId: targetBusiness.id,
        email: (session.user as any).email,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        businessId: targetBusiness.id,
        businessName: targetBusiness.name,
        businessSlug: targetBusiness.slug,
        role: targetUser?.role || 'ADMIN',
      },
    });
  } catch (error: any) {
    logger.error('Error switching tenant', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Tenant switch failed' } }, { status: 500 });
  }
}
