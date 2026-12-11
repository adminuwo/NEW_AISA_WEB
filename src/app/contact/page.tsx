import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Globe2, HelpCircle, MessageSquare, Smartphone } from 'lucide-react';
import { BackButton } from '@/components/BackButton';
import { ContactClient } from '@/components/ContactClient';
import { WebsiteShell } from '@/components/WebsiteShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us — AISA™ (aisa24.com)',
  description:
    'Get in touch with the AISA™ team for product questions, business & enterprise inquiries, Pro/Team plan upgrades, or technical support.',
  path: '/contact',
  keywords: ['Contact AISA', 'AISA Support', 'aisa24.com contact'],
});

export default function ContactPage() {
  return (
    <WebsiteShell>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-6">
          <BackButton fallbackHref="/" />
        </div>
        <header className="mb-10 text-center">
          <span
            className="inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
            style={{ background: 'var(--pill-bg)', color: 'var(--primary-text)' }}
          >
            Contact Us
          </span>
          <h1
            className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl"
            style={{ color: 'var(--text-dark)' }}
          >
            Get in Touch with AISA™
          </h1>
          <p
            className="mx-auto mt-3 max-w-2xl text-sm sm:text-base"
            style={{ color: 'var(--text-muted)' }}
          >
            Have a question about AISA™, AI Mall agents, Pro/Team subscriptions, or partnership
            opportunities? Send us a message directly below.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="aisa-card rounded-3xl p-6">
              <div
                className="mb-2 flex items-center gap-2 text-sm font-extrabold"
                style={{ color: 'var(--text-dark)' }}
              >
                <Globe2 className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                <span>Official Platform</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Web: <strong style={{ color: 'var(--primary-text)' }}>https://aisa24.com</strong>
                <br />
                AI Mall Ecosystem by UWO
              </p>
            </div>

            <div className="aisa-card rounded-3xl p-6">
              <div
                className="mb-2 flex items-center gap-2 text-sm font-extrabold"
                style={{ color: 'var(--text-dark)' }}
              >
                <HelpCircle className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                <span>Knowledge Base &amp; FAQs</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Looking for instant answers on Chat Lock PINs, mobile sync, or agent subscriptions?
              </p>
              <Link
                href="/help"
                className="mt-2 inline-block text-xs font-bold hover:underline"
                style={{ color: 'var(--primary-text)' }}
              >
                Visit Help &amp; FAQ →
              </Link>
            </div>

            <div className="aisa-card rounded-3xl p-6">
              <div
                className="mb-2 flex items-center gap-2 text-sm font-extrabold"
                style={{ color: 'var(--text-dark)' }}
              >
                <Smartphone className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                <span>AISA™ Mobile Apps</span>
              </div>
              <div
                className="mt-2 flex flex-wrap gap-3 text-xs font-bold"
                style={{ color: 'var(--primary-text)' }}
              >
                <a
                  href="https://play.google.com/store/apps/details?id=com.uwo.aisa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Google Play →
                </a>
                <a
                  href="https://apps.apple.com/in/app/aisa/id6779135418"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  App Store →
                </a>
              </div>
            </div>

            <div className="aisa-card rounded-3xl p-6">
              <div
                className="mb-2 flex items-center gap-2 text-sm font-extrabold"
                style={{ color: 'var(--text-dark)' }}
              >
                <MessageSquare className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                <span>Try AISA™ Live</span>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Launch the web app workspace right away without leaving your browser.
              </p>
              <Link
                href="/chat"
                className="mt-2 inline-block text-xs font-bold hover:underline"
                style={{ color: 'var(--primary-text)' }}
              >
                Explore AISA™ App →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactClient />
          </div>
        </div>
      </div>
    </WebsiteShell>
  );
}

