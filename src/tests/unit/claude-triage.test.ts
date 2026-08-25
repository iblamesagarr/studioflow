import { describe, it, expect } from 'vitest';
import { triageInquiry, draftFollowUp } from '@/lib/claude';

describe('AI Engine: Lead Triage & Follow-Up Drafter', () => {
  it('should triage high-intent high-budget wedding inquiry to Priority 1', async () => {
    const result = await triageInquiry({
      message: 'Looking for 3-day royal destination wedding in Udaipur palace in Nov 2026. Budget is 4.5L with drone.',
      source: 'instagram',
      clientName: 'Ananya Sharma',
      businessName: 'Vows & Frames',
      businessSlug: 'vows-and-frames',
    });

    expect(result).toBeDefined();
    expect(result.priority).toBe(1);
    expect(result.sentiment).toBe('high_intent');
    expect(result.estimatedBudget).toBe(450000);
    expect(result.summary).toBeTruthy();
  });

  it('should triage exploratory general inquiry to lower priority', async () => {
    const result = await triageInquiry({
      message: 'Hi, just looking for some rough idea of prices for next year.',
      source: 'website',
      clientName: 'Rahul',
      businessName: 'Vows & Frames',
      businessSlug: 'vows-and-frames',
    });

    expect(result).toBeDefined();
    expect(result.priority).toBeGreaterThanOrEqual(2);
  });

  it('should generate warm and emotive reply draft for wedding clients', async () => {
    const draft = await draftFollowUp({
      inquiryMessage: 'Royal destination wedding at Jagmandir Island Palace.',
      clientName: 'Ananya & Siddharth',
      businessName: 'Vows & Frames',
      businessSlug: 'vows-and-frames',
      tone: 'warm_emotive',
    });

    expect(draft).toBeDefined();
    expect(draft.subject).toBeTruthy();
    expect(draft.body).toContain('Ananya & Siddharth');
    expect(draft.toneUsed).toBe('warm_emotive');
  });

  it('should generate creative and punchy reply draft for digital agency clients', async () => {
    const draft = await draftFollowUp({
      inquiryMessage: 'Need Next.js 14 marketing frontend for Product Hunt launch.',
      clientName: 'Alex Thorne',
      businessName: 'Pixeloce',
      businessSlug: 'pixeloce',
      tone: 'creative_punchy',
    });

    expect(draft).toBeDefined();
    expect(draft.subject).toBeTruthy();
    expect(draft.body).toContain('Alex Thorne');
    expect(draft.toneUsed).toBe('creative_punchy');
  });
});
