import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { assertTenantAccess } from '@/lib/rbac';
import { triageInquiry } from '@/lib/claude';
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
      include: { client: true, business: true },
    });

    if (!inquiry) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Inquiry not found' } }, { status: 404 });
    }

    assertTenantAccess(user.businessId, inquiry.businessId);

    const triageResult = await triageInquiry({
      message: inquiry.message,
      source: inquiry.source,
      clientName: inquiry.client.name,
      businessName: inquiry.business.name,
      businessSlug: inquiry.business.slug,
    });

    const updated = await prisma.inquiry.update({
      where: { id: inquiry.id },
      data: {
        aiPriority: triageResult.priority,
        aiSummary: triageResult.summary,
        aiSentiment: triageResult.sentiment,
        estimatedBudget: triageResult.estimatedBudget || inquiry.estimatedBudget,
      },
      include: { client: true },
    });

    return NextResponse.json({ success: true, data: updated, triage: triageResult });
  } catch (error: any) {
    if (error.name === 'AuthorizationError') {
      return NextResponse.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403 });
    }
    logger.error('Error in on-demand triage', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Triage failed' } }, { status: 500 });
  }
}
