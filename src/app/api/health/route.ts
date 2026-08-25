import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET() {
  const startTime = Date.now();
  let dbStatus = 'healthy';
  let errorDetail: string | null = null;

  try {
    // Quick DB connectivity check
    await prisma.$queryRaw`SELECT 1`;
  } catch (err: any) {
    dbStatus = 'unhealthy';
    errorDetail = err.message;
  }

  const responseTimeMs = Date.now() - startTime;
  const isHealthy = dbStatus === 'healthy';

  return NextResponse.json(
    {
      status: isHealthy ? 'ok' : 'degraded',
      service: 'StudioFlow Ops Engine',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      uptimeSeconds: process.uptime(),
      checks: {
        database: {
          status: dbStatus,
          responseTimeMs,
          error: errorDetail,
        },
        aiEngine: {
          status: process.env.ANTHROPIC_API_KEY ? 'configured' : 'fallback_mode',
          flagEnabled: process.env.AI_FEATURE_FLAG_ENABLED !== 'false',
        },
      },
    },
    { status: isHealthy ? 200 : 503 }
  );
}
