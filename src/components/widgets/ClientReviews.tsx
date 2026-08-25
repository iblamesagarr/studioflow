'use client';

import React, { useState } from 'react';
import { Star, CheckCircle2, Quote, Heart } from 'lucide-react';

export interface ClientReview {
  id: string;
  clientName: string;
  roleOrEvent: string;
  location: string;
  rating: number;
  date: string;
  service: string;
  businessType: 'vows-and-frames' | 'pixeloce' | 'all';
  quote: string;
  deliverableHighlight: string;
}

export const REAL_CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    clientName: 'Sneha & Arpan Chakraborty',
    roleOrEvent: 'Wedding & Reception',
    location: 'Kolkata',
    rating: 5,
    date: 'January 2026',
    service: 'Candid Wedding Photography & Film',
    businessType: 'vows-and-frames',
    quote:
      'Sagar felt more like a close friend than a hired photographer at our wedding. Both my husband and I are super camera-shy, but he made us laugh and feel completely at ease throughout the Sindoor Daan and reception. When we saw the photos, my mother actually cried — every candid emotion was captured so purely.',
    deliverableHighlight: '450 Edited Candid Photos & Cinematic Teaser Reel',
  },
  {
    id: 'rev-2',
    clientName: 'Rohan Das',
    roleOrEvent: 'Personal Portrait & Creative Shoot',
    location: 'North Kolkata',
    rating: 5,
    date: 'December 2025',
    service: 'Urban Portrait & Natural Light Session',
    businessType: 'vows-and-frames',
    quote:
      'Booked a personal portrait session with Sagar around the lanes of North Kolkata. His understanding of natural light, raw textures, and subtle expressions is incredible. Turnaround was super fast — received the high-res graded photos in just 3 days. Definitely booking him again!',
    deliverableHighlight: '25 Retouched High-Res Portraits (Color + B&W Grades)',
  },
  {
    id: 'rev-3',
    clientName: 'Priyanka Sengupta',
    roleOrEvent: 'Pre-Wedding Couple Session',
    location: 'Salt Lake, Kolkata',
    rating: 5,
    date: 'November 2025',
    service: 'Golden Hour Pre-Wedding Shoot',
    businessType: 'vows-and-frames',
    quote:
      'We wanted our pre-wedding shoot to feel warm and natural without any stiff posing, and Sagar delivered exactly that. He scouted the spot beforehand, suggested outfit palettes that matched the sunset light, and guided us gently the whole afternoon. The photos look like stills from classic cinema.',
    deliverableHighlight: 'Sunset Golden Hour Film & 80 Curated Frames',
  },
  {
    id: 'rev-4',
    clientName: 'Tanmay Banerjee',
    roleOrEvent: 'Independent Tech Consultant',
    location: 'Kolkata / Remote',
    rating: 5,
    date: 'October 2025',
    service: 'Consultant Website & WhatsApp Funnel',
    businessType: 'pixeloce',
    quote:
      'Needed a clean personal website to showcase my consultancy services. Sagar built it out with Next.js and Tailwind in less than a week. Fast loading, beautiful dark mode, and clients can now message me straight on WhatsApp with a single click. Great experience working with him!',
    deliverableHighlight: 'Responsive Next.js Portfolio & WhatsApp CTA Integration',
  },
  {
    id: 'rev-5',
    clientName: 'Anushree & Sourav Roy',
    roleOrEvent: 'Gaye Holud & Traditional Wedding',
    location: 'Howrah / Kolkata',
    rating: 5,
    date: 'August 2025',
    service: 'Traditional Ceremony & Reception Coverage',
    businessType: 'vows-and-frames',
    quote:
      'From the morning Gaye Holud to the late-night rituals, Sagar and his team were on their feet capturing every little ritual without ever being in the way. Even our elders mentioned how polite and respectful the team was. The 48-hour teaser video has already been shared across our whole family group!',
    deliverableHighlight: '48-Hour Wedding Teaser Reel + Hardcover Photobook',
  },
];

interface ClientReviewsSectionProps {
  businessSlug?: string;
  className?: string;
}

export function ClientReviewsSection({ businessSlug, className }: ClientReviewsSectionProps) {
  const [filter, setFilter] = useState<'all' | 'vows-and-frames' | 'pixeloce'>('all');

  const filteredReviews = REAL_CLIENT_REVIEWS.filter((r) => {
    if (filter === 'all') return true;
    return r.businessType === filter;
  });

  return (
    <section className={`space-y-8 ${className || ''}`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-bold text-amber-400 uppercase tracking-widest">
            <Heart className="w-3 h-3 text-rose-400 fill-rose-400" /> Words From Real Clients
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            What Couples & Clients Say
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            Genuine experiences from couples, families, and creators who trusted Sagar with their special moments and digital projects.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/80 rounded-xl border border-slate-800">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === 'all'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Stories (5)
          </button>
          <button
            onClick={() => setFilter('vows-and-frames')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === 'vows-and-frames'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Weddings & Portraits
          </button>
          <button
            onClick={() => setFilter('pixeloce')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === 'pixeloce'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Web & Portfolio
          </button>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredReviews.map((rev) => (
          <div
            key={rev.id}
            className="glass-panel glass-panel-hover p-6 sm:p-7 rounded-3xl border border-slate-800/60 flex flex-col justify-between space-y-5 relative group"
          >
            <div className="space-y-4">
              {/* Header: Stars & Date */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] font-mono text-slate-500">{rev.date}</span>
              </div>

              {/* Quote */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                "{rev.quote}"
              </p>
            </div>

            {/* Client & Deliverables Footer */}
            <div className="space-y-3 pt-4 border-t border-slate-800/50">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-sm text-white">{rev.clientName}</h4>
                  <p className="text-[11px] text-slate-400">{rev.roleOrEvent}</p>
                  <p className="text-[10px] text-slate-500">{rev.location}</p>
                </div>
                <span
                  className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                    rev.businessType === 'vows-and-frames'
                      ? 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                      : 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20'
                  }`}
                >
                  {rev.businessType === 'vows-and-frames' ? 'Vows & Frames' : 'Pixeloce'}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60 text-[10px] text-slate-400">
                <span className="font-semibold text-slate-300">Deliverables: </span>
                {rev.deliverableHighlight}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
