import Anthropic from '@anthropic-ai/sdk';
import prisma from './db';
import { logger } from './logger';

export interface TriageResult {
  priority: number; // 1 (Urgent/VIP) to 5 (Low)
  summary: string;
  sentiment: 'high_intent' | 'exploratory' | 'budget_conscious';
  estimatedBudget?: number;
  keyRequirements: string[];
  suggestedAction: string;
  sourceModel: string;
}

export interface DraftReplyResult {
  subject: string;
  body: string;
  toneUsed: string;
  sourceModel: string;
}

// Initialize Anthropic client if API key is present
const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

/**
 * Intelligent AI Lead Triage Engine
 */
export async function triageInquiry(params: {
  message: string;
  source: string;
  clientName: string;
  businessName: string;
  businessSlug: string;
}): Promise<TriageResult> {
  const startTime = Date.now();
  const { message, source, clientName, businessName, businessSlug } = params;

  // 1. Try Claude 3.5 Sonnet if API key is configured and AI flag is enabled
  const isAiEnabled = process.env.AI_FEATURE_FLAG_ENABLED !== 'false';

  if (anthropic && isAiEnabled) {
    try {
      const prompt = `You are the lead operations AI for "${businessName}" (a premium creative studio/agency).
Analyze this incoming client inquiry and respond ONLY with a valid JSON object matching the requested schema.

Client Name: ${clientName}
Lead Source: ${source}
Client Inquiry Message: "${message}"

Schema to return:
{
  "priority": number (1 to 5, where 1 is highest priority/high-budget/urgent, 5 is low priority),
  "summary": string (1-2 sentences capturing exact scope, dates, and intent),
  "sentiment": "high_intent" | "exploratory" | "budget_conscious",
  "estimatedBudget": number or null (extracted numeric amount if mentioned in INR/USD),
  "keyRequirements": string[] (3-4 bullet tags),
  "suggestedAction": string (recommended next step for staff)
}`;

      const response = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1000,
        temperature: 0.2,
        messages: [{ role: 'user', content: prompt }],
      });

      const latencyMs = Date.now() - startTime;
      const textBlock = response.content.find((b) => b.type === 'text');
      const responseText = textBlock ? textBlock.text : '';

      // Parse JSON from Claude's response (handles markdown fences if returned)
      const cleanJson = responseText.replace(/```json\n?|\n?```/g, '').trim();
      const parsed = JSON.parse(cleanJson);

      const result: TriageResult = {
        priority: typeof parsed.priority === 'number' ? Math.min(Math.max(parsed.priority, 1), 5) : 2,
        summary: parsed.summary || 'Inquiry analyzed by Claude 3.5 Sonnet.',
        sentiment: parsed.sentiment || 'high_intent',
        estimatedBudget: parsed.estimatedBudget || undefined,
        keyRequirements: Array.isArray(parsed.keyRequirements) ? parsed.keyRequirements : ['Inquiry received'],
        suggestedAction: parsed.suggestedAction || 'Schedule introductory consultation call',
        sourceModel: 'claude-3-5-sonnet-20241022',
      };

      // Persist AI Audit Log
      await logAiExecution({
        feature: 'inquiry_triage',
        prompt: `Triage inquiry for ${clientName}`,
        response: JSON.stringify(result),
        model: 'claude-3-5-sonnet-20241022',
        latencyMs,
        status: 'SUCCESS',
      });

      return result;
    } catch (err: any) {
      logger.warn('Claude API triage failed, activating graceful heuristic fallback', { error: err.message });
      // Fall through to deterministic fallback
    }
  }

  // 2. Deterministic Heuristic Fallback Engine (Zero-breakage guarantee)
  const latencyMs = Date.now() - startTime;
  const fallbackResult = generateHeuristicTriage({ message, clientName, businessSlug });

  await logAiExecution({
    feature: 'inquiry_triage',
    prompt: `Fallback triage inquiry for ${clientName}`,
    response: JSON.stringify(fallbackResult),
    model: 'heuristic-rule-engine-v1',
    latencyMs,
    status: 'FALLBACK',
  });

  return fallbackResult;
}

/**
 * Human-in-the-loop AI Follow-Up Drafter
 */
export async function draftFollowUp(params: {
  inquiryMessage: string;
  clientName: string;
  businessName: string;
  businessSlug: string;
  tone: 'warm_emotive' | 'professional_direct' | 'creative_punchy';
  customInstructions?: string;
}): Promise<DraftReplyResult> {
  const startTime = Date.now();
  const { inquiryMessage, clientName, businessName, businessSlug, tone, customInstructions } = params;

  const toneDescriptions = {
    warm_emotive: 'Warm, heartfelt, and celebratory — perfect for weddings and cinematic portraiture.',
    professional_direct: 'Crisp, structured, and milestone-focused with clear deliverables and timelines.',
    creative_punchy: 'Modern, high-energy, and technical — tailored for fast-moving founders and tech leaders.',
  };

  if (anthropic && process.env.AI_FEATURE_FLAG_ENABLED !== 'false') {
    try {
      const prompt = `You are drafting a human-in-the-loop email reply for "${businessName}".
The staff member will review and edit this before sending. Never speak as an automated bot.

Tone: ${tone} (${toneDescriptions[tone]})
Client Name: ${clientName}
Client Inquiry: "${inquiryMessage}"
${customInstructions ? `Special Staff Instructions: ${customInstructions}` : ''}

Respond with a JSON object:
{
  "subject": string (compelling email subject line),
  "body": string (complete, ready-to-send email body with friendly signoff from ${businessName})
}`;

      const response = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1000,
        temperature: 0.4,
        messages: [{ role: 'user', content: prompt }],
      });

      const latencyMs = Date.now() - startTime;
      const textBlock = response.content.find((b) => b.type === 'text');
      const responseText = textBlock ? textBlock.text : '';
      const cleanJson = responseText.replace(/```json\n?|\n?```/g, '').trim();
      const parsed = JSON.parse(cleanJson);

      const result: DraftReplyResult = {
        subject: parsed.subject || `Inquiry with ${businessName} — Next Steps`,
        body: parsed.body,
        toneUsed: tone,
        sourceModel: 'claude-3-5-sonnet-20241022',
      };

      await logAiExecution({
        feature: 'draft_reply',
        prompt: `Draft follow-up for ${clientName} (Tone: ${tone})`,
        response: JSON.stringify(result),
        model: 'claude-3-5-sonnet-20241022',
        latencyMs,
        status: 'SUCCESS',
      });

      return result;
    } catch (err: any) {
      logger.warn('Claude API draft generation failed, using template engine', { error: err.message });
    }
  }

  // Heuristic Template Fallback
  const latencyMs = Date.now() - startTime;
  const fallbackDraft = generateHeuristicDraft({ clientName, businessName, businessSlug, tone, inquiryMessage });

  await logAiExecution({
    feature: 'draft_reply',
    prompt: `Fallback draft for ${clientName}`,
    response: JSON.stringify(fallbackDraft),
    model: 'heuristic-template-engine-v1',
    latencyMs,
    status: 'FALLBACK',
  });

  return fallbackDraft;
}

/**
 * Audit Logger for AI requests and observability
 */
async function logAiExecution(entry: {
  feature: string;
  prompt: string;
  response: string;
  model: string;
  latencyMs: number;
  status: 'SUCCESS' | 'FALLBACK' | 'ERROR';
}) {
  try {
    await prisma.aiLog.create({
      data: entry,
    });
  } catch (err) {
    logger.error('Failed to write AI audit log to database', err);
  }
}

/**
 * Heuristic fallback for inquiry triage
 */
function generateHeuristicTriage(params: {
  message: string;
  clientName: string;
  businessSlug: string;
}): TriageResult {
  const { message } = params;
  const lower = message.toLowerCase();

  // Extract budget mentions (e.g. ₹4,50,000 or 4.5L or 380000 or $5,000)
  let estimatedBudget: number | undefined;
  const lakhMatch = lower.match(/(\d+(\.\d+)?)\s*(l|lac|lakh)/i);
  if (lakhMatch) {
    estimatedBudget = parseFloat(lakhMatch[1]) * 100000;
  } else {
    const rawNumberMatch = lower.match(/(?:₹|rs\.?|\$)\s*([\d,]+)/i);
    if (rawNumberMatch) {
      estimatedBudget = parseFloat(rawNumberMatch[1].replace(/,/g, ''));
    }
  }

  // Priority scoring rules
  let priority = 3;
  let sentiment: 'high_intent' | 'exploratory' | 'budget_conscious' = 'high_intent';

  const isUrgent =
    lower.includes('urgent') ||
    lower.includes('weeks') ||
    lower.includes('nov') ||
    lower.includes('dec') ||
    lower.includes('product hunt') ||
    lower.includes('palace') ||
    lower.includes('destination');

  if (estimatedBudget && estimatedBudget >= 300000) {
    priority = 1; // High budget VIP
  } else if (isUrgent) {
    priority = 1;
  } else if (lower.includes('looking for') || lower.includes('quote')) {
    priority = 2;
  } else if (lower.includes('rough idea') || lower.includes('general')) {
    priority = 4;
    sentiment = 'exploratory';
  }

  // Summary generation
  let summary = `Inquiry from ${params.clientName}: `;
  if (params.businessSlug === 'vows-and-frames') {
    summary += lower.includes('wedding')
      ? 'Wedding photography & cinematography inquiry with specified dates/venue.'
      : 'Portrait/pre-wedding visual session inquiry.';
  } else {
    summary += lower.includes('design system') || lower.includes('next.js')
      ? 'Next.js & full-stack digital web engineering inquiry.'
      : 'Brand & digital product development inquiry.';
  }

  return {
    priority,
    summary,
    sentiment,
    estimatedBudget,
    keyRequirements: ['Timeline verification', 'Scope breakdown', 'Portfolio review'],
    suggestedAction: priority <= 2 ? 'Schedule video consultation within 24h' : 'Send service deck and quote',
    sourceModel: 'heuristic-rule-engine-v1',
  };
}

/**
 * Heuristic fallback for draft generation
 */
function generateHeuristicDraft(params: {
  clientName: string;
  businessName: string;
  businessSlug: string;
  tone: 'warm_emotive' | 'professional_direct' | 'creative_punchy';
  inquiryMessage: string;
}): DraftReplyResult {
  const { clientName, businessName, businessSlug, tone } = params;

  if (businessSlug === 'vows-and-frames' || tone === 'warm_emotive') {
    return {
      subject: `Celebrating your story with ${businessName} ✨`,
      body: `Dear ${clientName},\n\nThank you so much for reaching out to ${businessName}! We are thrilled to learn about your upcoming celebration.\n\nCapturing genuine emotion and cinematic moments is what we live for. We've reviewed your initial notes and would love to connect for a quick 15-minute video call to share our bespoke collections and check date availability.\n\nLet us know a time that works best for you this week!\n\nWarmly,\n${businessName} Team`,
      toneUsed: tone,
      sourceModel: 'heuristic-template-engine-v1',
    };
  }

  if (tone === 'creative_punchy') {
    return {
      subject: `Let's build something extraordinary: ${businessName} × ${clientName}`,
      body: `Hi ${clientName},\n\nThanks for reaching out to ${businessName}. Your project scope looks right in our sweet spot of high-craft engineering and modern digital design.\n\nWe operate in focused sprint cycles to turn ambitious ideas into production reality. Are you free for a 20-minute technical discovery sync tomorrow?\n\nBest,\n${businessName} Team`,
      toneUsed: tone,
      sourceModel: 'heuristic-template-engine-v1',
    };
  }

  return {
    subject: `Proposal & Next Steps — ${businessName}`,
    body: `Hello ${clientName},\n\nThank you for considering ${businessName} for your upcoming project.\n\nWe have reviewed your requirements and prepared our capabilities overview and milestone timeline. We would be pleased to schedule an introductory call to finalize the deliverables and provide a comprehensive proposal.\n\nLooking forward to speaking with you.\n\nBest regards,\n${businessName} Team`,
    toneUsed: tone,
    sourceModel: 'heuristic-template-engine-v1',
  };
}
