import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { AboutAisaView } from '@/components/AboutAisaView';
import { BackButton } from '@/components/BackButton';
import { WebsiteShell } from '@/components/WebsiteShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About AISA™ — UWO™ Ecosystem (aisa24.com)',
  description:
    'Learn about AISA™ and AI MALL™ powered by Unified Web Options & Services (UWO™) — bringing conversational AI and specialized neural agents together.',
  path: '/about',
  keywords: ['About AISA', 'What is AISA', 'UWO AISA', 'AI Mall', 'aisa24.com'],
});

export default function AboutPage() {
  return (
    <WebsiteShell>
      <article className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:py-14">
        <BackButton fallbackHref="/" />
        <AboutAisaView />

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white shadow-md"
            style={{
              background: 'linear-gradient(90deg, #7C3AED 0%, #5B46F6 100%)',
            }}
          >
            <span>Explore AISA™ App</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="rounded-2xl border px-6 py-3 text-sm font-bold transition hover:opacity-90"
            style={{
              background: 'var(--card-bg)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-dark)',
            }}
          >
            Contact Us
          </Link>
        </div>
      </article>
    </WebsiteShell>
  );
}
