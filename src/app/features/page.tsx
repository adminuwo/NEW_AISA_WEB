import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  BellRing,
  CheckSquare,
  FileSearch,
  Globe2,
  Lock,
  Mic,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import { BackButton } from '@/components/BackButton';
import { WebsiteShell } from '@/components/WebsiteShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'AISA™ Features — Multilingual AI Chat, Voice, Agents & Sync',
  description:
    'Explore all AISA™ features: 19+ language AI chat, voice-to-text & speech synthesis, document & image analysis, AI Mall agents, 4-digit Chat Lock PIN, tasks & reminders, and mobile sync.',
  path: '/features',
  keywords: ['AISA Features', 'AI Assistant Features', 'AI Mall Capabilities', 'AISA Voice'],
});

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Intelligent Conversational AI',
    desc: 'Write emails, build business plans, debug code, brainstorm ideas, and simplify complex concepts with clean Markdown & code blocks.',
  },
  {
    icon: Globe2,
    title: '19+ Global & Indian Languages',
    desc: 'Switch effortlessly between English, Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Punjabi, Kannada, Malayalam, Sanskrit, Arabic, Spanish, French, German, and more.',
  },
  {
    icon: Mic,
    title: 'Voice Input & Natural Audio Replies',
    desc: 'Speak your prompts directly in your browser and listen to AISA™ responses with customizable speed, pitch, and voice tone.',
  },
  {
    icon: FileSearch,
    title: 'Image & Document Analysis',
    desc: 'Attach images, PDFs, or office documents inside chat to extract insights, summarize reports, or ask targeted questions.',
  },
  {
    icon: Store,
    title: 'AI Mall Agent Ecosystem',
    desc: 'Browse, subscribe, and launch specialized agents like AI Legal, UWO Connect, and AI Education across Business OS, Data, Marketing, and HR.',
  },
  {
    icon: CheckSquare,
    title: 'Personal Tasks & Smart Reminders',
    desc: 'Create tasks and scheduled reminders that stay synced with your AISA™ Android and iOS mobile app.',
  },
  {
    icon: Lock,
    title: '4-Digit Chat Lock PIN',
    desc: 'Protect confidential conversations with an account-wide 4-digit Chat Lock PIN, plus Pin, Rename, and Archive controls.',
  },
  {
    icon: ShieldCheck,
    title: 'Active Device Session Control',
    desc: 'See every browser and mobile device signed into your AISA™ account and revoke any session in one click.',
  },
  {
    icon: BellRing,
    title: 'Real-Time Notifications & History Toggle',
    desc: 'Stay updated with notifications and choose anytime whether conversation history is saved.',
  },
];

export default function FeaturesPage() {
  return (
    <WebsiteShell>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-6">
          <BackButton fallbackHref="/" />
        </div>
        <header className="mx-auto max-w-3xl text-center">
          <span
            className="inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
            style={{ background: 'var(--pill-bg)', color: 'var(--primary-text)' }}
          >
            AISA™ Features
          </span>
          <h1
            className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl"
            style={{ color: 'var(--text-dark)' }}
          >
            Everything Inside the AISA™ Super App
          </h1>
          <p
            className="mt-3 text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-muted)' }}
          >
            Every capability from the AISA™ mobile app — now accessible directly in your browser
            with server-rendered speed and real-time account sync.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
              style={{
                background: 'linear-gradient(90deg, #7C3AED 0%, #5B46F6 100%)',
              }}
            >
              <span>Explore AISA™ Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 rounded-2xl border px-6 py-3 text-sm font-bold transition hover:opacity-90"
              style={{
                background: 'var(--card-bg)',
                borderColor: 'var(--card-border)',
                color: 'var(--text-dark)',
              }}
            >
              <span>Browse AI Agents</span>
            </Link>
          </div>
        </header>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="aisa-card rounded-3xl p-6 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ background: 'var(--pill-bg)', color: 'var(--primary)' }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-extrabold" style={{ color: 'var(--text-dark)' }}>
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </WebsiteShell>
  );
}

