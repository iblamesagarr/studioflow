import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'StudioFlow — AI-Native Operations & Client Pipeline Platform',
  description: 'Unify booking, delivery, and invoicing operations with Claude AI lead triage and automated workflows for Vows & Frames and Pixeloce.',
  keywords: ['studio ops', 'client pipeline', 'AI lead triage', 'multi-tenant', 'invoicing', 'deliverables vault'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable}`}>
      <body className={`${spaceGrotesk.className} font-sans bg-[#060a13] text-slate-100 min-h-screen antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
