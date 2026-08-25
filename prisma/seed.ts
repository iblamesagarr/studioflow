import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed for StudioFlow...');

  // Clean existing tables (in proper dependency order)
  await prisma.aiLog.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.deliverable.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.inquiry.deleteMany();
  await prisma.client.deleteMany();
  await prisma.user.deleteMany();
  await prisma.business.deleteMany();

  const defaultPasswordHash = await bcrypt.hash('Password123!', 10);

  // -------------------------------------------------------------
  // 1. BUSINESS: Vows & Frames (Luxury Wedding & Visual Studio)
  // -------------------------------------------------------------
  const vows = await prisma.business.create({
    data: {
      name: 'Vows & Frames',
      slug: 'vows-and-frames',
      tagline: 'Cinematic destination weddings & timeless visual heirlooms.',
      primaryColor: '#B45309', // Warm amber
      currency: 'INR',
    },
  });

  // Users for Vows & Frames
  const vowsAdmin = await prisma.user.create({
    data: {
      businessId: vows.id,
      name: 'Sagar Dey',
      email: 'sagar@vowsandframes.com',
      passwordHash: defaultPasswordHash,
      role: 'ADMIN',
    },
  });

  await prisma.user.create({
    data: {
      businessId: vows.id,
      name: 'Aarav Verma',
      email: 'aarav@vowsandframes.com',
      passwordHash: defaultPasswordHash,
      role: 'STAFF',
    },
  });

  // Clients for Vows & Frames
  const clientVows1 = await prisma.client.create({
    data: {
      businessId: vows.id,
      name: 'Ananya & Siddharth Sharma',
      email: 'ananya.siddharth@gmail.com',
      phone: '+91 98765 43210',
      portalToken: 'portal-vows-ananya-siddharth-2026',
    },
  });

  const clientVows2 = await prisma.client.create({
    data: {
      businessId: vows.id,
      name: 'Rohan & Priya Mehta',
      email: 'rohan.mehta@outlook.com',
      phone: '+91 98112 34567',
      portalToken: 'portal-vows-rohan-priya-2026',
    },
  });

  const clientVows3 = await prisma.client.create({
    data: {
      businessId: vows.id,
      name: 'Tanya & Kabir Roy',
      email: 'tanya.kabir@yahoo.com',
      phone: '+91 99201 87654',
      portalToken: 'portal-vows-tanya-kabir-2026',
    },
  });

  // Inquiries for Vows & Frames
  await prisma.inquiry.create({
    data: {
      businessId: vows.id,
      clientId: clientVows1.id,
      source: 'instagram',
      message: 'Hi Sagar! We loved your recent Udaipur palace teaser. We are hosting our 3-day royal wedding at Jagmandir Island Palace in Nov 2026 with 400 guests. Looking for complete 4K cinematic film + heirloom photo albums. Our budget is around ₹4,50,000.',
      status: 'CONVERTED',
      aiPriority: 1,
      aiSummary: 'High-intent 3-day Udaipur royal destination wedding inquiry (Nov 2026). Budget: ₹4.5L with strong interest in 4K cinema and albums.',
      aiSentiment: 'high_intent',
      aiDraftReply: 'Dear Ananya & Siddharth,\n\nCongratulations! Jagmandir Island Palace is one of our absolute favorite venues to shoot cinematic stories. Your vision for a 3-day royal celebration aligns perfectly with our documentary & editorial approach.\n\nI would love to invite you for a 20-minute video consultation to walk through our signature royal wedding cinema package.\n\nWarmly,\nSagar Dey\nVows & Frames',
      estimatedBudget: 450000,
    },
  });

  await prisma.inquiry.create({
    data: {
      businessId: vows.id,
      clientId: clientVows3.id,
      source: 'website',
      message: 'Looking for a pre-wedding cinematic teaser and drone coverage in Goa for sunset sessions. Need a fast turnaround before our reception in Dec.',
      status: 'QUOTED',
      aiPriority: 2,
      aiSummary: 'Sunset pre-wedding cinematic teaser in Goa with drone requirements and expedited turnaround timeline.',
      aiSentiment: 'high_intent',
      aiDraftReply: 'Hi Tanya & Kabir,\n\nSunset sessions in Goa produce breathtaking natural light. We have our aerial drone licenses ready and offer an expedited 7-day turnaround for pre-wedding teasers.\n\nLet us know your preferred dates so we can reserve our travel slots.\n\nBest regards,\nVows & Frames Team',
      estimatedBudget: 120000,
    },
  });

  // Bookings & Deliverables for Vows & Frames
  const bookingVows1 = await prisma.booking.create({
    data: {
      businessId: vows.id,
      clientId: clientVows1.id,
      title: 'The Royal Udaipur Wedding (3-Day Celebration)',
      eventType: 'Destination Wedding',
      eventDate: new Date('2026-11-18T10:00:00Z'),
      status: 'IN_PROGRESS',
      totalAmount: 450000,
      notes: 'Team of 6 shooters, 2 drone operators. Client requested slow-motion teaser deliverable within 5 days of sangeet.',
    },
  });

  await prisma.deliverable.create({
    data: {
      bookingId: bookingVows1.id,
      title: 'Sangeet Night Teaser (4K ProRes Master)',
      fileType: 'video_4k',
      s3Key: 'vows-and-frames/2026/udaipur/sangeet-teaser-4k.mp4',
      fileSizeBytes: 1420000000,
      isDelivered: true,
      deliveredAt: new Date(),
    },
  });

  await prisma.deliverable.create({
    data: {
      bookingId: bookingVows1.id,
      title: 'Raw Photography Gallery (800+ Selected High-Res RAWs)',
      fileType: 'gallery_link',
      s3Key: 'vows-and-frames/2026/udaipur/raw-gallery-preview',
      fileSizeBytes: 8400000000,
      isDelivered: false,
    },
  });

  const invoiceVows1 = await prisma.invoice.create({
    data: {
      bookingId: bookingVows1.id,
      invoiceNumber: 'VF-2026-001',
      subtotal: 450000,
      taxAmount: 81000, // 18% GST
      discount: 25000,
      totalAmount: 506000,
      status: 'PAID',
      dueDate: new Date('2026-10-15T00:00:00Z'),
      pdfS3Key: 'invoices/VF-2026-001.pdf',
    },
  });

  await prisma.payment.create({
    data: {
      invoiceId: invoiceVows1.id,
      razorpayOrderId: 'order_vows_98234789',
      razorpayPaymentId: 'pay_vows_live_83921049',
      amount: 506000,
      paymentMethod: 'UPI',
      paidAt: new Date('2026-08-20T14:32:00Z'),
    },
  });

  await prisma.auditLog.create({
    data: {
      bookingId: bookingVows1.id,
      actorEmail: vowsAdmin.email,
      action: 'payment_received',
      metadata: JSON.stringify({ amount: 506000, method: 'UPI', invoice: 'VF-2026-001' }),
    },
  });

  // -------------------------------------------------------------
  // 2. BUSINESS: Pixeloce (Digital Agency & Next-Gen Web Studio)
  // -------------------------------------------------------------
  const pixeloce = await prisma.business.create({
    data: {
      name: 'Pixeloce',
      slug: 'pixeloce',
      tagline: 'High-performance web applications & modern digital brand engineering.',
      primaryColor: '#6366F1', // Electric Indigo
      currency: 'INR',
    },
  });

  // Users for Pixeloce
  const pixeloceAdmin = await prisma.user.create({
    data: {
      businessId: pixeloce.id,
      name: 'Sagar Dey',
      email: 'sagar@pixeloce.com',
      passwordHash: defaultPasswordHash,
      role: 'ADMIN',
    },
  });

  await prisma.user.create({
    data: {
      businessId: pixeloce.id,
      name: 'Meera Kapoor',
      email: 'meera@pixeloce.com',
      passwordHash: defaultPasswordHash,
      role: 'STAFF',
    },
  });

  // Clients for Pixeloce
  const clientPixel1 = await prisma.client.create({
    data: {
      businessId: pixeloce.id,
      name: 'NexaScale AI (Y-Combinator W26)',
      email: 'alex@nexascale.ai',
      phone: '+1 415 890 1234',
      portalToken: 'portal-pixel-nexascale-2026',
    },
  });

  const clientPixel2 = await prisma.client.create({
    data: {
      businessId: pixeloce.id,
      name: 'PulseHealth Labs',
      email: 'founders@pulsehealth.co',
      phone: '+91 80 4123 9988',
      portalToken: 'portal-pixel-pulsehealth-2026',
    },
  });

  // Inquiries for Pixeloce
  await prisma.inquiry.create({
    data: {
      businessId: pixeloce.id,
      clientId: clientPixel1.id,
      source: 'referral',
      message: 'Need a complete design system overhaul and a Next.js 14 interactive marketing experience with Three.js webgl animations. Launching on Product Hunt in 4 weeks. Budget: ₹3,80,000.',
      status: 'CONVERTED',
      aiPriority: 1,
      aiSummary: 'Urgent 4-week turnaround for YC startup: Next.js 14 + WebGL marketing frontend & full design system. High budget clarity.',
      aiSentiment: 'high_intent',
      aiDraftReply: 'Hi Alex,\n\nWe specialize in high-velocity, high-craft Next.js 14 + WebGL launches tailored for top-tier Product Hunt debuts. 4 weeks is tight but entirely feasible with our sprint framework.\n\nCan we jump on a brief technical sync today to inspect your design assets?\n\nBest,\nSagar | Pixeloce',
      estimatedBudget: 380000,
    },
  });

  await prisma.inquiry.create({
    data: {
      businessId: pixeloce.id,
      clientId: clientPixel2.id,
      source: 'website',
      message: 'Looking for a HIPAA-compliant patient dashboard redesign with accessible Tailwind UI components and Figma design tokens.',
      status: 'QUOTED',
      aiPriority: 2,
      aiSummary: 'Healthcare dashboard redesign requiring strict accessibility (WCAG AAA) and Tailwind UI tokens.',
      aiSentiment: 'high_intent',
      aiDraftReply: 'Hello PulseHealth Team,\n\nAccessible, component-driven design systems are our core strength. We ensure full WCAG AAA contrast compliance and tokenized Figma-to-code syncing.\n\nReview our attached capabilities deck and proposal.\n\nCheers,\nPixeloce Team',
      estimatedBudget: 220000,
    },
  });

  // Bookings for Pixeloce
  const bookingPixel1 = await prisma.booking.create({
    data: {
      businessId: pixeloce.id,
      clientId: clientPixel1.id,
      title: 'NexaScale Next.js 14 & 3D WebGL Web Platform',
      eventType: 'Full-Stack Web App & Branding',
      eventDate: new Date('2026-09-15T00:00:00Z'),
      status: 'IN_PROGRESS',
      totalAmount: 380000,
      notes: 'Deliverables: Figma Master System, Next.js codebase in GitHub, Vercel staging deployment.',
    },
  });

  await prisma.deliverable.create({
    data: {
      bookingId: bookingPixel1.id,
      title: 'Figma Design System Token Library (v1.0)',
      fileType: 'figma_board',
      s3Key: 'pixeloce/projects/nexascale/figma-tokens.json',
      fileSizeBytes: 4200000,
      isDelivered: true,
      deliveredAt: new Date(),
    },
  });

  const invoicePixel1 = await prisma.invoice.create({
    data: {
      bookingId: bookingPixel1.id,
      invoiceNumber: 'PX-2026-089',
      subtotal: 380000,
      taxAmount: 68400,
      discount: 0,
      totalAmount: 448400,
      status: 'PENDING',
      dueDate: new Date('2026-09-01T00:00:00Z'),
      pdfS3Key: 'invoices/PX-2026-089.pdf',
    },
  });

  await prisma.auditLog.create({
    data: {
      bookingId: bookingPixel1.id,
      actorEmail: pixeloceAdmin.email,
      action: 'invoice_created',
      metadata: JSON.stringify({ invoiceNumber: 'PX-2026-089', amount: 448400 }),
    },
  });

  // AI Logs for audit demonstration
  await prisma.aiLog.create({
    data: {
      feature: 'inquiry_triage',
      prompt: 'Analyze inquiry message from Ananya & Siddharth Sharma regarding Udaipur royal wedding...',
      response: JSON.stringify({
        priority: 1,
        summary: 'High-intent 3-day Udaipur royal destination wedding inquiry. Budget: ₹4.5L.',
        sentiment: 'high_intent',
        urgency: 'high'
      }),
      model: 'claude-3-5-sonnet-20241022',
      latencyMs: 840,
      status: 'SUCCESS',
    },
  });

  console.log('✅ Seed completed successfully!');
  console.log('✨ Demo Credentials:');
  console.log('   - Vows & Frames: sagar@vowsandframes.com / Password123!');
  console.log('   - Pixeloce:      sagar@pixeloce.com / Password123!');
  console.log('   - Client Portal: /portal/portal-vows-ananya-siddharth-2026');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
