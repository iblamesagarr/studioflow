import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { assertTenantAccess } from '@/lib/rbac';
import { draftFollowUp } from '@/lib/claude';
import { GenerateDraftReplySchema } from '@/types';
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
    const validated = GenerateDraftReplySchema.safeParse(body);
    const tone = validated.success ? validated.data.tone : 'professional_direct';
    const customInstructions = validated.success ? validated.data.customInstructions : undefined;

    const draft = await draftFollowUp({
      inquiryMessage: inquiry.message,
      clientName: inquiry.client.name,
      businessName: user.businessName || 'StudioFlow',
      businessSlug: user.businessSlug || 'studioflow',
      tone,
      customInstructions,
    });

    // Save generated draft onto inquiry for staff review & editing
    await prisma.inquiry.update({
      where: { id: inquiry.id },
      data: {
        aiDraftReply: `Subject: ${draft.subject}\n\n${draft.body}`,
      },
    });

    return NextResponse.json({
      success: true,
      data: draft,
    });
  } catch (error: any) {
    if (error.name === 'AuthorizationError') {
      return NextResponse.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403 });
    }
    logger.error('Error drafting follow-up reply', error);
    return NextResponse.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Drafting failed' } }, { status: 500 });
  }
}
