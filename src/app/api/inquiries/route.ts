import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/db';
import { CreateInquirySchema } from '@/types';
import { triageInquiry } from '@/lib/claude';
import { checkRateLimit } from '@/lib/rate-limiter';
import { logger } from '@/lib/logger';

// 1. PUBLIC: Submit new client inquiry
export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || req.ip || '127.0.0.1';
    const rateLimit = checkRateLimit(`inquiry_submit_${ip}`, 10, 60 * 1000);

    if (!rateLimit.allowed) {
      logger.warn('Rate limit exceeded on inquiry submission', { ip });
      return NextResponse.json(
        {
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: `Too many submissions. Please wait ${Math.ceil(rateLimit.resetInMs / 1000)} seconds.`,
          },
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validated = CreateInquirySchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        {
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid inquiry data submitted',
            details: validated.error.flatten(),
          },
        },
        { status: 400 }
      );
    }

    const { businessSlug, name, email, phone, source, message, estimatedBudget } = validated.data;

    // Find the target business
    const business = await prisma.business.findUnique({
      where: { slug: businessSlug },
    });

    if (!business) {
      return NextResponse.json(
        { error: { code: 'BUSINESS_NOT_FOUND', message: `Business '${businessSlug}' does not exist.` } },
        { status: 404 }
      );
    }

    // Find or create the client under this business
    let client = await prisma.client.findFirst({
      where: {
        businessId: business.id,
        email: email.toLowerCase().trim(),
      },
    });

    if (!client) {
      client = await prisma.client.create({
        data: {
          businessId: business.id,
          name: name.trim(),
          email: email.toLowerCase().trim(),
          phone: phone || null,
        },
      });
    }

    // Run Claude AI Lead Triage
    const aiTriage = await triageInquiry({
      message,
      source,
      clientName: name,
      businessName: business.name,
      businessSlug: business.slug,
    });

    // Create the inquiry with AI-enriched metadata
    const inquiry = await prisma.inquiry.create({
      data: {
        businessId: business.id,
        clientId: client.id,
        source,
        message,
        status: 'NEW',
        aiPriority: aiTriage.priority,
        aiSummary: aiTriage.summary,
        aiSentiment: aiTriage.sentiment,
        estimatedBudget: estimatedBudget || aiTriage.estimatedBudget || null,
      },
      include: {
        client: true,
      },
    });

    logger.info('New inquiry created and triaged', {
      inquiryId: inquiry.id,
      tenantId: business.id,
      priority: inquiry.aiPriority,
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          id: inquiry.id,
          message: 'Inquiry received successfully. Our team will review and get back to you.',
          aiSummary: inquiry.aiSummary,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    logger.error('Error submitting inquiry', error);
    return NextResponse.json(
      { error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to process inquiry' } },
      { status: 500 }
    );
  }
}

// 2. STAFF: List inquiries for the authenticated tenant
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user as any;

    if (!user?.businessId) {
      return NextResponse.json(
        { error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    const inquiries = await prisma.inquiry.findMany({
      where: {
        businessId: user.businessId,
        ...(status && status !== 'ALL' ? { status } : {}),
      },
      include: {
        client: true,
      },
      orderBy: [{ aiPriority: 'asc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json({ success: true, data: inquiries });
  } catch (error: any) {
    logger.error('Error fetching inquiries', error);
    return NextResponse.json(
      { error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to fetch inquiries' } },
      { status: 500 }
    );
  }
}
