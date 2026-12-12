import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { LANDING_FAQS, LandingSections } from '@/components/LandingSections';
import { Sparkles } from '@/components/Sparkles';
import { WebsiteShell } from '@/components/WebsiteShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'AISA™ — The Future of Conversational AI | Powered by UWO™ (aisa24.com)',
  description:
    'AISA™ (aisa24.com) is an AI assistant by UWO™ for research, creative content and data analysis. Chat in 19 languages, analyse files and images, and use one account on web, Android and iOS.',
  path: '/',
  keywords: [
    'AISA',
    'AISA AI',
    'AISA24',
    'aisa24.com',
    'AISA Super App',
    'Conversational AI',
    'AI Assistant Online',
    'UWO',
  ],
});

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: LANDING_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function HomePage() {
  return (
    <WebsiteShell variant="landing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section
        className="aisa-snap relative flex min-h-[100vh] min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-28 pt-32 sm:px-6"
        style={{ background: 'var(--hero-bg)' }}
      >
        <Sparkles />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
          style={{ background: 'linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--sec-hero) 50%, var(--sec-blue) 50%) 100%)' }}
        />
        {/* Soft colour glows behind the headline */}
        <div
          className="aisa-float pointer-events-none absolute left-[8%] top-[28%] h-72 w-72 rounded-full blur-3xl sm:h-96 sm:w-96"
          style={{ background: 'rgba(96, 165, 250, 0.28)' }}
        />
        <div
          className="aisa-float-slow pointer-events-none absolute right-[6%] top-[22%] h-72 w-72 rounded-full blur-3xl sm:h-96 sm:w-96"
          style={{ background: 'rgba(192, 132, 252, 0.28)' }}
        />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
          <span
            className="aisa-hero-in inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide"
            style={{
              background: 'var(--pill-bg)',
              borderColor: 'var(--suggestion-border)',
              color: 'var(--primary-text)',
            }}
          >
            Powered by UWO™
          </span>

          <h1 style={{ ["--d" as string]: "150ms" }} className="aisa-hero-in mt-7 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span style={{ color: 'var(--text-dark)' }}>The Future of</span>
            <br />
            <span
              className="aisa-shine-text bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(90deg, #4F8EF7 0%, #7C6CF0 25%, #A78BFA 50%, #7C6CF0 75%, #4F8EF7 100%)',
              }}
            >
              Conversational AI
            </span>
          </h1>

          <p
            className="aisa-hero-in mt-7 max-w-3xl text-base font-medium leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-muted)', ["--d" as string]: "300ms" }}
          >
            AISA™ is an advanced AI platform designed to empower users with intelligent tools for
            comprehensive research, creative content generation, and insightful data analysis. We
            use Google Sign-In to securely authenticate users, personalize their workspaces, and
            synchronize their tasks across devices.
          </p>

          <div style={{ ["--d" as string]: "450ms" }} className="aisa-hero-in mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:opacity-95"
              style={{ background: 'linear-gradient(90deg, #4F46E5 0%, #7C3AED 100%)' }}
            >
              <span>Explore AISA™</span>
              <ArrowRight className="aisa-nudge h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <LandingSections />
    </WebsiteShell>
  );
}
