import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  FileSearch,
  Globe2,
  Lock,
  Mic,
  Smartphone,
  Sparkles,
  Store,
} from 'lucide-react';
import { WebsiteShell } from '@/components/WebsiteShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'AISA™ — Artificial Intelligence Super App & AI Mall (aisa24.com)',
  description:
    'Discover AISA™ (aisa24.com) — your unified AI assistant and AI Mall marketplace. Chat in 19+ languages, automate tasks, analyze files & images, and explore AI Legal, UWO Connect, and AI Education.',
  path: '/',
  keywords: [
    'AISA',
    'AISA AI',
    'AISA24',
    'aisa24.com',
    'AISA Super App',
    'AI Mall India',
    'AI Assistant Online',
  ],
});

const FEATURE_HIGHLIGHTS = [
  {
    icon: Globe2,
    title: '19+ Global & Indian Languages',
    desc: 'Chat and get voice replies in English, Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Arabic, Spanish, French, and more.',
  },
  {
    icon: Mic,
    title: 'Voice Input & Natural Speech',
    desc: 'Speak naturally to AISA™ and listen to replies hands-free on both web and mobile.',
  },
  {
    icon: FileSearch,
    title: 'Image & Document Intelligence',
    desc: 'Upload PDFs, documents, or photos for instant summaries, explanations, and smart insights.',
  },
  {
    icon: Store,
    title: 'AI Productivity Suite',
    desc: 'Automate workflows, draft content, analyze research, and manage tasks in one workspace.',
  },
  {
    icon: Lock,
    title: '4-Digit Chat Lock & Privacy',
    desc: 'Lock sensitive chats with a 4-digit PIN, manage active devices, and control history sync.',
  },
  {
    icon: Smartphone,
    title: 'Synced Across Web & Mobile',
    desc: 'Same AISA™ account, same backend, same chats, tasks, and agents on aisa24.com, Android, and iOS.',
  },
];

export default function HomePage() {
  return (
    <WebsiteShell>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:pt-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h1
              className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
              style={{ color: 'var(--text-dark)' }}
            >
              Your Intelligent{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(90deg, #5B52EC 0%, #8B5CF6 100%)',
                }}
              >
                AI Super App
              </span>{' '}
              &amp; AI Mall
            </h1>

            <p
              className="max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-muted)' }}
            >
              Meet <strong>AISA™ (aisa24.com)</strong> — chat effortlessly in 19+ languages,
              analyze documents and images, manage tasks &amp; reminders, and discover specialized
              AI agents synced seamlessly with the AISA™ mobile app.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/chat"
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:opacity-95"
                style={{
                  background: 'linear-gradient(90deg, #7C3AED 0%, #5B46F6 100%)',
                }}
              >
                <Sparkles className="h-4 w-4" />
                <span>Explore AISA™ App</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-2xl border px-6 py-3.5 text-sm font-bold shadow-xs transition hover:opacity-90"
                style={{
                  background: 'var(--card-bg)',
                  borderColor: 'var(--card-border)',
                  color: 'var(--primary-text)',
                }}
              >
                <span>Sign In</span>
              </Link>

              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-bold transition hover:opacity-90"
                style={{
                  background: 'var(--pill-bg)',
                  borderColor: 'var(--suggestion-border)',
                  color: 'var(--primary-text)',
                }}
              >
                <span>Explore Features</span>
              </Link>
            </div>

            <div
              className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                Free to start
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                Synced with Android &amp; iOS
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                19+ Languages Supported
              </span>
            </div>
          </div>

          {/* Mobile-App-Inspired Interactive Preview Card */}
          <div className="lg:col-span-5">
            <div
              className="rounded-3xl border p-6 shadow-xl"
              style={{
                background: 'var(--modal-gradient)',
                borderColor: 'var(--card-border)',
              }}
            >
              <div
                className="flex items-center justify-between border-b pb-4"
                style={{ borderColor: 'var(--border-light)' }}
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/aisa-mark.png"
                    alt="AISA™"
                    className="h-9 w-9 rounded-xl object-contain"
                  />
                  <div>
                    <div className="text-sm font-extrabold" style={{ color: 'var(--text-dark)' }}>
                      AISA™ Workspace
                    </div>
                    <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      Same experience as AISA™ Mobile
                    </div>
                  </div>
                </div>
                <span
                  className="rounded-full px-2.5 py-1 text-[10px] font-bold"
                  style={{ background: 'var(--pill-bg)', color: 'var(--primary-text)' }}
                >
                  LIVE SYNC
                </span>
              </div>

              <div className="my-6 text-center">
                <img
                  src="/images/aisa-logo.png"
                  alt="AISA™ AI Assistant"
                  className="mx-auto mb-3 h-14 w-auto object-contain"
                />
                <p className="text-sm font-bold" style={{ color: 'var(--text-dark)' }}>
                  How can AISA™ help you today?
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-left">
                  {[
                    'Help me write an email',
                    'Create a business plan',
                    'Explain something simply',
                    'Help me solve a problem',
                  ].map((prompt) => (
                    <Link
                      key={prompt}
                      href={`/chat?initialPrompt=${encodeURIComponent(prompt)}`}
                      className="rounded-2xl border px-3 py-2.5 text-xs font-semibold transition hover:opacity-90"
                      style={{
                        background: 'var(--suggestion-bg)',
                        borderColor: 'var(--suggestion-border)',
                        color: 'var(--text-dark)',
                      }}
                    >
                      {prompt}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/chat"
                className="flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-xs font-semibold shadow-xs transition hover:opacity-95"
                style={{
                  background: 'var(--input-bg)',
                  borderColor: 'var(--card-border)',
                  color: 'var(--text-muted)',
                }}
              >
                <span>Ask AISA™ anything...</span>
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-xl text-white"
                  style={{ background: 'var(--primary)' }}
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section
        className="border-t px-4 py-16 sm:px-6"
        style={{
          borderColor: 'var(--border-light)',
          background: 'var(--surface-bg)',
        }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span
                className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                style={{ background: 'var(--pill-bg)', color: 'var(--primary-text)' }}
              >
                Why AISA™
              </span>
              <h2
                className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-dark)' }}
              >
                Built for Productivity, Voice &amp; Multi-Agent Workflows
              </h2>
            </div>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
              style={{ color: 'var(--primary-text)' }}
            >
              <span>See all features</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_HIGHLIGHTS.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="aisa-card rounded-3xl p-6 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ background: 'var(--pill-bg)', color: 'var(--primary)' }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-extrabold" style={{ color: 'var(--text-dark)' }}>
                    {feat.title}
                  </h3>
                  <p
                    className="mt-2 text-xs leading-relaxed sm:text-sm"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="px-4 pt-12 pb-16 sm:px-6">
        <div
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl p-8 text-white shadow-xl sm:flex-row sm:p-12"
          style={{
            background: 'linear-gradient(90deg, #4F46E5 0%, #7C3AED 100%)',
          }}
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-100">
              <Bot className="h-4 w-4" />
              <span>Ready to begin?</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Launch the AISA™ App in Your Browser
            </h2>
            <p className="mt-2 text-sm text-indigo-100">
              Start chatting with AISA™, explore AI Mall agents, or sign in to sync your
              existing mobile app account.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#4338CA] shadow transition hover:bg-indigo-50"
            >
              <span>Explore AISA™</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </WebsiteShell>
  );
}
